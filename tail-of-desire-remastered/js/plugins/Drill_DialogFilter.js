//=============================================================================
// Drill_DialogFilter.js
//=============================================================================

/*:
 * @plugindesc [v1.0]        对话框 - 滤镜效果
 * @author Drill_up
 *
 *
 * @help  
 * =============================================================================
 * +++ Drill_DialogFilter +++
 * 作者：Drill_up
 * 如果你有兴趣，也可以来看看我的mog中文全翻译插件哦ヽ(*。>Д<)o゜
 * https://rpg.blue/thread-409713-1-1.html
 * =============================================================================
 * 使得你可以给对话框添加滤镜效果。
 * 想要更多了解滤镜，可以去看看"关于滤镜效果.docx"。
 * 
 * -----------------------------------------------------------------------------
 * ----插件扩展
 * 该插件可以单独使用，如果与下列插件一起使用，效果会更好。
 * 作用于：
 *   - YEP_MessageCore 对话框-消息核心
 *     使得YEP消息核心中的 姓名框 也能产生滤镜效果。
 *
 * -----------------------------------------------------------------------------
 * ----设定注意事项
 * 1.插件的作用域：战斗界面、地图界面。
 *   作用于所有出现的对话框。
 * 2.纯色滤镜、着色滤镜、模糊滤镜、噪点滤镜 相互独立，且效果可以相互叠加。
 *   添加滤镜的先后顺序不同，能产生不同的叠加效果。
 * 3.波动纯色滤镜 与 纯色滤镜 是同一个滤镜，只是变化方式不同。
 *   二者设置会相互覆盖。
 * 4.滤镜效果作用到对话框的内容，并且包括头像。
 * 
 * -----------------------------------------------------------------------------
 * ----激活条件
 * 你需要通过插件指令设置滤镜：
 * （注意，冒号左右两边有空格）
 * 
 * 插件指令：>对话框滤镜 : 全部 : 纯色滤镜 : 纯黑 : 155 : 60
 * 插件指令：>对话框滤镜 : 只对话框 : 纯色滤镜 : 纯黑 : 155 : 60
 * 插件指令：>对话框滤镜 : 只选择框 : 纯色滤镜 : 纯黑 : 155 : 60
 * 插件指令：>对话框滤镜 : 只姓名框 : 纯色滤镜 : 纯黑 : 155 : 60
 *
 * 插件指令：>对话框滤镜 : 全部 : 纯色滤镜 : 纯黑 : 155 : 60
 * 插件指令：>对话框滤镜 : 全部 : 纯色滤镜 : 纯蓝 : 155 : 60
 * 插件指令：>对话框滤镜 : 全部 : 纯色滤镜 : 纯绿 : 155 : 60
 * 插件指令：>对话框滤镜 : 全部 : 纯色滤镜 : 纯红 : 155 : 60
 * 插件指令：>对话框滤镜 : 全部 : 纯色滤镜 : 黄色 : 155 : 60
 * 插件指令：>对话框滤镜 : 全部 : 纯色滤镜 : 紫色 : 155 : 60
 * 插件指令：>对话框滤镜 : 全部 : 纯色滤镜 : 青色 : 155 : 60
 * 
 * 插件指令：>对话框滤镜 : 全部 : 着色滤镜 : 黑白 : 255 : 60
 * 插件指令：>对话框滤镜 : 全部 : 着色滤镜 : 反色 : 255 : 60
 * 插件指令：>对话框滤镜 : 全部 : 着色滤镜 : 鲜艳 : 255 : 60
 * 插件指令：>对话框滤镜 : 全部 : 着色滤镜 : 漂白 : 255 : 60
 * 插件指令：>对话框滤镜 : 全部 : 着色滤镜 : 饱和度降低 : 255 : 60
 * 插件指令：>对话框滤镜 : 全部 : 着色滤镜 : 古墨水画色 : 255 : 60
 * 插件指令：>对话框滤镜 : 全部 : 着色滤镜 : 古铜色 : 255 : 60
 * 插件指令：>对话框滤镜 : 全部 : 着色滤镜 : 宝丽来相机色 : 255 : 60
 * 插件指令：>对话框滤镜 : 全部 : 着色滤镜 : 红绿蓝翻转 : 255 : 60
 * 插件指令：>对话框滤镜 : 全部 : 着色滤镜 : 夜色 : 255 : 60
 * 插件指令：>对话框滤镜 : 全部 : 着色滤镜 : 致幻色 : 255 : 60
 * 
 * 插件指令：>对话框滤镜 : 全部 : 模糊滤镜 : 255 : 60
 * 插件指令：>对话框滤镜 : 全部 : 噪点滤镜 : 155 : 60
 * 
 * 1.对话框有几个部分，分别为对话框，选择框。
 *   姓名框需要 YEP消息核心 插件的支持。
 * 2.滤镜后面的两个参数表示：目标程度，变化时长。
 * 3.目标程度范围为0-255。255的程度最强烈。
 *   比如，纯蓝滤镜的255表示敌人图像完全过滤为蓝色。
 * 
 * -----------------------------------------------------------------------------
 * ----高级设置 - 波动滤镜
 * 上述所有滤镜，都是线性滤镜，即变色后，一直保持状态。
 * 而波动滤镜的程度是依据正弦公式变化，时隐时现。
 * 
 * 插件指令：>对话框滤镜 : 全部 : 波动纯色滤镜 : 纯黑 : 155 : 60
 * 插件指令：>对话框滤镜 : 全部 : 波动着色滤镜 : 鲜艳 : 255 : 60
 * 插件指令：>对话框滤镜 : 全部 : 波动模糊滤镜 : 255 : 60
 * 插件指令：>对话框滤镜 : 全部 : 波动噪点滤镜 : 155 : 60
 * 
 * 1.只要在滤镜类型前加"波动"二字即可。
 *   注意，后面两个参数表示为：程度0-255、周期（波动一次所需时间，单位帧） 
 * 2.波动滤镜为瞬间变化。
 * 
 * -----------------------------------------------------------------------------
 * ----更新日志
 * [v1.0]
 * 完成插件ヽ(*。>Д<)o゜
 *
 */
 
//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<
//		插件简称		DFi（Dialog_Filter）
//		临时全局变量	DrillUp.g_DFi_xxx
//		临时局部变量	无
//		存储数据变量	无
//		全局存储变量	无
//		覆盖重写方法	无
//
//插件记录：
//		★大体框架与功能如下：
//			对话框-滤镜效果：
//				->窗口的滤镜
//				->选项、子窗口的滤镜
//				->消息核心的姓名框滤镜
//				->（滤镜核）优化，滤镜/滤镜板用到的时候才new
//
//		★必要注意事项：
//			1.滤镜核详细内容，去见Drill_EnemyFilter。
//
//		★其它说明细节：
//			1.考虑到窗口问题，这里找到了bitmap比较完美复制的方法。
//				
//		★存在的问题：
//			暂无
 
//=============================================================================
// ** 变量获取
//=============================================================================
　　var Imported = Imported || {};
　　Imported.Drill_DialogFilter = true;
　　var DrillUp = DrillUp || {}; 
    DrillUp.parameters = PluginManager.parameters('Drill_DialogFilter');
	
//=============================================================================
// * 插件指令
//=============================================================================
var _drill_DFi_pluginCommand = Game_Interpreter.prototype.pluginCommand;
Game_Interpreter.prototype.pluginCommand = function(command, args) {
	_drill_DFi_pluginCommand.call(this, command, args);
	if (command === '>对话框滤镜') {	//>对话框滤镜 : 全部 : 纯色滤镜 : 纯黑 : 155 : 60
		if(args.length == 8 || args.length == 10){
			var target = String(args[1]);
			var type = String(args[3]);
			var temp1 = String(args[5]);
			var temp2 = Number(args[7]);
			if(args[9] != undefined){ var temp3 = Number(args[9]); }
			
			var tar_s = [];
			if(target == "全部"){
				tar_s.push($gameSystem._drill_DFi.t);
				tar_s.push($gameSystem._drill_DFi.c);
				tar_s.push($gameSystem._drill_DFi.n);
			}
			if(target == "只对话框"){
				tar_s.push($gameSystem._drill_DFi.t);
			}
			if(target == "只选择框"){
				tar_s.push($gameSystem._drill_DFi.c);
			}
			if(target == "只姓名框"){
				tar_s.push($gameSystem._drill_DFi.n);
			}
			for(var j=0; j<tar_s.length; j++){
				if( type == "纯色滤镜" ){
					tar_s[j].setPureLinear = [temp1,temp2,temp3];
				}
				if( type == "着色滤镜" ){
					tar_s[j].setColorLinear = [temp1,temp2,temp3];
				}
				if( type == "模糊滤镜" ){
					tar_s[j].setBlurLinear = [Number(temp1),temp2];
				}
				if( type == "噪点滤镜" ){
					tar_s[j].setNoiseLinear = [Number(temp1),temp2];
				}
				if( type == "波动纯色滤镜" ){
					tar_s[j].setPureWave = [temp1,temp2,temp3];
				}
				if( type == "波动着色滤镜" ){
					tar_s[j].setColorWave = [temp1,temp2,temp3];
				}
				if( type == "波动模糊滤镜" ){
					tar_s[j].setBlurWave = [Number(temp1),temp2];
				}
				if( type == "波动噪点滤镜" ){
					tar_s[j].setNoiseWave = [Number(temp1),temp2];
				}
			}
		}
	}
}
	
//=============================================================================
// ** 存储变量初始化
//=============================================================================
var _drill_DFi_sys_initialize = Game_System.prototype.initialize;
Game_System.prototype.initialize = function() {
    _drill_DFi_sys_initialize.call(this);
	this._drill_DFi = {};
	this._drill_DFi.t = {};
	this._drill_DFi.t.setPureLinear = [0,0,0];	//临时赋值用的数组
	this._drill_DFi.t.setColorLinear = [0,0,0];
	this._drill_DFi.t.setBlurLinear = [0,0];
	this._drill_DFi.t.setNoiseLinear = [0,0];
	this._drill_DFi.t.setPureWave = [0,0,0];
	this._drill_DFi.t.setColorWave = [0,0,0];
	this._drill_DFi.t.setBlurWave = [0,0];
	this._drill_DFi.t.setNoiseWave = [0,0];
	this._drill_DFi.c = {};
	this._drill_DFi.c.setPureLinear = [0,0,0];
	this._drill_DFi.c.setColorLinear = [0,0,0];
	this._drill_DFi.c.setBlurLinear = [0,0];
	this._drill_DFi.c.setNoiseLinear = [0,0];
	this._drill_DFi.c.setPureWave = [0,0,0];
	this._drill_DFi.c.setColorWave = [0,0,0];
	this._drill_DFi.c.setBlurWave = [0,0];
	this._drill_DFi.c.setNoiseWave = [0,0];
	this._drill_DFi.n = {};
	this._drill_DFi.n.setPureLinear = [0,0,0];
	this._drill_DFi.n.setColorLinear = [0,0,0];
	this._drill_DFi.n.setBlurLinear = [0,0];
	this._drill_DFi.n.setNoiseLinear = [0,0];
	this._drill_DFi.n.setPureWave = [0,0,0];
	this._drill_DFi.n.setColorWave = [0,0,0];
	this._drill_DFi.n.setBlurWave = [0,0];
	this._drill_DFi.n.setNoiseWave = [0,0];
}

//=============================================================================
// ** 地图界面
//=============================================================================
//==============================
// * 初始化
//==============================
var _drill_DFi_map_window = Scene_Map.prototype.createMessageWindow;
Scene_Map.prototype.createMessageWindow = function() {
	_drill_DFi_map_window.call(this);
	
	//._goldWindow		消息金钱框
	//._choiceWindow	选择框
	//._numberWindow	数字输入框
	//._itemWindow		物品输入框
	
	var t_sprite = this._messageWindow._windowContentsSprite;	//对话框
	Drill_Filter_Decorator.setupInstance( t_sprite );
	var c_sprite = this._messageWindow._choiceWindow._windowContentsSprite;	//选择框
	Drill_Filter_Decorator.setupInstance( c_sprite );
	if( this._messageWindow._nameWindow ){
		var n_sprite = this._messageWindow._nameWindow._windowContentsSprite;	//YEP姓名框
		Drill_Filter_Decorator.setupInstance( n_sprite );
	}
	
	//t_sprite.drill_Filter_setNoiseWave_ONCE(220,60);
	//t_sprite.drill_Filter_setPureWave_ONCE("纯红",220,50);
	//c_sprite.drill_Filter_setNoiseWave_ONCE(220,50);

};

//==============================
// * 帧刷新
//==============================
var _drill_DFi_map_update = Scene_Map.prototype.update;
Scene_Map.prototype.update = function() {
	_drill_DFi_map_update.call(this);
	this.drill_DFi_updateMessageContentsSprite();
	this.drill_DFi_updateMessageChoiceSprite();
	this.drill_DFi_updateMessageNameSprite();
}
//==============================
// * 帧刷新 - 对话框
//==============================
Scene_Map.prototype.drill_DFi_updateMessageContentsSprite = function() {
	if( this._messageWindow && this._messageWindow._windowContentsSprite ){
		var datafrom = $gameSystem._drill_DFi.t;
		var window_sprite = this._messageWindow._windowContentsSprite;
		
		var data;
		data = datafrom.setPureLinear;
		window_sprite.drill_Filter_setPureLinear_ONCE(data[0],data[1],data[2]);
		data = datafrom.setColorLinear;
		window_sprite.drill_Filter_setColorLinear_ONCE(data[0],data[1],data[2]);
		data = datafrom.setBlurLinear;
		window_sprite.drill_Filter_setBlurLinear_ONCE(data[0],data[1]);
		data = datafrom.setNoiseLinear;
		window_sprite.drill_Filter_setNoiseLinear_ONCE(data[0],data[1]);
		
		data = datafrom.setPureWave;
		window_sprite.drill_Filter_setPureWave_ONCE(data[0],data[1],data[2]);
		data = datafrom.setColorWave;
		window_sprite.drill_Filter_setColorWave_ONCE(data[0],data[1],data[2]);
		data = datafrom.setBlurWave;
		window_sprite.drill_Filter_setBlurWave_ONCE(data[0],data[1]);
		data = datafrom.setNoiseWave;
		window_sprite.drill_Filter_setNoiseWave_ONCE(data[0],data[1]);
		
	}
}
//==============================
// * 帧刷新 - 选择框
//==============================
Scene_Map.prototype.drill_DFi_updateMessageChoiceSprite = function() {
	if( this._messageWindow && this._messageWindow._choiceWindow && this._messageWindow._choiceWindow._windowContentsSprite ){
		var datafrom = $gameSystem._drill_DFi.c;
		var window_sprite = this._messageWindow._choiceWindow._windowContentsSprite;
		
		var data;
		data = datafrom.setPureLinear;
		window_sprite.drill_Filter_setPureLinear_ONCE(data[0],data[1],data[2]);
		data = datafrom.setColorLinear;
		window_sprite.drill_Filter_setColorLinear_ONCE(data[0],data[1],data[2]);
		data = datafrom.setBlurLinear;
		window_sprite.drill_Filter_setBlurLinear_ONCE(data[0],data[1]);
		data = datafrom.setNoiseLinear;
		window_sprite.drill_Filter_setNoiseLinear_ONCE(data[0],data[1]);
		
		data = datafrom.setPureWave;
		window_sprite.drill_Filter_setPureWave_ONCE(data[0],data[1],data[2]);
		data = datafrom.setColorWave;
		window_sprite.drill_Filter_setColorWave_ONCE(data[0],data[1],data[2]);
		data = datafrom.setBlurWave;
		window_sprite.drill_Filter_setBlurWave_ONCE(data[0],data[1]);
		data = datafrom.setNoiseWave;
		window_sprite.drill_Filter_setNoiseWave_ONCE(data[0],data[1]);
		
	}
}
//==============================
// * 帧刷新 - YEP姓名框
//==============================
Scene_Map.prototype.drill_DFi_updateMessageNameSprite = function() {
	if( this._messageWindow && this._messageWindow._nameWindow && this._messageWindow._nameWindow._windowContentsSprite ){
		var datafrom = $gameSystem._drill_DFi.n;
		var window_sprite = this._messageWindow._nameWindow._windowContentsSprite;
		
		var data;
		data = datafrom.setPureLinear;
		window_sprite.drill_Filter_setPureLinear_ONCE(data[0],data[1],data[2]);
		data = datafrom.setColorLinear;
		window_sprite.drill_Filter_setColorLinear_ONCE(data[0],data[1],data[2]);
		data = datafrom.setBlurLinear;
		window_sprite.drill_Filter_setBlurLinear_ONCE(data[0],data[1]);
		data = datafrom.setNoiseLinear;
		window_sprite.drill_Filter_setNoiseLinear_ONCE(data[0],data[1]);
		
		data = datafrom.setPureWave;
		window_sprite.drill_Filter_setPureWave_ONCE(data[0],data[1],data[2]);
		data = datafrom.setColorWave;
		window_sprite.drill_Filter_setColorWave_ONCE(data[0],data[1],data[2]);
		data = datafrom.setBlurWave;
		window_sprite.drill_Filter_setBlurWave_ONCE(data[0],data[1]);
		data = datafrom.setNoiseWave;
		window_sprite.drill_Filter_setNoiseWave_ONCE(data[0],data[1]);
		
	}
}
//=============================================================================
// ** 战斗界面
//=============================================================================
//==============================
// * 初始化
//==============================
var _drill_DFi_battle_window = Scene_Battle.prototype.createMessageWindow;
Scene_Battle.prototype.createMessageWindow = function() {
	_drill_DFi_battle_window.call(this);
	
	var t_sprite = this._messageWindow._windowContentsSprite;	//对话框
	Drill_Filter_Decorator.setupInstance( t_sprite );
	var c_sprite = this._messageWindow._choiceWindow._windowContentsSprite;	//选择框
	Drill_Filter_Decorator.setupInstance( c_sprite );
	if( this._messageWindow._nameWindow ){
		var n_sprite = this._messageWindow._nameWindow._windowContentsSprite;	//YEP姓名框
		Drill_Filter_Decorator.setupInstance( n_sprite );
	}
};
//==============================
// * 帧刷新
//==============================
var _drill_DFi_battle_update = Scene_Battle.prototype.update;
Scene_Battle.prototype.update = function() {
	_drill_DFi_battle_update.call(this);
	this.drill_DFi_updateMessageContentsSprite();
	this.drill_DFi_updateMessageChoiceSprite();
	this.drill_DFi_updateMessageNameSprite();
}
Scene_Battle.prototype.drill_DFi_updateMessageContentsSprite = Scene_Map.prototype.drill_DFi_updateMessageContentsSprite ;
Scene_Battle.prototype.drill_DFi_updateMessageChoiceSprite = Scene_Map.prototype.drill_DFi_updateMessageChoiceSprite ;
Scene_Battle.prototype.drill_DFi_updateMessageNameSprite = Scene_Map.prototype.drill_DFi_updateMessageNameSprite ;


//=============================================================================
// * 	Drill_Filter_Decorator 滤镜效果 装饰类
//
//		核心版本：	v1.20
//		初始化参数：有两次初始化，第一次为initialize程序初始化，第二次为init在bitmap载入成功后贴图初始化。
//					如果需要设定滤镜初始就有效果，那么你需要在第一次和第二次之间的时间完成赋值。
//					（new sprite()的下面就可以）
//		使用方法：	装饰-指定类：【禁用，因为只能装饰一个类，不能多个】
//					装饰-指定示例：
//						1.Drill_Filter_Decorator.setupInstance(…);  最好直接写在new Sprite下面，【但是不能写在sprite里面。】
//						2.初始化initialize在setup的时候会执行一次。
//						3.帧刷新update直接绑定
//						4.setFrame方法因为必须等到bitmap读取完成了才可以执行。
//						  所以装饰实例，需要在【new之后】，【bitmap.isReady之前】执行。（如果错过了，会造成暂时性滤镜板不一致的情况）
//					对外接口：（可以直接操作数据，但还是有必要用一些已有的方法）
//						.drill_Filter_xxxxx_ONCE(…)							//带锁变化方法，可以直接放在持续帧刷新的函数中
//						.drill_Filter_setPureLinear(type_,opacity_,time_);	//纯色滤镜（线性变化）
//						.drill_Filter_setPureWave(type_,range_,period_);	//纯色滤镜（波形变化）
//						.drill_Filter_setPureDatas(json_data);				//纯色滤镜（全部数据。可用于初始化，但是要注意时机）
//						.drill_Filter_setColorLinear(type_,opacity_,time_);
//						.drill_Filter_setColorWave(type_,range_,period_);
//						.drill_Filter_setColorDatas(json_data);
//						.drill_Filter_setBlurLinear(opacity_,time_);	
//						.drill_Filter_setBlurWave(type_,range_,period_);
//						.drill_Filter_setBlurDatas(json_data);
//						.drill_Filter_setNoiseLinear(opacity_,time_);	
//						.drill_Filter_setNoiseWave(type_,range_,period_);
//						.drill_Filter_setNoiseDatas(json_data);
//		必要事项：	1.所有方法都是直接基于sprite的，如果要从object角度来控制，你可能需要绕一些路。
//					2.目标sprite必须拥有bitmap，并且对bitmap处理，如果不是，则滤镜板将没有效果。
//					3.【考虑到优化，滤镜为关闭状态】，赋值非0情况，才会new出滤镜。
//					  ONCE方法第一次执行的时候必然会赋值一次。
//					  ONCE方法放在帧刷新之后，但是由于没有开启使用，不会执行变化。
//					4.关于绘制文字的bitmap完美复制方法：	
//						temp_sprite.bitmap = null;
//						temp_sprite.bitmap = this.bitmap;
//					  这种方法可以绕开sprite的缓存，重置刷新。
//					  （之前尝试了许多在bitmap进行绘图同步的方法，但是都失败了。）
//					  （__baseTexture和__context刷新都不起作用。）
//		细节说明：	1.装饰成功之后，无法回退。
//					  可以重复执行装饰函数，但是没有效果。
//					2.function指针绕了三圈。
//					  注意，Drill_Filter_Decorator的function直接作用于 类/实例 的集合。
//					  考虑到情况的多变，只能使用this和临时变量。
//					3.你如果没有setup任何类/实例。程序则毫无影响。
//					  如果出现错误，你需要首先注掉setup，排除滤镜影响。
//=============================================================================
if( typeof(Drill_Filter_Decorator) == "undefined"
	|| typeof(Drill_Filter_Decorator.setupInstance) == "undefined"  ){	//防止重复定义

	function Drill_Filter_Decorator() {
		throw new Error('Drill_Filter_Decorator为静态装饰类，不可new。');
	}
	
	Drill_Filter_Decorator.version = 1.20
	
	//=============================================================================
	// ** 装饰 - 指定实例
	//=============================================================================
	Drill_Filter_Decorator.setupInstance = function(sprite_instance){
		if(typeof(sprite_instance.drill_Filter_DataInitialize) != "undefined"){ return ; };	//防止重复装饰
		
		//==============================
		// ** 初始化
		//==============================
		sprite_instance._drill_initialize_function = sprite_instance.initialize;
		sprite_instance.initialize = function() {
			this.drill_Filter_DataInitialize();
			this._drill_initialize_function.apply(this, arguments);
			this.drill_Filter_SpriteInitialize();
		};
		//==============================
		// ** 框架一致（滤镜板）
		//==============================
		sprite_instance._drill_setFrame_function = sprite_instance.setFrame;
		sprite_instance.setFrame = function(x, y, width, height) {
			this._drill_setFrame_function.call(this,x, y, width, height);
			this.drill_Filter_setFrame(x, y, width, height);
		}
		//==============================
		// ** 帧刷新
		//==============================
		sprite_instance._drill_update_function = sprite_instance.update;
		sprite_instance.update = function() {
			this._drill_update_function.apply(this, arguments);
			this.drill_Filter_update();
		}
		
		sprite_instance.drill_Filter_DataInitialize = Drill_Filter_Decorator.drill_Filter_DataInitialize;//数据初始化
		sprite_instance.drill_Filter_SpriteInitialize = Drill_Filter_Decorator.drill_Filter_SpriteInitialize;//贴图初始化
		sprite_instance.drill_Filter_setFrame = Drill_Filter_Decorator.drill_Filter_setFrame;//框架一致
		sprite_instance.drill_Filter_update = Drill_Filter_Decorator.drill_Filter_update;//帧刷新
		sprite_instance.drill_Filter_initPureBoard = Drill_Filter_Decorator.drill_Filter_initPureBoard;	//纯色滤镜
		sprite_instance.drill_Filter_updatePureBoard = Drill_Filter_Decorator.drill_Filter_updatePureBoard;
		sprite_instance.drill_Filter_setPureBoardType = Drill_Filter_Decorator.drill_Filter_setPureBoardType;
		sprite_instance.drill_Filter_setPureLinear = Drill_Filter_Decorator.drill_Filter_setPureLinear;
		sprite_instance.drill_Filter_setPureLinear_ONCE = Drill_Filter_Decorator.drill_Filter_setPureLinear_ONCE;
		sprite_instance.drill_Filter_setPureWave = Drill_Filter_Decorator.drill_Filter_setPureWave;
		sprite_instance.drill_Filter_setPureWave_ONCE = Drill_Filter_Decorator.drill_Filter_setPureWave_ONCE;
		sprite_instance.drill_Filter_setPureDatas = Drill_Filter_Decorator.drill_Filter_setPureDatas;
		sprite_instance.drill_Filter_setPureDatas_ONCE = Drill_Filter_Decorator.drill_Filter_setPureDatas_ONCE;
		sprite_instance.drill_Filter_initColorBoard = Drill_Filter_Decorator.drill_Filter_initColorBoard;	//着色滤镜
		sprite_instance.drill_Filter_updateColorBoard = Drill_Filter_Decorator.drill_Filter_updateColorBoard;
		sprite_instance.drill_Filter_setColorBoardType = Drill_Filter_Decorator.drill_Filter_setColorBoardType;
		sprite_instance.drill_Filter_setColorLinear = Drill_Filter_Decorator.drill_Filter_setColorLinear;
		sprite_instance.drill_Filter_setColorLinear_ONCE = Drill_Filter_Decorator.drill_Filter_setColorLinear_ONCE;
		sprite_instance.drill_Filter_setColorWave = Drill_Filter_Decorator.drill_Filter_setColorWave;
		sprite_instance.drill_Filter_setColorWave_ONCE = Drill_Filter_Decorator.drill_Filter_setColorWave_ONCE;
		sprite_instance.drill_Filter_setColorDatas = Drill_Filter_Decorator.drill_Filter_setColorDatas;
		sprite_instance.drill_Filter_setColorDatas_ONCE = Drill_Filter_Decorator.drill_Filter_setColorDatas_ONCE;
		sprite_instance.drill_Filter_initBlurFilter = Drill_Filter_Decorator.drill_Filter_initBlurFilter;	//模糊滤镜
		sprite_instance.drill_Filter_updateBlurFilter = Drill_Filter_Decorator.drill_Filter_updateBlurFilter;
		sprite_instance.drill_Filter_setBlurLinear = Drill_Filter_Decorator.drill_Filter_setBlurLinear;
		sprite_instance.drill_Filter_setBlurLinear_ONCE = Drill_Filter_Decorator.drill_Filter_setBlurLinear_ONCE;
		sprite_instance.drill_Filter_setBlurWave = Drill_Filter_Decorator.drill_Filter_setBlurWave;
		sprite_instance.drill_Filter_setBlurWave_ONCE = Drill_Filter_Decorator.drill_Filter_setBlurWave_ONCE;
		sprite_instance.drill_Filter_setBlurDatas = Drill_Filter_Decorator.drill_Filter_setBlurDatas;
		sprite_instance.drill_Filter_setBlurDatas_ONCE = Drill_Filter_Decorator.drill_Filter_setBlurDatas_ONCE;
		sprite_instance.drill_Filter_initNoisFilterlter = Drill_Filter_Decorator.drill_Filter_initNoisFilterlter;//噪点滤镜
		sprite_instance.drill_Filter_updateNoisFilterlter = Drill_Filter_Decorator.drill_Filter_updateNoisFilterlter;
		sprite_instance.drill_Filter_setNoiseLinear = Drill_Filter_Decorator.drill_Filter_setNoiseLinear;
		sprite_instance.drill_Filter_setNoiseLinear_ONCE = Drill_Filter_Decorator.drill_Filter_setNoiseLinear_ONCE;
		sprite_instance.drill_Filter_setNoiseWave = Drill_Filter_Decorator.drill_Filter_setNoiseWave;
		sprite_instance.drill_Filter_setNoiseWave_ONCE = Drill_Filter_Decorator.drill_Filter_setNoiseWave_ONCE;
		sprite_instance.drill_Filter_setNoiseDatas = Drill_Filter_Decorator.drill_Filter_setNoiseDatas;
		sprite_instance.drill_Filter_setNoiseDatas_ONCE = Drill_Filter_Decorator.drill_Filter_setNoiseDatas_ONCE;
		
		
		sprite_instance.drill_Filter_DataInitialize();		//实例已经初始化了，这里补充初始化
		sprite_instance.drill_Filter_SpriteInitialize();
	}
	
	//=============================================================================
	// ** 装饰方法集
	//=============================================================================
	//==============================
	// ** 监听 - bitmap变动
	//==============================
	/* 由于 Bitmap.prototype._setDirty 接触面太广，这里单独对 text、方块、渐变方块、圆形 的绘制进行监听 */
	var _drill_Filter_bitmap_clearRect = Bitmap.prototype.clearRect;
	Bitmap.prototype.clearRect = function(x, y, width, height) {
		_drill_Filter_bitmap_clearRect.apply(this,arguments);
		this._drill_Filter_isDirty = true;
	}
	var _drill_Filter_bitmap_fillRect = Bitmap.prototype.fillRect;
	Bitmap.prototype.fillRect = function(x, y, width, height, color) {
		_drill_Filter_bitmap_fillRect.apply(this,arguments);
		this._drill_Filter_isDirty = true;
	}
	var _drill_Filter_bitmap_gradientFillRect = Bitmap.prototype.gradientFillRect;
	Bitmap.prototype.gradientFillRect = function(x, y, width, height, color1,color2, vertical){
		_drill_Filter_bitmap_gradientFillRect.apply(this,arguments);
		this._drill_Filter_isDirty = true;
	}
	var _drill_Filter_bitmap_drawCircle = Bitmap.prototype.drawCircle;
	Bitmap.prototype.drawCircle = function(x, y, radius, color) {
		_drill_Filter_bitmap_drawCircle.apply(this,arguments);
		this._drill_Filter_isDirty = true;
	}
	var _drill_Filter_bitmap_drawText = Bitmap.prototype.drawText;
	Bitmap.prototype.drawText = function(text, x, y, maxWidth, lineHeight, align) {
		_drill_Filter_bitmap_drawText.apply(this,arguments);
		if (text !== undefined) {
			this._drill_Filter_isDirty = true;
		}
	}
	
	//==============================
	// ** 初始化 - 数据初始化
	//==============================
	Drill_Filter_Decorator.drill_Filter_DataInitialize = function() {
		this._drill_Filter = {};
		this._drill_Filter.pureBoard = {};			//>纯色滤镜
		this._drill_Filter.pureBoard.o_cur = 0;				//线性 - 当前透明度
		this._drill_Filter.pureBoard.o_tar = 0;				//线性 - 目标透明度
		this._drill_Filter.pureBoard.o_speed = 0;			//线性 - 变化速度
		this._drill_Filter.pureBoard.time = 0;				//线性 - 持续时间
		this._drill_Filter.pureBoard.o_range = 0;			//波动 - 范围
		this._drill_Filter.pureBoard.o_period = 0;			//波动 - 周期
		this._drill_Filter.pureBoard.move = 0;				//已存在时间
		this._drill_Filter.pureBoard.type_cur = "";			//滤镜板当前模式
		this._drill_Filter.pureBoard.type_tar = "";			//滤镜板目标模式
		this._drill_Filter.pureBoard.mode = "linear";		//变化模式（默认线性）
		this._drill_Filter.pureBoard.opened = false;		//启用
		this._drill_Filter.pureBoard.inited = false;		//已初始化（启用了才初始化）
		this._drill_Filter.pureBoard.need_setFrame = false;	//框架监听
		this._drill_Filter.pureBoard.frameData = null;		//框架变化数据
		this._drill_Filter.pureBoard.lockData = {};			//函数赋值锁
		this._drill_Filter.pureBoard.lockData.linear = {};
		this._drill_Filter.pureBoard.lockData.wave = {};
		this._drill_Filter.pureBoard.lockData.datas = {};
		this._drill_Filter.colorBoard = {};			//>着色滤镜
		this._drill_Filter.colorBoard.o_cur = 0;
		this._drill_Filter.colorBoard.o_tar = 0;
		this._drill_Filter.colorBoard.o_speed = 0;
		this._drill_Filter.colorBoard.time = 0;
		this._drill_Filter.colorBoard.o_range = 0;	
		this._drill_Filter.colorBoard.o_period = 0;	
		this._drill_Filter.colorBoard.move = 0;
		this._drill_Filter.colorBoard.type_cur = "";
		this._drill_Filter.colorBoard.type_tar = "";
		this._drill_Filter.colorBoard.mode = "linear";
		this._drill_Filter.colorBoard.opened = false;
		this._drill_Filter.colorBoard.inited = false;
		this._drill_Filter.colorBoard.need_setFrame = false;
		this._drill_Filter.colorBoard.frameData = null;
		this._drill_Filter.colorBoard.lockData = {};
		this._drill_Filter.colorBoard.lockData.linear = {};
		this._drill_Filter.colorBoard.lockData.wave = {};
		this._drill_Filter.colorBoard.lockData.datas = {};
		this._drill_Filter.blurFilter = {};			//>模糊滤镜
		this._drill_Filter.blurFilter.o_cur = 0;
		this._drill_Filter.blurFilter.o_tar = 0;
		this._drill_Filter.blurFilter.o_speed = 0;
		this._drill_Filter.blurFilter.time = 0;
		this._drill_Filter.blurFilter.o_range = 0;	
		this._drill_Filter.blurFilter.o_period = 0;	
		this._drill_Filter.blurFilter.move = 0;
		this._drill_Filter.blurFilter.mode = "linear";
		this._drill_Filter.blurFilter.opened = false;
		this._drill_Filter.blurFilter.inited = false;
		this._drill_Filter.blurFilter.lockData = {};
		this._drill_Filter.blurFilter.lockData.linear = {};
		this._drill_Filter.blurFilter.lockData.wave = {};
		this._drill_Filter.blurFilter.lockData.datas = {};
		this._drill_Filter.noiseFilter = {};		//>噪点滤镜
		this._drill_Filter.noiseFilter.o_cur = 0;
		this._drill_Filter.noiseFilter.o_tar = 0;
		this._drill_Filter.noiseFilter.o_speed = 0;
		this._drill_Filter.noiseFilter.time = 0;
		this._drill_Filter.noiseFilter.o_range = 0;	
		this._drill_Filter.noiseFilter.o_period = 0;	
		this._drill_Filter.noiseFilter.move = 0;
		this._drill_Filter.noiseFilter.mode = "linear";
		this._drill_Filter.noiseFilter.opened = false;
		this._drill_Filter.noiseFilter.inited = false;
		this._drill_Filter.noiseFilter.lockData = {};
		this._drill_Filter.noiseFilter.lockData.linear = {};
		this._drill_Filter.noiseFilter.lockData.wave = {};
		this._drill_Filter.noiseFilter.lockData.datas = {};
	}
	//==============================
	// ** 初始化 - 贴图初始化
	//==============================
	Drill_Filter_Decorator.drill_Filter_SpriteInitialize = function() {
		this._drill_Filter_s = {};
		this._drill_Filter_s.need_init = true;
		
		this._drill_Filter_s.pureBoard = null;		//>纯色滤镜
		this._drill_Filter_s.colorBoard = null;		//>着色滤镜
		this._drill_Filter_s.blurFilter = null;		//>模糊滤镜
		this._drill_Filter_s.noiseFilter = null;	//>噪点滤镜
		
		//要用的时候才初始化
	}
	//==============================
	// ** 框架一致（滤镜板）
	//==============================
	Drill_Filter_Decorator.drill_Filter_setFrame = function(x, y, width, height) {
		//if(!this._drill_Filter){ this.drill_Filter_DataInitialize(); }
		if( x==undefined || y==undefined || width==undefined || height==undefined ){ return; }
		this._drill_Filter.pureBoard.need_setFrame = true;		//纯色滤镜板框架
		this._drill_Filter.pureBoard.frameData = {x, y, width, height};
		this._drill_Filter.colorBoard.need_setFrame = true;		//着色滤镜板框架
		this._drill_Filter.colorBoard.frameData = {x, y, width, height};
	}
	//==============================
	// ** 帧刷新
	//==============================
	Drill_Filter_Decorator.drill_Filter_update = function() {
		if( this.visible == false ){return}
		
		if( this.bitmap && this.bitmap.isReady() ){
			this.drill_Filter_initColorBoard();
			this.drill_Filter_initPureBoard();		//纯色在着色滤镜前面
			this.drill_Filter_initBlurFilter();
			this.drill_Filter_initNoisFilterlter();
			
			this.drill_Filter_updatePureBoard();
			this.drill_Filter_updateColorBoard();
			this.drill_Filter_updateBlurFilter();
			this.drill_Filter_updateNoisFilterlter();
		}
	}
	//=============================================================================
	// ** 纯色滤镜
	//=============================================================================
	//==============================
	// ** 纯色滤镜 - 初始化
	//==============================
	Drill_Filter_Decorator.drill_Filter_initPureBoard = function() {
		if( this._drill_Filter.pureBoard.opened == false ){ return }
		if( this._drill_Filter.pureBoard.inited != false ){ return }
		var temp_sprite = new Sprite();
		temp_sprite.bitmap = this.bitmap;
		temp_sprite.anchor.x = this.anchor.x;
		temp_sprite.anchor.y = this.anchor.y;
		temp_sprite.blendMode = 2;
		temp_sprite._pose = -1;
		if( this.bitmap == null ){
			temp_sprite._drill_url = "";
		}else{
			temp_sprite._drill_url = this.bitmap.url;
		}
		
		this.addChild(temp_sprite); 
		this._drill_Filter_s.pureBoard = temp_sprite;
		this._drill_Filter.pureBoard.inited = true;
		
		var board = this._drill_Filter.pureBoard;	//初始化
		temp_sprite.opacity = board.o_cur;
		this.drill_Filter_setPureBoardType( board.type_cur );
	}
	//==============================
	// ** 纯色滤镜 - 帧刷新
	//==============================
	Drill_Filter_Decorator.drill_Filter_updatePureBoard = function() {
		if( !this._drill_Filter_s.pureBoard){ return; };
		
		//>滤镜板 - 框架同步
		var temp_sprite = this._drill_Filter_s.pureBoard;
		var board = this._drill_Filter.pureBoard;
		if( this.bitmap && temp_sprite._drill_url != this.bitmap.url){	//bitmap图片同步
			temp_sprite.bitmap = this.bitmap;
			temp_sprite._drill_url = this.bitmap.url;
		}
		if( this.bitmap && this.bitmap._drill_Filter_isDirty == true ){	//bitmap绘画变动，则滤镜板的bitmap也刷新
			this.bitmap._drill_Filter_isDirty = false;
			temp_sprite.bitmap = null;
			temp_sprite.bitmap = this.bitmap;
		}
		if(board.need_setFrame){
			board.need_setFrame = false;
			temp_sprite.setFrame( board.frameData.x,board.frameData.y,board.frameData.width,board.frameData.height );
		}
		
		//>滤镜板 - 线性变化
		if(board.mode == "linear"){
			board.move += 1;
			if( board.move <= board.time ){
				if( Math.abs(board.o_cur - board.o_tar) <= Math.abs(board.o_speed) ){
					board.o_cur = board.o_tar;
				}else{
					board.o_cur += board.o_speed;
				}
				temp_sprite.opacity = board.o_cur;
			}
			if( board.type_cur != board.type_tar ){
				board.type_cur = board.type_tar;
				this.drill_Filter_setPureBoardType( board.type_cur );
			}
		}
		//>滤镜板 - 波动变化
		if(board.mode == "wave" && board.o_range != 0 ){
			board.move += 1;
			var p = board.o_range ;
			var wave_value = p/2+p/2 * Math.sin( (360* board.move / board.o_period - 90 )/ 180 * Math.PI);
			temp_sprite.opacity = wave_value;
			if( board.type_cur != board.type_tar ){
				board.type_cur = board.type_tar;
				this.drill_Filter_setPureBoardType( board.type_cur );
			}
		}
	}
	//==============================
	// ** 纯色滤镜 - 类型
	//==============================
	Drill_Filter_Decorator.drill_Filter_setPureBoardType = function( type ) {
		var temp_sprite = this._drill_Filter_s.pureBoard;
		if( type == "纯黑"){ temp_sprite.setBlendColor([0, 0, 0, 255]); }
		if( type == "纯蓝"){ temp_sprite.setBlendColor([0, 0, 255, 255]); }
		if( type == "纯绿"){ temp_sprite.setBlendColor([0, 255, 0, 255]); }
		if( type == "纯红"){ temp_sprite.setBlendColor([255, 0, 0, 255]); }
		if( type == "青色"){ temp_sprite.setBlendColor([0, 255, 255, 255]); }
		if( type == "紫色"){ temp_sprite.setBlendColor([255, 0, 255, 255]); }
		if( type == "黄色"){ temp_sprite.setBlendColor([255, 255, 0, 255]); }
	}
	//==============================
	// ** 纯色滤镜 - 数据设置 - 线性数据
	//==============================
	Drill_Filter_Decorator.drill_Filter_setPureLinear = function(type_,opacity_,time_) {
		var b = this._drill_Filter.pureBoard;
		if( b.inited == false && opacity_ == 0 && time_ == 0){ return }
		b.type_tar = String(type_);
		b.time = Math.max(time_,1);
		b.move = 0;
		b.o_tar = Number(opacity_);
		b.o_speed = (b.o_tar - b.o_cur)/b.time;
		b.mode = "linear";
		b.opened = true;
	};
	Drill_Filter_Decorator.drill_Filter_setPureLinear_ONCE = function(type_,opacity_,time_) {
		var lockData_l = this._drill_Filter.pureBoard.lockData.linear;
		if( lockData_l.type_tar != type_ || lockData_l.o_tar != opacity_ ){
			lockData_l.type_tar = type_;
			lockData_l.o_tar = opacity_;
			this.drill_Filter_setPureLinear(type_,opacity_,time_);
		}
	};
	//==============================
	// ** 纯色滤镜 - 数据设置 - 波动数据
	//==============================
	Drill_Filter_Decorator.drill_Filter_setPureWave = function(type_,range_,period_) {
		var b = this._drill_Filter.pureBoard;
		if( b.inited == false && range_ == 0 && period_ == 0){ return }
		b.type_tar = String(type_);
		b.move = 0;
		b.o_range = Number(range_);
		b.o_period = Number(period_);
		b.mode = "wave";
		b.opened = true;
		if( b.o_range == 0 && this._drill_Filter_s.pureBoard ){
			this._drill_Filter_s.pureBoard.opacity = 0;
		}
	};
	Drill_Filter_Decorator.drill_Filter_setPureWave_ONCE = function(type_,range_,period_) {
		var lockData_w = this._drill_Filter.pureBoard.lockData.wave;
		if( lockData_w.o_range != range_ || lockData_w.o_period != period_ ){
			lockData_w.o_range = range_;
			lockData_w.o_period = period_;
			this.drill_Filter_setPureWave(type_,range_,period_);
		}
	};
	//==============================
	// ** 纯色滤镜 - 数据设置 - 全部数据
	//==============================
	Drill_Filter_Decorator.drill_Filter_setPureDatas = function(json_data) {
		//alert(JSON.stringify(json_data));
		//alert(JSON.stringify(b));
		var b = this._drill_Filter.pureBoard;
		var keys = Object.keys(json_data);
		for(var i = 0; i<keys.length; i++){
			b[keys[i]] = json_data[keys[i]];
		}
		b.opened = true;
	};
	Drill_Filter_Decorator.drill_Filter_setPureDatas_ONCE = function(json_data) {
		if(!json_data){ return; };
		var lockData_d = this._drill_Filter.pureBoard.lockData.datas;
		if( lockData_d != json_data ){
			this._drill_Filter.pureBoard.lockData.datas = json_data;
			this.drill_Filter_setPureDatas(json_data);
		}
	};
	
	//=============================================================================
	// ** 着色滤镜
	//=============================================================================
	//==============================
	// ** 着色滤镜 - 初始化
	//==============================
	Drill_Filter_Decorator.drill_Filter_initColorBoard = function() {
		if( this._drill_Filter.colorBoard.opened == false ){ return }
		if( this._drill_Filter.colorBoard.inited != false ){ return }
		var temp_sprite = new Sprite();
		temp_sprite.bitmap = this.bitmap;
		temp_sprite.anchor.x = this.anchor.x;
		temp_sprite.anchor.y = this.anchor.y;
		temp_sprite._pose = -1;
		temp_sprite._colorFilter = new PIXI.filters.ColorMatrixFilter();
		temp_sprite.filters = [temp_sprite._colorFilter];
		if( this.bitmap == null ){
			temp_sprite._drill_url = "";
		}else{
			temp_sprite._drill_url = this.bitmap.url;
		}
		
		this.addChild(temp_sprite); 
		this._drill_Filter_s.colorBoard = temp_sprite;
		this._drill_Filter.colorBoard.inited = true;
		
		var board = this._drill_Filter.colorBoard;		//初始化
		temp_sprite.opacity = board.o_cur;
		this.drill_Filter_setColorBoardType(board.type_cur);
	}
	//==============================
	// ** 着色滤镜 - 帧刷新 
	//==============================
	Drill_Filter_Decorator.drill_Filter_updateColorBoard = function() {
		if( !this._drill_Filter_s.colorBoard){ return; };
		
		//>滤镜板 - 框架同步
		var temp_sprite = this._drill_Filter_s.colorBoard;
		var board = this._drill_Filter.colorBoard;
		if( this.bitmap && temp_sprite._drill_url != this.bitmap.url){	//bitmap图片同步
			temp_sprite.bitmap = this.bitmap;
			temp_sprite._drill_url = this.bitmap.url;
		}
		if( this.bitmap && this.bitmap._drill_Filter_isDirty == true ){	//bitmap绘画变动，则滤镜板的bitmap也刷新
			this.bitmap._drill_Filter_isDirty = false;
			temp_sprite.bitmap = null;
			temp_sprite.bitmap = this.bitmap;
		}
		if(board.need_setFrame){
			board.need_setFrame = false;
			temp_sprite.setFrame( board.frameData.x,board.frameData.y,board.frameData.width,board.frameData.height );
		}
		
		//>滤镜板 - 线性变化
		if(board.mode == "linear"){
			board.move += 1;
			if( board.move <= board.time ){
				if( Math.abs(board.o_cur - board.o_tar) <= Math.abs(board.o_speed) ){
					board.o_cur = board.o_tar;
				}else{
					board.o_cur += board.o_speed;
				}
				temp_sprite.opacity = board.o_cur;
			}
			if( board.type_cur != board.type_tar ){
				board.type_cur = board.type_tar;
				this.drill_Filter_setColorBoardType(board.type_cur);
			}
		}
		
		//>滤镜板 - 波动变化
		if(board.mode == "wave" && board.o_range != 0 ){
			board.move += 1;
			var p = board.o_range ;
			var wave_value = p/2+p/2 * Math.sin( (360* board.move / board.o_period - 90 )/ 180 * Math.PI);
			temp_sprite.opacity = wave_value;
			if( board.type_cur != board.type_tar ){
				board.type_cur = board.type_tar;
				this.drill_Filter_setColorBoardType( board.type_cur );
			}
		}
	}
	//==============================
	// ** 着色滤镜 - 设置类型
	//==============================
	Drill_Filter_Decorator.drill_Filter_setColorBoardType = function( type ) {
		var temp_sprite = this._drill_Filter_s.colorBoard;
		temp_sprite._colorFilter.reset();
		if( type == "黑白"){ temp_sprite._colorFilter.blackAndWhite(true); }
		if( type == "反色"){ temp_sprite._colorFilter.negative(true); }
		if( type == "古墨水画色"){ temp_sprite._colorFilter.sepia(true); }
		if( type == "鲜艳"){ temp_sprite._colorFilter.technicolor(true); }
		if( type == "宝丽来相机色"){ temp_sprite._colorFilter.polaroid(true); }
		if( type == "红绿蓝翻转"){ temp_sprite._colorFilter.toBGR(true); }
		if( type == "古铜色"){ temp_sprite._colorFilter.browni(true); }
		if( type == "致幻色"){ temp_sprite._colorFilter.lsd(true); }
		if( type == "漂白"){ temp_sprite._colorFilter.brightness(2,false); }
		if( type == "饱和度降低"){ temp_sprite._colorFilter.greyscale(4,false); }
		if( type == "夜色"){ temp_sprite._colorFilter.night(0.7,false); }
	}
	//==============================
	// ** 着色滤镜 - 数据设置 - 线性数据
	//==============================
	Drill_Filter_Decorator.drill_Filter_setColorLinear = function(type_,opacity_,time_) {
		var b = this._drill_Filter.colorBoard;
		if( b.inited == false && opacity_ == 0 && time_ == 0){ return }
		b.type_tar = String(type_);
		b.time = Math.max(time_,1);
		b.move = 0;
		b.o_tar = Number(opacity_);
		b.o_speed = (b.o_tar - b.o_cur)/b.time;
		b.mode = "linear";
		b.opened = true;
	};
	Drill_Filter_Decorator.drill_Filter_setColorLinear_ONCE = function(type_,opacity_,time_) {
		var lockData = this._drill_Filter.colorBoard.lockData.linear;
		if( lockData.type_tar != type_ ||
			lockData.o_tar != opacity_ ){
			
			this._drill_Filter.colorBoard.lockData.linear.type_tar = type_;
			this._drill_Filter.colorBoard.lockData.linear.o_tar = opacity_;
			this.drill_Filter_setColorLinear(type_,opacity_,time_);
		}
	};
	//==============================
	// ** 着色滤镜 - 数据设置 - 波动数据
	//==============================
	Drill_Filter_Decorator.drill_Filter_setColorWave = function(type_,range_,period_) {
		var b = this._drill_Filter.colorBoard;
		if( b.inited == false && range_ == 0 && period_ == 0){ return }
		b.type_tar = String(type_);
		b.move = 0;
		b.o_range = Number(range_);
		b.o_period = Number(period_);
		b.mode = "wave";
		b.opened = true;
		if( b.o_range == 0 && this._drill_Filter_s.colorBoard ){
			this._drill_Filter_s.colorBoard.opacity = 0;
		}
	};
	Drill_Filter_Decorator.drill_Filter_setColorWave_ONCE = function(type_,range_,period_) {
		var lockData_w = this._drill_Filter.colorBoard.lockData.wave;
		if( lockData_w.o_range != range_ || lockData_w.o_period != period_ ){
			lockData_w.o_range = range_;
			lockData_w.o_period = period_;
			this.drill_Filter_setColorWave(type_,range_,period_);
		}
	};
	//==============================
	// ** 着色滤镜 - 数据设置 - 全部数据
	//==============================
	Drill_Filter_Decorator.drill_Filter_setColorDatas = function(json_data) {
		var b = this._drill_Filter.colorBoard;
		var keys = Object.keys(json_data);
		for(var i = 0; i<keys.length; i++){
			b[keys[i]] = json_data[keys[i]];
		}
		b.opened = true;
	};
	Drill_Filter_Decorator.drill_Filter_setColorDatas_ONCE = function(json_data) {
		if(!json_data){ return; };
		var lockData = this._drill_Filter.colorBoard.lockData.datas;
		if( lockData != json_data ){
			this._drill_Filter.colorBoard.lockData.datas = json_data;
			this.drill_Filter_setColorDatas(json_data);
		}
	};
	
	//=============================================================================
	// ** 模糊滤镜
	//=============================================================================
	//==============================
	// ** 模糊滤镜 - 初始化
	//==============================
	Drill_Filter_Decorator.drill_Filter_initBlurFilter = function() {
		if( this._drill_Filter.blurFilter.opened == false ){ return }
		if( this._drill_Filter.blurFilter.inited != false ){ return }
		
		this._drill_Filter_s.blurFilter = new PIXI.filters.BlurFilter();
		this._drill_Filter_s.blurFilter.blur = this._drill_Filter.blurFilter.o_cur / 255 * 8;
		
		if( this.filters == null){		//滤镜并不像数组一样可以直接push，需要个中介
			var f_intermediary = [];
		}else{
			var f_intermediary = this.filters;
		}
		f_intermediary.push(this._drill_Filter_s.blurFilter);
		this.filters = f_intermediary;
		
		this._drill_Filter.blurFilter.inited = true;
	}
	//==============================
	// ** 模糊滤镜 - 帧刷新
	//==============================
	Drill_Filter_Decorator.drill_Filter_updateBlurFilter = function() {
		if( !this._drill_Filter_s.blurFilter){ return; };
		
		var f = this._drill_Filter.blurFilter;
			
		//>滤镜 - 线性变化
		if( f.mode == "linear"){
			f.move += 1;
			if( f.move <= f.time ){
				if( Math.abs(f.o_cur - f.o_tar) <= Math.abs(f.o_speed) ){
					f.o_cur = f.o_tar;
				}else{
					f.o_cur += f.o_speed;
				}
				this._drill_Filter_s.blurFilter.blur = f.o_cur / 255 * 8;
			}
		}
		
		//>滤镜 - 波动变化
		if( f.mode == "wave" && f.o_range != 0 ){
			f.move += 1;
			var p = f.o_range / 255 * 8;
			var wave_value = p/2+p/2 * Math.sin( (360* f.move / f.o_period - 90 )/ 180 * Math.PI);
			this._drill_Filter_s.blurFilter.blur = wave_value;
		}
	}
	//==============================
	// ** 模糊滤镜 - 数据设置 - 线性数据
	//==============================
	Drill_Filter_Decorator.drill_Filter_setBlurLinear = function(opacity_,time_) {
		var f = this._drill_Filter.blurFilter;
		if( f.inited == false && opacity_ == 0 && time_ == 0){ return }
		f.time = Math.max(time_,1);
		f.move = 0;
		f.o_tar = Number(opacity_);
		f.o_speed = (f.o_tar - f.o_cur)/f.time;
		f.mode = "linear";
		f.opened = true;
	};
	Drill_Filter_Decorator.drill_Filter_setBlurLinear_ONCE = function(opacity_,time_) {
		var lockData_l = this._drill_Filter.blurFilter.lockData.linear;
		if( lockData_l.o_tar != opacity_ ){
			lockData_l.o_tar = opacity_;
			this.drill_Filter_setBlurLinear(opacity_,time_);
		}
	};
	//==============================
	// ** 模糊滤镜 - 数据设置 - 波动数据
	//==============================
	Drill_Filter_Decorator.drill_Filter_setBlurWave = function( range_,period_) {
		var f = this._drill_Filter.blurFilter;
		if( f.inited == false && range_ == 0 && period_ == 0){ return }
		f.move = 0;
		f.o_range = Number(range_);
		f.o_period = Number(period_);
		f.mode = "wave";
		f.opened = true;
		if( f.o_range == 0 ){
			this._drill_Filter_s.blurFilter.blur = 0;
		}
	};
	Drill_Filter_Decorator.drill_Filter_setBlurWave_ONCE = function( range_,period_) {
		var lockData_w = this._drill_Filter.blurFilter.lockData.wave;
		if( lockData_w.o_range != range_ || lockData_w.o_period != period_ ){
			lockData_w.o_range = range_;
			lockData_w.o_period = period_;
			this.drill_Filter_setBlurWave( range_,period_);
		}
	};
	//==============================
	// ** 模糊滤镜 - 数据设置 - 全部数据
	//==============================
	Drill_Filter_Decorator.drill_Filter_setBlurDatas = function(json_data) {
		var f = this._drill_Filter.blurFilter;
		var keys = Object.keys(json_data);
		for(var i = 0; i<keys.length; i++){
			f[keys[i]] = json_data[keys[i]];
		}
		f.opened = true;
	};
	Drill_Filter_Decorator.drill_Filter_setBlurDatas_ONCE = function(json_data) {
		if(!json_data){ return; };
		var lockData_d = this._drill_Filter.blurFilter.lockData.datas;
		if( lockData_d != json_data ){
			this._drill_Filter.blurFilter.lockData.datas = json_data;
			this.drill_Filter_setBlurDatas(json_data);
		}
	};
	
	//=============================================================================
	// ** 噪点滤镜
	//=============================================================================
	//==============================
	// ** 噪点滤镜 - 初始化
	//==============================
	Drill_Filter_Decorator.drill_Filter_initNoisFilterlter = function() {
		if( this._drill_Filter.noiseFilter.opened == false ){ return }
		if( this._drill_Filter.noiseFilter.inited != false ){ return }
		
		this._drill_Filter_s.noiseFilter = new PIXI.filters.NoiseFilter();
		this._drill_Filter_s.noiseFilter.noise = this._drill_Filter.noiseFilter.o_cur / 255 * 4;
		
		if( this.filters == null){		//滤镜并不像数组一样可以直接push，需要个中介
			var f_intermediary = [];
		}else{
			var f_intermediary = this.filters;
		}
		f_intermediary.push(this._drill_Filter_s.noiseFilter);
		this.filters = f_intermediary;
		
		this._drill_Filter.noiseFilter.inited = true;
	}
	//==============================
	// ** 噪点滤镜 - 帧刷新
	//==============================
	Drill_Filter_Decorator.drill_Filter_updateNoisFilterlter = function() {
		if( !this._drill_Filter_s.noiseFilter){ return; };
		
		var f = this._drill_Filter.noiseFilter;
		//>滤镜 - 线性变化
		if( f.mode == "linear" ){
			f.move += 1;
			if( f.move <= f.time ){
				if( Math.abs(f.o_cur - f.o_tar) <= Math.abs(f.o_speed) ){
					f.o_cur = f.o_tar;
				}else{
					f.o_cur += f.o_speed;
				}
				this._drill_Filter_s.noiseFilter.noise = f.o_cur / 255 * 4;
			}
			if( f.o_cur > 0 ){
				this._drill_Filter_s.noiseFilter.seed = Math.random();
			}
		}
		//>滤镜 - 波动变化
		if( f.mode == "wave" && f.o_range != 0 ){
			f.move += 1;
			var p = f.o_range / 255 * 4;
			var wave_value = p/2+p/2 * Math.sin( (360* f.move / f.o_period - 90 )/ 180 * Math.PI);
			this._drill_Filter_s.noiseFilter.noise = wave_value;
			if( f.o_range > 0 ){
				this._drill_Filter_s.noiseFilter.seed = Math.random();
			}
		}
	}
	//==============================
	// ** 噪点滤镜 - 数据设置 - 线性数据
	//==============================
	Drill_Filter_Decorator.drill_Filter_setNoiseLinear = function(opacity_,time_) {
		var f = this._drill_Filter.noiseFilter;
		if( f.inited == false && opacity_ == 0 && time_ == 0){ return }
		f.time = Math.max(time_,1);
		f.move = 0;
		f.o_tar = Number(opacity_);
		f.o_speed = (f.o_tar - f.o_cur)/f.time;
		f.mode = "linear";
		f.opened = true;
	};
	Drill_Filter_Decorator.drill_Filter_setNoiseLinear_ONCE = function(opacity_,time_) {
		var lockData = this._drill_Filter.noiseFilter.lockData.linear;
		if( lockData.o_tar != opacity_ ){
			
			this._drill_Filter.noiseFilter.lockData.linear.o_tar = opacity_;
			this.drill_Filter_setNoiseLinear(opacity_,time_);
		}
	};
	//==============================
	// ** 噪点滤镜 - 数据设置 - 波动数据
	//==============================
	Drill_Filter_Decorator.drill_Filter_setNoiseWave = function( range_,period_) {
		var f = this._drill_Filter.noiseFilter;
		if( f.inited == false && range_ == 0 && period_ == 0){ return }
		f.move = 0;
		f.o_range = Number(range_);
		f.o_period = Number(period_);
		f.mode = "wave";
		f.opened = true;
		if( f.o_range == 0 ){
			this._drill_Filter_s.noiseFilter.noise = 0;
		}
	};
	Drill_Filter_Decorator.drill_Filter_setNoiseWave_ONCE = function( range_,period_) {
		var lockData_w = this._drill_Filter.noiseFilter.lockData.wave;
		if( lockData_w.o_range != range_ || lockData_w.o_period != period_ ){
			lockData_w.o_range = range_;
			lockData_w.o_period = period_;
			this.drill_Filter_setNoiseWave( range_,period_);
		}
	};
	
	//==============================
	// ** 噪点滤镜 - 数据设置 - 全部数据
	//==============================
	Drill_Filter_Decorator.drill_Filter_setNoiseDatas = function(json_data) {
		var f = this._drill_Filter.noiseFilter;
		var keys = Object.keys(json_data);
		for(var i = 0; i<keys.length; i++){
			f[keys[i]] = json_data[keys[i]];
		}
		f.opened = true;
	};
	Drill_Filter_Decorator.drill_Filter_setNoiseDatas_ONCE = function(json_data) {
		if(!json_data){ return; };
		var lockData = this._drill_Filter.noiseFilter.lockData.datas;
		if( lockData != json_data ){
			this._drill_Filter.noiseFilter.lockData.datas = json_data;
			this.drill_Filter_setNoiseDatas(json_data);
		}
	};
}
if( !Drill_Filter_Decorator.version || Drill_Filter_Decorator.version < 1.20 ){
	alert("提示：\n系统检测到旧版本的滤镜插件，建议将所有滤镜插件更新到最新。\n所有相关滤镜插件可以去看看\"关于滤镜效果.docx\"。");
}

