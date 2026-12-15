//=============================================================================
// Drill_JumpSpeed.js
//=============================================================================

/*:
 * @plugindesc [v1.0]        物体 - 跳跃速度
 * @author Drill_up，うぇるとる
 * 
 * 
 * @help  
 * =============================================================================
 * +++ Drill_Jump +++
 * 作者：Drill_up
 * 如果你有兴趣，也可以来看看我的mog中文全翻译插件哦ヽ(*。>Д<)o゜
 * https://rpg.blue/thread-409713-1-1.html
 * =============================================================================
 * 你可以单独控制事件或者玩家跳跃时的高度、速度、时间。
 *
 * -----------------------------------------------------------------------------
 * ----使用说明
 * 1.速度和时间只能指定一个，分别对应不同的插件指令与注释。
 * 2.开超慢速度时，你会发现跳跃的行走图是一直走动的，你可以通过设置
 * MOG_CharPoses角色姿势的跳跃行走图，使其看起来"飘动"，而不是"走动"。
 *
 * -----------------------------------------------------------------------------
 * ----激活条件
 * 在控制了跳跃的事件，在事件注释中，必须含有下面的关键字设置：
 * （注意：冒号两边都有一个空格。）
 *
 * jump_speed_ht : A : B
 * jump_speed_hs : A : C
 *
 * 参数A：跳跃高度
 *        跳跃的距离对于高度有较大影响。
 *        正数表示在距离影响的基础上增加高度，负数表示减去。
 * 参数B：跳跃时间
 *        指定跳跃到目的地消耗的时间。单位帧。（1秒60帧）
 * 参数C：跳跃速度
 *        指定跳跃的速度。
 *
 * 示例：
 * jump_speed_ht : 0 : 60
 * （指定事件的任何跳跃，高度默认，跳跃只用1秒的时间）
 * jump_speed_hs : 0 : 1.5
 * （指定事件的任何跳跃，高度默认，跳跃的速度为1.5）
 * 
 * -----------------------------------------------------------------------------
 * ----可选设定
 * 你可以通过插件指令设置事件的跳跃能力。（切换地图后失效）
 * （注意：冒号两边都有一个空格。）
 *
 * 插件指令（高度+时间）：jump_speed_ht D A B
 * 插件指令（高度+速度）：jump_speed_hs D A C
 * 插件指令（角色）：     jump_speed_actor_ht A B
 * 插件指令（角色）：     jump_speed_actor_hs A C
 *
 * 参数D：事件的ID
 *        控制指定的事件的跳跃速度。
 *
 * 示例：
 * jump_speed_ht 1 0 60
 * （id为1的事件，高度默认，跳跃只用1秒的时间）
 * jump_speed_actor_hs 0 1.5
 * （玩家的跳跃，高度默认，速度为1.5）
 * jump_speed_actor_hs 1 1
 * （玩家的跳跃，高度+1，速度默认）
 */
 
//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<
//		临时全局变量	DrillUp.xxx
//		临时局部变量	this._drill_xxx（Game_Event中存储，Game_CharacterBase判断使用）
//		存储数据变量	无
//		全局存储变量	无
//		覆盖重写方法	Game_CharacterBase.prototype.updateJump（半重写）
//						Game_CharacterBase.prototype.jump（半重写）
//
//插件记录：
//		【该插件只对跳跃能力jump_enable作局部，其它变量混用】
//
 
//=============================================================================
// ** 变量获取
//=============================================================================
　　var Imported = Imported || {};
　　Imported.Drill_JumpSpeed = true;
　　var DrillUp = DrillUp || {}; 

    DrillUp.parameters = PluginManager.parameters('Drill_JumpSpeed');

//=============================================================================
// ** 插件指令
//=============================================================================
var _drill_drill_jumpSpeed_pluginCommand = Game_Interpreter.prototype.pluginCommand;
Game_Interpreter.prototype.pluginCommand = function(command, args) {
	_drill_drill_jumpSpeed_pluginCommand.call(this,command, args);
    this.drill_editJumpSpeed(command, args);
};
Game_Interpreter.prototype.drill_editJumpSpeed = function(command, args) {
	var event_id = -1;	
	if (command === "jump_speed_ht")  {
		event_id = Number(args[0]);
		var h = Number(args[1]);
		var t = Number(args[2]);
		var s = null;
	};
	if (command === "jump_speed_hs")  {
		event_id = Number(args[0]);
		var h = Number(args[1]);
		var t = null;
		var s = Number(args[2]);
	};
	if (event_id > 0) {
		$gameMap.events().forEach(function(event) {
		if (event.eventId() === event_id) {
			event._drill_jumpTime = t;
			event._drill_jumpSpeed = s;
			event._drill_jumpHeight = h;
		};
		}, this);	
	};
	if (command === "jump_speed_actor_ht")  {
		var h = Number(args[0]);
		var t = Number(args[1]);
		var s = null;
		$gamePlayer._drill_jumpTime = t;
		$gamePlayer._drill_jumpSpeed = s;
		$gamePlayer._drill_jumpHeight = h;
		for (var i = 0; i < $gamePlayer.followers()._data.length; i++) {
			var follower = $gamePlayer.followers()._data[i];
			follower._drill_jumpTime = t;
			follower._drill_jumpSpeed = s;
			follower._drill_jumpHeight = h;
		};	
	};
	if (command === "jump_speed_actor_hs")  {
		var h = Number(args[0]);
		var t = null;
		var s = Number(args[1]);
		$gamePlayer._drill_jumpTime = t;
		$gamePlayer._drill_jumpSpeed = s;
		$gamePlayer._drill_jumpHeight = h;
		for (var i = 0; i < $gamePlayer.followers()._data.length; i++) {
			var follower = $gamePlayer.followers()._data[i];
			follower._drill_jumpTime = t;
			follower._drill_jumpSpeed = s;
			follower._drill_jumpHeight = h;
		};	
	};
	
}

//=============================================================================
// ** Game_Event 获取注释
//=============================================================================
var _drill_event_setupPage = Game_Event.prototype.setupPage;
Game_Event.prototype.setupPage = function() {
	_drill_event_setupPage.call(this);
    this.drill_setJumpSpeed();
};
Game_Event.prototype.drill_setJumpSpeed = function() {
	this._drill_jumpTime = null;
	this._drill_jumpSpeed = null;
	this._drill_jumpHeight = 0;
	if (!this._erased && this.page()) {this.list().forEach(function(l) {
		if (l.code === 108) {
			var args = l.parameters[0].split(': ');
			if (args[0].toLowerCase() == "jump_speed_ht "){
				this._drill_jumpHeight = Number(args[1]);
				this._drill_jumpTime = Number(args[2]);
			};  
			if (args[0].toLowerCase() == "jump_speed_hs "){
				this._drill_jumpHeight = Number(args[1]);
				this._drill_jumpSpeed = Number(args[2]);
			};  
		};
	}, this);};
};

//=============================================================================
// ** Game_CharacterBase 跳跃设置
//=============================================================================
var _drill_jumpSpeed_updateJump = Game_CharacterBase.prototype.updateJump;
Game_CharacterBase.prototype.updateJump = function() {
	if( this._drill_jumpTime != null || this._drill_jumpSpeed != null ){
		if( this._drill_jumpTime != null ){
			this._drill_jumpSpeed = this._jumpPeak * 2 / this._drill_jumpTime;
		}
		this._jumpCount -= this._drill_jumpSpeed;
		this._ox = this._realX;
		this._oy = this._realY;
		this._realX = (this._ox * this._jumpCount + this._x) / (this._jumpCount + 1.0);
		this._realY = (this._oy * this._jumpCount + this._y) / (this._jumpCount + 1.0);
		this._realX = (this._realX - this._ox) * this._drill_jumpSpeed + this._ox;
		this._realY = (this._realY - this._oy) * this._drill_jumpSpeed + this._oy;
		this.refreshBushDepth();
		if (this._jumpCount === 0) {
			this._realX = this._x = $gameMap.roundX(this._x);
			this._realY = this._y = $gameMap.roundY(this._y);
		}
	}else{
		_drill_jumpSpeed_updateJump.call(this);
	}
};

var _drill_jumpSpeed_jump = Game_CharacterBase.prototype.jump;
Game_CharacterBase.prototype.jump = function(xPlus, yPlus) {
	if( this._drill_jumpHeight != null ){
		if (Math.abs(xPlus) > Math.abs(yPlus)) {
			if (xPlus !== 0) {
				this.setDirection(xPlus < 0 ? 4 : 6);
			}
		} else {
			if (yPlus !== 0) {
				this.setDirection(yPlus < 0 ? 8 : 2);
			}
		}
		this._x += xPlus;
		this._y += yPlus;
		var distance = Math.round(Math.sqrt(xPlus * xPlus + yPlus * yPlus));
		this._jumpPeak = 10 + distance - this._moveSpeed + this._drill_jumpHeight;
		this._jumpCount = this._jumpPeak * 2;
		this.resetStopCount();
		this.straighten();
	}else{
		_drill_jumpSpeed_jump.call(this,xPlus, yPlus);
	}
};


