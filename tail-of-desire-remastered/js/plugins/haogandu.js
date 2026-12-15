//===========================================================================
// haogandu.js                     
//===========================================================================
//version 1.01 2020/05/18
/*:
*@plugindesc 好感度系统
*@author ROC鹏程万里
*
*@help
* ----------------------------------------------------------------
* 插件指令：（命令和参数用空格隔开）
* 【添加人物指令】
* 
* 好感度 添加人物 [角色ID] 
*
* 说明：向好感度数据中添加一个人物，[角色ID]为数据库中这个角色的编号
*       添加过的人物才会显示到好感度界面中
* ------------------------------------------------------------------
*【好感度增减指令】
*
* 好感度 增加 [角色ID] [数值]
* 好感度 减少 [角色ID] [数值]
* 
* 例：好感度 增加 2 1
* 这样就使2号角色增加1点好感度
* ----------------------------------------------------------------
*【指数设置指令】
*
* 好感度 指数设置 [角色ID] [指数ID] [数值]
* 
* [角色ID]    角色数据库中的编号(需要已经添加过这个人物才有效)
* [指数ID]    插件参数配置中设置的指数序号 0=好感度
* [数值]      操作的数值
* 将[角色ID]这个人物的[指数ID]指数设置为该数值
* 
* 例 将角色3的2号指数设置为20：
* 
*     好感度 指数设置 3 2 20
*
* ---------------------------------------------------------------- 
* 【指数增减指令】
* 
* 好感度 指数增加 [角色ID] [指数ID] [数值]
* 好感度 指数减少 [角色ID] [指数ID] [数值]
*
* 喜好物品 添加 [角色ID] [物品ID] （添加单个物品）
* 喜好物品 添加 [角色ID] [物品ID],[物品ID],[物品ID],[....] （添加多个物品中间用逗号隔开）
*
* 说明；
*
* [角色ID]    角色数据库中的编号(需要已经添加过这个人物才有效)
* [指数ID]    插件参数配置中设置的指数序号 0=好感度
* [数值]      操作的数值
* [物品ID]    数据库中物品中的编号
*
* 例：好感度 增加指数 3 1 1
* 这样就对3号角色的1号指数增加1点
* 
* 例：好感度 减少指数 2 2 1
* 这样就对2号角色减少1点2号指数
*
* ----------------------------------------------------------------
*【获取人物好感度】
* 获取好感度要使用脚本
* 
*脚本：
*
* $gameLikeSystem.HaoGan(actorId)
*
* 参数说明：  actorId 角色ID  指定数据库中的人物ID
* 
* 例： 如果想知道目前2号女主的好感度是多少：
* 
* 变量操作： 变量0001 = 脚本：$gameLikeSystem.getParam(2)
* 
*
* ----------------------------------------------------------------
* 【获取当前指数】
* 获取指数要使用脚本
* 
*脚本：
*
* $gameLikeSystem.getParam(actorId,paramId)
*
* 参数说明：  actorId 角色ID  指定数据库中的人物ID
*             paramId 指数ID  插件参数中定义的指数序号
*                             参数若为0或不写就获取好感度
*                             
* 例： 如果想知道2号女主的第3个指数是多少：
* 
* 变量操作： 变量0001 = 脚本：$gameLikeSystem.getParam(2,3)
* 
* -----------------------------------------------------------------
* 使用条款：
* 本插件为定制开发插件，定制者可用于商业游戏，但禁止二次销售本插件。
* 若有问题请联系作者。 作者QQ；651308
* -----------------------------------------------------------------
*
* @param MenuName
* @text 菜单名称：
* @desc 设置好感度系统在主菜单中的菜单项名称
* @type text
* @default 人物关系
*
* @param UnknowText
* @text 未知指数显示文本：
* @desc 设置当某项指数为空时，显示的文本
* @type text
* @default ???
*
* @param TipsText_2
* @text 修改喜好文本设置：
* @desc 设置触发喜好窗口检测的文字
* @type text
* @default 喜好
*
* @param TipsText_3
* @text 修改好感度文本设置：
* @desc 修改好感度文本的设置
* @type text
* @default 好感度：
*
* @param TipsText_3_color
* @text 设置好感度文本颜色序号：
* @desc 设置好感度文本颜色序号（默认27）
* @type text
* @default 27
*
* @param TipsText_4
* @text 修改主菜单好感度文本设置：
* @desc 修改主菜单好感度文本的设置
* @type text
* @default 好感度：
*
* @param TipsText_4_color
* @text 设置主菜单好感度文本颜色序号：
* @desc 设置主菜单好感度文本颜色序号（默认27）
* @type text
* @default 27
*
* @param TipsText
* @text 好感度窗口提示文本：
* @desc 设置在好感度窗口下方的提示文字
* @type text
* @default ← →键：切换人物  确定键：指数介绍
*
* @param TipsText_1
* @text 喜好窗口窗口提示文本：
* @desc 设置在喜好窗口上方的提示文字
* @type text
* @default 喜好的物品：
*
* @param Params
* @text 指数设置
* @desc 设置好感度系统的指数内容
* @type struct<Param>[]
*/

/*~struct~Param:
@param Name
@text 指数名称
@type text
@param Info
@text 指数介绍
@type text
*/

var ROC_Haogan = ROC_Haogan || {};
ROC_Haogan.config = PluginManager.parameters('haogandu');

ROC_Haogan.MenuName = ROC_Haogan.config["MenuName"] || '好感度';
ROC_Haogan.UnknowText = ROC_Haogan.config["UnknowText"] || '???';
ROC_Haogan.TipsText = ROC_Haogan.config["TipsText"] || '← →键：切换人物  确定键：指数介绍';
ROC_Haogan.TipsText_1 = ROC_Haogan.config["TipsText_1"] || '喜好的物品：';
ROC_Haogan.TipsText_2 = ROC_Haogan.config["TipsText_2"] || '喜好';
ROC_Haogan.TipsText_3 = ROC_Haogan.config["TipsText_3"] || '好感度：';
ROC_Haogan.TipsText_4 = ROC_Haogan.config["TipsText_4"] || '好感度：';
ROC_Haogan.TipsText_3_color = ROC_Haogan.config["TipsText_3_color"] || 27;
ROC_Haogan.TipsText_4_color = ROC_Haogan.config["TipsText_4_color"] || 27;
ROC_Haogan.Param = []
ROC_Haogan.Param = JSON.parse(ROC_Haogan.config["Params"]);
for (var i = 0; i < ROC_Haogan.Param.length; i++) {
    ROC_Haogan.Param[i] = JSON.parse(ROC_Haogan.Param[i])
}

//指数：亲密指数，背叛指数，顺从指数、冷漠指数、双修次数，合作次数

"use strict";

var $gameLikeSystem = null;  //不知道好感度怎么翻译，就这么滴吧

var ROC_Game_Interpreter_pluginCommand = Game_Interpreter.prototype.pluginCommand;
Game_Interpreter.prototype.pluginCommand = function (command, args) {
    ROC_Game_Interpreter_pluginCommand.call(this, command, args);
    if (command === '好感度') {
        var cmd = args[0];
        switch (cmd) {
            case '添加人物':
                var id = eval(args[1]);
                $gameLikeSystem.addActor(id);
                break;
            case '删除人物':
                var id = eval(args[1]);
                $gameLikeSystem.removeActor(id);
                break;
            case '增加':
                var actorId = eval(args[1]);
                var value = eval(args[2]);
                $gameLikeSystem.setParam(actorId, 0, $gameLikeSystem.getParam(actorId) + value);
                break;
            case '减少':
                var actorId = eval(args[1]);
                var value = eval(args[2]);
                $gameLikeSystem.setParam(actorId, 0, $gameLikeSystem.getParam(actorId) - value);
                break;
            case '指数设置':
                var actorId = eval(args[1]);
                var paramId = eval(args[2]);
                var value = eval(args[3]);
                $gameLikeSystem.setParam(actorId, paramId, value);
                break;
            case '指数增加':
                var actorId = eval(args[1]);
                var paramId = eval(args[2]);
                var value = eval(args[3]);
                $gameLikeSystem.setParam(actorId, paramId, $gameLikeSystem.getParam(actorId, paramId) + value);
                break;
            case '指数减少':
                var actorId = eval(args[1]);
                var paramId = eval(args[2]);
                var value = eval(args[3]);
                $gameLikeSystem.setParam(actorId, paramId, $gameLikeSystem.getParam(actorId, paramId) - value);
                break;
        }
    }
    if (command === '喜好物品') {
        var cmd = args[0];
        switch (cmd) {
            case '添加':
                var actorId = eval(args[1]);
                console.log(actorId);
                var xihaoId = args[2].split(',');
                $gameLikeSystem.setXiHao(actorId, xihaoId);
                break;
        }
    }
};

//==========================================================================
// DataManager
//==========================================================================

var _DataManager_createGameObjects = DataManager.createGameObjects;
DataManager.createGameObjects = function () {
    _DataManager_createGameObjects.call(this);
    $gameLikeSystem = new Game_LikeSystem();
};

var _DataManager_makeSaveContents = DataManager.makeSaveContents;
DataManager.makeSaveContents = function () {
    var contents = _DataManager_makeSaveContents.call(this);
    contents.gameLikeData = $gameLikeSystem;
    return contents;
};

var _DataManager_extractSaveContents = DataManager.extractSaveContents;
DataManager.extractSaveContents = function (contents) {
    _DataManager_extractSaveContents.call(this, contents);

    $gameLikeSystem = contents.gameLikeData;

    if ($gameLikeSystem === undefined) {
        $gameLikeSystem = new Game_LikeSystem();
    }
};

//==========================================================================
// Game_LikeSystem 
//==========================================================================

function Game_LikeSystem() {
    this.initialize.apply(this, arguments);
}
Game_LikeSystem.prototype.initialize = function () {
    this._data = [];  //存储容器
    this._menuActorId = 0;
};

//用索引返回好感系统的人物数据
Game_LikeSystem.prototype.getActor = function (index) {
    if (index > -1 && index < this._data.length) {
        var id = this._data[index]._actorId
        return $dataActors[id];
    }
};

//用id返回人物的好感度数据
Game_LikeSystem.prototype.getData = function (actorId) {
    for (var i = 0; i < this._data.length; i++) {
        if (this._data[i]._actorId == actorId) {
            return this._data[i];
        }
    }
    return null;
};

Game_LikeSystem.prototype.getDataId = function (actorId) {
    for (var i = 0; i < this._data.length; i++) {
        if (this._data[i]._actorId == actorId) {
            return i;
        }
    }
    return null;
};

Game_LikeSystem.prototype.HaoGan = function (actorId) {
    return this.getParam(actorId);
};
Game_LikeSystem.prototype.actors = function () {
    var actors = [];
    for (var i = 0; i < this._data.length; i++) {
        actors.push($dataActors[this._data[i]._actorId]);
    }
    return actors;
};

//*加入一个新人物到好感度系统*/
Game_LikeSystem.prototype.addActor = function (actorId) {
    var actor = this.getData(actorId)
    if (actor) {
        return
    }
    var data = { _actorId: actorId, 0: 0 }
    var len = ROC_Haogan.Param.length
    for (var i = 1; i <= len; i++) {
        data[i] = null;
    }
    this._data.push(data)
};

//删除指定角色的好感度数据
Game_LikeSystem.prototype.removeActor = function (actorId) {
    for (i = 0; i < this._data.length; i++) {
        if (this._data[i]._actorId == actorId) {
            this._data.splice(i, 1);
            return;
        }
    }
};

Game_LikeSystem.prototype.size = function (actorId) {
    return this._data.length;
};

Game_LikeSystem.prototype.getParam = function (actorId, paramId) {
    var data = this.getData(actorId)
    if (paramId === undefined) paramId = 0;
    if (data) {
        var num = data[paramId]
        if (num === undefined) {
            num = null;
        }
        return num
    }
    return 0;
}

Game_LikeSystem.prototype.setParam = function (actorId, paramId, amount) {
    var id = this.getDataId(actorId)
    if (id > -1) {
        this._data[id][paramId] = amount;
    }
}
/////喜好
Game_LikeSystem.prototype.setXiHao = function (actorId, xihaoId) {
    var id = this.getDataId(actorId)
    if (id > -1) {
        if (!this._data[id].xihaoId) {
            this._data[id].xihaoId = [];
        }
        xihaoId.forEach((i) => {
            this._data[id].xihaoId.push(i);
        })
    }
}
///////////////////////////////////////////////////////////////
//                          scene_menu                       //
///////////////////////////////////////////////////////////////
// var ROC_scene_menu_createCommandWindow = Scene_Menu.prototype.createCommandWindow;
// Scene_Menu.prototype.createCommandWindow = function () {
//     ROC_scene_menu_createCommandWindow.call(this)
//     this._commandWindow.setHandler('haogan', this.commandHaoGan.bind(this));
// }


var ROC_scene_menu_create = Scene_Menu.prototype.create;
Scene_Menu.prototype.create = function () {
    ROC_scene_menu_create.call(this);
    this.createHaoganWindow();
};

Scene_Menu.prototype.createHaoganWindow = function () {
    this._hgActorWindow = new Window_HaoGanActors(this._commandWindow.width, 0);
    this._hgActorWindow.setHandler('cancel', this.onHaoGanCancel.bind(this));
    this._hgActorWindow.setHandler('ok', this.onHGActorOk.bind(this));
    this._hgActorWindow.reserveFaceImages();
    this.addWindow(this._hgActorWindow);
};

Scene_Menu.prototype.commandHaoGan = function () {

    this._statusWindow.hide();
    this._hgActorWindow.refresh();
    this._hgActorWindow.show();
    this._hgActorWindow.selectLast();
    this._hgActorWindow.activate();
};
Scene_Menu.prototype.onHaoGanCancel = function () {
    this._statusWindow.show();
    this._hgActorWindow.deselect();
    this._hgActorWindow.hide();
    this._commandWindow.activate();
};

Scene_Menu.prototype.onHGActorOk = function () {
    if (this._hgActorWindow.index() >= 0) {
        $gameLikeSystem._menuActorId = this._hgActorWindow.index();
        SceneManager.push(Scene_HaoGan);
    } else {
        this.onHaoGanCancel();
    }
};

/////////////////////////////////////////////////////////
// var _ROC_MenuCommand_addOriginalCommands = Window_MenuCommand.prototype.addOriginalCommands;
// Window_MenuCommand.prototype.addOriginalCommands = function () {
//     this.addCommand(ROC_Haogan.MenuName, 'haogan', true);
// };

// Window_MenuCommand.prototype.addHaoGanCommands = function() {
//     this.addCommand(ROC_Haogan.MenuName, 'haogan', true);
// };


/////////////////////////////////////
function Window_HaoGanActors() {
    this.initialize.apply(this, arguments);
}

Window_HaoGanActors.prototype = Object.create(Window_Selectable.prototype);
Window_HaoGanActors.prototype.constructor = Window_HaoGanActors;

/* 初始化 */
Window_HaoGanActors.prototype.initialize = function (x, y) {
    var width = this.windowWidth();
    var height = this.windowHeight();
    Window_Selectable.prototype.initialize.call(this, x, y, width, height);
    this._pendingIndex = -1;
    this._lastIndex = -1;
    this.refresh();
    this.selectLast();
    this.hide();
};

/* 窗口宽 */
Window_HaoGanActors.prototype.windowWidth = function () {
    return Graphics.boxWidth - 240;
};

/* 窗口高 */
Window_HaoGanActors.prototype.windowHeight = function () {
    return Graphics.boxHeight;
};

/* 最大项目数 */
Window_HaoGanActors.prototype.maxItems = function () {
    var size = $gameLikeSystem.size();
    if (size < 1) {
        this.drawText('你好像還沒有認識的人哦！', 0, (this.height - this.lineHeight() - this.padding * 2) / 2, this.width, 'center');
    }
    return size;
};

/* 项目高 */
Window_HaoGanActors.prototype.itemHeight = function () {
    var clientHeight = this.height - this.padding * 2;
    return Math.floor(clientHeight / this.numVisibleRows());
};

/* 可见的行数 */
Window_HaoGanActors.prototype.numVisibleRows = function () {
    return 4;
};

/* 读取图像 */
Window_HaoGanActors.prototype.reserveFaceImages = function () {
    $gameLikeSystem.actors().forEach(function (actor) {
        ImageManager.reserveFace(actor.faceName);
    }, this);
};

/* 绘制项目 */
Window_HaoGanActors.prototype.drawItem = function (index) {
    this.drawItemBackground(index);
    this.drawItemImage(index);
    this.drawItemStatus(index);
};

/* 绘制项目背景 */
Window_HaoGanActors.prototype.drawItemBackground = function (index) {
    if (index === this._pendingIndex) {
        var rect = this.itemRect(index);
        var color = this.pendingColor();
        this.changePaintOpacity(false);
        this.contents.fillRect(rect.x, rect.y, rect.width, rect.height, color);
        this.changePaintOpacity(true);
    }
};

/* 绘制项目图像 */
Window_HaoGanActors.prototype.drawItemImage = function (index) {
    var actor = $gameLikeSystem.getActor(index);
    var rect = this.itemRect(index);
    this.drawFace(actor.faceName, actor.faceIndex, rect.x + 1, rect.y + 1, Window_Base._faceWidth, Window_Base._faceHeight);
};

/* 绘制项目状态 */
Window_HaoGanActors.prototype.drawItemStatus = function (index) {
    var actor = $gameLikeSystem.getActor(index);
    var rect = this.itemRect(index);
    var x = rect.x + 162;
    var y = rect.y + rect.height / 2 - this.lineHeight() * 1.5;
    var width = rect.width - x - this.textPadding();
    this.drawActorInfo(actor, x, y, width);
};

/* 处理确定 */
Window_HaoGanActors.prototype.processOk = function () {
    Window_Selectable.prototype.processOk.call(this);
};

/* 是否当前项目启用 */
Window_HaoGanActors.prototype.isCurrentItemEnabled = function () {
    return true;
};

/* 选择最后 */
Window_HaoGanActors.prototype.selectLast = function () {
    var i = this._lastIndex;
    if (i < 0 && this.maxItems() > 0) {
        this.select(0);
    } else {
        this.select(i);
    }
};


/* 待定索引 
 * pending 指那个背景光标闪烁的选项。
 */
Window_HaoGanActors.prototype.pendingIndex = function () {
    return this._pendingIndex;
};

/* 设置待定索引 */
Window_HaoGanActors.prototype.setPendingIndex = function (index) {
    var lastPendingIndex = this._pendingIndex;
    this._pendingIndex = index;
    this.redrawItem(this._pendingIndex);
    this.redrawItem(lastPendingIndex);
};

Window_HaoGanActors.prototype.drawActorInfo = function (actor, x, y, width) {
    var lineHeight = this.lineHeight();
    var x2 = x + 180;
    var width2 = Math.min(200, width - 180 - this.textPadding());
    this.drawText(actor.name, x, y);
    var x3 = x + 150;
    this.contents.fontSize = 20;
    this.changeTextColor(this.textColor(ROC_Haogan.TipsText_4_color));
    var hgValue = $gameLikeSystem.getParam(actor.id) || 0;
    this.drawText(ROC_Haogan.TipsText_4, x3, y);
    this.drawText(hgValue, x3 + 100, y);
    this.resetTextColor();
    this.drawText(actor.profile, x, y + this.lineHeight() + this.textPadding())
    this.resetFontSettings();
};

////////////////////////////////////////////////////////////////////
// 
// Scene_HaoGan //
// 
function Scene_HaoGan() {
    this.initialize.apply(this, arguments);
}

Scene_HaoGan.prototype = Object.create(Scene_ItemBase.prototype);
Scene_HaoGan.prototype.constructor = Scene_HaoGan;

/* 初始化 */
Scene_HaoGan.prototype.initialize = function () {
    Scene_MenuBase.prototype.initialize.call(this);
};

Scene_HaoGan.prototype.create = function () {
    Scene_MenuBase.prototype.create.call(this);
    this._HaoGanWindow = new Window_HaoGan();
    this._HaoGanWindow.setHandler('ok', this.showInfo.bind(this))
    this._HaoGanWindow.setHandler('cancel', this.onCancel.bind(this))
    this.addWindow(this._HaoGanWindow);
    this.createInfoWindow();
    this._HaoGanWindow.setHelpWindow(this._infoWindow);
};

Scene_HaoGan.prototype.createInfoWindow = function () {
    this._infoWindow = new Window_hgInfo();
    this.addChild(this._infoWindow);
};
/////喜好窗口创建
Scene_HaoGan.prototype.createxihaoWindow = function () {
    this._xihaoWindow = new xihaoWindow();
    this.addChild(this._xihaoWindow);
    this._xihaoWindow.hide();
};
/////////////////////
Scene_HaoGan.prototype.onCancel = function () {
    if (this._infoWindow.visible) {
        this._infoWindow.hide();
        this._HaoGanWindow.deselect();
        this._HaoGanWindow.activate();
    } else {
        this.popScene();
    }
};

Scene_HaoGan.prototype.showInfo = function () {
    if (this._infoWindow.visible) {
        this._infoWindow.hide();
    } else {
        this._infoWindow.show();
        this._HaoGanWindow.selectLast();
    }
    this._HaoGanWindow.activate();
};


function Window_HaoGan() {
    this.initialize.apply(this, arguments);
}

Window_HaoGan.prototype = Object.create(Window_Selectable.prototype);
Window_HaoGan.prototype.constructor = Window_HaoGan;

/* 初始化 */
Window_HaoGan.prototype.initialize = function () {
    var width = this.windowWidth();
    var height = this.windowHeight();
    Window_Selectable.prototype.initialize.call(this, 0, 0, width, height);
    this._rectX = this.width / 2;
    this._rectY = 250;
    this._actorIndex = $gameLikeSystem._menuActorId;
    this._maxItem = this.maxActors();
    this._lastIndex = 0;
    this._itemWidth = 0;
    var params = ROC_Haogan.Param
    for (var i = 0; i < params.length; i++) {
        var name = params[i].Name;
        var len = name.length
        if (len > this._itemWidth) this._itemWidth = len;
    }
    this._itemWidth += 1
    this._itemWidth *= 20;
    this._xihaoWindow = null;
    this._actorCursorSprite = new Sprite();
    this.addChild(this._actorCursorSprite);
    console.log(this._actorCursorSprite)
    this.moveArrows();
    this.refresh();
    this.activate();
};
Window_HaoGan.prototype.setXihaoWindow = function (xihaoWindow) {
    this._xihaoWindow = xihaoWindow;
    console.log('::', xihaoWindow)
};

/* 窗口宽 */
Window_HaoGan.prototype.refresh = function () {
    this.contents.clear();
    this.drawActor(this._actorIndex)
    this.drawAllItems();
    this.callUpdateHelp();
};

/* 窗口宽 */
Window_HaoGan.prototype.windowWidth = function () {
    return Graphics.boxWidth;
};

/* 窗口高 */
Window_HaoGan.prototype.windowHeight = function () {
    return Graphics.boxHeight;
};

/* 最大项目数 */
Window_HaoGan.prototype.maxActors = function () {
    var size = $gameLikeSystem.size();
    if (size < 1) {
        this.drawText('你好像还没有认识的人哦！', 0, (this.height - this.lineHeight() - this.padding * 2) / 2, this.width - this.padding * 2, 'center');
    }
    return size;
};

/* 绘制项目 */
Window_HaoGan.prototype.drawActor = function (index) {
    this.drawActorImage(index);
    this.drawActorStatus(index);
    this.drawInfoText();
};


Window_HaoGan.prototype.drawInfoText = function (index) {
    this.contents.fontSize = 16;
    this.drawText(ROC_Haogan.TipsText, (this.width - this.padding * 2) / 2, this.height - 50 - this.padding, (this.width - this.padding * 2) / 2, 'center');
    this.resetFontSettings();
};
/*绘制喜好物品*/

Window_HaoGan.prototype.drawxihaoItem = function () {
    var xihao = $gameLikeSystem._data[this._actorIndex].xihaoId;
    this._helpWindow.contents.fontSize = 24;
    this._helpWindow.changeTextColor(this.systemColor());
    this._helpWindow.drawText(ROC_Haogan.TipsText_1, 0, this._helpWindow.textPadding())
    this._helpWindow.resetFontSettings();
    if (xihao) {
        var x = 0;
        var y = this.lineHeight() + 10;
        for (var i = 0; i < xihao.length; i++) {
            var itemName = $dataItems[xihao[i]].name;
            var iconIndex = $dataItems[xihao[i]].iconIndex;
            if (this._helpWindow) {
                this._helpWindow.drawTextEx('\\i[' + iconIndex + ']' + itemName + '\n', 0, y + i * this.lineHeight(), 'center');
            }
        }
    }
};


/* 绘制项目图像 */
Window_HaoGan.prototype.drawActorImage = function (index) {
    var actor = $gameLikeSystem.getActor(index);
    var x = 0;
    var y = 0;
    if (actor.meta.bigImage) {
        this._bigImage = ImageManager.loadPicture(actor.meta.bigImage);
        this._requeReDraw = true;
    } else {
        this._requeReDraw = false;
        x = x + (this.width - Window_Base._faceWidth - this.padding * 2) / 4;
        y = y + (this.height - Window_Base._faceHeight - this.padding * 2) / 2;
        this.drawFace(actor.faceName, actor.faceIndex, x, y, Window_Base._faceWidth, Window_Base._faceHeight);
    }
};

/* 绘制项目状态 */
Window_HaoGan.prototype.drawActorStatus = function (index) {
    var actor = $gameLikeSystem.getActor(index);
    var x = this._rectX;
    var y = 50;
    var width = this.width - x - this.textPadding();
    this.drawActorInfo(actor, x, y, width);
};

Window_HaoGan.prototype.drawBigImage = function (x, y, width, height) {
    var bitmap = this._bigImage;
    // scene._actorImageSprite.width = w;
    // scene._actorImageSprite.height= h;
    // scene._actorImageSprite.y= 0
    // scene._actorImageSprite.x= Graphics.boxWidth - w;

    var width = (this.width - this.padding * 2) / 2;
    var height = this.height - this.padding * 2;
    var sw = bitmap.width;
    var sh = bitmap.height;
    var x = 0;
    var y = sh > height ? 0 : height - sh;
    var sx = 0;
    var sy = 0;
    this.contents.blt(bitmap, sx, sy, sw, sh, x, y, sw, sh);
};


Window_HaoGan.prototype.drawActorInfo = function (actor, x, y, width) {
    x += 10;
    var lineHeight = this.lineHeight();
    var width2 = Math.min(200, width - 180 - this.textPadding());
    this.drawText(actor.name, x, y);
    this.contents.fontSize = 20;
    this.resetTextColor();
    this.drawText(actor.profile, x, y + this.lineHeight() + this.textPadding())
    this.changeTextColor(this.textColor(ROC_Haogan.TipsText_3_color));
    y = y + 150;
    this.contents.fontSize = 26;
    this.drawText(ROC_Haogan.TipsText_3, this._rectX + 5, y);
    this.drawText($gameLikeSystem.getParam(actor.id), this._rectX + 150, y);
    this.changeTextColor(this.normalColor());
};

Window_HaoGan.prototype.drawItem = function (index) {
    var rect = this.itemRect(index);
    this.contents.fontSize = 20;
    var name = ROC_Haogan.Param[index].Name
    var data = $gameLikeSystem._data[this._actorIndex][index + 1]
    this.drawText(name, rect.x, rect.y, this.itemWidth(), 'center');
    this.changeTextColor(this.powerUpColor());
    if (data == null || data == undefined) data = ROC_Haogan.UnknowText;
    if (name == ROC_Haogan.TipsText_2) {
        data = $gameLikeSystem._data[this._actorIndex].xihaoId
        if (!data) {
            data = ROC_Haogan.UnknowText
        } else {
            data = data.length + ' 种'
        }
    }
    this.drawText(data, rect.x + this.itemWidth() + 10, rect.y);
    this.resetFontSettings();
};

/* 选择最后 */
Window_HaoGan.prototype.selectLast = function () {
    var index = this._lastIndex;
    this.select(index >= 0 ? index : 0);
};

Window_HaoGan.prototype.select = function (index) {
    this._index = index;
    if (index > -1) this._lastIndex = index;
    this._stayCount = 0;
    this.ensureCursorVisible();
    this.updateCursor();
    this.callUpdateHelp();
};
Window_HaoGan.prototype.updateHelpWindowY = function () {
    var rect = this.itemRect(this._index)
    if (Graphics.boxWidth > 816) {
        this._helpWindow.x = rect.x + rect.width * 2;
    } else {
        this._helpWindow.x = Graphics.boxWidth - this._helpWindow.width - 20;
    }
    if (rect.y + this._helpWindow.height > this.height - 60) {
        this._helpWindow.y = this.height - this._helpWindow.height - 60;
    } else {
        this._helpWindow.y = rect.y + this.standardPadding();
    }

}
Window_HaoGan.prototype.callUpdateHelp = function () {
    if (this.active && this._helpWindow) {
        this.updateHelp();
        this.updateHelpWindowY();
    }
};

Window_HaoGan.prototype.updateHelp = function () {
    this._helpWindow.contents.clear();
    if (this.index() < 0) return;
    var name = ROC_Haogan.Param[this.index()].Name
    var info = ROC_Haogan.Param[this.index()].Info
    this._helpWindow.clear();
    if (name === ROC_Haogan.TipsText_2) {
        this.drawxihaoItem()
    } else {
        var text = { name: name, info: info }
        this._helpWindow.setText(text);
    }
};

Window_HaoGan.prototype.numVisibleRows = function () {
    return 6;
};


/* 最多项目数 */
Window_HaoGan.prototype.maxItems = function () {
    return ROC_Haogan.Param.length;
};

Window_HaoGan.prototype.maxPageRows = function () {
    var h = this.height - this._rectY
    var num = parseInt(h / this.itemHeight()) - 2;
    // console.log(num)
    return num > 8 ? num : 8;
};

Window_HaoGan.prototype.spacing = function () {
    return 10;
};

/* 项目宽 */
Window_HaoGan.prototype.itemWidth = function () {
    return this._itemWidth;
}

/* 项目高 */
Window_HaoGan.prototype.itemHeight = function () {
    return 36;
};
Window_HaoGan.prototype.update = function () {
    Window_Selectable.prototype.update.call(this);
    if (this._requeReDraw) {
        if (this._bigImage.isReady()) {
            this.drawBigImage();
            this._requeReDraw = false;
        }
    }
    this.refreshCursor();
}

Window_HaoGan.prototype.cursorLeft = function () {
    var index = this._actorIndex
    if (index > 0) {
        this._actorIndex--;
        this.refresh();
    }
    if (index !== this._actorIndex) {
        SoundManager.playCursor();
    }
}

Window_HaoGan.prototype.cursorRight = function () {
    var index = this._actorIndex
    if (index < this._maxItem - 1) {
        this._actorIndex++;
        this.refresh();
    }
    if (index !== this._actorIndex) {
        SoundManager.playCursor();
    }
}

Window_HaoGan.prototype.itemRect = function (index) {
    var rect = new Rectangle();
    var maxCols = this.maxCols();
    rect.width = this.itemWidth();
    rect.height = this.itemHeight();
    rect.x = index % maxCols * (rect.width + this.spacing()) - this._scrollX;
    rect.y = Math.floor(index / maxCols) * (rect.height) - this._scrollY;
    rect.x += this._rectX;
    rect.y += this._rectY;
    return rect;
};

Window_HaoGan.prototype._updateCursor = function () {
    var blinkCount = this._animationCount % 40;
    var cursorOpacity = this.contentsOpacity;
    if (this.active) {
        if (blinkCount < 20) {
            cursorOpacity -= blinkCount * 8;
        } else {
            cursorOpacity -= (40 - blinkCount) * 8;
        }
    }
    this._windowCursorSprite.alpha = cursorOpacity / 255;
    this._windowCursorSprite.visible = this.isOpen();
    this._actorCursorSprite.alpha = cursorOpacity / 255;
    this._actorCursorSprite.visible = this.isOpen();
};

Window_HaoGan.prototype.refreshCursor = function () {
    var pad = this._padding;
    var x = 0;
    var y = 0;
    var w = this.width;
    var h = this.height;
    var m = pad;
    var bitmap = new Bitmap(w, h);

    this._actorCursorSprite.bitmap = bitmap;
    this._actorCursorSprite.setFrame(0, 0, w, h);
    this._actorCursorSprite.move(x, y);

    if (w > 0 && h > 0 && this._windowskin) {
        var skin = this._windowskin;
        if (this._actorIndex > 0) {
            bitmap.blt(skin, 119, 37, 23, 23, 0 + m, (h - 24 - pad * 2) / 2, 24, 24); //绘制左箭头
        }
        if (this._actorIndex < this._maxItem - 1) {
            bitmap.blt(skin, 153, 37, 23, 23, w - 24 - m, (h - 24 - pad * 2) / 2, 24, 24); //绘制右箭头
        }
    }
};

/* 当触摸 */
Window_HaoGan.prototype.onTouch = function (triggered) {
    var lastIndex = this.index();
    var x = this.canvasToLocalX(TouchInput.x);
    var y = this.canvasToLocalY(TouchInput.y);
    var hitIndex = this.hitTest(x, y);
    if (hitIndex >= 0) {
        if (hitIndex === this.index()) {
            if (triggered && this.isTouchOkEnabled()) {
                this.processOk();
            }
        } else if (this.isCursorMovable()) {
            this.select(hitIndex);
        }
    } else if (this._stayCount >= 10) {
        if (x >= this.width - this.padding * 2) {
            this._stayCount = 0;
            this.cursorRight();
        } else if (x < this.padding * 2) {
            this._stayCount = 0;
            this.cursorLeft();
        }
    }
    if (this.index() !== lastIndex) {
        SoundManager.playCursor();
    }
};

Window_HaoGan.prototype.moveArrows = function () {
    var x = this._rectX + (this._itemWidth / 2) + 18;
    var y = this._rectY + 11;
    var y2 = y + (this.maxPageItems()) * this.itemHeight() + 15;
    this._downArrowSprite.move(x, y2);
    this._upArrowSprite.move(x, y);
};

function Window_hgInfo() {
    this.initialize.apply(this, arguments);
}

Window_hgInfo.prototype = Object.create(Window_Help.prototype);
Window_hgInfo.prototype.constructor = Window_HaoGan;

/* 初始化 */
Window_hgInfo.prototype.initialize = function () {
    var width = this.windowWidth();
    var height = this.windowHeight();
    var x = this.windowX()
    var y = this.windowY()
    Window_Base.prototype.initialize.call(this, x, y, width, height);
    this._text = { name: '', info: '' };
    this.refresh();
    this.hide();
};

Window_hgInfo.prototype.refresh = function () {
    this.contents.clear();
    var text = this._text.info || ''
    var lines = []
    for (var i = 0; i < text.length; i += 10) {
        lines.push(text.substr(i, 10))
    }
    this.contents.fontSize = 24;
    this.changeTextColor(this.systemColor());
    this.drawText(this._text.name, 0, this.textPadding());
    this.contents.fontSize = 20;
    this.resetTextColor();
    for (var i = 0; i < lines.length; i++) {
        this.drawText(lines[i], 0, (i + 1) * this.lineHeight() + this.textPadding());
    }
    this.resetFontSettings();
};

Window_hgInfo.prototype.windowWidth = function () {
    return 240;
}
Window_hgInfo.prototype.windowHeight = function () {
    return 350;
}
Window_hgInfo.prototype.windowX = function () {
    var width = Graphics.boxWidth;
    if (width > 816) {
        return (width / 2 - this.windowWidth()) / 2 + width / 2 + this.windowWidth() / 3;
    }
    return width - this.windowWidth() - 10;
}
Window_hgInfo.prototype.windowY = function () {
    return 200;
}


