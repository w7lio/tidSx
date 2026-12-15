/*:
 * @plugindesc TOD: Disable the dart skill for the female ninja only.
 * @author TOD
 *
 * @help The female ninja (actor 13) cannot learn or use Dart (skill 143).
 * Other actors and the Assassin class are unchanged.
 */

var Imported = Imported || {};
Imported.TOD_DisableNinjaDart = true;

(function() {
    'use strict';

    var actorId = 13;
    var skillId = 143;

    var learnSkill = Game_Actor.prototype.learnSkill;
    Game_Actor.prototype.learnSkill = function(id) {
        if (this.actorId() === actorId && id === skillId) return;
        learnSkill.call(this, id);
    };

    var isLearnedSkill = Game_Actor.prototype.isLearnedSkill;
    Game_Actor.prototype.isLearnedSkill = function(id) {
        if (this.actorId() === actorId && id === skillId) return false;
        return isLearnedSkill.call(this, id);
    };

    var skills = Game_Actor.prototype.skills;
    Game_Actor.prototype.skills = function() {
        var learnedSkills = skills.call(this);
        if (this.actorId() !== actorId) return learnedSkills;
        return learnedSkills.filter(function(skill) {
            return !skill || skill.id !== skillId;
        });
    };

    var extractSaveContents = DataManager.extractSaveContents;
    DataManager.extractSaveContents = function(contents) {
        extractSaveContents.call(this, contents);
        var actor = $gameActors._data[actorId];
        if (actor) actor.forgetSkill(skillId);
    };
})();
