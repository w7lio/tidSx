//=============================================================================
// RPG Maker MZ - FlyCat-点击事件直接触发
//=============================================================================

/*:
 * @target MV
 * @plugindesc v1.0.0 FlyCat-<点击事件直接触发>
 * @author FlyCat
 * 
 * @param switchId
 * @text 点击事件触发开关Id
 * @desc 点击事件触发开关Id
 * @type switch
 * 
 * @help
 * 在事件上备注：<可点击>
 * 设置开关当开关开启时，触发此功能
 * 鼠标点击后，即可自动执行点击事件
 */
'use strict';
var Imported = Imported || {};
Imported.FlyCat_TouchInputEvent = true;

var FlyCat = FlyCat || {};
FlyCat.TouchInputEvent = {};
FlyCat.TouchInputEvent.parameters = PluginManager.parameters('FlyCat_TouchInputEvent');
FlyCat.TouchInputEvent.switchId = Number(FlyCat.TouchInputEvent.parameters['switchId'] || 0);

Scene_Map.prototype.onMapTouch = function () {
    var x = $gameMap.canvasToMapX(TouchInput.x);
    var y = $gameMap.canvasToMapY(TouchInput.y);
    var event = $gameMap.eventIdXy(x, y);
    if (event >= 1 && $dataMap.events && $dataMap.events[event] && $dataMap.events[event].meta.可点击 && $gameSwitches.value(FlyCat.TouchInputEvent.switchId) == true) {
        $gameMap.event(event).start()
    } else {
        $gameTemp.setDestination(x, y);
    }
};