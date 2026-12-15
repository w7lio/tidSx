//=============================================================================
// HideMessage.js
// ----------------------------------------------------------------------------
// 使用条款：本插件属于定制插件，可用于游戏制作和游戏发布，但禁止二次销售本插件
//=============================================================================

/*:
 * @plugindesc 信息窗口增加隐藏选项
 * @author Rocfly
 * @help 给游戏的文本对话框增加一个“隐藏/显示对话框“功能。
 *
* @param ButtonImage
* @text 按钮图像文件：
* @require 1
* @dir img/system/
* @type file
* @desc 设置按钮的图像文件。这个图像文件需要横向排列4帧，其中1、2是隐藏按钮3、4是显示按钮
* 
* @param OffsetX
* @text 按钮x坐标偏移量：
* @type text
* @desc 设置按钮的x坐标偏移量，可以是负数
* @default 0
* 
* @param OffsetY
* @text 按钮x坐标偏移量：
* @type text
* @desc 设置按钮的y坐标偏移量，可以是负数
* @default 0
*/


function MovieManager() {
    throw new Error('This is a static class');
}

(function() {

var Roc_config = Roc_config || {};
Roc_config.config = PluginManager.parameters('HideMessage');
Roc_config.config.btnImage = Roc_config.config['ButtonImage'] || null;
Roc_config.config.offsetX = parseInt(Roc_config.config['OffsetX']) || 0;
Roc_config.config.offsetY = parseInt(Roc_config.config['OffsetY'] )|| 0;

if (Roc_config.config.btnImage){
	var btnBitmap =  ImageManager.loadSystem(Roc_config.config.btnImage);
}else{
	var btnBitmap = new Bitmap();
}
/* 创建子窗口 */

var _old_Window_Message_createSubWindows = Window_Message.prototype.createSubWindows;
Window_Message.prototype.createSubWindows = function() {
	_old_Window_Message_createSubWindows.apply(this,arguments);
	var scene = SceneManager._scene;
	this._hideButton = new Button_HideMsg(this);
	this._hideButton.x = 0;
	this._hideButton.y = 0;
	this._hideButton.loadBitmap(btnBitmap);
    SceneManager._scene.addChild(this._hideButton);	
};


/* 是否触发 */
Window_Message.prototype.isTriggered = function() {
	if (!this.visible) return false;
    return (Input.isRepeated('ok') || Input.isRepeated('cancel') ||
            (TouchInput.isRepeated() && !this.isTouchedInButton()));
};

Window_Message.prototype.isTouchedInButton = function() {
	if (!this.visible) return true;
    var x = TouchInput.x;
    var y = TouchInput.y;
    var btn = this._hideButton;
    if (btn.visible){
    	return x >= btn.x && y >= btn.y && x < btn.width+btn.x && y < btn.height+btn.y;
    }
    return false;
};


/* 更新位置 */
var _Roc_old_WindowMessage_updatePlacement = Window_Message.prototype.updatePlacement;
Window_Message.prototype.updatePlacement = function() {
	_Roc_old_WindowMessage_updatePlacement.call(this);
};

/////////////////////////////////////////////////////////////////////////////////////


function Button_HideMsg() {
    this.initialize.apply(this, arguments);
}
Button_HideMsg.prototype = Object.create(Sprite_Button.prototype);
Button_HideMsg.prototype.constructor = Button_HideMsg;

Button_HideMsg.prototype.initialize = function(msgWindow) {
    Sprite_Button.prototype.initialize.call(this);
    this._oldWindowLayerX = 0;
    this._msgWindow = msgWindow;
    this.setClickHandler(this.onClick);
};

Button_HideMsg.prototype.update = function(msgWindow) {
    Sprite_Button.prototype.update.call(this);
    this.visible = (this._msgWindow.openness>=255);
	var y = this._msgWindow.y - this.height;
	var fixy = 0;
	if (Yanfly){
		if (Yanfly.nameWindow){
			if (Yanfly.nameWindow.openness>=255) fixy = Yanfly.nameWindow.height;
		}
	}
	var offsetY = Roc_config.config.offsetY;
	if (y<0){
		y = this._msgWindow.height;
		if (offsetY<0){
			offsetY = Math.abs(offsetY);
		}else{
			offsetY = 0-offsetY;
		}
	}else{
		fixy= 0 - fixy;
	}
	this.y = y + fixy + offsetY;
	this.x = this._msgWindow.x +Roc_config.config.offsetX;
};

Button_HideMsg.prototype.loadBitmap = function(bitmap) {
    this.bitmap = bitmap
    var w = bitmap.width / 4;
    var h = bitmap.height
    this.setColdFrame(0,0,w,h);
    this.setHotFrame(w,0,w,h);
};

Button_HideMsg.prototype.onClick = function() {
	if (!this.visible) return;
	this._msgWindow.visible = !this._msgWindow.visible;
	if (Yanfly){
		if (Yanfly.nameWindow){
			if (this._msgWindow.visible){
				if (Yanfly.nameWindow.openness>0){
					Yanfly.nameWindow.visible = this._msgWindow.visible;
				}
			}else{
					Yanfly.nameWindow.visible = this._msgWindow.visible;
			}
		}
	
	}
	if (SceneManager._scene._windowLayer){
		SceneManager._scene._windowLayer.visible = this._msgWindow.visible; 
		if (this._msgWindow.visible){
			SceneManager._scene._windowLayer.x = this._oldWindowLayerX
		}else{
			this._oldWindowLayerX = SceneManager._scene._windowLayer.x
			SceneManager._scene._windowLayer.x = Graphics.boxWidth + 10;
		}
	}
    var w = this._bitmap.width / 4;
    var h = this._bitmap.height
	if (this._msgWindow.visible){
	    this.setColdFrame(0,0,w,h);
	    this.setHotFrame(w,0,w,h);
	}else{
	    this.setColdFrame(w*2,0,w,h);
	    this.setHotFrame(w*3,0,w,h);
	}
};


}())


