/*:
 * @plugindesc TOD: Return a departing companion's original equipment to inventory.
 * @author Codex
 *
 * @param Excluded Actor IDs
 * @desc Protagonist IDs that change during story or memory transitions.
 * @default 1,2,14,16
 *
 * @param Preserve Equipment Events
 * @desc Temporary party suspension, as mapId:eventId pairs separated by commas.
 * @default 292:7
 *
 * @help
 * Load after the equipment, independent-item and battle-system plugins.
 * Companions return all currently equipped items before leaving the party.
 * Uses changeEquip(slot, null), so independent item identity, crystals and
 * upgrades stay with the returned equipment. Does not detach loose crystals.
 * Ordinary companions do not automatically reclaim gear on rejoining.
 * Fixed-equipment guests 30/31 keep their equipment when leaving.
 * On load/rejoin, a one-time migration restores their missing starting gear:
 * use an existing inventory instance first, otherwise supply a default copy.
 * Never takes equipment from another actor or resets a guest's progress.
 * Repeated removal of an actor already outside the party returns nothing.
 *
 * Existing saves work for future departures. No automatic retroactive refund.
 * For targeted recovery of a known departed actor, the maintenance API is:
 * TOD.DepartureEquipment.returnEquipment(actorId)
 * This only returns an already instantiated actor's existing items.
 */

var Imported = Imported || {};
Imported.TOD_ReturnEquipmentOnDeparture = true;
var TOD = TOD || {};
TOD.DepartureEquipment = TOD.DepartureEquipment || {};

(function(api) {
    'use strict';

    var params = PluginManager.parameters('TOD_ReturnEquipmentOnDeparture');
    var excluded = String(params['Excluded Actor IDs'] || '1,2,14,16')
        .split(',').map(function(value) { return Number(value.trim()); });
    var preservedEvents = String(params['Preserve Equipment Events'] || '292:7')
        .split(',').map(function(value) { return value.trim(); });
    var context = null;
    // These story guests cannot use the equipment UI (all slots are locked).
    var fixedGuests = [30, 31];

    api.repairFixedGuest = function(actorId) {
        actorId = Number(actorId);
        if (fixedGuests.indexOf(actorId) < 0) return 0;
        var actor = $gameActors && $gameActors._data[actorId];
        if (!actor || actor._todFixedGuestEquipmentV1 || !$gameParty ||
                $gameParty._actors.indexOf(actorId) < 0) return 0;
        var data = $dataActors[actorId];
        if (!data) return 0;
        // Use the same slot mapping as YEP_ItemCore's initial equipment setup.
        // Do not call setup/initIndependentEquips: those reset existing state.
        var initial = actor.convertInitEquips(data.equips);
        var slots = actor.equipSlots();
        var restored = 0;
        var complete = true;
        for (var i = 0; i < slots.length; i++) {
            var baseItem = actor.grabInitEquips(initial, slots[i]);
            if (!baseItem || actor.equips()[i]) continue;
            if (!actor.canEquip(baseItem)) { complete = false; continue; }
            var independent = DataManager.isIndependent(baseItem);
            var item = independent ?
                $gameParty.getMatchingBaseItem(baseItem, false) :
                ($gameParty.hasItem(baseItem) ? baseItem : null);
            if (!item) {
                // The earlier refund may have been sold or equipped elsewhere.
                // Supply only this empty guest slot, using the engine registry.
                if (independent) {
                    var gained = $gameParty.gainIndependentItem(baseItem, 1);
                    item = gained && gained[0];
                } else {
                    $gameParty.gainItem(baseItem, 1);
                    item = baseItem;
                }
            }
            if (item) actor.changeEquip(i, item);
            if (actor.equips()[i]) restored++;
            else complete = false;
        }
        if (complete) actor._todFixedGuestEquipmentV1 = true;
        return restored;
    };

    var addActor = Game_Party.prototype.addActor;
    Game_Party.prototype.addActor = function(actorId) {
        var result = addActor.apply(this, arguments);
        api.repairFixedGuest(actorId);
        return result;
    };

    // Run after YEP_ItemCore has restored the independent-item databases.
    var extractSaveContents = DataManager.extractSaveContents;
    DataManager.extractSaveContents = function(contents) {
        var result = extractSaveContents.apply(this, arguments);
        for (var i = 0; i < fixedGuests.length; i++) {
            api.repairFixedGuest(fixedGuests[i]);
        }
        return result;
    };

    api.returnEquipment = function(actorId) {
        // Read the existing actor cache instead of creating a never-used NPC.
        var actor = $gameActors && $gameActors._data[actorId];
        if (!actor) return 0;
        var slots = actor.equips().length;
        var returned = 0;
        for (var i = 0; i < slots; i++) {
            // Refresh can automatically unequip later slots; reread each one
            // instead of returning a stale snapshot and duplicating an item.
            var item = actor.equips()[i];
            if (!item) continue;
            actor.changeEquip(i, null);
            if (actor.equips()[i] !== item) returned++;
        }
        return returned;
    };

    var removeActor = Game_Party.prototype.removeActor;
    Game_Party.prototype.removeActor = function(actorId) {
        var inParty = this._actors.indexOf(actorId) >= 0;
        var skipActor = excluded.indexOf(Number(actorId)) >= 0 ||
            fixedGuests.indexOf(Number(actorId)) >= 0;
        var skipEvent = context && preservedEvents.indexOf(
            context.mapId + ':' + context.eventId) >= 0;
        if (inParty && !skipActor && !skipEvent) {
            api.returnEquipment(actorId);
        }
        return removeActor.apply(this, arguments);
    };

    var command129 = Game_Interpreter.prototype.command129;
    Game_Interpreter.prototype.command129 = function() {
        var previous = context;
        context = {
            mapId: this._mapId || $gameMap.mapId(),
            eventId: this._eventId || 0
        };
        try {
            return command129.apply(this, arguments);
        } finally {
            context = previous;
        }
    };
})(TOD.DepartureEquipment);
