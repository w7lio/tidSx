//-----------------------------------------------------------------------------
//  Galv's Tools
//-----------------------------------------------------------------------------
//  For: RPGMAKER MV
//  Galv_Tools.js
//-----------------------------------------------------------------------------
//  2016-11-20 - Version 1.0 - release
//-----------------------------------------------------------------------------
// Terms can be found at:
// galvs-scripts.com
//-----------------------------------------------------------------------------

var Imported = Imported || {};
Imported.Galv_Tools = true;

var Galv = Galv || {};                  // Galv's main object
Galv.TOOLS = Galv.TOOLS || {};          // Galv's stuff

//-----------------------------------------------------------------------------
/*:
 * @plugindesc（v.1.0）在地图上按下按钮时，在工具之间切换并使用工具。
 *
 * @author Galv  -  galvs-scripts.com
 *
 * @param HUD图片
 * @desc位于/ img / system /中的图像名称，用于HUD
 * @default toolhud
 * @require 1
 * @dir img / system /
 * @type文件
 *
 * @param HUD XY
 * @desc工具hud的x，y位置。
 * @default 710,520
 *
 * @param HUD Icon XY
 * @desc工具图标相对于hud的x，y的x，y位置。
 * @default 50,50
 *
 * @param切换左
 * @desc按钮向左切换工具
 * 默认：pagedown（游戏手柄上为L）
 * @default pagedown
 *
 * @param Switch Right
 * @desc按钮可右键切换工具
 * 默认：pageup（游戏手柄上的R）
 * @default页面
 *
 * @param使用工具
 * @desc按钮使用所选工具
 * 默认值：alt（没有游戏手柄按钮）
 * @default alt
 *
 * @param Gamepad Dash Button
 * @desc使游戏手柄取消按钮破折号，前一个破折号按钮成为使用工具。对或错
 * @default是的
 *
 * @help
 * Galv的工具
 * ------------------------------------------------- ---------------------------
 * 此插件创建一个工具系统，玩家可以在项目之间循环
 * 被指定为工具并按下按钮以使用该工具
 * 在屏幕上选择。
 * 这个插件背后的基础是允许玩家发生什么事情发生
 * 使用工具，为玩家提供脚本调用以帮助他们
 * 工具功能。每个工具都会激活一个公共事件来控制它。
 *
 *
 * ------------------------------------------------- ---------------------------
 * 注意ITEMS的标签
 * ------------------------------------------------- ---------------------------
 *
 * <tool：x> //其中x是在工具使用时运行的COMMON EVENT id
 *
 * ------------------------------------------------- ---------------------------
 * 注意事件的标签
 * ------------------------------------------------- ---------------------------
 *
 * <label：x> //事件中可以包含任何可以访问的标记
 * //通过工具的常见事件来确定功能。
 * //每个事件的标签可以是任何不同的
 *
 * ------------------------------------------------- ---------------------------
 * 评论活动页面
 * ------------------------------------------------- ---------------------------
 *
 * <stopTool> 
 * //在活动页面上使用此注释禁用事件上的工具
 * //例如如果您更改为空白页面以删除事件，请使用此选项
 *
 * ------------------------------------------------- ---------------------------
 * SCRIPT for CONDITIONAL BRANCH
 * ------------------------------------------------- ---------------------------
 *
 * Galv.TOOLS.frontEvent（'label'）//检测事件是否有<label>注释
 * //在播放器前面的瓷砖上
 *
 * Galv.TOOLS.frontEvent（'label'，x）//检测是否设置了标签的x值
 * //例如<label：x>
 *
 * Galv.TOOLS.underEvent（'label'）//与上面相同，但与播放器相同
 * Galv.TOOLS.underEvent（'label'，x）//与上面相同，但同样的瓷砖
 *
 * ------------------------------------------------- ---------------------------
 * SCRIPT用于事件SCRIPT调用
 * ------------------------------------------------- ---------------------------
 *
 * $ gameSystem.toolBtnDisabled = status 
 * // status可以是true或false
 * //禁用/启用工具hud
 *
 * Galv.TOOLS.equipTool（id）; 
 * //手动将工具项目装备到玩家。
 * //如果玩家不会做任何事情
 * //实际上没有工具项
 *
 * Galv.TOOLS.event 
 * //在上述条件分支脚本之一之后使用
 * //，它存储在此中找到的事件对象
 * //对象变量。这可以用一点
 * // javascript知识（参见演示示例和
 * //下面还有一些）
 *
 * Galv.TOOLS.event._eventId 
 * //使用事件Id事件工具
 * //可以在Control Variables脚本中使用
 *
 * Galv.TOOLS.event.erase（）//擦除事件
 *
 * Galv.TOOLS.event._animationId = x; //在工具事件上播放动画
 *
 * 我建议在论坛上查询或搜索更多可在其上使用的脚本
 * 事件对象。
 *
 * ----------------------------------------------------------------------------  
 */



//-----------------------------------------------------------------------------
//  CODE STUFFS
//-----------------------------------------------------------------------------

(function() {

var txt = PluginManager.parameters('Galv_Tools')["HUD XY"].split(',');
Galv.TOOLS.hudXY = [Number(txt[0]),Number(txt[1])];

txt = PluginManager.parameters('Galv_Tools')["HUD Icon XY"].split(',');
Galv.TOOLS.hudIconXY = [Number(txt[0]),Number(txt[1])];


Galv.TOOLS.hudImg = PluginManager.parameters('Galv_Tools')["HUD Image"];


Galv.TOOLS.btnLeft = PluginManager.parameters('Galv_Tools')["Switch Left"];
Galv.TOOLS.btnRight = PluginManager.parameters('Galv_Tools')["Switch Right"];
Galv.TOOLS.btnTool = PluginManager.parameters('Galv_Tools')["Use Tool"];

Galv.TOOLS.overwriteDash = PluginManager.parameters('Galv_Tools')["Gamepad Dash Button"].toLowerCase() === 'true' ? true : false;

Galv.TOOLS.event = null;

Galv.TOOLS.updateToolList = function() {
	this.makeToolList();
	if (!$gameSystem._tools.list.contains($gameSystem._tools.selected)) {
		$gameSystem._tools.selected = -1; // unselect tool if player loses tool
	}
};

Galv.TOOLS.makeToolList = function() {
	$gameSystem._tools.list = [];
    var list = $gameParty.items();
	for (var id in list) {
		if (this.includes(list[id])) {
			$gameSystem._tools.list.push(list[id].id);
		}
	}
};

Galv.TOOLS.index = function() {
	return $gameSystem._tools.list.indexOf($gameSystem._tools.selected);
};

Galv.TOOLS.includes = function(item) {
	return DataManager.isItem(item) && item.meta.tool;
	return false;
};

Galv.TOOLS.shiftTool = function(dir) {
	if ($gameSystem._tools.list.length === 0) return;

	var index = Galv.TOOLS.index();
	var count = $gameSystem._tools.list.length;
	if (dir > 0) {
		// left
		index = index <= 0 ? count - 1 : index - 1;
	} else if (dir < 0) {
		// right
		index = index >= count - 1 ? 0 : index + 1;
	}
	$gameSystem._tools.selected = $gameSystem._tools.list[index];
};

Galv.TOOLS.equipTool = function(iId) {
	if ($gameSystem._tools.list.contains(iId)) $gameSystem._tools.selected = iId;
};

Galv.TOOLS.frontEvent = function(tag,value) {
	var direction = $gamePlayer.direction();
	var x1 = $gamePlayer.x;
	var y1 = $gamePlayer.y;
	var x2 = $gameMap.roundXWithDirection(x1, direction);
	var y2 = $gameMap.roundYWithDirection(y1, direction);
	return Galv.TOOLS.getEvent(x2,y2,tag,value);
};

Galv.TOOLS.underEvent = function(tag,value) {
	var direction = $gamePlayer.direction();
	var x1 = $gamePlayer.x;
	var y1 = $gamePlayer.y;
	return Galv.TOOLS.getEvent(x1,y1,tag,value);
};

Galv.TOOLS.getEvent = function(x,y,tag,value) {
	Galv.TOOLS.event = null;
	var tagId = 0;
	$gameMap.eventsXy(x, y).forEach(function(event) {
		var tId = event.event().meta[tag];
		if (!event._erased && !Galv.TOOLS.isToolBlocked(event) && (tId || !tag)) {
			if (!value || (value && value == tId)) {
				tagId = Number(tId);
				Galv.TOOLS.event = event;
			}
		}
	});
	return tagId;
};

Galv.TOOLS.isToolBlocked = function(event) {
	var blocked = false;
	if (event.page()) {
		var listCount = event.page().list.length;
		
		for (var i = 0; i < listCount; i++) {
			if (event.page().list[i].code === 108) {
				var tag = event.page().list[i].parameters[0].match(/<stopTool>/i);
				if (tag) {
					blocked = true;
					break;
				}
			}
		}
	}
	return blocked;
};


//-----------------------------------------------------------------------------
//  INPUT
//-----------------------------------------------------------------------------

// Make alt key work
Input.keyMapper[18] = 'alt';

if (Galv.TOOLS.overwriteDash) {
	Input.gamepadMapper[2] = Galv.TOOLS.btnTool; // change X button to use tools
	
	// Overwrite so cancel button is also dash button
	Game_Player.prototype.isDashButtonPressed = function() {
		var shift = Input.isPressed('shift') || Input.isPressed('cancel');
		if (ConfigManager.alwaysDash) {
			return !shift;
		} else {
			return shift;
		}
	};
};


//-----------------------------------------------------------------------------
//  SCENE BOOT
//-----------------------------------------------------------------------------

Galv.TOOLS.Scene_Boot_loadSystemImages = Scene_Boot.loadSystemImages;
Scene_Boot.loadSystemImages = function() {
	Galv.TOOLS.Scene_Boot_loadSystemImages.call(this);
	ImageManager.loadSystem(Galv.TOOLS.hudImg);
};


//-----------------------------------------------------------------------------
//  GAME PLAYER
//-----------------------------------------------------------------------------

Galv.TOOLS.Game_Player_moveByInput = Game_Player.prototype.moveByInput;
Game_Player.prototype.moveByInput = function() {
	if (this.canUseTool()) {
		if (Input.isTriggered(Galv.TOOLS.btnTool)) this.useTool();
		if (Input.isTriggered(Galv.TOOLS.btnLeft)) Galv.TOOLS.shiftTool(-1);
		if (Input.isTriggered(Galv.TOOLS.btnRight)) Galv.TOOLS.shiftTool(1);
	}
	Galv.TOOLS.Game_Player_moveByInput.call(this);
};

Game_Player.prototype.canUseTool = function() {
	return !$gameMap.isEventRunning() && !$gameSystem.toolBtnDisabled && this.isNormal() && this.canMove() && !this.isJumping();
};

Game_Player.prototype.useTool = function() {
	Galv.TOOLS.tempEvent = null;
	var toolId = $gameSystem._tools.selected;
	if (toolId <= 0) return;
	//Galv.TOOLS.eventFront(); // set front event
	//Galv.TOOLS.eventUnder(); // set under event
	var cId = $dataItems[toolId].meta.tool;
	if (cId) $gameTemp.reserveCommonEvent(cId);
};


//-----------------------------------------------------------------------------
//  GAME SYSTEM
//-----------------------------------------------------------------------------

Galv.TOOLS.Game_System_initialize = Game_System.prototype.initialize;
Game_System.prototype.initialize = function() {
	Galv.TOOLS.Game_System_initialize.call(this);
	this._tools = {selected:0,list:[]};
};


//-----------------------------------------------------------------------------
//  SCENE MAP
//-----------------------------------------------------------------------------

Galv.TOOLS.Scene_Map_start = Scene_Map.prototype.start;
Scene_Map.prototype.start = function() {
	Galv.TOOLS.Scene_Map_start.call(this);
	Galv.TOOLS.updateToolList();
};


//-----------------------------------------------------------------------------
//  GAME MAP
//-----------------------------------------------------------------------------

Galv.TOOLS.Game_Map_refresh = Game_Map.prototype.refresh;
Game_Map.prototype.refresh = function() {
	Galv.TOOLS.Game_Map_refresh.call(this);
	Galv.TOOLS.updateToolList();
};


//-----------------------------------------------------------------------------
//  SPRITESET MAP
//-----------------------------------------------------------------------------

Galv.TOOLS.Spriteset_Map_createLowerLayer = Spriteset_Map.prototype.createLowerLayer;
Spriteset_Map.prototype.createLowerLayer = function() {
	Galv.TOOLS.Spriteset_Map_createLowerLayer.call(this);
	this.createToolHud();
};

Spriteset_Map.prototype.createToolHud = function() {
	this._toolHud = new Sprite_ToolHud();
	this.addChild(this._toolHud);
};


})();



//-----------------------------------------------------------------------------
//  SPRITE TOOL HUD
//-----------------------------------------------------------------------------

function Sprite_ToolHud() {
    this.initialize.apply(this, arguments);
}

Sprite_ToolHud.prototype = Object.create(Sprite_Base.prototype);
Sprite_ToolHud.prototype.constructor = Sprite_ToolHud;

Sprite_ToolHud.prototype.initialize = function() {
    Sprite_Base.prototype.initialize.call(this);
    this.setBitmap();
	this.createIconSprite();
};

Sprite_ToolHud.prototype.setBitmap = function() {
	this.x = Galv.TOOLS.hudXY[0];
	this.y = Galv.TOOLS.hudXY[1];
	this.bitmap = ImageManager.loadSystem(Galv.TOOLS.hudImg);
};

Sprite_ToolHud.prototype.createIconSprite = function() {
	this._icon = new Sprite_ToolHudIcon();
	this.addChild(this._icon);
};

Sprite_ToolHud.prototype.update = function() {
    Sprite_Base.prototype.update.call(this);
	this.updateVisible();
};

Sprite_ToolHud.prototype.updateVisible = function() {
	this.opacity = $gameSystem.toolBtnDisabled ? 0 : 255;
};


//-----------------------------------------------------------------------------
// SpriteFishEquipIcon
//-----------------------------------------------------------------------------

function Sprite_ToolHudIcon() {
    this.initialize.apply(this, arguments);
}

Sprite_ToolHudIcon.prototype = Object.create(Sprite.prototype);
Sprite_ToolHudIcon.prototype.constructor = Sprite_ToolHudIcon;

Sprite_ToolHudIcon.prototype.initialize = function(type) {
    Sprite.prototype.initialize.call(this);
	this._iconIndex = 0;
	this._toolId = null;
	this.anchor.y = 0.5;
	this.anchor.x = 0.5;
	this.updateGraphic();
};

Sprite_ToolHudIcon.prototype.updateGraphic = function() {
	if (this._toolId != $gameSystem._tools.selected) {
		
		var item = $dataItems[$gameSystem._tools.selected];
		this._iconIndex = item ? item.iconIndex : 0;	
		var pw = Window_Base._iconWidth;
		var ph = Window_Base._iconHeight;
		
		if (this._iconIndex) {
			var sx = this._iconIndex % 16 * pw;
			var sy = Math.floor(this._iconIndex / 16) * ph;
			// only do it if change has happened.
			this.bitmap = new Bitmap(pw,ph);
			var bitmap = ImageManager.loadSystem('IconSet');
			this.bitmap.blt(bitmap, sx, sy, pw, ph, 0, 0);
			this.x = Galv.TOOLS.hudIconXY[0];
			this.y = Galv.TOOLS.hudIconXY[1];
			this.scale.x = 2;
			this.scale.y = 2;
			this._toolId = $gameSystem._tools.selected;
		} else {
			this.bitmap = new Bitmap(pw,ph);
		}
	}
};

Sprite_ToolHudIcon.prototype.update = function() {
    Sprite.prototype.update.call(this);
	this.updateGraphic();
	this.updateScale();
};

Sprite_ToolHudIcon.prototype.updateScale = function() {
	if (this.scale.x > 1) {
		this.scale.x -= 0.1;
		this.scale.y -= 0.1;
	}
};