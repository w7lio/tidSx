//=================================================================================================
// Fishing.js
//=================================================================================================
/*:
* @plugindesc 钓鱼。
* @author 芯☆淡茹水
* @help
* 〓 插件命令 〓
* 开始钓鱼  =>  StartFishing
* 
* 〓 物品备注 〓
* 1，钓竿物品备注 => <FSec:n>
*    n :使用该钓竿钓鱼的持续时间（秒数），最小限制为 1 秒。
*
* 2，钓竿条跳动幅度备注 => <FFry:n>
*   n :使用该钓竿钓鱼时，钓竿条跳动幅度（此项可省略备注，省略后默认为 5 ）。
*   ※ 钓竿条跳动幅度最小限制为 1 ※
*   ※ 备注的钓竿条跳动幅度越大，就越难掌控 ※
*
* 〓 钓鱼行走图命名 〓
* 钓鱼行走图命名格式为 => !$Fishing + 角色ID + _ + 角色第一个防具的防具ID 。
* 例： 5 号角色第一个防具是 20 号防具的钓鱼行走图命名 => !$Fishing5_20
* 若角色第一个防具未装备的钓鱼行走图，则省略后面的 _防具ID ，命名为 => !$Fishing5
*
* 〓 条件判断 〓
* 判断角色面前是否可以钓鱼 => 事件 - 条件 - 脚本:SceneManager.canFishing();
* 
* 
* 
* 
* @param fishAreaData
* @desc 能够钓鱼区域ID + 钓鱼成功后运行的公共事件（格式：区域ID=公共事件ID,区域ID=公共事件ID,区域ID=公共事件ID...）。
* @default 10=2,11=3,12=4
*
* @param failEvent
* @type Number
* @desc 钓鱼失败运行的公共事件ID。
* @default 5
*
* @param itemVal
* @type Number
* @desc 记录使用的 钓竿物品ID 的变量ID（该变量值为当前所使用的钓竿物品ID）。
* @default 2
*
* @param windowX
* @type Number
* @desc 钓鱼窗口X坐标。
* @default 216
*
* @param windowY
* @type Number
* @desc 钓鱼窗口Y坐标。
* @default 20
*
* @param fishingKey
* @type Number
* @desc 钓鱼快捷键键值<十进制>（例：键盘 J 键为 74）。
* @default 74
*
* @param tipsWord
* @desc 背包内没有钓竿的提示语。
* @default \c[2]背包里没有钓竿！
*
*/
//=================================================================================================
;var XdRsData = XdRsData || {};
XdRsData.fs = {};
XdRsData.fs.parameters = PluginManager.parameters('XdRs_Fishing');
//=================================================================================================
Input.keyMapper[+XdRsData.fs.parameters['fishingKey']] = 'fishing';
//=================================================================================================
XdRsData.fs.setup = function() {
    this._areaArr = [];
    this._areaData = {};
    var arr = this.parameters['fishAreaData'].split(',');
    for (var i=0;i<arr.length;++i) {
        var data = arr[i].split('=');
        this._areaData[+data[0]] = +data[1];
        this._areaArr.push(+data[0]);
    }
};
XdRsData.fs.isContainsArea = function(areaId) {
    !this._areaData && this.setup();
    return this._areaArr.contains(areaId);
};
XdRsData.fs.reserveCommonEvent = function(areaId, result) {
    var id = (result ? this._areaData[areaId] : +this.parameters['failEvent']) || 0;
    $gameTemp.reserveCommonEvent(id);
};
//=================================================================================================
SceneManager.canFishing = function() {
    if (!this._scene || this._scene.constructor !== Scene_Map) return false;
    return this._scene.isReady() && $gamePlayer.canFishing();
};
SceneManager.startFishing = function() {
    if (!this.canFishing()) return;
    $gamePlayer.startFishing();
    this._scene.startFishing();
};
//=================================================================================================
Game_Temp.prototype.fishingData = function() {
    return this._fishingData || [60, 5];
};
Game_Temp.prototype.setFishingData = function(count, frecy) {
    this._fishingData = [count, frecy];
};
Game_Temp.prototype.clearFishingData = function() {
    this._fishingData = null;
};
//=================================================================================================
XdRsData.fs.GAAapplyGlobal = Game_Action.prototype.applyGlobal;
Game_Action.prototype.applyGlobal = function() {
    XdRsData.fs.GAAapplyGlobal.call(this);
    this.applyFishing(this.item());
};
Game_Action.prototype.applyFishing = function(item) {
    if (!item || $gameParty.inBattle()) return;
    if (item.note.match(/<FSec:(\d+)>/)) {
        var count = Math.max(+RegExp.$1, 1) * 60;
        var frecy = item.note.match(/<FFry:(\d+)>/) ? +RegExp.$1 : 5;
        $gameTemp.setFishingData(count, frecy);
        var id = +XdRsData.fs.parameters['itemVal'];
        $gameVariables.setValue(id, item.id);
    }
};
//=================================================================================================
Game_Actor.prototype.fishingImage = function() {
    var armor = this._equips[1].object();
    var id = armor ? armor.id : 0;
    return '!$Fishing'+this._actorId + (id > 0 ? '_'+id : '');
};
//=================================================================================================
Game_Party.prototype.getFishingRod = function() {
    var arr = this.items().filter(function(item){return /<FSec:(\d+)>/.test(item.note);});
    return arr.sort(function(item1, item2){
        return item2.id - item1.id;
    }).shift();
};
//=================================================================================================
Game_Player.prototype.isFishing = function() {
    return this._isFishing;
};
Game_Player.prototype.startFishing = function() {
    this._isFishing = true;
    this._stepAnime = true;
    this.setImage($gameParty.leader().fishingImage(), 0);
};
Game_Player.prototype.endFishing = function(result, isCancel) {
    !isCancel && XdRsData.fs.reserveCommonEvent(this.frontAreaId(), result);
    this._isFishing = false;
    this._stepAnime = false;
    this.refresh();
};
XdRsData.fs.GPPcanMove = Game_Player.prototype.canMove;
Game_Player.prototype.canMove = function() {
    return !this._isFishing && XdRsData.fs.GPPcanMove.call(this);
};
Game_Player.prototype.canFishing = function() {
    return XdRsData.fs.isContainsArea(this.frontAreaId());
};
Game_Player.prototype.frontAreaId = function() {
    var x = $gameMap.xWithDirection(this._x, this._direction);
    var y = $gameMap.yWithDirection(this._y, this._direction);
    return $gameMap.regionId(x, y);
};
//=================================================================================================
XdRsData.fs.GIIpluginCommand = Game_Interpreter.prototype.pluginCommand;
Game_Interpreter.prototype.pluginCommand = function(command, args) {
    XdRsData.fs.GIIpluginCommand.call(this, command, args);
    command === 'StartFishing' && SceneManager.startFishing();
};
//=================================================================================================
function Fishing_Window() {
    this.initialize.apply(this, arguments);
}
Fishing_Window.prototype = Object.create(Sprite.prototype);
Fishing_Window.prototype.constructor = Fishing_Window;
Fishing_Window.prototype.initialize = function() {
    Sprite.prototype.initialize.call(this);
    this.bitmap = ImageManager.loadPicture('Fishing_ui');
    this.initData();
    this.createParts();
    this.setupPosition();
};
Fishing_Window.prototype.initData = function() {
    this._maxCount = $gameTemp.fishingData()[0];
    this._frecy = Math.max(1, $gameTemp.fishingData()[1]);
    this._count = this._maxCount;
    this._intensity = 0;
    this._waitCount = 8;
    this._addType = 0;
};
Fishing_Window.prototype.createParts = function() {
    this._icon = new Sprite(ImageManager.loadPicture('Fishing_icon'));
    this._bar0 = new Sprite(ImageManager.loadPicture('Fishing_bar0'));
    this._bar1 = new Sprite(ImageManager.loadPicture('Fishing_bar1'));
    this._frme = new Sprite(ImageManager.loadPicture('Fishing_frame'));
    this._bar0.move(78, 27);
    this._bar1.move(78, 77);
    this._frme.move(190, 24);
    this.refreshParts();
    this.addChild(this._bar0);
    this.addChild(this._bar1);
    this.addChild(this._frme);
    this.addChild(this._icon);
};
Fishing_Window.prototype.setupPosition = function() {
    var x = +XdRsData.fs.parameters['WindowX'] || (Graphics.width - 384) / 2;
    var y = +XdRsData.fs.parameters['WindowY'] || 20;
    this.move(x, y);
};
Fishing_Window.prototype.refreshParts = function() {
    var bw1 = 300 * this._intensity / 100;
    var bw2 = 300 * this._count / this._maxCount;
    this._bar0.setFrame(0, 0, bw1, 35);
    this._bar1.setFrame(0, 0, bw2, 5);
};
Fishing_Window.prototype.judge = function() {
    var nx = this._bar0.x + this._bar0._frame.width;
    return nx > this._frme.x && nx < (this._frme.x + this._frme.width);
};
Fishing_Window.prototype.isInputPress = function() {
    return TouchInput.isPressed() || Input.isPressed('ok');
};
Fishing_Window.prototype.isSomeCanceled = function() {
    return TouchInput.isCancelled() || Input.isTriggered('escape');
};
Fishing_Window.prototype.update = function() {
    Sprite.prototype.update.call(this);
    if (this._waitCount) this._waitCount--;
    if (this._count && !this._waitCount) {
        this.updateBar();
        this.updateInput();
    }
};
Fishing_Window.prototype.updateBar = function() {
    if (this._intensity > 0 && !Math.randomInt(2)) this._intensity--;
    this._count--;
    this.refreshParts();
    !this._count && this.parent.onFishingEnd();
};
Fishing_Window.prototype.updateInput = function() {
    if (this.isSomeCanceled()) {
        SoundManager.playCancel();
        return this.parent.onFishingEnd(true);
    }
    if (this.isInputPress()) {
        if (!this._pressed) this._pressed = true;
        if (!(Graphics.frameCount % 2)) {
            var n = !this._addType ? this._frecy : -this._frecy;
            this._intensity = Math.max(0, Math.min(this._intensity+n, 100));
            if (this._intensity === 100) this._addType = 1;
            if (this._intensity === 0) this._addType = 0;
        }
    } else this._pressed && this.parent.onFishingEnd();
};
//=================================================================================================
Scene_Map.prototype.startFishing = function() {
    this._fishingWindow = new Fishing_Window();
    this.addChild(this._fishingWindow);
};
Scene_Map.prototype.onFishingEnd = function(isCancel) {
    $gamePlayer.endFishing(this._fishingWindow.judge(), isCancel);
    this.removeChild(this._fishingWindow);
    this._fishingWindow = null;
};
XdRsData.fs.SMisMenuEnabled = Scene_Map.prototype.isMenuEnabled;
Scene_Map.prototype.isMenuEnabled = function() {
    return !$gamePlayer.isFishing() && XdRsData.fs.SMisMenuEnabled.call(this);
};
Scene_Map.prototype.isFishingCalled = function() {
    return !$gamePlayer.isFishing() && Input.isTriggered('fishing');
};
Scene_Map.prototype.updateCallFishing = function() {
    if (this.isFishingCalled()) this.fishingCalling = true;
    if (this.fishingCalling && !$gamePlayer.isMoving()) {
        this.fishingCalling = false;
        var item = $gameParty.getFishingRod();
        if (!item) $gameMessage.add(XdRsData.fs.parameters['tipsWord']);
        else {
            Game_Action.prototype.applyFishing.call(this, item);
            item.effects.forEach(function(effect) {
                if (effect.code === Game_Action.EFFECT_COMMON_EVENT) {
                    $gameTemp.reserveCommonEvent(effect.dataId);
                }
            }, this);
        }
    }
};
XdRsData.fs.SMupdateScene = Scene_Map.prototype.updateScene;
Scene_Map.prototype.updateScene = function() {
    XdRsData.fs.SMupdateScene.call(this);
    !SceneManager.isSceneChanging() && this.updateCallFishing();
};
//=================================================================================================
// end
//=================================================================================================