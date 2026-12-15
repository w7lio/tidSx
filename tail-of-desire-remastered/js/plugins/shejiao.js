//===========================================================================
// shejiao.js                     
//===========================================================================

/*:
 *@plugindesc 社交系统
 *@author RocFly 
 *
 *@help
 *插件指令:
 *
 * 打开社交窗口 [角色ID]
 * 参数:
 * [角色ID]目标角色的数据库角色ID
 *
 * 添加社交任务 [角色ID] [任务ID]
 * 参数:
 * [角色ID]目标角色的数据库角色ID
 * [任务ID]YEP任务插件中设置好的任务编号
 * 
 * 添加社交互动 [角色ID] [互动ID]
 * 参数:
 * [角色ID]目标角色的数据库角色ID
 * [互动ID]插件中设置的互动指令序号
 *
 *脚本：
 *
 * $gameShejiao.select()     //获取当前选择的指令序号
 *
 * 用插件指令“打开社交窗口”后，用此脚本获取玩家选择的指令序号。
 * 例：
 * 变量操作： 0001 = $gameShejiao.select() 
 * 这样0001号变量的值就是玩家选择的指令序号
 * 指令序号： 1 聊天， 2 任务，3 送礼物， 4 互动
 * 如果选择了 2 任务，则自动往任务系统中添加这个任务，可以用任务功能查看。
 *             接入了YEP的任务插件，可以用YEP任务插件来操作或者显示任务。
 *           
 * 如果选择3、4号指令，则可以再使用脚本来获取具体选择的是哪一项：
 *
 * $gameShejiao.getGiftId()     //获取当前选择的礼物道具id
 * 
 * 例：
 * 变量操作： 0002 = $gameShejiao.getGiftId()
 * 这样0002号变量的值就是玩家选择的那个道具id，如果为0，就是没有选择。
 *
 * $gameShejiao.getActId()   //获取当前选择的互动id
 * 
 * 例：
 * 变量操作： 0003 = $gameShejiao.getActId()
 * 这样0003号变量的值就是玩家选择的互动的序号，如果为0，就是没有选择。
 * 
 * -----------------------------------------------------------------
 * 
 * @param haogantext
 * @text 好感度显示文本:
 * @desc 设置在社交窗口显示'好感度:'的文本
 * @type text
 * @default 好感度:
 * 
 * @param talkText
 * @text 聊天指令文本:
 * @desc 设置聊天选项显示文本,可以用控制字符,如\i[1]显示第1个图标
 * @type text
 * @default \i[4]聊天
 *
 * @param taskText
 * @text 任务指令文本:
 * @desc 设置任务选项显示文本,可以用控制字符,如\i[1]显示第1个图标
 * @type text
 * @default \i[191]询问任务
 * 
 * @param giftText
 * @text 送礼物指令文本:
 * @desc 设置送礼物选项显示文本,可以用控制字符,如\i[1]显示第1个图标
 * @type text
 * @default \i[265]送礼物
 * 
 * @param actText
 * @text 互动指令文本:
 * @desc 设置互动选项显示文本,可以用控制字符,如\i[1]显示第1个图标
 * @type text
 * @default \i[7]互动
 * 
 * @param UnknowText
 * @text 未知好感度文本：
 * @desc 设置当角色好感度数据为空时,显示什么文本
 * @type text
 * @default ???
 *
 * @param kejieshou
 * @text 可接显示文本：
 * @desc 设置社交任务列表中，可接任务显示的内容
 * @type text
 * @default 可接
 *
 * @param yijieshou
 * @text 已接受显示文本：
 * @desc 设置社交任务列表中，‘已接受’字样显示的内容
 * @type text
 * @default 已接受
 *
 * @param yiwancheng
 * @text 已完成显示文本：
 * @desc 设置社交任务列表中，‘已完成’字样显示的内容
 * @type text
 * @default 已完成
 * 
 * @param kechongfu
 * @text 可重复显示文本：
 * @desc 设置社交任务列表中，‘可重复’字样显示的内容
 * @type text
 * @default 可重复
 * 
 * @param notasktext
 * @text 没有任务显示文本：
 * @desc 设置社交送礼物列表中，‘(目前没有任务)’字样显示的内容
 * @type text
 * @default (目前没有任务)
 * 
 * @param nogifttext
 * @text 没有礼物显示文本：
 * @desc 设置社交送礼物列表中，‘(没有可做礼物的物品)’字样显示的内容
 * @type text
 * @default (没有可做礼物的物品)
 *
 * @param noacttext
 * @text 没有互动显示文本：
 * @desc 设置社交送礼物列表中，‘(没有可做的互动)’字样显示的内容
 * @type text
 * @default (没有可做的互动)
 * 
 * @param shejiaoWindowX
 * @text 社交指令窗口坐标 x:
 * @desc 设置社交指令窗口的x坐标,输入center则自动剧中
 * @type text
 * @default center
 *
 * @param shejiaoWindowY
 * @text 社交指令窗口坐标 y:
 * @desc 设置社交指令窗口的y坐标,输入center则自动剧中
 * @type text
 * @default center
 * 
 * @param actList
 * @text 互动指令
 * @desc 设置社交系统的互动指令列表
 * @type text[]
 */

/*~struct~acts:
@param Name
@text 互动名称
@type text
*/

"use strict";

var ROC = ROC || {};
ROC.shejiao = {};

var $gameShejiao = null;

var _roc_shejiao_DataManager_createGameObjects = DataManager.createGameObjects;
DataManager.createGameObjects = function () {
    _roc_shejiao_DataManager_createGameObjects.call(this);
    $gameShejiao = new ROC_Shejiao();
};

var _roc_shejiao_DataManager_makeSaveContents = DataManager.makeSaveContents;
DataManager.makeSaveContents = function () {
    var contents = _roc_shejiao_DataManager_makeSaveContents.call(this);
    contents.gameShejiaoData = $gameShejiao;
    console.log('Make Save Data:', contents)
    return contents;
};

var _roc_shejiao_DataManager_extractSaveContents = DataManager.extractSaveContents;
DataManager.extractSaveContents = function (contents) {
    _roc_shejiao_DataManager_extractSaveContents.call(this, contents);
    $gameShejiao = contents.gameShejiaoData;
    if ($gameShejiao === undefined) {
        $gameShejiao = new ROC_Shejiao();
    }
};


function ROC_Shejiao() {
    this.initialize.apply(this, arguments);
}

ROC_Shejiao.prototype.initialize = function () {
    this._isBusy = false;
    this._selActorId = 0;
    this._lastSelectId = -1;
    this._selQuestId = 0;
    this._selGiftId = 0;
    this._selActId = 0;
    this._quests = {};
    this._acts = {};
}

ROC_Shejiao.prototype.getGiftItems = function () {
    var gifts = {}
    var items = $gameParty._items;
    for (i in items) {
        var item = $dataItems[i];
        if (item.meta.gift) {
            gifts[i] = items[i];
        }
    }
    return gifts;
}

ROC_Shejiao.prototype.getGiftId = function () {
    var giftId = this._selGiftId;
    this._selGiftId = 0;
    return Number(giftId);
}

ROC_Shejiao.prototype.getQuestId = function () {
    var id = this._selQuestId;
    this._selQuestId = 0;
    return Number(id);
}

ROC_Shejiao.prototype.getActId = function () {
    var ActId = this._selActId;
    this._selActId = 0;
    console.log('act:', ActId)
    return Number(ActId);
}

ROC_Shejiao.prototype.addAct = function (actorId, actId) {
    if (!this._acts[actorId]) {
        this.addActor(actorId);
    }
    actId--;
    if (actId < 0) return;
    var actName = Roc_shejiao_config.actList[actId]
    if (actName) this._acts[actorId][actId] = actName;
}
ROC_Shejiao.prototype.getActList = function (actorId) {
    return this._acts[actorId];
}

ROC_Shejiao.prototype.addQuest = function (actorId, questId, isRepeat) {
    if (!this._quests[actorId]) {
        this.addActor(actorId);
    }
    this._quests[actorId][questId] = isRepeat;
}

ROC_Shejiao.prototype.addActor = function (actorId) {
    if (!this._quests[actorId]) {
        this._quests[actorId] = {};
    }
    if (!this._acts[actorId]) {
        this._acts[actorId] = {};
    }
}

ROC_Shejiao.prototype.getQuestList = function (actorId) {
    return this._quests[actorId];
}

ROC_Shejiao.prototype.getQuest = function (actorId, questId) {
    if (this._quests[actorId]) {
        if (this.this._quests[actorId][questId]) {
            return $dataQuests[questId];
        }
    }
    return null;
}

ROC_Shejiao.prototype.isBusy = function () {
    return this._isBusy;
}

ROC_Shejiao.prototype.select = function () {
    return this._lastSelectId;
}

ROC_Shejiao.prototype.questSetNotCompleted = function (id) {
    var allCompleted = $gameSystem.getQuestsCompleted();
    var yes = false;
    for (var i = 0; i < allCompleted.length; i++) {
        if (allCompleted[i] == id) {
            $gameSystem._questsCompleted.splice(i, 1)
            yes = true;
        }
    }
    return yes;
}

ROC_Shejiao.prototype.questIsAvailable = function (id) {
    var allAvailable = $gameSystem.getQuestsAvailable();
    var yes = false;
    allAvailable.forEach((i) => {
        if (i == id) {
            yes = true;
        }
    })
    return yes;
}

ROC_Shejiao.prototype.questIsCompleted = function (id) {
    var allCompleted = $gameSystem.getQuestsCompleted();
    var yes = false;
    allCompleted.forEach((i) => {
        if (i == id) {
            yes = true;
        }
    })
    return yes;
}

var Roc_shejiao_config = Roc_shejiao_config || {};

(function () {

    Roc_shejiao_config.config = PluginManager.parameters('shejiao');
    Roc_shejiao_config.haogantext = Roc_shejiao_config.config["haogantext"] || '好感度:';
    Roc_shejiao_config.talkText = Roc_shejiao_config.config["talkText"] || '\\i[4]聊天';
    Roc_shejiao_config.taskText = Roc_shejiao_config.config["taskText"] || '\\i[191]询问任务';
    Roc_shejiao_config.giftText = Roc_shejiao_config.config["giftText"] || '\\i[265]送礼物';
    Roc_shejiao_config.actText = Roc_shejiao_config.config["actText"] || '\\i[7]互动';
    Roc_shejiao_config.UnknowText = Roc_shejiao_config.config["UnknowText"] || '???';
    Roc_shejiao_config.kejieshou = Roc_shejiao_config.config["kejieshou"] || '可接';
    Roc_shejiao_config.yijieshou = Roc_shejiao_config.config["yijieshou"] || '已接受';
    Roc_shejiao_config.yiwancheng = Roc_shejiao_config.config["yiwancheng"] || '已完成';
    Roc_shejiao_config.kechongfu = Roc_shejiao_config.config["kechongfu"] || '可重复';
    Roc_shejiao_config.notasktext = Roc_shejiao_config.config["notasktext"] || '(目前没有任务)';
    Roc_shejiao_config.nogifttext = Roc_shejiao_config.config["nogifttext"] || '(没有可做礼物的物品)'
    Roc_shejiao_config.noacttext = Roc_shejiao_config.config["noacttext"] || '(没有可做的互动)';
    Roc_shejiao_config.shejiaoWindowX = Roc_shejiao_config.config["shejiaoWindowX"] || 'center';
    Roc_shejiao_config.shejiaoWindowY = Roc_shejiao_config.config["shejiaoWindowY"] || 'center';
    Roc_shejiao_config.actData = Roc_shejiao_config.config["actList"]
    Roc_shejiao_config.actList = Roc_shejiao_config.actData ? JSON.parse(Roc_shejiao_config.actData) : [];
    //////////////////////////////////////////////////////////////////////////////////////////////


    var _roc_shejiao_Game_Interpreter_pluginCommand = Game_Interpreter.prototype.pluginCommand;
    Game_Interpreter.prototype.pluginCommand = function (command, args) {
        _roc_shejiao_Game_Interpreter_pluginCommand.call(this, command, args);
        if (command === '打开社交窗口') {
            var actorId = parseInt(args[0]);
            if (SceneManager._scene instanceof Scene_Map) {
                $gameShejiao._isBusy = true;
                $gameShejiao._selActorId = actorId;
                this.setWaitMode('shejiao');
                SceneManager._scene.openShejiaoWindow(actorId)
            }
        }
        if (command === '添加社交任务') {
            var actorId = parseInt(args[0]);
            var questId = parseInt(args[1]);
            var isRepeat = false;
            if (args[2]) {
                isRepeat = (args[2] === '重复');
            }
            $gameShejiao.addQuest(actorId, questId, isRepeat)
        }
        if (command === '添加社交互动') {
            var actorId = parseInt(args[0]);
            var actId = parseInt(args[1]);
            $gameShejiao.addAct(actorId, actId)
        }
    }
    var _roc_shejiao_Game_Interpreter_updateWaitMode = Game_Interpreter.prototype.updateWaitMode;
    Game_Interpreter.prototype.updateWaitMode = function () {
        if (this._waitMode === 'shejiao') {
            return $gameShejiao.isBusy();
        } else {
            return _roc_shejiao_Game_Interpreter_updateWaitMode.call(this);
        }
    };

    //Yanfly Map Quest Window//
    if (typeof (Window_MapActiveQuest) === 'object') {
        Window_MapActiveQuest.prototype.isWindowVisible = function () {
            if (!ConfigManager.mapQuestWindow) return false;
            if ($gameShejiao.isBusy()) return false;
            if (!this.activeQuest()) return false;
            if ($gameMessage.isBusy()) return false;
            if (SceneManager.isSceneChanging()) return false;
            return $gameSystem.isShowMapQuestWindow();
        };
    };
    //

    var roc_scene_map_createAllWindows = Scene_Map.prototype.createAllWindows;
    Scene_Map.prototype.createAllWindows = function () {
        roc_scene_map_createAllWindows.call(this);
        this.createShejiaoWindow();
        this.createQuestListWindow();
        this.createQuestInfoWindow();
        this.createGiftListWindow();
        this.createActWindow();
    };
    Scene_Map.prototype.createShejiaoWindow = function () {
        this._actorImageSprite = new Sprite();
        this._actorImageSprite.visible = false;
        this.addWindow(this._actorImageSprite);
        this._shejiaoWindow = new Window_SheJiao();
        this._shejiaoWindow.setHandler('ok', this.onShejiaoWindowOk.bind(this))
        this._shejiaoWindow.setHandler('cancel', this.onShejiaoWindowCancel.bind(this))
        this.addChild(this._shejiaoWindow);
    };

    Scene_Map.prototype.createQuestListWindow = function () {
        this._questListWindow = new Window_SheJiaoQuestList();
        this._questListWindow.setHandler('ok', this.onQuestOk.bind(this))
        this._questListWindow.setHandler('cancel', this.onQuestCancel.bind(this))
        var x = this._shejiaoWindow.x - this._questListWindow.width;
        if (x < 0) x = 0;
        this._questListWindow.x = x;
        this.addChild(this._questListWindow);
    }

    Scene_Map.prototype.createQuestInfoWindow = function () {
        this._questInfoWindow = new Window_SheJiaoQuestInfo();
        this._questInfoWindow.setHandler('ok', this.onQuestInfoOk.bind(this))
        this._questInfoWindow.setHandler('cancel', this.onQuestInfoCancel.bind(this));
        this.addChild(this._questInfoWindow)
    }

    Scene_Map.prototype.createGiftListWindow = function () {
        this._giftListWindow = new Window_GiftList();
        this._giftListWindow.setHandler('ok', this.onGiftListOk.bind(this))
        this._giftListWindow.setHandler('cancel', this.onGiftListCancel.bind(this));
        this.addChild(this._giftListWindow)
    }

    Scene_Map.prototype.createActWindow = function () {
        this._actWindow = new Window_ActList();
        this._actWindow.setHandler('ok', this.onActOk.bind(this))
        this._actWindow.setHandler('cancel', this.onActCancel.bind(this));
        var x = this._shejiaoWindow.x - this._actWindow.width;
        if (x < 0) x = 0;
        this._actWindow.x = x;
        this.addChild(this._actWindow)
    }

    Scene_Map.prototype.onActOk = function () {
        var idx = this._actWindow._index;
        var act = this._actWindow._list[idx]
        if (act) {
            $gameShejiao._selActId = parseInt(act.id) + 1;
        } else {
            $gameShejiao._selActId = 0;
        }
        $gameShejiao._lastSelectId = this._shejiaoWindow._index + 1;
        this._actWindow.deactivate();
        this._actWindow.close();
        this.closeShejiaoWindow();
    }

    Scene_Map.prototype.onActCancel = function () {
        this._actWindow.deactivate()
        this._actWindow.close()
        this._shejiaoWindow.activate();
    }

    Scene_Map.prototype.onGiftListOk = function () {
        var idx = this._giftListWindow._index;
        var data = this._giftListWindow._list[idx]
        if (data.number) {
            $gameShejiao._selGiftId = data.id
        } else {
            $gameShejiao._selGiftId = 0;
        }
        this._giftListWindow.deactivate();
        this._giftListWindow.close();
        $gameShejiao._lastSelectId = this._shejiaoWindow._index + 1;
        this.closeShejiaoWindow();
    }

    Scene_Map.prototype.onGiftListCancel = function () {
        this._giftListWindow.deactivate()
        this._giftListWindow.close()
        this._shejiaoWindow.activate();
    }

    Scene_Map.prototype.onQuestInfoOk = function () {
        if (this._questInfoWindow._index !== 0) {
            this.onQuestInfoCancel();
            return;
        }
        var id = this._questInfoWindow._questId
        if ($gameShejiao.questIsCompleted(id)) {
            $gameShejiao.questSetNotCompleted(id)
        } else {
            $gameSystem.questAdd(Number(id))
        }
        this._questListWindow.refresh();
        this.onQuestInfoCancel();
    }

    Scene_Map.prototype.onQuestInfoCancel = function () {
        this._questInfoWindow.deactivate()
        this._questInfoWindow.close()
        this._questListWindow.activate();
    }

    Scene_Map.prototype.onQuestOk = function () {
        var idx = this._questListWindow._index;
        var data = this._questListWindow._list[idx]
        if (data.id) {
            $gameShejiao._selQuestId = data.id
        } else {
            $gameShejiao._selQuestId = 0;
        }
        this._questListWindow.deactivate();
        this._questListWindow.close();
        $gameShejiao._lastSelectId = this._shejiaoWindow._index + 1;
        this.closeShejiaoWindow();

        // this._questListWindow.deactivate()
        // var i = this._questListWindow._index;
        // this._questInfoWindow._questId = this._questListWindow._list[i].id;
        // this._questInfoWindow.refresh();
        // this._questInfoWindow.select(0);
        // this._questInfoWindow.activate();
        // this._questInfoWindow.open();
    }
    Scene_Map.prototype.onQuestCancel = function () {
        this._questListWindow.deactivate()
        this._questListWindow.close()
        this._shejiaoWindow.activate();
    }

    Scene_Map.prototype.openShejiaoWindow = function (actorId) {
        actor = $dataActors[actorId]
        if (actor) {
            var imgFileName = actor.meta.bigImage;
            if (imgFileName) {
                var bitmap = ImageManager.loadPicture(imgFileName)
                var scene = this;
                this._intervalLoadBitmap = setInterval(() => {
                    if (bitmap.isReady()) {
                        var w = bitmap.width;
                        var h = bitmap.height;
                        scene._actorImageSprite.width = w;
                        scene._actorImageSprite.height = h;
                        scene._actorImageSprite.y = 0
                        scene._actorImageSprite.x = Graphics.boxWidth - w;
                        scene._actorImageSprite.bitmap = bitmap;
                        scene._actorImageSprite.visible = true;
                        clearInterval(scene._intervalLoadBitmap)
                    }
                }, 10)
            }
        }
        this._shejiaoWindow._actorId = actorId;
        this._shejiaoWindow.refresh();
        this._shejiaoWindow.select(0);
        this._shejiaoWindow.open();
        this._shejiaoWindow.activate();
    };

    Scene_Map.prototype.onShejiaoWindowOk = function () {
        if (this._shejiaoWindow._index == 1) {
            this._shejiaoWindow.deactivate();
            this._questListWindow._actorId = this._shejiaoWindow._actorId;
            this._questListWindow.refresh();
            this._questListWindow.open();
            this._questListWindow.select(0);
            this._questListWindow.activate();
            // } else if (this._shejiaoWindow._index == 2) {
            //     this._shejiaoWindow.deactivate();
            //     this._giftListWindow.refresh();
            //     this._giftListWindow.open();
            //     this._giftListWindow.select(0);
            //     this._giftListWindow.activate();
        } else if (this._shejiaoWindow._index == 2) {//原本是3
            this._shejiaoWindow.deactivate();
            this._actWindow._actorId = this._shejiaoWindow._actorId
            this._actWindow.refresh();
            this._actWindow.open();
            this._actWindow.select(0);
            this._actWindow.activate();
        } else {
            $gameShejiao._lastSelectId = this._shejiaoWindow._index + 1;
            this.closeShejiaoWindow();
        }
    };

    Scene_Map.prototype.onShejiaoWindowCancel = function () {
        $gameShejiao._lastSelectId = 0;
        this.closeShejiaoWindow();
    };

    Scene_Map.prototype.closeShejiaoWindow = function () {
        this._actorImageSprite.visible = false;
        this._shejiaoWindow.deactivate();
        this._shejiaoWindow.close();
        $gameShejiao._isBusy = false;
    };


    function Window_SheJiao() {
        this.initialize.apply(this, arguments);
    }

    Window_SheJiao.prototype = Object.create(Window_Selectable.prototype);
    Window_SheJiao.prototype.constructor = Window_SheJiao;

    /* 初始化 */
    Window_SheJiao.prototype.initialize = function (x, y) {
        var w = 300;//
        var h = 200;//240
        if (Roc_shejiao_config.shejiaoWindowX === 'center') {
            var x = (Graphics.boxWidth - w) / 2;
        } else {
            var x = parseInt(Roc_shejiao_config.shejiaoWindowX);
        }
        if (Roc_shejiao_config.shejiaoWindowY === 'center') {
            var y = (Graphics.boxHeight - h) / 2;
        } else {
            var y = parseInt(Roc_shejiao_config.shejiaoWindowY);
        }

        Window_Selectable.prototype.initialize.call(this, x, y, w, h);
        this.openness = 0;
        this._actorId = 0;
        this._list = []
        this._list.push(Roc_shejiao_config.talkText);
        this._list.push(Roc_shejiao_config.taskText);
        //  this._list.push(Roc_shejiao_config.giftText);
        this._list.push(Roc_shejiao_config.actText);
        this.refresh();
        this.select(0)
    };

    Window_SheJiao.prototype.drawItem = function (index) {
        var rect = this.itemRectForText(index);
        this.drawTextEx(this._list[index], rect.x, rect.y)
    };

    Window_SheJiao.prototype.row = function () {
        return Math.floor(this.index() / this.maxCols());
    };

    Window_SheJiao.prototype.maxItems = function () {
        return 3;
    };

    Window_SheJiao.prototype.drawAllItems = function () {
        var ctext = Roc_shejiao_config.haogantext;
        var actorId = this._actorId;
        var haogan = $gameLikeSystem.HaoGan(actorId);
        if (haogan) {
            ctext = ctext + haogan;
        } else {
            ctext = ctext + Roc_shejiao_config.UnknowText;
        }
        var w = this.textWidth(ctext) + this.padding * 2
        this.drawTextEx('\\C[1]' + ctext + '\\C[0]', (this.width - w) / 2, 0);
        for (var i = 0; i < this._list.length; i++) {
            this.drawItem(i);
        }
    };

    Window_SheJiao.prototype.itemRect = function (index) {
        var rect = new Rectangle();
        var maxCols = this.maxCols();
        rect.width = this.itemWidth();
        rect.height = this.itemHeight();
        rect.x = index % maxCols * (rect.width + this.spacing()) - this._scrollX;
        rect.y = Math.floor(index / maxCols) * rect.height - this._scrollY;
        rect.y += this.lineHeight() + 14;
        return rect;
    };

    ////////////////////////////////////////////////////////////////////////////////////////
    ///////////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////////
    function Window_SheJiaoQuestList() {
        this.initialize.apply(this, arguments);
    }

    Window_SheJiaoQuestList.prototype = Object.create(Window_Selectable.prototype);
    Window_SheJiaoQuestList.prototype.constructor = Window_SheJiaoQuestList;

    /* 初始化 */
    Window_SheJiaoQuestList.prototype.initialize = function () {
        var w = 500;
        var h = 520;
        var x = 0;
        var y = (Graphics.boxHeight - h) / 2;
        this._actorId = 0;
        this._list = [];
        Window_Selectable.prototype.initialize.call(this, x, y, w, h);
        this.openness = 0;
        this.refresh();
        this.select(0)
    };

    Window_SheJiaoQuestList.prototype.row = function () {
        return Math.floor(this.index() / this.maxCols());
    };

    Window_SheJiaoQuestList.prototype.maxItems = function () {
        return this._list.length;
    };

    Window_SheJiaoQuestList.prototype.drawAllItems = function () {
        var questList = $gameShejiao.getQuestList(this._actorId);
        var count = function (array) {
            var count = 0;
            for (var i in array)
                count++;
            return count;
        }
        this._list = [];
        if (count(questList) < 1) {
            this._list.push({
                'id': 0,
                'name': Roc_shejiao_config.notasktext,
                'enabled': false,
                'status': ''
            });
        } else {
            for (var id in questList) {
                var enabled = true;
                var name = $dataQuests[id].name;
                var repeat = questList[id];
                var completed = $gameShejiao.questIsCompleted(id);
                var available = $gameShejiao.questIsAvailable(id);
                var status = Roc_shejiao_config.kejieshou;
                if (available) {
                    status = Roc_shejiao_config.yijieshou;
                    enabled = false;
                }
                if (!available && repeat) {
                    status = Roc_shejiao_config.kechongfu;
                    enabled = true;
                }
                if (completed && !repeat) {
                    status = Roc_shejiao_config.yiwancheng;
                    enabled = false;
                }
                if (completed && repeat) {
                    status = Roc_shejiao_config.kechongfu;
                    enabled = true;
                }
                this._list.push({
                    'id': id,
                    'name': name,
                    'enabled': enabled,
                    'status': status
                });
            }
        }
        for (var i = 0; i < this._list.length; i++) {
            this.drawItem(i)
        }
    };

    Window_SheJiaoQuestList.prototype.isCurrentItemEnabled = function () {
        var index = this._index;
        var data = this._list[index];
        if (data) {
            return data.enabled;
        }
        return false;
    };

    Window_SheJiaoQuestList.prototype.commandName = function (index) {
        return this._list[index].name;
    };

    Window_SheJiaoQuestList.prototype.statusText = function (index) {
        return this._list[index].status;
    };

    Window_SheJiaoQuestList.prototype.isQuestEnabled = function (index) {
        return this._list[index].enabled;
    };

    Window_SheJiaoQuestList.prototype.drawItem = function (index) {
        var rect = this.itemRectForText(index);
        this.resetTextColor();
        this.changePaintOpacity(this.isQuestEnabled(index));
        this.drawTextEx(this.commandName(index), rect.x, rect.y);
        var status = this.statusText(index);
        this.contents.fontSize = 20;
        this.changeTextColor(this.systemColor());
        this.drawText(status, rect.x + rect.width - this.textWidth(status) - 50, rect.y);//
        this.resetFontSettings();
    };


    ///////////////////////////////////////////////////////////////////////////////////
    //////////////////////////////////////////////////////////////////////////////////////
    //////////////////////////////////////////////////////////////////////////////////////
    ///
    function Window_SheJiaoQuestInfo() {
        this.initialize.apply(this, arguments);
    }

    Window_SheJiaoQuestInfo.prototype = Object.create(Window_Selectable.prototype);
    Window_SheJiaoQuestInfo.prototype.constructor = Window_SheJiaoQuestInfo;

    /* 初始化 */
    Window_SheJiaoQuestInfo.prototype.initialize = function () {
        var w = 720;
        var h = 620;
        var x = 50;
        var y = (Graphics.boxHeight - h) / 2;
        this._questId = 0;
        Window_Selectable.prototype.initialize.call(this, x, y, w, h);
        this.openness = 0;
        this.refresh();
        this.select(0)
    };

    Window_SheJiaoQuestInfo.prototype.row = function () {
        return 1;
    }

    Window_SheJiaoQuestInfo.prototype.maxItems = function () {
        return 2;
    };

    Window_SheJiaoQuestInfo.prototype.drawAllItems = function () {
        this.drawInfo();
        this.drawItem();
    };

    Window_SheJiaoQuestInfo.prototype.drawInfo = function () {
        var data = $dataQuests[this._questId];
        if (!data) return;
        var lh = this.lineHeight() + 4;
        this.drawTextEx(data.name, (this.width - this.textWidth(data.name)) / 2, 0 * lh);
        this.drawTextEx('\\C[4]难度: \\C[0]' + data.difficulty, 0, 1 * lh);
        this.drawTextEx('\\C[4]说明: \\C[0]', 0, 2 * lh);
        this.drawTextEx(eval(data.description[1]), 0, 3 * lh);
        this.drawTextEx('\\C[4]目标: \\C[0]', 0, 6 * lh);
        this.drawTextEx(eval(data.objectives[1]), 0, 7 * lh);
        this.drawTextEx('\\C[4]奖励: \\C[0]', 0, 10 * lh);
        this.drawTextEx(eval(data.rewards[1]), 0, 11 * lh);
    }

    Window_SheJiaoQuestInfo.prototype.drawItem = function (index) {
        var rect = this.itemRect(0);
        this.drawText('接受', rect.x, rect.y, 100, 'center');
        var rect = this.itemRect(1);
        this.drawText('取消', rect.x, rect.y, 100, 'center');
    };

    Window_SheJiaoQuestInfo.prototype.itemRect = function (index) {
        var rect = new Rectangle();
        rect.width = 100;
        rect.height = this.lineHeight()
        rect.x = 550;
        rect.y = this.height - rect.height * 2 - 10;
        if (index == 0) {
            rect.x = 430;
        }
        return rect;
    };
    Window_SheJiaoQuestInfo.prototype.cursorLeft = function (wrap) {
        this.cursorUp();
    };
    Window_SheJiaoQuestInfo.prototype.cursorRight = function (wrap) {
        this.cursorDown();
    };

    //////////////////////////////////////////////////////////////////////////////////////////////////////////////
    //////////////////////////////////////////////////////////////////////////////////////////////////////////////
    /////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    function Window_GiftList() {
        this.initialize.apply(this, arguments);
    }

    Window_GiftList.prototype = Object.create(Window_Selectable.prototype);
    Window_GiftList.prototype.constructor = Window_GiftList;

    /* 初始化 */
    Window_GiftList.prototype.initialize = function () {
        var w = 600;
        var h = 400;
        var x = 0;
        var y = (Graphics.boxHeight - h) / 2;
        this._actorId = 0;
        this._list = [];
        Window_Selectable.prototype.initialize.call(this, x, y, w, h);
        this.openness = 0;
        this.refresh();
        this.select(0)
    };

    Window_GiftList.prototype.maxCols = function () {
        return 2;
    };

    Window_GiftList.prototype.maxItems = function () {
        return this._list.length;
    };

    Window_GiftList.prototype.drawAllItems = function () {
        var gifts = $gameShejiao.getGiftItems();
        var count = function (array) {
            var count = 0;
            for (var i in array)
                count++;
            return count;
        }
        this._list = [];
        if (count(gifts) < 1) {
            this._list.push({
                'id': 0,
                'name': Roc_shejiao_config.nogifttext,
                'number': null
            });
        } else {
            for (var id in gifts) {
                var name = $dataItems[id].name;
                var number = gifts[id];
                this._list.push({
                    'id': id,
                    'name': name,
                    'number': number
                });
            }
        }
        for (var i = 0; i < this._list.length; i++) {
            this.drawItem(i)
        }
    };

    Window_GiftList.prototype.drawItem = function (index) {
        var rect = this.itemRectForText(index);
        var name = this._list[index].name;
        var number = this._list[index].number
        var id = this._list[index].id;
        var item = $dataItems[id];
        if (item) {
            var iconIndex = item.iconIndex
            name = '\\i[' + iconIndex + ']' + name
        }
        this.resetTextColor();
        this.changePaintOpacity(number !== null);
        this.drawTextEx(name, rect.x, rect.y);
        if (number) {
            this.contents.fontSize = 20;
            this.changeTextColor(this.systemColor());
            var w = this.textWidth('0000')
            this.drawText('×' + number, rect.x + rect.width - w, rect.y, w, 'right');
        }
        this.changePaintOpacity(true);
        this.resetFontSettings();
    };

    Window_GiftList.prototype.isCurrentItemEnabled = function () {
        var index = this._index;
        var data = this._list[index];
        if (data) {
            return (!!data.number);
        }
        return false;
    };

    ///////////////////////////////////////////////////////////////////////////////////
    //////////////////////////////////////////////////////////////////////////////////////
    function Window_ActList() {
        this.initialize.apply(this, arguments);
    }

    Window_ActList.prototype = Object.create(Window_Selectable.prototype);
    Window_ActList.prototype.constructor = Window_ActList;

    /* 初始化 */
    Window_ActList.prototype.initialize = function () {
        var w = 260;
        var h = 400;
        var x = 0;
        var y = (Graphics.boxHeight - h) / 2;
        this._actorId = 0;
        this._list = [];
        Window_Selectable.prototype.initialize.call(this, x, y, w, h);
        this.openness = 0;
        this.refresh();
        this.select(0)
    };

    Window_ActList.prototype.row = function () {
        return Math.floor(this.index() / this.maxCols());
    };

    Window_ActList.prototype.maxItems = function () {
        return this._list.length;
    };

    Window_ActList.prototype.drawAllItems = function () {
        var actList = $gameShejiao.getActList(this._actorId);
        var count = function (array) {
            var count = 0;
            for (var i in array)
                count++;
            return count;
        }
        this._list = [];
        if (count(actList) < 1) {
            this._list.push({
                'id': 0,
                'name': Roc_shejiao_config.noacttext
            });
        } else {
            for (var id in actList) {
                var enabled = true;
                var name = actList[id];
                this._list.push({
                    'id': id,
                    'name': name
                });
            }
        }
        for (var i = 0; i < this._list.length; i++) {
            this.drawItem(i)
        }
    };

    Window_ActList.prototype.isCurrentItemEnabled = function () {
        var index = this._index;
        var data = this._list[index];
        if (data) {
            return (data.name !== Roc_shejiao_config.noacttext);
        }
        return false;
    };

    Window_ActList.prototype.commandName = function (index) {
        return this._list[index].name;
    };

    Window_ActList.prototype.drawItem = function (index) {
        var rect = this.itemRectForText(index);
        this.resetTextColor();
        this.changePaintOpacity(this.isCurrentItemEnabled(index));
        this.drawTextEx(this.commandName(index), rect.x, rect.y);
        this.resetFontSettings();
    };

    ///////////////////////////////////////////////////////////////////////////////////
    //////////////////////////////////////////////////////////////////////////////////////


}())