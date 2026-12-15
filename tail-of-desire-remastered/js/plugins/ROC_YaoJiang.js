//===========================================================================
// ROC_YaoJiang.js                     
//===========================================================================

/*:
*@plugindesc 抽奖系统
*@author RocFly 2020/05/26 ver1.01150
*
*@help
* 使用说明：
* 
* 装上插件后，首先在插件参数中把各项参数设置一下，建立奖池数据。
* 奖池中的物品中奖概率，跟该奖池的所有物品的概率总数有关。
*
* 中奖概率 = 物品概率 / 奖池所有物品的总概率
*
* 例如：奖池中有5个物品，概率分别是 1，2，3，4，5
* 那么，总概率是（1+2+3+4+5）= 15 
* 则第一个物品的中奖概率就是 1/15，第二个物品的中奖概率
* 就是2/15，以此类推。
* 抽奖时，会生成个有15个物品的奖池，其中每种物品的数量就
* 是该物品的概率。* 顺序会在每次打开抽奖界面时随机打乱。
* 
* 设置为仅能中一次奖的物品，抽中一次后，会在奖池中删除，
* 并且以后再打开此奖池，也不会再出现。
* -----------------------------------------------------------------
* 
* 	在游戏中，使用插件指令打开抽奖界面：
*
* 	插件指令： 开始抽奖 A B
* 	参数 A ：NPC序号，在插件设置的NPC列表的编号。
* 	参数 B ：奖池序号，在插件设置的奖池列表的编号。
*
* -----------------------------------------------------------------
* @param imgpath
* @text 图片素材路径:
* @desc 设置摇奖系统所用图片素材的路径，后面必须要有/
* @type text
* @default img/pictures/yaojiang/
* 
* @param textSet
* @text 文本设置:
* @desc 设置显示的文本内容
* @type struct<texts>
* 
* @param awardList
* @text 奖池设置
* @type struct<awardList>[]
*
* @param NPCList
* @text NPC设置
* @type struct<npcset>[]
*/

/*~struct~texts:
@param consume
@text 抽奖消耗物品
@type text
@default 消耗物品：

@param coinName
@text 金币
@type text
@default 金币

@param needNumber
@text 需要数量
@type text
@default 需要数量：

@param currentNumber
@text 持有数
@type text
@default 持有数：

@param shortage
@text 数量不足
@type text
@default 数量不足，无法进行抽奖。

@param fontSize
@text 字体大小
@type number
@default 24

/*

 */
/*~struct~awardList:
@param consumeItem
@text 抽奖消耗物品ID
@desc 设置本奖池抽奖所消耗的物品ID，设置为0则消耗玩家金钱。
@type number
@default 0

@param needNumber
@text 抽奖消耗数量
@desc 设置每次抽奖消耗此物品的数量，数量不足无法进行抽奖。
@type number
@default 1

@param backgroundSet
@text 抽奖界面背景设置
@type struct<backgroundset>

@param displayNumber
@text 显示物品数量
@desc 抽奖窗显示的物品数量，必须是单数，不能小于5
@type number
@default 7

@param awards
@text 奖池物品
@type struct<awardItems>[]

@param rollBackGround
@text 抽奖背景
@type struct<rollbackground>

@param rollBox
@text 抽奖框设置
@type struct<rollbox>

@param rollWindow
@text 抽奖窗口
@type struct<rollwindow>

@param buttonWindow
@text 按钮窗口
@type struct<buttonwindow>

@param prizeWindow
@text 中奖窗口
@type struct<prizewindow>

@param consumeWindow
@text 消耗物显示窗口
@type struct<consumewindow>

@param winImage
@text 中奖动画设置
@type struct<winimage>

@param audioSet
@text 音效设置
@type struct<audioset>
*/

/*~struct~backgroundset:
@param image
@text 背景图片
@type text

@param alpha
@text 背景不透明度(0 - 255)
@desc 数字越小背景越透明。
@type number
@default 255

*/
/*~struct~audioset:
@param playBgm
@text 抽奖BGM
@dir audio/bgm/
@type file

@param bgmVolume
@text BGM音量
@default 70
@type number

@param startSe
@text 开始抽奖音效
@dir audio/se/
@type file

@param stopSe
@text 停止抽奖音效
@dir audio/se/
@type file

@param rollSe
@text 抽奖滚动音效
@dir audio/se/
@type file

@param winSe
@text 中奖音效
@dir audio/se/
@type file

@param winMe
@text 中奖ME
@dir audio/me/
@type file

*/
/*~struct~consumewindow:
@param x
@text 窗口x坐标:
@type text
@default 750

@param y
@text 窗口y坐标:
@type text
@default 0

@param width
@text 窗口宽度:
@type text
@default 372

@param height
@text 窗口高度:
@type text
@default 100
*/

/*~struct~winimage:
@param x
@text 中奖动画坐标x
@desc 中奖时播放一次的动画图坐标
@type text

@param y
@text 中奖动画坐标y
@desc 中奖时播放一次的动画图坐标
@type text

@param aniImage
@text 中奖动画图文件名
@desc 中奖时播放一次的动画图
@type text

@param aniNumber
@text 中奖动画图文件数量
@desc 中奖时播放一次的动画图文件总数
@type number
@default 1

@param aniSpeed
@text 中奖动画播放帧率
@type number
@default 20

@param aniLoopImage
@text 中奖循环动画图文件名
@type text

@param aniLoopNumber
@text 中奖循环动画文件数量
@type number
@default 1

@param aniLoopSpeed
@text 中奖循环动画播放帧率
@type number
@default 20
*/

/*~struct~rollbox:
@param imgfile
@text 抽奖框图片文件
@desc 设置抽奖框的图片文件名，文件要放在插件设置的图片素材路径中
@type text

@param offsetX
@text 抽奖框x坐标偏移量
@desc 设置抽奖框的x坐标偏移量，负数向左偏移，正数向右偏移
@type text
@default 0

@param offsetY
@text 抽奖框y坐标偏移量
@desc 设置抽奖框的y坐标偏移量，负数向上偏移，正数向下偏移
@type text
@default 0
*/

/*~struct~rollbackground:
@param imageName
@text 图片序列文件名
@desc 设置图片序列的文件名，不包括数字部分
@type text

@param imageNumber
@text 图片序列文件数量
@desc 设置图片序列的文件的数量
@type number
@default 1

@param aniSpeed
@text 图片播放速度
@desc 设置图片序列播放速度（1-60帧）
@type number
@default 20

@param x
@text 位置坐标x
@desc 设置图片显示位置x坐标
@type text
@default 750

@param y
@text 位置坐标y
@desc 设置图片显示位置y坐标
@type text
@default 100
*/

/*~struct~awardItems:
@param id
@text 物品ID
@type text

@param rate
@text 中奖概率
@desc 设置中奖的概率，最小是1。概率计算方式： 物品概率 / 奖池全部物品的概率之和
@type number
@default 1

@param once
@text 是否只能抽中一次
@desc 如果打开，则此物品抽中一次后，这个奖池中就不会再出现这个物品
@type boolean
@defalut false
*/

/*~struct~rollwindow:
@param x
@text 窗口x坐标:
@type text
@default 0
@param y
@text 窗口y坐标:
@type text
@default 0
@param height
@text 窗口高度:
@type text
@default 372
*/
/*~struct~prizewindow:
@param x
@text 窗口x坐标:
@type text
@default 0

@param y
@text 窗口y坐标:
@type text
@default 0

@param width
@text 窗口宽度:
@type text
@default 372

@param height
@text 窗口高度:
@type text
@default 200

@param backImage
@text 窗口背景图片
@desc 中奖结果窗口的背景图，文件应放在本插件设置的图片文件路径中
@type text

@param imageOffsetX
@text 背景图片x坐标偏移:
@desc 设置一个偏移量，负数往左偏移，正数往右偏移
@type text
@default 0

@param imageOffsetY
@text 背景图片y坐标偏移:
@desc 设置一个偏移量，负数往上偏移，正数往下偏移
@type text
@default 0

*/

/*~struct~buttonwindow:
@param x
@text 窗口x坐标:
@type text
@default 0

@param y
@text 窗口y坐标:
@type text
@default 0

@param width
@text 窗口宽度:
@type text
@default 372

@param height
@text 窗口高度:
@type text
@default 372

@param aniSpeed
@text 按钮图片播放帧率:
@desc 设置按钮每秒播放的帧率(范围1-60帧)
@type text

@param startImageName
@text 开始按钮图片文件名:
@desc 设置按钮序列图的文件名不带数字的部分
@type text

@param startImageNumber
@text 开始按钮图片数量:
@desc 设置按钮序列图的数量
@type Number

@param stopImageName
@text 抽奖中图片文件名:
@desc 设置按钮序列图的文件名不带数字的部分
@type text

@param stopImageNumber
@text 抽奖中图片数量:
@desc 设置按钮序列图的数量
@type Number

*/
/*~struct~npcset:
@param aniSpeed
@text 动图播放速度，单位：帧
@desc 设置NPC动态图组的播放速度，数字越大速度越快(范围1-60帧)
@type number

@param x
@text 图片x坐标:
@desc 此坐标是图片的坐标
@type text
@default 0

@param y
@text 图片y坐标:
@desc 此坐标是图片的坐标
@type text
@default 0

@param stopImageName
@text 开始前图片文件名:
@desc 设置图片序列的文件名不带数字的部分
@type text

@param stopImageNumber
@text 开始前图片文件数量:
@type Number
@default 1

@param startImageName
@text 抽奖中图片文件名:
@desc 设置图片序列的文件名不带数字的部分
@type text

@param startImageNumber
@text 抽奖中图片文件数量:
@type Number
@default 1
*/

"use strict";
var ROC = ROC || {};
ROC.yaojiang = {}
ROC.yaojiang.config = PluginManager.parameters('ROC_YaoJiang');
var awards = eval(ROC.yaojiang.config.awardList) || [];
if (awards) {
	for (var i = 0; i < awards.length; i++) {
		awards[i] = JSON.parse(awards[i]);
		for (var j in awards[i]) {
			awards[i][j] = JSON.parse(awards[i][j])
		}
	}
	for (var i in awards) {
		for (var j in awards[i].awards) {
			awards[i].awards[j] = JSON.parse(awards[i].awards[j])
		}
	}
}

var npcs = eval(ROC.yaojiang.config.NPCList) || [];
if (npcs) {
	for (let i in npcs) {
		npcs[i] = JSON.parse(npcs[i])
	}
}

ROC.yaojiang.config.imgpath = ROC.yaojiang.config.imgpath || 'img/pictures/yaojiang/'
ROC.yaojiang.config.textSet = JSON.parse(ROC.yaojiang.config.textSet);
ROC.yaojiang.config.NPCList = npcs;
ROC.yaojiang.config.awardList = awards;
// console.log(ROC.yaojiang.config)
// ROC.yaojiang.config.textSet = JSON.parse(ROC.yaojiang.config.textSet);

/////////////////////////////////////////////////////////////////////////////////////////////////////////
///              Plugin Command
/////////////////////////////////////////////////////////////////////////////////////////////////////////

ROC.yaojiang._Game_Interpreter_pluginCommand = Game_Interpreter.prototype.pluginCommand;
Game_Interpreter.prototype.pluginCommand = function (command, args) {
	ROC.yaojiang._Game_Interpreter_pluginCommand.call(this, command, args);
	if (command === '开始抽奖') {
		if (!$gameSystem.YaoJiang) {
			$gameSystem.YaoJiang = {}
		}
		$gameSystem.YaoJiang.npc = eval(args[0]) - 1
		$gameSystem.YaoJiang.jiangchi = eval(args[1]) - 1
		SceneManager.push(Scene_Yaojiang);
	}
}

Game_System.prototype.JiangChi = function () {
	var id = this.YaoJiang.jiangchi;
	return ROC.yaojiang.config.awardList[id];
}

function Scene_Yaojiang() {
	this.initialize.apply(this, arguments);
}
Scene_Yaojiang.prototype = Object.create(Scene_Base.prototype);
Scene_Yaojiang.prototype.constructor = Scene_Yaojiang;

Scene_Yaojiang.prototype.initialize = function () {
	Scene_Base.prototype.initialize.call(this)
}
Scene_Yaojiang.prototype.create = function () {
	this.createBackground();
	this.createNPCSprites();
	this.createRollBackImage();
	this.createWindowLayer();
	this.createAllWindows();
	this.createButton();
	this._aniWindow = new Window_FullAni();
	this.addChild(this._aniWindow);
	this._scrollWindow.setAniWindow(this._aniWindow)
}

Scene_Yaojiang.prototype.start = function () {
	Scene_Base.prototype.start.call(this);
	var playBgm = $gameSystem.JiangChi().audioSet.playBgm || null;
	if (playBgm) {
		var volume = $gameSystem.JiangChi().audioSet.bgmVolume || null;
		if (volume === null) volume = 70;
		var bgm = { name: playBgm, volume: volume, pitch: 100, pan: 0 };
		AudioManager.playBgm(bgm);
	}
}

Scene_Yaojiang.prototype.createButton = function () {
	this._button = new Button_StartRoll(this._scrollWindow);
	this._button.setClickHandler(this.startRoll.bind(this))
	this.addChild(this._button);
}

Scene_Yaojiang.prototype.createBackground = function () {
	Scene_MenuBase.prototype.createBackground.call(this);
	var image = $gameSystem.JiangChi().backgroundSet.image
	if (image) {
		var path = ROC.yaojiang.config.imgpath;
		var bitmap = ImageManager.loadBitmap(path, image)
	} else {
		var bitmap = new Bitmap();
		bitmap.resize(Graphics.boxWidth, Graphics.boxHeight)
		bitmap.fillRect(0, 0, Graphics.boxWidth, Graphics.boxHeight, '#000000')
	}
	this._backSpriteBlack = new Sprite(bitmap);
	this._backSpriteBlack.width = Graphics.boxWidth;
	this._backSpriteBlack.height = Graphics.boxHeight;
	var id = $gameSystem.YaoJiang.jiangchi;
	var awards = ROC.yaojiang.config.awardList[id];
	var alpha = 128
	if (awards) {
		alpha = eval(awards.backgroundSet.alpha) || 128;
	}
	this._backSpriteBlack.opacity = alpha;
	this.addChild(this._backSpriteBlack);
}

Scene_Yaojiang.prototype.createRollBackImage = function () {
	var set = $gameSystem.JiangChi().rollBackGround
	this._rollBackSprite = new Sprite();
	this._rollBackSprite.x = set.x;
	this._rollBackSprite.y = set.y;
	this.addChild(this._rollBackSprite)
	var path = ROC.yaojiang.config.imgpath
	var filename = set.imageName;
	this._rollBackImage = []
	for (var i = 1; i <= set.imageNumber; i++) {
		var bitmap = ImageManager.loadBitmap(path, filename + String(i));
		this._rollBackImage.push(bitmap)
	}
	this._rollAniSpeed = 60 / set.aniSpeed;
	this._rollUpdateCount = this._rollAniSpeed;
	this._rollImageMax = set.imageNumber;
	this._rollbackImgId = 0;
}

Scene_Yaojiang.prototype.createNPCSprites = function () {
	this._npcSprite = new Sprite();
	this.addChild(this._npcSprite);
	this._npcStartImgId = 0;
	this._npcStopImgId = 0;
	this._npcStartImage = [];
	this._npcStopImage = [];

	var npcId = $gameSystem.YaoJiang.npc;
	if (npcId < 0) { npc = 0 };
	var npcSet = ROC.yaojiang.config.NPCList[npcId];

	this._npcSprite.x = npcSet.x || 0;
	this._npcSprite.y = npcSet.y || 0;

	for (var i = 1; i <= npcSet.startImageNumber; i++) {
		var filename = npcSet.startImageName + String(i);
		var bitmap = ImageManager.loadBitmap(ROC.yaojiang.config.imgpath, filename);
		this._npcStartImage.push(bitmap)
	}

	for (var i = 1; i <= npcSet.stopImageNumber; i++) {
		var filename = npcSet.stopImageName + String(i)
		var bitmap = ImageManager.loadBitmap(ROC.yaojiang.config.imgpath, filename);
		this._npcStopImage.push(bitmap)
	}
	var speed = eval(npcSet.aniSpeed) || 10;
	this._npcAniSpeed = 60 / speed.clamp(1, 60);
	this._npcUpdateCount = this._npcAniSpeed;
}

Scene_Yaojiang.prototype.update = function () {
	Scene_Base.prototype.update.call(this);
	this.updateNpcImage();
	this.updateButton();
	this.updateRollBackImage();
}
Scene_Yaojiang.prototype.updateButton = function () {
	if (this._scrollWindow._stoping) {
		this._button._enabled = false;
	} else if (this._scrollWindow.isRolling() && this._scrollWindow.canStop()) {
		this._button._enabled = true;
	} else if (this._scrollWindow.isRolling() && !this._scrollWindow.canStop()) {
		this._button._enabled = false;
	} else if (this._aniWindow.isBusy()) {
		this._button._enabled = false;
	} else {
		this._button._enabled = true;
	}
}

Scene_Yaojiang.prototype.updateRollBackImage = function () {
	this._rollUpdateCount++;
	if (this._rollUpdateCount > this._rollAniSpeed) {
		this._rollBackSprite.bitmap = this._rollBackImage[this._rollbackImgId];
		this._rollbackImgId++;
		if (this._rollbackImgId >= this._rollBackImage.length) {
			this._rollbackImgId = 0;
		}
		this._rollUpdateCount = 0;
	}
}

Scene_Yaojiang.prototype.updateNpcImage = function () {
	this._npcSprite.visible = !this._aniWindow.isBusy()
	if (this._npcSprite.visible) {
		this._npcUpdateCount++;
		if (this._npcUpdateCount > this._npcAniSpeed) {
			if (this._scrollWindow.isRolling()) {
				this._npcSprite.bitmap = this._npcStartImage[this._npcStartImgId];
				this._npcStartImgId++;
				if (this._npcStartImgId >= this._npcStartImage.length) {
					this._npcStartImgId = 0;
					this._npcUpdateCount = this._npcAniSpeed;
					return;
				}
			} else {
				this._npcSprite.bitmap = this._npcStopImage[this._npcStopImgId];
				this._npcStopImgId++;
				if (this._npcStopImgId >= this._npcStopImage.length) {
					this._npcStopImgId = 0;
				}
			}
			this._npcUpdateCount = 0;
		}
	}
}

Scene_Yaojiang.prototype.createAllWindows = function () {
	this._scrollWindow = new Window_ScrollItem();
	this._scrollWindow.setHandler('ok', this.startRoll.bind(this))
	this._scrollWindow.setHandler('cancel', this.closeScene.bind(this))
	this.addChild(this._scrollWindow);

	this._prizeWindow = new Window_Prize();
	this._scrollWindow.setPrizeWindow(this._prizeWindow);
	this.addChild(this._prizeWindow);

	this._consumeWindow = new Consume_Window();
	this.addChild(this._consumeWindow);
}

Scene_Yaojiang.prototype.closeScene = function () {
	if (!this._scrollWindow.isRolling()) {
		if (this._aniWindow.isBusy() && this._aniWindow._loop) {
			this._aniWindow.stopAni();
		} else {
			AudioManager.fadeOutBgm(1);
			this.popScene();
		}
	} else {
		this._scrollWindow.activate();
	}
}

Scene_Yaojiang.prototype.onItemOk = function () {
	this._scrollWindow.activate();
	if (!this._scrollWindow.isRolling()) {
		this._scrollWindow.startroll();
	}
}

Scene_Yaojiang.prototype.startRoll = function () {
	this._scrollWindow.activate();
	if (!this._scrollWindow.isRolling() && !this._aniWindow.isBusy()) {
		this._scrollWindow.startroll();
	} else if (this._scrollWindow.isRolling()) {
		this._scrollWindow.stoproll();
	} else if (this._aniWindow.isBusy() && this._aniWindow._loop) {
		this._aniWindow.stopAni();
	}
}


function Window_ScrollItem() {
	this.initialize.apply(this, arguments);
}

Window_ScrollItem.prototype = Object.create(Window_Selectable.prototype);
Window_ScrollItem.prototype.constructor = Window_ScrollItem;

Window_ScrollItem.prototype.initialize = function () {
	this.setup();
	var w = this.windowWidth();
	var h = this.windowHeight();
	var y = this._sets.y;
	var x = this._sets.x;
	Window_Selectable.prototype.initialize.call(this, x, y, w, h);
	this._needItemId = $gameSystem.JiangChi().consumeItem;
	this._needNumber = $gameSystem.JiangChi().needNumber;
	var boxfile = $gameSystem.JiangChi().rollBox.imgfile
	var path = ROC.yaojiang.config.imgpath
	this._boxSprite = new Sprite(ImageManager.loadBitmap(path, boxfile));
	var rect = this.itemRect(this._currentIndex)
	this._boxSprite.x = rect.x + eval($gameSystem.JiangChi().rollBox.offsetX) || 0;
	this._boxSprite.y = rect.y + eval($gameSystem.JiangChi().rollBox.offsetY) || 0;
	this.addChild(this._boxSprite)
	this.opacity = 0;
	this.deselect();
	this.refresh();
	this.activate();
}

Window_ScrollItem.prototype.setup = function () {
	this._sets = { x: 750, y: 100, height: 173 };
	this._list = [];
	this.makeItemList();
	this._currentIndex = this.maxCols() / 2 - 1;
	this._fixedX = 0;
	this._fixedY = (this.windowHeight() + Window_Base.prototype.standardPadding() * 2 - 120) / 2;
	this._iconWidth = 48;
	this._iconHeight = 48;
	this._scrollSpeed = 0;
	this._stopCount = 0;
	this._rollSpeed = this.itemWidth() + this.spaceing();
	this._rollCount = 0;
	this._minroll = 30;
	this._sets = {};
	var id = $gameSystem.YaoJiang.jiangchi;
	var awards = ROC.yaojiang.config.awardList[id];
	if (awards) {
		this._sets = awards.rollWindow;
	}
}
Window_ScrollItem.prototype.updateArrows = function () {
	this.downArrowVisible = false;
	this.upArrowVisible = false;
};

Window_ScrollItem.prototype.windowHeight = function () {
	return this._sets.height;
}

Window_ScrollItem.prototype.windowWidth = function () {
	return (this._iconWidth * (this.maxCols() - 1) + Window_Base.prototype.standardPadding() * 2);
}

Window_ScrollItem.prototype.startroll = function () {
	if (!this._rolling) {
		if (this._needItemId == 0) {
			var number = $gameParty.gold();
		} else {
			var item = $dataItems[this._needItemId];
			var number = $gameParty.numItems(item);
		}
		if (number >= this._needNumber) {
			this._stoping = false;
			this._minroll = this._currentIndex + Math.max(30, this._list.length) + Math.randomInt(this._list.length);
			this._rolling = true;
			if (item) {
				$gameParty.loseItem(item, this._needNumber);
			} else {
				$gameParty.loseGold(this._needNumber);
			}
			var startSe = $gameSystem.JiangChi().audioSet.startSe || null;
			if (startSe) {
				var se = { name: startSe, volume: 90, pitch: 100, pan: 0 }
				AudioManager.playSe(se)
			}
		}
	}
}
Window_ScrollItem.prototype.isCurrentItemEnabled = function () {
	if (this.isRolling()) {
		return this.canStop();
	} else {
		return !this._stoping;
	}
};

Window_ScrollItem.prototype.canStop = function () {
	return this._rollCount > this._minroll && !this._stoping
}

Window_ScrollItem.prototype.stoproll = function () {
	if (this.canStop()) {
		var stopSe = $gameSystem.JiangChi().audioSet.stopSe || null;
		if (stopSe) {
			var se = { name: stopSe, volume: 90, pitch: 100, pan: 0 }
			AudioManager.playSe(se)
		}
		this._stoping = true;
	}
}

Window_ScrollItem.prototype.isRolling = function () {
	return this._rolling;
}

Window_ScrollItem.prototype.update = function () {
	Window_Selectable.prototype.update.call(this)
	var curx = this._fixedX - this._scrollSpeed;
	if (this._stoping) {
		if (this._scrollSpeed > 5) {
			this._scrollSpeed -= 0.5;
		} else {
			this._scrollSpeed -= 0.02;
			if (this._scrollSpeed < 0.5) this._scrollSpeed = 0.5;
			this._stopCount++;
		}
	} else if (this._rolling && this._stoping === false) {
		this._scrollSpeed += 0.5;
		if (this._scrollSpeed > this._rollSpeed) {
			this._scrollSpeed = this._rollSpeed
		}
	}
	if (this._rolling && curx < -(this.itemWidth())) {
		curx = 0;
		this._currentIndex++;
		this._rollCount++;
		var rollSe = $gameSystem.JiangChi().audioSet.rollSe || null;
		if (rollSe) {
			var se = { name: rollSe, volume: 90, pitch: 100, pan: 0 }
			AudioManager.playSe(se)
		}
		if (this._currentIndex >= this.maxItems()) {
			this._currentIndex = 0;
		}
		if (this._stoping && this._stopCount > 120) {
			this._scrollSpeed = 0;
			this._stopCount = 0;
			this._rollCount = 0;
			this._rolling = false;
			this._stoping = false;
			this.getWin();
		}
	}
	this._fixedX = curx;
	this.refresh();
};

//中奖处理
Window_ScrollItem.prototype.getWin = function () {
	var id = this._list[this._currentIndex].id;
	var once = this._list[this._currentIndex].once;
	var item = $dataItems[id]
	if (item) {
		$gameParty.gainItem(item, 1)
		if (this._prizeWindow) {
			this._prizeWindow._list.splice(0, 0, id)
			this._prizeWindow.refresh();
		}
		if (once) {
			var jid = $gameSystem.YaoJiang.jiangchi
			$gameSystem.YaoJiang.onceItems[jid].push(id);
			for (var i = 0; i < this._list.length; i++) {
				if (this._list[i].id == id) this._list.splice(i, 1);
			}
			this.refresh();
		}
		this._aniWindow.startAni();
	}
};

Window_ScrollItem.prototype.setAniWindow = function (object) {
	this._aniWindow = object;
};

Window_ScrollItem.prototype.setPrizeWindow = function (object) {
	this._prizeWindow = object;
};

Window_ScrollItem.prototype.spaceing = function () {
	return 4;
};

Window_ScrollItem.prototype.maxCols = function () {
	var num = eval($gameSystem.JiangChi().displayNumber) || 8;
	num = num.clamp(5, 24);
	if (num % 2 > 0) num++;
	return num;
};

Window_ScrollItem.prototype.makeItemList = function () {

	if (!$gameSystem.YaoJiang.onceItems) {
		$gameSystem.YaoJiang.onceItems = [];
	}
	var jid = $gameSystem.YaoJiang.jiangchi;
	if (!$gameSystem.YaoJiang.onceItems[jid]) {
		$gameSystem.YaoJiang.onceItems[jid] = [];
	}
	var onceItems = $gameSystem.YaoJiang.onceItems[jid];

	var list = ROC.yaojiang.config.awardList[jid];
	if (list) {
		var items = list.awards;
		for (var i = 0; i < items.length; i++) {
			items[i].once = eval(items[i].once);
			items[i].id = eval(items[i].id);
			items[i].rate = eval(items[i].rate);
			if (items[i].once) {
				var id = items[i].id;
				if (onceItems.indexOf(id) > -1) {
					continue;
				}
			}
			var item = $dataItems[items[i].id];
			if (item) {
				if (item.iconIndex >= 0 && item.name) {
					for (var j = 0; j < items[i].rate; j++) {
						this._list.push(items[i]);
					}
				}
			}
		}
		this._list.sort(function () {
			return Math.random() > 0.5 ? -1 : 1;
		});
	}
}

Window_ScrollItem.prototype.maxItems = function () {
	return this._list.length;
}

Window_ScrollItem.prototype.itemWidth = function () {
	return this._iconWidth;
}

Window_ScrollItem.prototype.itemHeight = function () {
	return this._iconHeight;
}

Window_ScrollItem.prototype.drawAllItems = function () {
	var num = this.maxCols();
	var itemIndex = this._currentIndex - (num / 2 - 1);
	if (itemIndex < 0) {
		itemIndex = this.maxItems() + itemIndex;
	}
	for (var i = 0; i < (num / 2 - 1); i++) {
		this.drawItem(i, itemIndex)
		itemIndex++;
		if (itemIndex >= this.maxItems()) {
			itemIndex = 0;
		}
	}
	itemIndex += (num / 2);
	if (itemIndex >= this.maxItems()) itemIndex = itemIndex - this.maxItems();
	for (var i = this.maxCols() - 1; i >= (num / 2 - 1); i--) {
		this.drawItem(i, itemIndex)
		itemIndex--;
		if (itemIndex < 0) {
			itemIndex = this.maxItems() - 1;
		}
	}
}
Window_ScrollItem.prototype.select = function (index) {
	return;
}

Window_ScrollItem.prototype.drawIcon = function (iconIndex, x, y, index) {
	var bitmap = ImageManager.loadSystem('IconSet');
	var iw = Window_Base._iconWidth;
	var ih = Window_Base._iconHeight;
	var rect = this.itemRect(index)
	var width = (this.width - this._padding * 2) / 2 - this._iconWidth / 2;
	if (rect.x > width) {
		var w2 = width;
		var x2 = rect.x - width;
		var r = (w2 - x2) / w2 * 0.5
	} else {
		var w2 = width;
		var x2 = rect.x;
		var r = (x2) / w2 * 0.5
	}
	y = y - (r * 20)
	x = x - (r * 20)
	var pw = this._iconWidth * (r + 1);
	var ph = pw
	var sx = iconIndex % 16 * iw;
	var sy = Math.floor(iconIndex / 16) * ih;
	this.contents.blt(bitmap, sx, sy, iw, ih, x, y, pw, ph);
};

/* 项目矩形区域 */
Window_ScrollItem.prototype.itemRect = function (index) {
	var rect = new Rectangle();
	var maxCols = this.maxCols();
	rect.width = this.itemWidth();
	rect.height = this.itemHeight();
	rect.y = this._fixedY;
	rect.x = index * rect.width + this._fixedX;
	return rect;
};

Window_ScrollItem.prototype.drawItem = function (index, itemIndex) {
	var list = this._list[itemIndex]
	if (!list) return;
	var rect = this.itemRect(index);
	var id = list.id;
	var item = $dataItems[id];
	var iconid = item.iconIndex > 0 ? item.iconIndex : 0;
	this.drawIcon(iconid, rect.x, rect.y, index)
}


function Button_StartRoll() {
	this.initialize.apply(this, arguments);
}

Button_StartRoll.prototype = Object.create(Sprite_Button.prototype);
Button_StartRoll.prototype.constructor = Button_StartRoll;

Button_StartRoll.prototype.initialize = function (object) {
	Sprite_Button.prototype.initialize.call(this);
	this._scrollWindow = object;
	this._isStart = false;
	this._updateCount = 0;
	this._startUpdate = 0;
	this._stopUpdate = 0;
	this._aniSpeed = 60 / 20;
	this._enabled = true;
	this.loadImages();
}

Button_StartRoll.prototype.loadImages = function () {
	var id = $gameSystem.YaoJiang.jiangchi;
	var awards = ROC.yaojiang.config.awardList[id];
	this._stopImages = [];
	this._startImages = [];
	if (awards) {
		var imgName = awards.buttonWindow.startImageName;
		var set = $gameSystem.JiangChi().buttonWindow
		this.x = set.x || 750;
		this.y = set.y || 350;
		this.width = set.width || 372;
		this.height = set.height || 300;
		this._aniSpeed = 60 / (awards.buttonWindow.aniSpeed || 20);
		this._startImgMax = awards.buttonWindow.startImageNumber;
		for (var i = 1; i <= this._startImgMax; i++) {
			var img = ImageManager.loadBitmap(ROC.yaojiang.config.imgpath, imgName + String(i))
			this._startImages.push(img)
		}
		var imgName = awards.buttonWindow.stopImageName;
		this._stopImgMax = awards.buttonWindow.stopImageNumber;
		for (var i = 1; i <= this._stopImgMax; i++) {
			var img = ImageManager.loadBitmap(ROC.yaojiang.config.imgpath, imgName + String(i))
			this._stopImages.push(img)
		}
	} else {
		var set = $gameSystem.JiangChi().buttonWindow
		this.x = set.x;
		this.y = set.y;
		this.width = set.width;
		this.height = set.height;
		var img = new Bitmap();
		this._stopImages.push(img);
		this._startImages.push(img);
		this._startImgMax = 1;
		this._stopImgMax = 1;
	}
	this.setColdFrame(0, 0, this.width, this.height)
	this.setHotFrame(0, this.height, this.width, this.height)
	this.setDisabledFrame(0, this.height * 2, this.width, this.height)
}

Button_StartRoll.prototype.update = function () {
	if (this._updateCount > this._aniSpeed) {
		if (!this._scrollWindow.isRolling()) {
			this.bitmap = this._startImages[this._startUpdate]
			this._startUpdate++;
			if (this._startUpdate >= this._startImgMax) {
				this._startUpdate = 0;
			}
		} else {
			this.bitmap = this._stopImages[this._stopUpdate]
			this._stopUpdate++;
			if (this._stopUpdate >= this._stopImgMax) {
				this._stopUpdate = 0;
			}
		}
		this._updateCount = 0;
	}
	Sprite_Button.prototype.update.call(this);
	this.updateFrame();
	this._updateCount++;
}

Button_StartRoll.prototype.setDisabledFrame = function (x, y, width, height) {
	this._disabledFrame = new Rectangle(x, y, width, height);
};

Button_StartRoll.prototype.callClickHandler = function () {
	if (this._clickHandler && this._enabled) {
		SoundManager.playOk();
		this._clickHandler();
	}
};

Button_StartRoll.prototype.updateFrame = function () {
	var frame;
	if (!this._enabled) {
		frame = this._disabledFrame;
	} else if (this._touching) {
		frame = this._hotFrame;
	} else {
		frame = this._coldFrame;
	}
	if (frame) {
		this.setFrame(frame.x, frame.y, frame.width, frame.height);
	}
};

//==============================Window_Award======================================//

function Window_Prize() {
	this.initialize.apply(this, arguments);
}

Window_Prize.prototype = Object.create(Window_Selectable.prototype);
Window_Prize.prototype.constructor = Window_Prize;

Window_Prize.prototype.initialize = function () {
	this.setup();
	var x = eval(this._sets.x);
	var y = eval(this._sets.y);
	var w = eval(this._sets.width);
	var h = eval(this._sets.height);
	console.log("Window_Prize.prototype.initialize -> h", h)
	Window_Selectable.prototype.initialize.call(this, x, y, w, h)
	if (this._sets.backImage) {
		this.opacity = 0;
		var path = ROC.yaojiang.config.imgpath;
		var file = this._sets.backImage;
		this._backSprite = new Sprite(ImageManager.loadBitmap(path, file));
		this._backSprite.setFrame(0, 0, w, h)
		this._backSprite.x = this._sets.imageOffsetX || 0;
		this._backSprite.y = this._sets.imageOffsetY || 0;
		this.addChildToBack(this._backSprite);
	}
	this.refresh();
}

Window_Prize.prototype.setup = function () {
	this._list = []
	var id = $gameSystem.YaoJiang.jiangchi;
	var awards = ROC.yaojiang.config.awardList[id];
	console.log("Window_Prize.prototype.setup -> awards", awards)

	if (awards) {
		this._sets = awards.prizeWindow;
		console.log("Window_Prize.prototype.setup -> awards.prizeWindow", awards.prizeWindow)
	} else {
		this._sets = { x: 0, y: 0, width: 372, height: 200, backImage: '' }
	}
}
Window_Prize.prototype.maxItems = function () {
	return this._list.length;
}

Window_Prize.prototype.drawItem = function (index) {
	var id = this._list[index]
	var item = $dataItems[id];
	if (item) {
		var rect = this.itemRect(index);
		rect.width -= this.textPadding();
		this.drawItemName(item, rect.x, rect.y, rect.width);
	}
};

//-------------------------------------------------------------------------------------------------------
function Consume_Window() {
	this.initialize.apply(this, arguments);
}

Consume_Window.prototype = Object.create(Window_Base.prototype);
Consume_Window.prototype.constructor = Consume_Window;

Consume_Window.prototype.initialize = function () {
	this._sets = $gameSystem.JiangChi().consumeWindow;
	Window_Base.prototype.initialize.call(this, this._sets.x, this._sets.y, this._sets.width, this._sets.height)
	this._itemId = $gameSystem.JiangChi().consumeItem;
	this._itemNumber = $gameSystem.JiangChi().needNumber;
	this.opacity = 0;
}

Consume_Window.prototype.update = function () {
	Window_Base.prototype.update.call(this);
	this.refresh();
}

Consume_Window.prototype.refresh = function () {
	this.contents.clear();
	var id = this._itemId;
	var needNumber = this._itemNumber;
	var text1 = ROC.yaojiang.config.textSet.consume;
	var text2 = ROC.yaojiang.config.textSet.currentNumber;
	var width = this.textWidth(text1) - this._padding;
	var fontSize = ROC.yaojiang.config.textSet.fontSize;
	this.contents.fontSize = fontSize;
	var height = this.lineHeight();
	this.drawText(text1, 0, 0, width, 'left');
	var unit = (id == 0 ? TextManager.currencyUnit : '')
	needNumber = needNumber + unit;
	this.drawText('×' + needNumber, 0, 0, this.width - this._padding * 2, 'right');
	if (id > 0) {
		var item = $dataItems[id];
		this.drawIcon(item.iconIndex, width, 0);
		this.drawText(item.name, width + Window_Base._iconWidth, 0);
		var currentNumber = $gameParty.numItems(item);
	} else {
		var name = ROC.yaojiang.config.textSet.coinName;
		this.drawText(name, width, 0);
		var currentNumber = $gameParty.gold() + TextManager.currencyUnit;
	}
	this.drawText(text2 + currentNumber, 0, height);
}


function Window_FullAni() {
	this.initialize.apply(this, arguments);
}

Window_FullAni.prototype = Object.create(Window_Base.prototype);
Window_FullAni.prototype.constructor = Window_FullAni;

Window_FullAni.prototype.initialize = function () {
	var w = Graphics.boxWidth;
	var h = Graphics.boxHeight;
	Window_Base.prototype.initialize.call(this, 0, 0, w, h);
	this.hide();
	this.opacity = 0;
	this.loadImages();
	this._aniSprite = new Sprite();
	var set = $gameSystem.JiangChi().winImage;
	this._aniSprite.x = eval(set.x);
	this._aniSprite.y = eval(set.y);
	this.addChild(this._aniSprite);
	this._playing = false;
	this._loop = false;
	this._aniCount = 0;
	this._updateCount = 0;
}

Window_FullAni.prototype.loadImages = function () {
	var jiangchi = $gameSystem.JiangChi().winImage;
	var file1 = jiangchi.aniImage;
	var file2 = jiangchi.aniLoopImage;
	var max1 = eval(jiangchi.aniNumber);
	var max2 = eval(jiangchi.aniLoopNumber);
	var path = ROC.yaojiang.config.imgpath;
	this._aniImageMax = max1;
	this._aniLoopMax = max2;
	this._aniSpeed = 60 / (eval(jiangchi.aniSpeed) || 20)
	this._aniLoopSpeed = 60 / (eval(jiangchi.aniLoopSpeed) || 20)
	this._aniImage = [];
	this._aniLoopImage = [];
	for (let i = 1; i <= max1; i++) {
		const bitmap = ImageManager.loadBitmap(path, file1 + String(i))
		this._aniImage.push(bitmap);
	}
	for (let i = 1; i <= max2; i++) {
		const bitmap = ImageManager.loadBitmap(path, file2 + String(i))
		this._aniLoopImage.push(bitmap);
	}
}

Window_FullAni.prototype.startAni = function () {
	this._bgm = AudioManager.saveBgm();
	AudioManager.stopBgm();
	var winSe = $gameSystem.JiangChi().audioSet.winSe || null;
	if (winSe) {
		var se = { name: winSe, volume: 90, pitch: 100, pan: 0 }
		AudioManager.playSe(se);
	}
	this._updateCount = this._aniSpeed;
	this._aniCount = 0;
	this._loop = false;
	this._playing = true;
	this.update();
	this.show();
}

Window_FullAni.prototype.stopAni = function () {
	AudioManager.stopMe(1);
	AudioManager.replayBgm(this._bgm);
	SceneManager._scene._npcUpdateCount = SceneManager._scene._npcAniSpeed;
	this._playing = false;
	this._loop = false;
	this.hide();
	SceneManager._scene._scrollWindow.activate();
}

Window_FullAni.prototype.update = function () {
	Window_Base.prototype.update.call(this);
	if (this._playing) {
		this._updateCount++;
		if (!this._loop) {
			if (this._updateCount > this._aniSpeed) {
				this._aniSprite.bitmap = this._aniImage[this._aniCount];
				this._aniCount++;
				if (this._aniCount >= this._aniImageMax) {
					this._aniCount = 0;
					this._updateCount = this._aniSpeed;
					this._loop = true;
					var winMe = $gameSystem.JiangChi().audioSet.winMe || null;
					if (winMe) {
						var me = { name: winMe, volume: 90, pitch: 100, pan: 0 };
						AudioManager.playMe(me);
					}
				}
				this._updateCount = 0;
			}
		} else {
			if (this._updateCount > this._aniLoopSpeed) {
				this._aniSprite.bitmap = this._aniLoopImage[this._aniCount];
				this._aniCount++;
				if (this._aniCount >= this._aniLoopMax) {
					this._aniCount = 0;
				}
				this._updateCount = 0;
			}
			this.updateInput();
		}
	}
}
Window_FullAni.prototype.updateInput = function () {
	if (Input.isTriggered('ok') || Input.isTriggered('cancel') || TouchInput.isTriggered()) {
		Input.clear();
		TouchInput.clear();
		this.stopAni();
	}
}
Window_FullAni.prototype.isBusy = function () {
	return this._playing;
}

