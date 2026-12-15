//===========================================================================
// shaokao.js                     
//===========================================================================

/*:
*@plugindesc 烧烤系统
*@author RocFly 2020/05/26 ver1.01150
*
*@help
* 使用说明：
* 	装上插件后，首先在插件参数中把各项参数设置一下，建立烤炉数据
*
* 	在游戏中，使用插件指令打开烤炉：
*
* 	插件指令：  打开烤炉 A B
* 	参数： A 烤炉种类ID（就是插件参数设置中配置好的烤炉，ID不小于1）
* 	参数： B 烤炉序号（每个序号都是一个单独的烤炉，互不影响，序号不能小于1）
*
* 在数据库中，给物品填写备注来设置烧烤材料和燃料：
* 
* 烧烤材料物品设置：
* <烧烤材料:id> id是烤炉种类序号，代表这种材料可以在这种烤炉中使用，可以用，号隔开来设置多种烤炉可用
* <烤熟物品:id> id是烤熟后获得的物品ID
* <烧烤时间:n>  n 是秒数，设置此材料烤多长时间烤熟，数字是现实中的秒数，设置为3，则3秒钟烤熟。
* 
* 
* -----------------------------------------------------------------
* @param allAtOnce
* @text 一次烤熟全部数量
* @desc 设置是否一次性烤熟全部放进去的数量还是一个一个烤
* @type Boolean
* @default true
* 
* @param textSet
* @text 显示文本设置:
* @desc 窗口显示的文本
* @type struct<texts>
*
* @param ovenList
* @text 烤炉列表
* @type struct<ovens>[]
*/
/*~struct~texts:
@param noItem
@text 没有可用的材料
@type text
@default 没有可用的材料

@param cmdStart
@text 开始
@type text
@default 开始

@param cmdStop
@text 停止
@type text
@default 停止

@param cmdItemIn
@text 放入材料
@type text
@default 放入材料

@param cmdItemOut
@text 取出材料
@type text
@default 取出材料

@param cmdFuelIn
@text 放入燃料
@type text
@default 放入燃料

@param cmdFuelOut
@text 取出燃料
@type text
@default 取出燃料

@param cmdClose
@text 关闭
@type text
@default 关闭

@param inNumber
@text 放入数量
@type text
@default 放入数量

@param outNumber
@text 取出数量
@type text
@default 取出数量

@param curNumber
@text 背包持有数
@type text
@default 背包持有数
*/

/*~struct~ovens:
@param ovenName
@text 烤炉名称
@type text

@param ovenPicture1
@text 烤炉没工作状态的图片
@dir img/system
@type file

@param ovenPicture2
@text 烤炉工作状态的图片
@dir img/system
@type file

@param ovenBackground
@text 烤炉背景图片
@dir img/pictures
@type file

@param useItem
@text 烤炉使用的燃料
@desc 作为烤炉燃料的物品ID
@type Number

@param barColor
@text 进度条颜色
@desc 设置进度条颜色（格式：#FFFFFF）16进制RGB数值
@type text
@default #FF9912

@param itemListX
@text 材料列表窗口坐标x
@type Number
@default 880

@param itemListY
@text 材料列表窗口坐标y
@type Number
@default 100

@param itemListWidth
@text 材料列表窗口宽度
@type Number
@default 360

@param itemListHeight
@text 材料列表窗口高度
@type Number
@default 400

@param itemX
@text 材料窗口坐标x
@type Number
@default 190

@param itemY
@text 材料窗口坐标x
@type Number
@default 190

@param itemWidth
@text 材料窗口宽度
@type Number
@default 360

@param fuelX
@text 燃料窗口坐标x
@type Number
@default 190

@param fuelY
@text 燃料窗口坐标y
@type Number
@default 560

@param fuelWidth
@text 燃料窗口宽度
@type Number
@default 360

@param commandX
@text 命令窗口坐标x
@type Number
@default 680

@param commandY
@text 命令窗口坐标y
@type Number
@default 100
*/

"use strict";

var $gameShaokao = null;

var ROC = {};

ROC.config	= PluginManager.parameters('shaokao');
var ovens = eval(ROC.config.ovenList) || [];
if (ovens){
    for (var i=0;i<ovens.length;i++){
    	ovens[i] = JSON.parse(ovens[i]);
    }
}
ROC.config.ovenList = ovens;
ROC.config.allAtOnce = ROC.config.allAtOnce === 'true' ? true : false;
ROC.config.textSet = JSON.parse(ROC.config.textSet);

/////////////////////////////////////////////////////////////////////////////////////////////////////////
///              Plugin Command
/////////////////////////////////////////////////////////////////////////////////////////////////////////

ROC._Game_Interpreter_pluginCommand = Game_Interpreter.prototype.pluginCommand;
Game_Interpreter.prototype.pluginCommand = function(command, args) {
    ROC._Game_Interpreter_pluginCommand.call(this, command, args);
    if (command === '打开烧烤') {
        var typeId = parseInt(args[0]);
        var ovenId = parseInt(args[1]);
        if (!typeId || !ovenId) return;
        if (typeId<1 || ovenId<1) return;
        var oven = $gameShaokao.ovenList[typeId-1]
        if (oven){
        	$gameShaokao.typeId = typeId-1;
        	$gameShaokao.ovenId = ovenId;
        	SceneManager.snapForBackground();
        	SceneManager.push(Scene_Shaokao)
        }
    }
}
/////////////////////////////////////////////////////////////////////////////////////////////////////////
///              Game_System
/////////////////////////////////////////////////////////////////////////////////////////////////////////
ROC._DataManager_createGameObjects = DataManager.createGameObjects;
DataManager.createGameObjects = function () {
    ROC._DataManager_createGameObjects.call(this);
    $gameShaokao = new Game_Shaokao();
};

ROC._DataManager_makeSaveContents = DataManager.makeSaveContents;
DataManager.makeSaveContents = function () {
    var contents = ROC._DataManager_makeSaveContents.call(this);
    contents.gameShaokao = $gameShaokao;
    return contents;
};

ROC._DataManager_extractSaveContents = DataManager.extractSaveContents;
DataManager.extractSaveContents = function(contents) {
	ROC._DataManager_extractSaveContents.call(this,contents)
	$gameShaokao = contents.gameShaokao;
	if ($gameShaokao === undefined){
		$gameShaokao = new Game_Shaokao();
	}else{
		$gameShaokao.ovenList = ROC.config.ovenList;
	}
}

/////////////////////////////////////////////////////////////////////////////////////////////////////////
///              Game_Shaokao
/////////////////////////////////////////////////////////////////////////////////////////////////////////

function Game_Shaokao(){
	this.initialize.apply(this,arguments);
}

Game_Shaokao.prototype.initialize = function(){
	this.ovenList = ROC.config.ovenList;
	this.ovens = [];
	this.typeId = -1;
	this.ovenId = 0;
}

Game_Shaokao.prototype.update = function(){
	if (SceneManager._scene instanceof Scene_Menu 	||
		SceneManager._scene instanceof Scene_Title 	||
		SceneManager._scene instanceof Scene_Save 	||
		SceneManager._scene instanceof Scene_Load){
		return;
	}
	this.ovens.forEach((o)=>{
		o.forEach((p)=>{
			if (p) {p.update();}
		})
	})
}

Game_Shaokao.prototype.param = function(){
	if (this.typeId < 0) return {};
	return this.ovenList[this.typeId]
}

Game_Shaokao.prototype.start = function(){
	this.checkOvens();
	this.ovens[this.typeId][this.ovenId].start();
}

Game_Shaokao.prototype.stop = function(){
	this.checkOvens();
	this.ovens[this.typeId][this.ovenId].stop();
}

Game_Shaokao.prototype.isWorking = function(){
	this.checkOvens();
	return this.ovens[this.typeId][this.ovenId].isWorking;
}

Game_Shaokao.prototype.getTime = function(){
	this.checkOvens();
	return this.ovens[this.typeId][this.ovenId].currentTime;
}
Game_Shaokao.prototype.getItemTime = function(){
	this.checkOvens();
	return this.ovens[this.typeId][this.ovenId].itemTime;
}
Game_Shaokao.prototype.getItem = function(){
	this.checkOvens();
	return this.ovens[this.typeId][this.ovenId].currentItem;
}

Game_Shaokao.prototype.getFuelItem = function(){
	this.checkOvens();
	return this.ovens[this.typeId][this.ovenId].fuelItem;
}

Game_Shaokao.prototype.getFuelNumber = function(){
	this.checkOvens();
	return this.ovens[this.typeId][this.ovenId].fuelNumber;
}

Game_Shaokao.prototype.getNumber = function(){
	this.checkOvens();
	return this.ovens[this.typeId][this.ovenId].currentNumber;
}

Game_Shaokao.prototype.setItem = function(itemId){
	this.checkOvens();
	this.ovens[this.typeId][this.ovenId].currentItem = itemId;
}

Game_Shaokao.prototype.setNumber = function(number){
	this.checkOvens();
	this.ovens[this.typeId][this.ovenId].currentNumber = number;
}

Game_Shaokao.prototype.setFuelNumber = function(number){
	this.checkOvens();
	this.ovens[this.typeId][this.ovenId].fuelNumber = number;
}

Game_Shaokao.prototype.checkOvens = function(){
	if (!this.ovens[this.typeId]){
		this.ovens[this.typeId] = [];
	}
	if (!this.ovens[this.typeId][this.ovenId]){
		var oven = new Game_Oven();
		var id = $gameShaokao.typeId;
		var itemId = $gameShaokao.ovenList[id].useItem;
		oven.id = this.ovenId
		oven.fuelItem = itemId;
		this.ovens[this.typeId][this.ovenId] = oven;
	}
}

function Game_Oven(){
	this.initialize.apply(this,arguments);
}

Game_Oven.prototype.initialize = function(){
	this.id = 0;
	this.currentItem = 0;
	this.currentNumber = 0;
	this.tragetItem = 0;
	this.fuelNumber = 0;
	this.fuelItem = 0;
	this.currentFuelId = 0;
	this.currentTime = 0;
	this.itemTime = 0;
	this.isWorking = false;
}

Game_Oven.prototype.update = function(){
	if (this.isWorking){
		this.currentTime ++
		if (this.currentTime >= this.itemTime){
			this.completed();
		}
	}
}

Game_Oven.prototype.completed = function(){
	var traget = $dataItems[this.tragetItem];
	this.currentTime = 0;
	if (ROC.config.allAtOnce){
		var number = Math.min(this.fuelNumber , this.currentNumber)
		if (traget)	$gameParty.gainItem(traget,number);
		this.currentNumber -= number;
		this.fuelNumber -= number;
	}else{
		if (traget)	$gameParty.gainItem(traget,1);
		this.currentNumber--;
		this.fuelNumber--;
	}
	if (!this.check()){ this.stop(); }
}

Game_Oven.prototype.check = function(){
	var item = $dataItems[this.currentItem];
	if (!item) return false;
	var fuel = $dataItems[this.fuelItem];
	if (!fuel) return false;
	if (this.currentNumber < 1) {
		this.currentItem = 0;
		return false;
	}
	if (this.fuelNumber < 1) return false;
	var tragetId = item.meta.烤熟物品;
	if (!tragetId) return false;
	var tragetItem = $dataItems[tragetId];
	if (!tragetItem) return false;
	this.tragetItem = tragetId;
	var time = item.meta.烧烤时间;
	if (!time) return false;
	this.itemTime = time * 60;
	return true;
}

Game_Oven.prototype.start = function(){
	if (this.check()){
		this.currentTime = 0;
		this.isWorking = true;
	}
}

Game_Oven.prototype.stop = function(){
	this.currentTime = 0;
	this.isWorking = false;
}

///////////////////////////////////////////////
///              Scene_Base					///
///////////////////////////////////////////////
ROC.Scene_Base_create = Scene_Base.prototype.create;
Scene_Base.prototype.create = function() {
	ROC.Scene_Base_create.call(this);
	if ($gameShaokao){
		this._shaokao = $gameShaokao;
	}
};

ROC.Scene_Base_update = Scene_Base.prototype.update;
Scene_Base.prototype.update = function() {
	ROC.Scene_Base_update.call(this);
    if (this._shaokao){
    	this._shaokao.update();
    }
};

///////////////////////////////////////////////
///              Scene_Shaokao				///
///////////////////////////////////////////////

function Scene_Shaokao(){
	this.initialize.apply(this,arguments);
}

Scene_Shaokao.prototype = Object.create(Scene_Base.prototype);
Scene_Shaokao.prototype.constructor = Scene_Shaokao;

Scene_Shaokao.prototype.initialize = function(){
	Scene_Base.prototype.initialize.call(this);
	if ($gameShaokao.typeId < 0){
		this.popScene();
	}
	this._loadImg1 = false;
	this._loadImg2 = false;
	this._isWorking = false;
}

Scene_Shaokao.prototype.create = function() {
    Scene_Base.prototype.create.call(this);
    this.createBackground();
    this.createOvenImage();
    // this.createWindowLayer();
    this.createAllWindows();
};

Scene_Shaokao.prototype.start = function() {
    Scene_Base.prototype.start.call(this);
    this._commandWindow.open();
    this._commandWindow.activate();
    this._commandWindow.selectFirst();
};

Scene_Shaokao.prototype.createBackground = function() {
	var id = $gameShaokao.typeId
	Scene_MenuBase.prototype.createBackground.call(this);
	var background = $gameShaokao.ovenList[id].ovenBackground;
	if (background){
	    this._custombackSprite = new Sprite(ImageManager.loadPicture(background));
	    this.addChild(this._custombackSprite);
	}
};

Scene_Shaokao.prototype.createOvenImage = function() {
	var id = $gameShaokao.typeId
	this._ovenImage1 = ImageManager.loadSystem($gameShaokao.ovenList[id].ovenPicture1);
	this._ovenImage2 = ImageManager.loadSystem($gameShaokao.ovenList[id].ovenPicture2);
    this._ovenSprite1 = new Sprite(this._ovenImage1);
    this._ovenSprite2 = new TilingSprite(this._ovenImage2);
    this._ovenSprite1.visible = false;
    this._ovenSprite2.visible = false;
    this._ovenSpriteCount = 0;
    this.addChild(this._ovenSprite1);
    this.addChild(this._ovenSprite2);
    this._needUpdate = true;
};

Scene_Shaokao.prototype.createAllWindows = function() {
	this.createItemListWindow();
	this.createCurrenItemWindow();
	this.createFuelItemWindow();
	this.createNumberWindow();
	this.createCommandWindow();

	this._itemWindow.x = eval($gameShaokao.param().itemListX) || 880;
	this._itemWindow.y = eval($gameShaokao.param().itemListY) || 100;
	this._itemWindow.width = eval($gameShaokao.param().itemListWidth) || 360;
	this._itemWindow.height = eval($gameShaokao.param().itemListHeight) || 400;

	this._currentItemWindow.x = eval($gameShaokao.param().itemX) || 190;
	this._currentItemWindow.y = eval($gameShaokao.param().itemY) || 190;
	this._currentItemWindow.width = eval($gameShaokao.param().itemWidth) || 360;

	this._fuelItemWindow.x = eval($gameShaokao.param().fuelX) || 190;
	this._fuelItemWindow.y = eval($gameShaokao.param().fuelY) || 560;
	this._fuelItemWindow.width = eval($gameShaokao.param().fuelWidth) || 360;

	this._commandWindow.x = eval($gameShaokao.param().commandX) || 680;
	this._commandWindow.y = eval($gameShaokao.param().commandY) || 100;
};

Scene_Shaokao.prototype.createItemListWindow = function() {
	this._itemWindow = new Oven_ItemWindow();
	this._itemWindow.setHandler('ok',  		this.onItemOk.bind(this));
	this._itemWindow.setHandler('cancel',  	this.onItemCancel.bind(this));
	this._itemWindow.setHandler('in',  		this.onItemIn.bind(this));
	this.addChild(this._itemWindow);
};

Scene_Shaokao.prototype.createCommandWindow = function() {
	this._commandWindow = new Oven_CommandWindow(600,100);
	this._commandWindow.setHandler('start',  this.onCommandStart.bind(this));
	this._commandWindow.setHandler('end',  this.onCommandEnd.bind(this));
	this._commandWindow.setHandler('out',  this.onCommandOut.bind(this));
	this._commandWindow.setHandler('fuelIn',  this.onCommandFuelIn.bind(this));
	this._commandWindow.setHandler('fuelOut',  this.onCommandFuelOut.bind(this));
	this._commandWindow.setHandler('in',  this.onCommandIn.bind(this));
	this._commandWindow.setHandler('cancel',  this.popScene.bind(this));
	this.addChild(this._commandWindow);
}

Scene_Shaokao.prototype.createCurrenItemWindow = function() {
	this._currentItemWindow = new Oven_currentItemWindow();
	this._currentItemWindow.setHandler('out',  this.onItemOut.bind(this));
	this.addChild(this._currentItemWindow);
};

Scene_Shaokao.prototype.createFuelItemWindow= function() {
	this._fuelItemWindow = new Oven_fuelItemWindow();
	this._fuelItemWindow.setHandler('numberOk', this.onFuelNumberOk.bind(this));
	this.addChild(this._fuelItemWindow);
};

Scene_Shaokao.prototype.createNumberWindow= function() {
	this._numberInput = new Oven_NumberInput();
	this._numberInput.setHandler('cancel', this.onNumberCancel.bind(this))
	this.addChild(this._numberInput);
};

Scene_Shaokao.prototype.onCommandStart = function(){
	$gameShaokao.start();
	this._commandWindow.activate();
}

Scene_Shaokao.prototype.onFuelNumberOk = function(){
	this._commandWindow.activate();
}

Scene_Shaokao.prototype.onCommandEnd = function(){
	$gameShaokao.stop();
	this._commandWindow.activate();
}
Scene_Shaokao.prototype.onCommandIn = function(){
	this._commandWindow.deactivate();
	this._itemWindow.activate();
	this._itemWindow.selectLast();
}

Scene_Shaokao.prototype.onCommandFuelIn = function(){
	var itemId = $gameShaokao.getFuelItem();
	var item = $dataItems[itemId];
	var num = $gameParty.numItems(item);
	this._commandWindow.deactivate();
	this._fuelItemWindow.numberMode = 'in';
	this._numberInput.open();
	this._numberInput.start(this._fuelItemWindow,ROC.config.textSet.inNumber+'\n\\}'+ROC.config.textSet.curNumber+' '+num+'\\{',num);
}

Scene_Shaokao.prototype.onCommandFuelOut = function(){
	var num = $gameShaokao.getFuelNumber();
	this._commandWindow.deactivate();
	this._fuelItemWindow.numberMode = 'out';
	this._numberInput.open();
	this._numberInput.start(this._fuelItemWindow,ROC.config.textSet.outNumber,num);
}

Scene_Shaokao.prototype.onCommandOut = function(){
	var num = this._currentItemWindow.currentItemNumber();
	this._commandWindow.deactivate();
	this._numberInput.open();
	this._numberInput.start(this._currentItemWindow,ROC.config.textSet.outNumber,num);
}

Scene_Shaokao.prototype.onItemOk = function(){
	var num = this._itemWindow.currentItemNumber();
	this._itemWindow.deactivate();
	this._numberInput.open()
	this._numberInput.start(this._itemWindow,ROC.config.textSet.inNumber,num);
}

Scene_Shaokao.prototype.onItemCancel = function(){
	this._itemWindow.deselect();
	this._itemWindow.deactivate();
	this._commandWindow.activate();
}

Scene_Shaokao.prototype.onItemIn = function(){
	this._itemWindow.deactivate();
	this._itemWindow.deselect();
	this._commandWindow.activate();
}

Scene_Shaokao.prototype.onItemOut = function(){
	this._itemWindow.refresh();
	this._commandWindow.activate();
}

Scene_Shaokao.prototype.onNumberCancel = function(){
	if (this._numberInput._callWindow === this._itemWindow){
		this._itemWindow.activate();
	}else{
		this._commandWindow.activate();
	}
}
Scene_Shaokao.prototype.update = function(){
	Scene_Base.prototype.update.call(this);
	if (this._needUpdate){
		if (this._ovenImage1.isReady() && this._ovenImage2.isReady()){
			this._needUpdate = false;
			var w1 = this._ovenImage1.width;
			var h1 = this._ovenImage1.height;
			this._ovenSprite1.setFrame(0,0,w1,h1/2);
			var w2 = this._ovenImage2.width;
			var h2 = this._ovenImage2.height;
			this._ovenSprite2.move(0,0,w2,h2/15)
		}
	}else{
		if ($gameShaokao.isWorking()){
			this._ovenSprite2.visible = true;
			this._ovenSprite1.visible = false;
			this._ovenSpriteCount ++;
			if (this._ovenSpriteCount > 5){
				this._ovenSprite2.origin.y -= this._ovenImage2.height/15;
				this._ovenSpriteCount = 0;
			}
		}else{
			this._ovenSprite2.visible = false;
			this._ovenSprite1.visible = true;
			if ($gameShaokao.getFuelNumber() > 0){
				this._ovenSprite1.setFrame(0,0,this._ovenImage1.width,this._ovenImage1.height/2);
			}else{
				this._ovenSprite1.setFrame(0,this._ovenImage1.height/2,this._ovenImage1.width,this._ovenImage1.height/2);
			}
		}
	}
}
/////////////////////////////////////////////////
///              Oven_ItemWindow			  ///
/////////////////////////////////////////////////

function Oven_ItemWindow() {
    this.initialize.apply(this, arguments);
}

Oven_ItemWindow.prototype = Object.create(Window_Selectable.prototype);
Oven_ItemWindow.prototype.constructor = Oven_ItemWindow;

Oven_ItemWindow.prototype.initialize = function(x,y) {
	var w = 360;
	var h = 500;
	var y = 100;
	var x = 880;
	Window_Selectable.prototype.initialize.call(this,x,y,w,h);
	this._lastIndex = 0;
	this.refresh();
}

Oven_ItemWindow.prototype.selectLast = function() {
	if (this._lastIndex < 0){
		this._lastIndex = 0;
	}else if (this._lastIndex >= this._list.length){
		this._lastIndex = this._list.length > 0 ? this._list.length-1 : 0;
	}
	this.select(this._lastIndex)
}

Oven_ItemWindow.prototype.select = function(index) {
    if (index >= 0 && index < this.maxItems()) this._lastIndex = index;
    Window_Selectable.prototype.select.call(this,index)
};

Oven_ItemWindow.prototype.makeItemList = function() {
	this._list = []
		console.log(this._list)
    var items = $gameParty.allItems().filter(function(item) {
        return DataManager.isItem(item);
    });
    if (items){
    	items.forEach((o)=>{
    		if (o.meta.烧烤材料){
    			var ovenid = o.meta.烧烤材料.split(',')
    			ovenid.forEach((id)=>{
	    			if (parseInt(id) == $gameShaokao.typeId + 1){
	    				this._list.push(o)
	    			}
    			})
    		}
    	})
    }
    if (this._list.length < 1){
    	this._list.push(ROC.config.textSet.noItem)
    }
    	console.log(this._list)
};

Oven_ItemWindow.prototype.currentItemNumber = function(){
	var item = this._list[this._index]
	if (item){
		return $gameParty.numItems(item);
	}else{
		return 0;
	}
}

Oven_ItemWindow.prototype.drawItem = function(index) {
    var item = this._list[index];
    var numberWidth = this.numberWidth();
    var rect = this.itemRect(index);
    rect.width -= this.textPadding();
    if (item == ROC.config.textSet.noItem){
    	this.changePaintOpacity(false);
    	this.drawText(ROC.config.textSet.noItem,rect.x+Window_Base._iconWidth,rect.y);
    }else{
	    if (item) {
	    	this.changePaintOpacity(1);
	        this.drawItemName(item, rect.x, rect.y, rect.width - numberWidth);
	        this.drawItemNumber(item, rect.x, rect.y, rect.width);
	    }
	}
};

Oven_ItemWindow.prototype.drawItemNumber = function(item, x, y, width) {
      this.drawText('×'+$gameParty.numItems(item), x, y, width, 'right');
};
Oven_ItemWindow.prototype.isCurrentItemEnabled = function() {
    return !!this.item();
};
Oven_ItemWindow.prototype.numberWidth = function() {
    return this.textWidth('x000');
};

Oven_ItemWindow.prototype.maxItems = function() {
    return this._list ? this._list.length : 1;
};

Oven_ItemWindow.prototype.item = function() {
   	var item = this._list[this.index()];
  	if (item){
   		return $dataItems[item.id];;
   	}
   	return null;
};

Oven_ItemWindow.prototype.onNumberInput = function(number) {
	if (number < 1) return;
	var item = this.item()
	if (item){
		var oldId = $gameShaokao.getItem();
		var oldNumber = $gameShaokao.getNumber();
		if (oldId === item.id){
			$gameShaokao.setNumber(number + oldNumber);
		}else{
			$gameShaokao.setItem(item.id);
			$gameShaokao.setNumber(number);
			var oldItem = $dataItems[oldId];
			if (oldItem){
				if (oldNumber > 0){
					$gameParty.gainItem(oldItem,oldNumber)
				}
			}
		}
		$gameParty.loseItem(item,number);
		this.refresh();
	    this.callHandler('in');
	}
};

Oven_ItemWindow.prototype.refresh = function() {
    if (this.contents) {
        this.contents.clear();
        this.makeItemList();
        this.drawAllItems();
    }
};
Oven_ItemWindow.prototype.currentIndex = function(){
	return this._index;
}
///////////////////////////////////////////////////////////
///              Oven_currentItemWindow		            ///
///////////////////////////////////////////////////////////

function Oven_currentItemWindow() {
    this.initialize.apply(this, arguments);
}

Oven_currentItemWindow.prototype = Object.create(Window_Selectable.prototype);
Oven_currentItemWindow.prototype.constructor = Oven_currentItemWindow;

Oven_currentItemWindow.prototype.initialize = function(x,y) {
	var w = 360;
	var h = this.fittingHeight(1)
	var x = 180;
	var y = 150;

	Window_Selectable.prototype.initialize.call(this,x,y,w,h);
}

Oven_currentItemWindow.prototype.maxItems = function(x,y) {
	return 1;
}
Oven_currentItemWindow.prototype.currentItemNumber = function(){
	return $gameShaokao.getNumber();
}

Oven_currentItemWindow.prototype.onNumberInput = function(number){
	var id = $gameShaokao.getItem();
	var item = $dataItems[id];
	var oldNumber = $gameShaokao.getNumber();
	if (number > oldNumber){
		number = oldNumber;
	}
	var newNumber = oldNumber - number;
	if (newNumber < 0){
		newNumber = 0;
	}
	$gameShaokao.setNumber(newNumber)
	if (newNumber == 0){
		$gameShaokao.setItem(0);
	}
	if (item){
		$gameParty.gainItem(item,number);
	}
	this.callHandler('out');
}

Oven_currentItemWindow.prototype.drawItem = function(index){
	var itemId = $gameShaokao.getItem();
	if (itemId){
		this.drawProgressBar();
		var rect = this.itemRect(index);
		var item = $dataItems[itemId];
		var number = $gameShaokao.getNumber();
		this.drawIcon(item.iconIndex,rect.x,rect.y+1);
		this.drawText(item.name,rect.x + Window_Base._iconWidth,rect.y+1)
		this.drawText('×'+number,rect.x,rect.y+1,rect.width,'right')
	}
}
Oven_currentItemWindow.prototype.drawProgressBar = function(index){
	if ($gameShaokao.isWorking()){
		var max = $gameShaokao.getItemTime();
		var cur = $gameShaokao.getTime();
		var width = this.width - this.standardPadding()*2;
		var height = this.height - this.standardPadding()*2;
		this.contents.fillRect(0,0,(cur/max)*width,height,$gameShaokao.param().barColor)
	}
}
Oven_currentItemWindow.prototype.update = function(index){
	this.refresh();
}
Oven_currentItemWindow.prototype.currentIndex = function(index){
	return 0;
}
///////////////////////////////////////////////////////////
///              Oven_fuelItemWindow		            ///
///////////////////////////////////////////////////////////

function Oven_CommandWindow() {
    this.initialize.apply(this, arguments);
    this.openness=0;
    this.deactivate();
}

Oven_CommandWindow.prototype = Object.create(Window_Command.prototype);
Oven_CommandWindow.prototype.constructor = Oven_CommandWindow;

Oven_CommandWindow.prototype.windowWidth = function() {
    return 200;
};

Oven_CommandWindow.prototype.makeCommandList = function() {
	this.addCommand(ROC.config.textSet.cmdStart,'start',true);
	this.addCommand(ROC.config.textSet.cmdStop,'end',true);
	this.addCommand(ROC.config.textSet.cmdItemIn,'in',true);
	this.addCommand(ROC.config.textSet.cmdItemOut,'out',true);
	this.addCommand(ROC.config.textSet.cmdFuelIn,'fuelIn',true);
	this.addCommand(ROC.config.textSet.cmdFuelOut,'fuelOut',true);
	this.addCommand(ROC.config.textSet.cmdClose,'cancel',true);
};

Oven_CommandWindow.prototype.processOk = function() {
	if (this.isCommandEnabled(this.index())){
		Window_Command.prototype.processOk.call(this);
	}else{
		SoundManager.playBuzzer();
	}
};
Oven_CommandWindow.prototype.selectFirst = function() {
	for (var i =0; i< this.maxItems(); i++){
		if (this.isCommandEnabled(i)){
			this.select(i);
			return;
		}
	}
	this.select(0);
};

Oven_CommandWindow.prototype.isCommandEnabled = function(index) {
    switch (index){
    	case 0:
    		return !$gameShaokao.isWorking() && $gameShaokao.getNumber() > 0 
    					&& $gameShaokao.getFuelNumber() > 0;
    	case 1:
	    	return $gameShaokao.isWorking();
	    case 2:
	    	return !$gameShaokao.isWorking();
	    case 3:
	    	return $gameShaokao.getItem() > 0 &&  !$gameShaokao.isWorking();
	    case 4:
	    	return !$gameShaokao.isWorking();
	    case 5:
	    	return $gameShaokao.getFuelNumber() > 0 && !$gameShaokao.isWorking();
	    case 6:
	    	return true;
    }
    return false;
};

Oven_CommandWindow.prototype.itemTextAlign = function() {
    return 'center';
};

Oven_CommandWindow.prototype.update = function() {
    Window_Command.prototype.update.call(this);
    this.refresh();
};
///////////////////////////////////////////////////////////
///              Oven_fuelItemWindow		            ///
///////////////////////////////////////////////////////////

function Oven_fuelItemWindow() {
    this.initialize.apply(this, arguments);
}

Oven_fuelItemWindow.prototype = Object.create(Window_Selectable.prototype);
Oven_fuelItemWindow.prototype.constructor = Oven_fuelItemWindow;

Oven_fuelItemWindow.prototype.initialize = function(x,y) {
	var w = 360;
	var h = this.fittingHeight(1)
	var x = 180;
	var y = 420;
	Window_Selectable.prototype.initialize.call(this,x,y,w,h);
	this.numberMode = ''
	this.refresh();
}

Oven_fuelItemWindow.prototype.maxItems = function(x,y) {
	return 1;
}
Oven_fuelItemWindow.prototype.currentItemNumber = function(){
	return $gameShaokao.getFuelNumber();
}

Oven_fuelItemWindow.prototype.onNumberInput = function(number){
	if (this.numberMode === 'out'){
		var id = $gameShaokao.getFuelItem();
		var item = $dataItems[id];
		var oldNumber = $gameShaokao.getFuelNumber();
		if (number > oldNumber){
			number = oldNumber;
		}
		var newNumber = oldNumber - number;
		if (newNumber < 0){
			newNumber = 0;
		}
		$gameShaokao.setFuelNumber(newNumber)
		if (item){
			$gameParty.gainItem(item,number);
		}
	}else if (this.numberMode === 'in'){
		if (number > 0){
			var id = $gameShaokao.getFuelItem();
			var item = $dataItems[id];
			var oldNumber = $gameShaokao.getFuelNumber();
			if (item){
				var newNumber = oldNumber + number;
				$gameShaokao.setFuelNumber(newNumber);
				$gameParty.loseItem(item,number)
			}
		}
	}
	this.callHandler('numberOk');
}

Oven_fuelItemWindow.prototype.drawItem = function(index){
	var itemId = $gameShaokao.getFuelItem();
	if (itemId){
		var rect = this.itemRect(index);
		var item = $dataItems[itemId];
		var number = $gameShaokao.getFuelNumber();
		this.drawIcon(item.iconIndex,rect.x,rect.y+1);
		this.drawText(item.name,rect.x + Window_Base._iconWidth,rect.y+1)
		this.drawText('×'+number,rect.x,rect.y+1,rect.width,'right')
	}	
}

Oven_fuelItemWindow.prototype.update = function(index){
	this.refresh();
}
Oven_fuelItemWindow.prototype.currentIndex = function(index){
	return 0;
}

///////////////////////////////////////////////////////////
///                 Oven_NumberInput		            ///
///////////////////////////////////////////////////////////
function Oven_NumberInput() {
    this.initialize.apply(this, arguments);
}

Oven_NumberInput.prototype = Object.create(Window_Selectable.prototype);
Oven_NumberInput.prototype.constructor = Oven_NumberInput;

/* 初始化 */
Oven_NumberInput.prototype.initialize = function() {
    Window_Selectable.prototype.initialize.call(this, 0, 0, 0, 0);
    this._maxNum = 0;
    this._number = 0;
    this._maxDigits = 1;
    this.openness = 0;
    this._callWindow = null;
    this._inputText = ''
    this.createButtons();
    this.deactivate();
};

/* 开始 */
Oven_NumberInput.prototype.start = function(callWindow,text,maxNum) {
	this._inputText = text;
	this._maxNum = maxNum;
	this._callWindow = callWindow;
    this._number = Math.min(1,maxNum);
    this.updatePlacement();
    this.placeButtons();
    this.createContents();
    this.refresh();
    this.open();
    this.activate();
    this.select(0);
};

/* 更新位置 */
Oven_NumberInput.prototype.updatePlacement = function() {
	var spacing = 8;
	var rect = this._callWindow.itemRect(this._callWindow.currentIndex());
    this.width = this.windowWidth();
    this.height = this.windowHeight();
    this.y = this._callWindow.y + rect.y + rect.height + this._callWindow.standardPadding();
    if (this.y + this.height >= Graphics.boxHeight - 10 ){
    	this.y = this._callWindow.y + rect.y + rect.height - this.height - this.standardPadding();
    }
    this.x = this._callWindow.x + (this._callWindow.width - this.width) /2;
};

/* 窗口宽 */
Oven_NumberInput.prototype.windowWidth = function() {
    return 400;
};

/* 窗口高 */
Oven_NumberInput.prototype.windowHeight = function() {
    return 180;
};

/* 最大列数 */
Oven_NumberInput.prototype.maxCols = function() {
    return 1;
};

/* 最大项目数 */
Oven_NumberInput.prototype.maxItems = function() {
    return 1;
};

/* 间隔 */
Oven_NumberInput.prototype.spacing = function() {
    return 0;
};

/* 项目宽 */
Oven_NumberInput.prototype.itemWidth = function() {
    return Math.max(this.textWidth(this._maxNum),this.textWidth('000'));
};

/* 创建按钮 */
Oven_NumberInput.prototype.createButtons = function() {
    var bitmap = ImageManager.loadSystem('SmallButton');
    var buttonWidth = 36;
    var buttonHeight = 36;
    this._buttons = [];
    for (var i = 0; i < 6; i++) {
        var button = new Sprite_Button();
        var x = buttonWidth * i;
        var w = buttonWidth;
        button.bitmap = bitmap;
        button.setColdFrame(x, 0, w, buttonHeight);
        button.setHotFrame(x, buttonHeight, w, buttonHeight);
        button.visible = false;
        this._buttons.push(button);
        this.addChild(button);
    }
    this._buttons[0].setClickHandler(this.onButtonMin.bind(this));
    this._buttons[1].setClickHandler(this.onButtonDown.bind(this));
    this._buttons[2].setClickHandler(this.onButtonUp.bind(this));
    this._buttons[3].setClickHandler(this.onButtonMax.bind(this));
    this._buttons[4].setClickHandler(this.onButtonOk.bind(this));
    this._buttons[5].setClickHandler(this.onButtonCancel.bind(this));

};

/* 放置按钮 */
Oven_NumberInput.prototype.placeButtons = function() {
    var numButtons = this._buttons.length;
    var spacing = 4;
    var totalWidth = -spacing;
    for (var i = 0; i < numButtons; i++) {
        totalWidth += this._buttons[i].width + spacing;
    }
    var x = (this.width - totalWidth) / 2;
    for (var j = 0; j < numButtons; j++) {
        var button = this._buttons[j];
        button.x = x;
        button.y = this.buttonY();
        x += button.width + spacing;
    }
};

/* 更新按钮可见性 */
Oven_NumberInput.prototype.updateButtonsVisiblity = function() {
    if (this.openness>=255) {
        this.showButtons();
    } else {
        this.hideButtons();
    }
};

/* 显示按钮 */
Oven_NumberInput.prototype.showButtons = function() {
    for (var i = 0; i < this._buttons.length; i++) {
        this._buttons[i].visible = true;
    }
};

/* 隐藏按钮 */
Oven_NumberInput.prototype.hideButtons = function() {
    for (var i = 0; i < this._buttons.length; i++) {
        this._buttons[i].visible = false;
    }
};

/* 按钮 Y 坐标 */
Oven_NumberInput.prototype.buttonY = function() {
    var spacing = 64;
    return this.height - spacing;
};

/* 更新 */
Oven_NumberInput.prototype.update = function() {
    Window_Selectable.prototype.update.call(this);
    this.updateButtonsVisiblity();
    this.processDigitChange();
};

/* 处理数字改变 */
Oven_NumberInput.prototype.processDigitChange = function() {
    if (this.isOpenAndActive()) {
        if (Input.isRepeated('up')) {
            this.changeDigit(true);
        } else if (Input.isRepeated('down')) {
            this.changeDigit(false);
        }
    }
};

/* 改变数字 */
Oven_NumberInput.prototype.changeDigit = function(up) {
    var n = this._number
    if (up) {
        n++;
    } else {
        n--;
    }
    if ( n < 0) n = 0;
    if ( n > this._maxNum ) n = this._maxNum;
    this._number = n;
    this.refresh();
    SoundManager.playCursor();
};

/* 是否触摸确定启用 */
Oven_NumberInput.prototype.isTouchOkEnabled = function() {
    return false;
};

/* 是否确定启用 */
Oven_NumberInput.prototype.isOkEnabled = function() {
    return true;
};

/* 是否取消启用 */
Oven_NumberInput.prototype.isCancelEnabled = function() {
    return true;
};

/* 是否确定触发 */
Oven_NumberInput.prototype.isOkTriggered = function() {
    return Input.isTriggered('ok');
};

/* 处理确定 */
Oven_NumberInput.prototype.processOk = function() {
    SoundManager.playOk();
    this.updateInputData();
    this.deactivate();
    this.close();
    this._callWindow.activate();
    this._callWindow.onNumberInput(this._number)
};

Oven_NumberInput.prototype.processCancel = function() {
    SoundManager.playCancel();
    this.updateInputData();
    this.deactivate();
    this.close();
    this.callCancelHandler();
};

/* 处理上翻页 */
Oven_NumberInput.prototype.processPageup = function() {
	this.onButtonMax();
};

/* 处理下翻页 */
Oven_NumberInput.prototype.processPagedown = function() {
	this.onButtonMin();
};

/* 滚动向下 */
Oven_NumberInput.prototype.scrollDown = function() {
	this.changeDigit(false);
};

/* 滚动向上 */
Oven_NumberInput.prototype.scrollUp = function() {
	this.changeDigit(true);
};

/* 绘制项目 */
Oven_NumberInput.prototype.drawItem = function(index) {
    var rect = this.itemRect(index);
    var align = 'right';
    this.resetTextColor();
    this.drawText(this._number, rect.x, rect.y, rect.width, align);
};

/* 当按钮-向上 */
Oven_NumberInput.prototype.onButtonUp = function() {
    this.changeDigit(true);
};

/* 当按钮-向下 */
Oven_NumberInput.prototype.onButtonDown = function() {
    this.changeDigit(false);
};

Oven_NumberInput.prototype.onButtonMax = function() {
    this._number = this._maxNum;
    SoundManager.playCursor();
    this.refresh();
};

Oven_NumberInput.prototype.onButtonMin = function() {
    this._number = 0;
    SoundManager.playCursor();
    this.refresh();
};
Oven_NumberInput.prototype.onButtonCancel = function(){
	this.processCancel();
	this.hideButtons();
}
/* 当按钮-确定 */
Oven_NumberInput.prototype.onButtonOk = function() {
    this.processOk();
    this.hideButtons();
};

Oven_NumberInput.prototype.itemRect = function(index) {
    var rect = new Rectangle();
    var maxCols = this.maxCols();
    rect.width = this.itemWidth();
    rect.height = this.itemHeight();
    rect.x = 210 + index % maxCols * (rect.width + this.spacing()) - this._scrollX;
    rect.y = 26 + Math.floor(index / maxCols) * rect.height - this._scrollY;
    return rect;
};

Oven_NumberInput.prototype.refresh = function() {
    if (this.contents) {
        this.contents.clear();
        this.drawTextEx(this._inputText,50,26)
        this.drawAllItems();
    }
};

/* 处理处理 */
Oven_NumberInput.prototype.processHandling = function() {
    if (this.isOpenAndActive()) {
        if (this.isOkEnabled() && this.isOkTriggered()) {
            this.processOk();
        } else if (this.isCancelEnabled() && this.isCancelTriggered()) {
            this.processCancel();
        } else if (Input.isTriggered('pagedown')){
            this.processPagedown();
        } else if (Input.isTriggered('pageup')){
            this.processPageup();
        }
    }
};
