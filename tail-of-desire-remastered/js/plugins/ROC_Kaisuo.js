//===========================================================================
// ROC_KaiSuo.js                     
//===========================================================================

/*:
*@plugindesc 开锁小游戏
*@author RocFly 2020/05/27 ver 0.1
*
*@help
* 使用说明：
* 	装上插件后，首先在插件参数中设置一下检测锁是否成功开启
* 	的开关ID，开始开锁后，如果成功，则此开关为ON状态，否则
* 	此开关为OFF状态。可以在分歧条件中用此开关来判定。
* 	
* 	在游戏中，使用插件指令启动开锁小游戏：
*
* 	插件指令：  开锁游戏 A B [C]
* 	参数说明： 
* 		A ：锁中指针需要击中的目标点数量
* 		B ：指针的转动速度，1-10，数字越大，转动速度越快
*      [C]：可选项，设置开锁时间，单位为秒。如果这个时间不足
*      		以转完一圈，会自动改为转完一圈所需的时间。
*      		也可以不设置，默认为目标点数量-1 × 每圈所需时间;
* 		
*   例：   	开锁游戏 5 1
*   
*   则此锁的目标点有5个，随机分布，转动速度为1
*	目标点数量越多，转动速度越快，则难度就越大。
*   
* -----------------------------------------------------------------
* @param openSwitch
* @text 检测开关
* @desc 设置一个开关的ID，用此开关来检测开锁是否成功
* @type Number
* @default 1
* 
*/

"use strict";

var $gameKaisuo = {};

var ROC = ROC || {};

ROC.kaisuo = {}
ROC.kaisuo.config = PluginManager.parameters('ROC_KaiSuo') || {};
$gameKaisuo.openSwitch = eval(ROC.kaisuo.config.openSwitch) || 1;

/////////////////////////////////////////////////////////////////////////////////////////////////////////
///              Plugin Command
/////////////////////////////////////////////////////////////////////////////////////////////////////////

ROC.kaisuo._Game_Interpreter_pluginCommand = Game_Interpreter.prototype.pluginCommand;
Game_Interpreter.prototype.pluginCommand = function(command, args) {
    ROC.kaisuo._Game_Interpreter_pluginCommand.call(this, command, args);
    if (command === '开锁游戏') {
        var level = eval(args[0]);
        var speed = eval(args[1]);
        var time = eval(args[2]);
        level = level.clamp(2,12);
        speed = speed.clamp(1,10) /100;
        var minTime = 360/57.3/speed
        $gameKaisuo.level = level;
        $gameKaisuo.time = time ? Math.max(time * 60,minTime) : (level-1) * 360/57.3/speed;
        $gameKaisuo.speed = speed;
       	SceneManager.push(Scene_Kaisuo)
    }
}

///////////////////////////////////////////////
///              Scene_Kaisuo				///
///////////////////////////////////////////////

function Scene_Kaisuo(){
	this.initialize.apply(this,arguments);
}

Scene_Kaisuo.prototype = Object.create(Scene_Base.prototype);
Scene_Kaisuo.prototype.constructor = Scene_Kaisuo;

Scene_Kaisuo.prototype.initialize = function(){
	Scene_Base.prototype.initialize.call(this);

}

Scene_Kaisuo.prototype.create = function() {
    Scene_Base.prototype.create.call(this);
    this.createBackground();
    this.createWindowLayer();
    this.createAllWindows();
};

Scene_Kaisuo.prototype.start = function() {
    Scene_Base.prototype.start.call(this);
    this._kaisuoWindow.activate();
};

Scene_Kaisuo.prototype.createBackground = function() {
	var background = ROC.kaisuo.config.backgroundImage;
	if (background){
	    this._backSprite = new Sprite(ImageManager.loadPicture(background));
	    this.addChild(this._backSprite);
	}else{
		Scene_MenuBase.prototype.createBackground.call(this);
	}
};


Scene_Kaisuo.prototype.createAllWindows = function() {
	this._kaisuoWindow = new Window_Kaisuo();
	this._kaisuoWindow.setHandler('cancel',this.popScene.bind(this))
	this.addWindow(this._kaisuoWindow);
};

/////////////////////////////////////////////////
///              Oven_ItemWindow			  ///
/////////////////////////////////////////////////

function Window_Kaisuo() {
    this.initialize.apply(this, arguments);
}

Window_Kaisuo.prototype = Object.create(Window_Selectable.prototype);
Window_Kaisuo.prototype.constructor = Oven_ItemWindow;

Window_Kaisuo.prototype.initialize = function(x,y) {
	var w = 600;
	var h = 650;
	var y = (Graphics.boxHeight - h) /2;
	var x = (Graphics.boxWidth - w) /2;
	Window_Selectable.prototype.initialize.call(this,x,y,w,h);
	this._level = $gameKaisuo.level;
	this._speed = $gameKaisuo.speed;
	this._time = $gameKaisuo.time;
	this._switch = $gameKaisuo.openSwitch;
	console.log('开关ID：',this._switch)
	if (this._switch){
		$gameSwitches.setValue(this._switch,false)
	}
	this._currentTime = 0;
	this._openKeys = 0;
	this.needUpdate = true;
	this.addSprites();
	this.drawBar();
}

Window_Kaisuo.prototype.drawBar = function() {
	var w = this.width - this._padding*2 - 40;
	var h = 20;
	var x = 20;
	var y = this.height - h - this.padding*3;
	this.contents.fillRect(x,y,w,h,'#983636')
	var t = (this._currentTime / this._time) * w
	this.contents.fillRect(x,y,t,h,'#381818')
}

Window_Kaisuo.prototype.addSprites = function() {
	this._lockSprite = new Sprite(ImageManager.loadSystem('lock'));
	this._lockSprite.x = (this.width - 550)/2;
	this._lockSprite.y = (this.height-50 - 550)/2;
	this.addChild(this._lockSprite)

	this._lockCursor = new Sprite(ImageManager.loadSystem('lockCursor'))
	this._lockTraget = [];

	for (var i = 0;i < this._level; i++){
		this._lockTraget[i] = new Sprite(ImageManager.loadSystem('lockTraget'))
		this._lockTraget[i].anchor = {x:0.5,y:1}
		this._lockTraget[i].x = (this.width)/2;
		this._lockTraget[i].y = (this.height-50)/2;
		var r,k;
		while(true){
			r = Math.floor(Math.random()*360) / 57.3;
			k = 0;
			for (var j = 0;j < i;j++){
				if (Math.abs(r - this._lockTraget[j].rotation) < 0.5){
					k++;
				}
			}
			if (k == 0){
				break;
			}
		}
		this._lockTraget[i].rotation = r;
		this.addChild(this._lockTraget[i])
	}

	this._lockCursor.anchor = {x:0.5,y:1}
	this._lockCursor.x = (this.width)/2;
	this._lockCursor.y = (this.height-50)/2;
	this.addChild(this._lockCursor)
}

Window_Kaisuo.prototype.update = function() {
	Window_Selectable.prototype.update.call(this);
	if (!this.needUpdate) return;
	if (this._currentTime < this._time){
		this._lockCursor.rotation += this._speed;
		if (this._lockCursor.rotation >= 360/57.3){
			this._lockCursor.rotation= 0;
		}
		this._currentTime++;
		this.drawBar();
	}else{
		this.needUpdate = false;
		this.timeOut();
	}
	if (this._lockTraget.length < 1){
		this.needUpdate = false;
		this.playOkSound();
		setTimeout(()=>{this.lockSuccess();},500)
	}
}

Window_Kaisuo.prototype.timeOut = function() {
	if (this._openKeys < this._level){
		this.lockFail();
	}else{
		this.lockSuccess()
	}
}

Window_Kaisuo.prototype.lockSuccess = function() {
	if (this._switch){
		$gameSwitches.setValue(this._switch,true)
	}
	this.callCancelHandler();
}

Window_Kaisuo.prototype.lockFail = function() {
	this.playBuzzerSound();
	this.callCancelHandler();
}

Window_Kaisuo.prototype.isOkEnabled = function() {
    return true;
};
Window_Kaisuo.prototype.onTouch = function(triggered) {
    if (triggered && this.isTouchOkEnabled()) {
        this.processOk();
    }
};
Window_Kaisuo.prototype.processOk = function() {
	var r = this._lockCursor.rotation;
	var hit = 0;
	for (var i =0;i < this._lockTraget.length; i++){
		if (Math.abs(r - this._lockTraget[i].rotation) < 0.23){
			hit ++;
			this.killTraget(i);
			i = this._lockTraget.length;
		}
	}
	if (hit<1){
		this.lockFail();
	}
};

Window_Kaisuo.prototype.killTraget = function(i) {
	this.playCursor();
	var j = this._openKeys;
	this._openKeys++;
	var t = this._lockTraget[i];
	t.anchor = {x:0,y:0};
	t.x = this._padding + j*t.width + 5;

	t.y = this.height - 32 - this._padding * 4;
	t.rotation = 0;
	this._lockTraget.splice(i,1)
}

Window_Kaisuo.prototype.playCursor = function(i) {
	SoundManager.playCursor();
}
