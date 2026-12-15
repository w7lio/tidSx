//===========================================================================
// ROC_MultiLanguage.js                     
//===========================================================================

/*:
*@plugindesc 多语言支持系统
*@author RocFly 2020/06/22 ver1.01600

@param defaultname
@text 默认语言名称
@desc 游戏原本的语言名称
@type text
@default 默认语言

@param backgroundImg
@text 语言选择窗口背景
@desc 语言选择窗口背景
@type file
@dir img/system/
@default 

@param imgX
@text 语言选择窗口背景X
@desc 语言选择窗口背景X
@type string
@default 640

@param imgY
@text 语言选择窗口背景Y
@desc 语言选择窗口背景Y
@type string
@default 360

*/


var Imported = Imported || {};
Imported.ROC_MultiLanguage = true;
var ROC = ROC || {};
ROC.language = {};
ROC.language.config = PluginManager.parameters('ROC_MultiLanguage');
//ROC.language.defaultName = ROC.language.config.defaultname || "默认语言";
ROC.language.defaultName = ROC.language.config.defaultname || "繁體中文";
ROC.language.backgroundImg = ROC.language.config.backgroundImg || '';
ROC.language.imgX = Number(ROC.language.config.imgX || 640);
ROC.language.imgY = Number(ROC.language.config.imgY || 360);
var $gameLanguage = {};

$gameLanguage.languageId = 0;
$gameLanguage.talks = [];
$gameLanguage.otherTexts = [];
$gameLanguage.pictures = [];
$gameLanguage.loadLangFiles = function () {
    $gameLanguage.list = [];
    /*$gameLanguage.list.push({
        name: ROC.language.defaultName,
        filename: '_default_'
    });*/
    var xhr = new XMLHttpRequest();
    var url = 'languages/languages.list';
    xhr.open('GET', url);
    xhr.overrideMimeType('application/json');
    xhr.onload = function () {
        if (xhr.status < 400) {
            var data = JSON.parse(xhr.responseText);
            for (let i = 0; i < data.length; i++) {
                $gameLanguage.list.push(data[i]);
            }
        }
    };
    xhr.onerror = this._mapLoader || function () {
        DataManager._errorUrl = DataManager._errorUrl || url;
    };
    xhr.send();
}

$gameLanguage.changeText = function (text) {
    if (DataManager.isBattleTest()) {
        return text;
    };
    text = String(text)
    text = text.replace(/\n/g, '\\n')
    if ($gameLanguage.otherTexts[text]) {
        text = $gameLanguage.otherTexts[text];
    } else {
        for (let o in $gameLanguage.casttexts) {
            if (text.indexOf(o) > -1) {
                text = text.replace(RegExp(o, 'g'), $gameLanguage.casttexts[o]);
            }
        }
    }
    text = text.replace(/\\n/g, '\n')
    return text;
}

$gameLanguage.changeTalk = function (text) {
    if (DataManager.isBattleTest()) {
        return text;
    };
    if ($gameLanguage.talks[text]) {
        text = $gameLanguage.talks[text];
    }
    return text;
}
$gameLanguage._databaseFiles = [{
    name: 'actors',
    src: 'Actors.json'
},
{
    name: 'classes',
    src: 'Classes.json'
},
{
    name: 'skills',
    src: 'Skills.json'
},
{
    name: 'items',
    src: 'Items.json'
},
{
    name: 'weapons',
    src: 'Weapons.json'
},
{
    name: 'armors',
    src: 'Armors.json'
},
{
    name: 'enemies',
    src: 'Enemies.json'
},
{
    name: 'troops',
    src: 'Troops.json'
},
{
    name: 'states',
    src: 'States.json'
},
{
    name: 'system',
    src: 'System.json'
}
];
$gameLanguage.loadDatabase = function () {
    this._landata = {};
    this._loaded = 0;
    for (var i = 0; i < this._databaseFiles.length; i++) {
        var name = this._databaseFiles[i].name;
        var src = this._databaseFiles[i].src;
        this.loadDataFile(name, src);
    }
}

$gameLanguage.loadDataFile = function (name, src) {
    var xhr = new XMLHttpRequest();
    var url = 'data/' + src;
    xhr.open('GET', url);
    xhr.overrideMimeType('application/json');
    xhr.onload = function () {
        if (xhr.status < 400) {
            $gameLanguage._landata[name] = JSON.parse(xhr.responseText);
            if (name == 'system') {
                $gameLanguage._landata.elements = $gameLanguage._landata.system.elements;
                $gameLanguage._landata.skillTypes = $gameLanguage._landata.system.skillTypes;
                $gameLanguage._landata.weaponTypes = $gameLanguage._landata.system.weaponTypes;
                $gameLanguage._landata.armorTypes = $gameLanguage._landata.system.armorTypes;
                $gameLanguage._landata.equipTypes = $gameLanguage._landata.system.equipTypes;
                $gameLanguage._landata.terms = $gameLanguage._landata.system.terms;
                $gameLanguage._landata.talks = {};
                $gameLanguage._landata.othertexts = {}
                $gameLanguage._landata.casttexts = {};
                $gameLanguage._landata.pictures = {};
            }
            $gameLanguage._loaded++;
            if ($gameLanguage._loaded == $gameLanguage._databaseFiles.length) {
                $gameLanguage.onload()
            }
        }
    };
    xhr.onerror = this._mapLoader || function () {
        DataManager._errorUrl = DataManager._errorUrl || url;
    };
    xhr.send();
}
$gameLanguage.loadLanguageData = function (id) {
    var xhr = new XMLHttpRequest();
    var url = "languages/" + this.list[id].filename;
    xhr.open('GET', url);
    xhr.overrideMimeType('application/json');
    xhr.onload = function () {
        if (xhr.status < 400) {
            $gameLanguage._landata = JSON.parse(xhr.responseText);
            $gameLanguage.onload();
        }
    };
    xhr.onerror = this._mapLoader || function () {
        DataManager._errorUrl = DataManager._errorUrl || url;
    };
    xhr.send();
}
$gameLanguage.onload = function () {
    var lanobj = this._landata;
    if (lanobj) {
        for (let i = 1; i < $dataActors.length; i++) {
            if (i < lanobj.actors.length) {
                $dataActors[i].name = lanobj.actors[i].name;
                $dataActors[i].nickname = lanobj.actors[i].nickname;
                $dataActors[i].profile = lanobj.actors[i].profile;
                $dataActors[i].note = lanobj.actors[i].note;
            }
        }
        for (let i = 1; i < $gameActors._data.length; i++) {
            if (i < lanobj.actors.length) {
                $gameActors._data[i]._name = lanobj.actors[i].name;
                $gameActors._data[i]._profile = lanobj.actors[i].profile;
            }
        }

        for (let i = 1; i < $dataClasses.length; i++) {
            if (i < lanobj.classes.length) {
                $dataClasses[i].name = lanobj.classes[i].name;
                $dataClasses[i].note = lanobj.classes[i].note;
            }

        }

        for (let i = 1; i < $dataSkills.length; i++) {
            if (i < lanobj.skills.length) {
                $dataSkills[i].name = lanobj.skills[i].name;
                $dataSkills[i].description = lanobj.skills[i].description;
                $dataSkills[i].message1 = lanobj.skills[i].message1;
                $dataSkills[i].message2 = lanobj.skills[i].message2;
                $dataSkills[i].note = lanobj.skills[i].note;
            }
        }
        for (let i = 1; i < $dataItems.length; i++) {
            if ($dataItems[i]) {
                if (i < lanobj.items.length) {
                    $dataItems[i].name = lanobj.items[i].name;
                    $dataItems[i].description = lanobj.items[i].description;
                    $dataItems[i].note = lanobj.items[i].note;
                } else {
                    if ($dataItems[i].baseItemId) {
                        var baseId = $dataItems[i].baseItemId
                        if (baseId < lanobj.items.length) {
                            $dataItems[i].name = lanobj.items[baseId].name;
                            $dataItems[i].description = lanobj.items[baseId].description;
                            $dataItems[i].note = lanobj.items[baseId].note;
                        }
                    }
                }
            }
        }
        for (let i = 1; i < $dataWeapons.length; i++) {
            if ($dataWeapons[i]) {
                if (i < lanobj.weapons.length) {
                    $dataWeapons[i].name = lanobj.weapons[i].name;
                    $dataWeapons[i].description = lanobj.weapons[i].description;
                    $dataWeapons[i].note = lanobj.weapons[i].note;
                } else {
                    if ($dataWeapons[i].baseItemId) {
                        var baseId = $dataWeapons[i].baseItemId
                        if (baseId < lanobj.weapons.length) {
                            $dataWeapons[i].name = lanobj.weapons[baseId].name;
                            $dataWeapons[i].description = lanobj.weapons[baseId].description;
                            $dataWeapons[i].note = lanobj.weapons[baseId].note;
                        }
                    }
                }
            }
        }
        for (let i = 1; i < $dataArmors.length; i++) {
            if ($dataArmors[i]) {
                if (i < lanobj.armors.length) {
                    $dataArmors[i].name = lanobj.armors[i].name;
                    $dataArmors[i].description = lanobj.armors[i].description;
                    $dataArmors[i].note = lanobj.armors[i].note;
                } else {
                    if ($dataArmors[i].baseItemId) {
                        var baseId = $dataArmors[i].baseItemId
                        if (baseId < lanobj.armors.length) {
                            $dataArmors[i].name = lanobj.armors[baseId].name;
                            $dataArmors[i].description = lanobj.armors[baseId].description;
                            $dataArmors[i].note = lanobj.armors[baseId].note;
                        }
                    }
                }
            }
        }
        for (let i = 1; i < $dataEnemies.length; i++) {
            if (i < lanobj.enemies.length) {
                $dataEnemies[i].name = lanobj.enemies[i].name;
                $dataEnemies[i].note = lanobj.enemies[i].note;
            }
        }
        for (let i = 1; i < $dataTroops.length; i++) {
            if (i < lanobj.troops.length) {
                $dataTroops[i].name = lanobj.troops[i].name;
            }
        }
        for (let i = 1; i < $dataStates.length; i++) {
            if (i < lanobj.states.length) {
                $dataStates[i].name = lanobj.states[i].name;
                $dataStates[i].message1 = lanobj.states[i].message1;
                $dataStates[i].message2 = lanobj.states[i].message2;
                $dataStates[i].message3 = lanobj.states[i].message3;
                $dataStates[i].message4 = lanobj.states[i].message4;
                $dataStates[i].note = lanobj.states[i].note;
            }
        }
        $dataSystem.elements = lanobj.elements;
        $dataSystem.skillTypes = lanobj.skillTypes;
        $dataSystem.weaponTypes = lanobj.weaponTypes;
        $dataSystem.armorTypes = lanobj.armorTypes;
        $dataSystem.equipTypes = lanobj.equipTypes;
        $dataSystem.terms = lanobj.terms;
        $gameLanguage.talks = lanobj.talks;
        $gameLanguage.otherTexts = lanobj.othertexts;
        $gameLanguage.casttexts = lanobj.casttexts || {};
        $gameLanguage.pictures = lanobj.pictures;
        if (DataManager.isDatabaseLoaded()) {
            DataManager.extractMetadata($dataItems);
            DataManager.extractMetadata($dataWeapons);
            DataManager.extractMetadata($dataArmors);
            DataManager.extractMetadata($dataSkills);
            if (DataManager.processItemCoreNotetags) {
                DataManager.processItemCoreNotetags($dataItems);
                DataManager.processItemCoreNotetags($dataWeapons);
                DataManager.processItemCoreNotetags($dataArmors);
            }
            if (Imported.YEP_ItemCore && DataManager.processAugmentNotetagsS) {
                DataManager.processAugmentNotetagsS($dataSkills);
                DataManager.processAugmentNotetagsT($dataStates);
                DataManager.processAugmentNotetagsSys($dataSystem);
                DataManager.processAugmentNotetags1($dataWeapons, true);
                DataManager.processAugmentNotetags1($dataArmors, false);
                DataManager.processAugmentNotetags2($dataItems);
                DataManager.processAugmentNotetags2($dataWeapons);
                DataManager.processAugmentNotetags2($dataArmors);
                if (ItemManager.removeAllAugments) {
                    var weapons = $gameParty.weapons()
                    for (let i = 0; i < weapons.length; i++) {
                        var item = weapons[i];
                        item.baseItemName = item.name;
                        var augment = ItemManager.removeAllAugments(item);
                        if (augment) {
                            // Bonuses were removed above; restore without detaching a second time.
                            ItemManager.installAugments(item, augment);
                            ItemManager.augmentRefreshParty(item);
                        }
                    }
                    var armors = $gameParty.armors()
                    for (let i = 0; i < armors.length; i++) {
                        var item = armors[i];
                        item.baseItemName = item.name;
                        console.log(item.augmentSlots)
                        var augment = ItemManager.removeAllAugments(item);
                        if (augment) {
                            // Bonuses were removed above; restore without detaching a second time.
                            ItemManager.installAugments(item, augment);
                            ItemManager.augmentRefreshParty(item);
                        }
                    }
                    /*2021.6.14改动修复人物穿着装备前缀消失问题*/
                    for (let i = 0; i < $gameParty.allMembers().length; i++) {
                        const actor = $gameParty.allMembers()[i];
                        const equip = actor._equips;
                        for (let a = 0; a < equip.length; a++) {
                            if (equip[a]._dataClass == "weapon") {
                                var item = $dataWeapons[equip[a]._itemId];
                                item.baseItemName = item.name;
                                var augment = ItemManager.removeAllAugments(item);
                                if (augment) {
                                    // Bonuses were removed above; restore without detaching a second time.
                                    ItemManager.installAugments(item, augment);
                                    ItemManager.augmentRefreshParty(item);
                                }
                            }
                            if (equip[a]._dataClass == "armor") {
                                var item = $dataArmors[equip[a]._itemId];
                                item.baseItemName = item.name;
                                var augment = ItemManager.removeAllAugments(item);
                                if (augment) {
                                    // Bonuses were removed above; restore without detaching a second time.
                                    ItemManager.installAugments(item, augment);
                                    ItemManager.augmentRefreshParty(item);
                                }
                            }
                        }
                    }
                    /*end*/
                }
            }
        }
    }
    this.saveLanguageId();
    this._landata = {};
    this._changeOk = true;
}
$gameLanguage.saveLanguageId = function () {
    ConfigManager.save();
}

ROC.language.ConfigManager_applyData = ConfigManager.applyData
ConfigManager.applyData = function (config) {
    ROC.language.ConfigManager_applyData.call(this, config);
    if (config.languageId) {
        $gameLanguage.languageId = config.languageId;
    } else {
        $gameLanguage.languageId = 0;
    }
    if (config.openLanguage) {//语言开关
        this._openLanguage = config.openLanguage;
    }
    else {
        this._openLanguage = false;
    }
};

ROC.language.ConfigManager_makeData = ConfigManager.makeData
ConfigManager.makeData = function () {
    var config = ROC.language.ConfigManager_makeData.call(this)
    config.languageId = $gameLanguage.languageId;
    config.openLanguage = this._openLanguage;//语言开关
    return config;
};

$gameLanguage.isLocalMode = function () {
    return Utils.isNwjs();
};
$gameLanguage.changeLanguage = function () {
    if (DataManager.isBattleTest()) {
        return;
    };
    this._changeOk = false;
    let id = this.languageId;

    // Every entry in languages.list has a complete language JSON, including Chinese.
    // Do not load the original database concurrently: its callbacks share _landata
    // and can overwrite the selected language or clear its picture mappings.
    this.loadLanguageData(id);
}
$gameLanguage.isChangeOk = function () {
    return this._changeOk;
}
$gameLanguage.initLanguage = function () {
    if (DataManager.isBattleTest()) {
        return;
    };
    this.loadLangFiles();
}
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////

ROC.language.DataManager_createGameObjects = DataManager.createGameObjects;
DataManager.createGameObjects = function () {
    ROC.language.DataManager_createGameObjects.call(this);
    $gameLanguage.changeLanguage();
};

ROC.language.DataManager_extractSaveContents = DataManager.extractSaveContents;
DataManager.extractSaveContents = function (contents) {
    ROC.language.DataManager_extractSaveContents.call(this, contents);
};

$gameLanguage.initLanguage();
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////


////////////////////////////////////

ROC.language.Scene_Options_create = Scene_Options.prototype.create;
Scene_Options.prototype.create = function () {
    ROC.language.Scene_Options_create.call(this);
    this.createLangWindow();
};

Scene_Options.prototype.createLangWindow = function () {
    this._langWindow = new Window_SelLanguage();
    this._langWindow.setHandler('cancel', this.closeLangwindow.bind(this))
    this._langWindow.setHandler('change', this.onLangWindowChange.bind(this))
    this.addChild(this._langWindow);
};

Scene_Options.prototype.onLangWindowChange = function () {
    this._langWindow.deactivate();
    this._langWindow.close();
    this.refwindow();
};

Scene_Options.prototype.refwindow = function () {
    if (SceneManager._scene._categoryWindow) {
        SceneManager._scene._categoryWindow.refresh();
    }
    if (SceneManager._scene._helpWindow) {
        SceneManager._scene._helpWindow.refresh();
    }
    SceneManager._scene._optionsWindow.refresh();
    SceneManager._scene._optionsWindow.activate();
};


Scene_Options.prototype.closeLangwindow = function () {
    this._langWindow.deactivate();
    this._langWindow.close();
    SceneManager._scene._optionsWindow.activate()
};

ROC.language.Window_Options_makeCommandList = Window_Options.prototype.makeCommandList;
Window_Options.prototype.makeCommandList = function () {
    if (SceneManager._scene._categoryWindow) {
        if (SceneManager._scene._categoryWindow.index() <= 1) {
            this.addCommand('\\i[374]語言設定', 'Language', '<LanguageHelp>');
        }
    } else {
        this.addCommand('\\i[374]語言設定', 'Language', '<LanguageHelp>');
    }
    ROC.language.Window_Options_makeCommandList.call(this)
};

ROC.language.Window_Options_drawItem = Window_Options.prototype.drawItem;
Window_Options.prototype.drawItem = function (index) {
    var symbol = this.commandSymbol(index);
    if (symbol == 'Language') {
        var rect = this.itemRectForText(index);
        var statusWidth = this.statusWidth();
        var titleWidth = rect.width - statusWidth;
        this.resetTextColor();
        this.changePaintOpacity(this.isCommandEnabled(index));
        this.drawTextEx(this.commandName(index), rect.x, rect.y);
        var statText = $gameLanguage.list[$gameLanguage.languageId].name;
        var textWidth = this.textWidthEx(statText);
        this.drawTextEx(statText, titleWidth + (statusWidth - textWidth) / 2, rect.y);
    } else {
        ROC.language.Window_Options_drawItem.call(this, index);
    }
};
ROC.language.Window_Options_processOk = Window_Options.prototype.processOk;
Window_Options.prototype.processOk = function () {
    var symbol = this.commandSymbol(this.index());
    if (symbol == 'Language') {
        this.showSelLanguage();
    } else {
        ROC.language.Window_Options_processOk.call(this)
    }
};
ROC.language.Window_Options_cursorLeft = Window_Options.prototype.cursorLeft;
Window_Options.prototype.cursorLeft = function (wrap) {
    var symbol = this.commandSymbol(this.index());
    if (symbol !== 'Language') {
        ROC.language.Window_Options_cursorLeft.call(this, wrap);
    }
};

ROC.language.Window_Options_cursorRight = Window_Options.prototype.cursorRight;
Window_Options.prototype.cursorRight = function (wrap) {
    var symbol = this.commandSymbol(this.index());
    if (symbol !== 'Language') {
        ROC.language.Window_Options_cursorRight.call(this, wrap);
    }
};

ROC.language.Window_Options_updateHelp = Window_Options.prototype.updateHelp;
Window_Options.prototype.updateHelp = function () {
    if (this.index() < 0) return;
    if (!this._helpWindow) return;
    var symbol = this.commandSymbol(this.index());
    if (symbol == 'Language') {
        this._helpWindow.setText('遊戲語言設定')
    } else {
        ROC.language.Window_Options_updateHelp.call(this);
    };
}

Window_Options.prototype.showSelLanguage = function () {
    SceneManager._scene._optionsWindow.deactivate()
    SceneManager._scene._langWindow.open();
    SceneManager._scene._langWindow.activate();
};

Window_Base.prototype.textWidthEx = function (text) {
    return this.drawTextEx(text, 0, this.contents.height + this.lineHeight());
};

//=================================================================
//  Window_SelLanguage
//=================================================================
//
function Window_SelLanguage() {
    this.initialize.apply(this, arguments);
}

Window_SelLanguage.prototype = Object.create(Window_Command.prototype);
Window_SelLanguage.prototype.constructor = Window_SelLanguage;

Window_SelLanguage.prototype.initialize = function () {
    this.clearCommandList();
    this.makeCommandList();
    var width = this.windowWidth();
    var height = this.windowHeight();
    var x = (Graphics.boxWidth - width) / 2
    var y = (Graphics.boxHeight - height) / 2
    Window_Selectable.prototype.initialize.call(this, x, y, width, height);
    this.refresh();
    if ($gameLanguage.languageId < this._list.length) {
        this.select($gameLanguage.languageId);
    } else {
        this.select(0);
    }
    this._needRefresh = false;
    this.openness = 0;
};
Window_SelLanguage.prototype.makeCommandList = function () {
    for (let i = 0; i < $gameLanguage.list.length; i++) {
        this.addCommand($gameLanguage.list[i].name, $gameLanguage.list[i].filename, true);
    }
};

Window_SelLanguage.prototype.update = function () {
    Window_Command.prototype.update.call(this);
    if (this._needRefresh) {
        if ($gameLanguage.isChangeOk()) {
            this._needRefresh = false;
            this.callHandler('change');
        }
    }
}

Window_SelLanguage.prototype.drawItem = function (index) {
    var rect = this.itemRectForText(index);
    var align = this.itemTextAlign();
    this.resetTextColor();
    this.changePaintOpacity(this.isCommandEnabled(index));
    this.drawTextEx(this.commandName(index), rect.x, rect.y);
};

Window_SelLanguage.prototype.processOk = function () {
    if (this.isCurrentItemEnabled()) {
        this.playOkSound();
        this.updateInputData();
        this.deactivate()
        $gameLanguage.languageId = this.index();
        $gameLanguage.changeLanguage();
        this._needRefresh = true;
    } else {
        this.playBuzzerSound();
    }
};

///////////////////////////////////////////////////////////////////////////////////////`
ROC.language.Window_Base_drawTextEx = Window_Base.prototype.drawTextEx;
Window_Base.prototype.drawTextEx = function (text, x, y) {
    text = $gameLanguage.changeText(text);
    return ROC.language.Window_Base_drawTextEx.call(this, text, x, y);
};

Window_Base.prototype.processNormalCharacter = function (textState) {
    var c = textState.text[textState.index++];
    var w = this.textWidth(c);
    this.contents.drawText(c, textState.x, textState.y, w * 2, textState.height, null, true);
    textState.x += w;
};

ROC.language.Bitmap_drawText = Bitmap.prototype.drawText;
Bitmap.prototype.drawText = function (text, x, y, maxWidth, lineHeight, align, exMode) {
    if (!exMode) {
        text = $gameLanguage.changeText(text);
    }
    ROC.language.Bitmap_drawText.call(this, text, x, y, maxWidth, lineHeight, align)
};

ROC.language.Game_Message_add = Game_Message.prototype.add;
Game_Message.prototype.add = function (text) {
    text = $gameLanguage.changeTalk(text);
    text = text.split('<br>')
    for (let i = 0; i < text.length; i++) {
        ROC.language.Game_Message_add.call(this, text[i]);
    }
};

Game_Interpreter.prototype.command101 = function () {
    if (!$gameMessage.isBusy()) {
        $gameMessage.setFaceImage(this._params[0], this._params[1]);
        $gameMessage.setBackground(this._params[2]);
        $gameMessage.setPositionType(this._params[3]);
        var newMessage = '';
        while (this.nextEventCode() === 401) { // Text data
            this._index++;
            newMessage = newMessage + this.currentCommand().parameters[0] + '<br>'
        }
        if (newMessage.substr(newMessage.length - 4) == '<br>') {
            newMessage = newMessage.substr(0, newMessage.length - 4);
        }
        $gameMessage.add(newMessage);
        switch (this.nextEventCode()) {
            case 102: // Show Choices
                this._index++;
                this.setupChoices(this.currentCommand().parameters);
                break;
            case 103: // Input Number
                this._index++;
                this.setupNumInput(this.currentCommand().parameters);
                break;
            case 104: // Select Item
                this._index++;
                this.setupItemChoice(this.currentCommand().parameters);
                break;
        }
        this._index++;
        this.setWaitMode('message');
    }
    return false;
};

Game_Interpreter.prototype.command105 = function () {
    if (!$gameMessage.isBusy()) {
        $gameMessage.setScroll(this._params[0], this._params[1]);
        var newMessage = '';
        while (this.nextEventCode() === 405) {
            this._index++;
            newMessage = newMessage + this.currentCommand().parameters[0] + '<br>';
        }
        if (newMessage.substr(newMessage.length - 4) == '<br>') {
            newMessage = newMessage.substr(0, newMessage.length - 4);
        }
        $gameMessage.add(newMessage);
        this._index++;
        this.setWaitMode('message');
    }
    return false;
};

// Picture text localization: new suffix files take priority over JSON mappings.
// Desktop NW.js can discover newly added files without rebuilding a manifest.
$gameLanguage.pictureLocalFiles = function () {
    if (!Utils.isNwjs() || typeof require !== 'function') return null;
    if (this._pictureLocalFiles !== undefined) return this._pictureLocalFiles;
    try {
        var fs = require('fs');
        var nodePath = require('path');
        var root = nodePath.dirname(process.mainModule.filename);
        this._pictureLocalFiles = {
            exists: function (relativePath) {
                if (fs.existsSync(nodePath.join(root, relativePath))) return true;
                // Keep the logical .png URL: Bitmap's Decrypter loads .rpgmvp.
                return Decrypter.hasEncryptedImages && /\.png$/i.test(relativePath) &&
                    fs.existsSync(nodePath.join(root, relativePath.replace(/\.png$/i, '.rpgmvp')));
            }
        };
    } catch (error) {
        this._pictureLocalFiles = null;
    }
    return this._pictureLocalFiles;
};

$gameLanguage.resolvePicturePath = function (path) {
    var original = decodeURIComponent(path);
    var key = original.toLowerCase();
    var mapping = this.pictures && this.pictures[key];
    var files = this.pictureLocalFiles();
    var entry = this.list && this.list[this.languageId];
    var language = entry && entry.filename.replace(/\.json$/i, '');
    if (files && /^img\/pictures\/.+\.png$/i.test(original) &&
        ['zh_tw', 'zh_cn', 'en_us', 'jp_jp'].indexOf(language) >= 0) {
        var localized = original.slice(0, -4) + '_' + language + '.png';
        if (files.exists(localized)) return localized;
    }
    // In browser builds only explicit JSON mappings are available.
    if (mapping && (!files || files.exists(mapping))) return mapping;
    return original;
};

ImageManager.loadNormalBitmap = function (path, hue) {
    if (!DataManager.isBattleTest()) {
        var localizedPath = $gameLanguage.resolvePicturePath(path);
        if (localizedPath !== decodeURIComponent(path)) {
            path = encodeURIComponent(localizedPath);
        }
    }
    var key = this._generateCacheKey(path, hue);
    var bitmap = this._imageCache.get(key);
    if (!bitmap) {
        bitmap = Bitmap.load(decodeURIComponent(path));
        bitmap.addLoadListener(function () {
            bitmap.rotateHue(hue);
        });
        this._imageCache.add(key, bitmap);
    } else if (!bitmap.isReady()) {
        bitmap.decode();
    }
    return bitmap;
};

///////////////////////////////////////////////////////////////////////////////////////
//              YEP_ItemCore.js
///////////////////////////////////////////////////////////////////////////////////////

DataManager.processItemCoreNotetags = function (group) {
    var note1 = /<(?:RANDOM VARIANCE):[ ](\d+)>/i;
    var note2 = /<(?:NONINDEPENDENT ITEM|not independent item)>/i;
    var note3 = /<(?:PRIORITY NAME)>/i;
    for (var n = 1; n < group.length; n++) {
        var obj = group[n];
        if (obj) {
            var notedata = obj.note.split(/[\r\n]+/);
            obj.randomVariance = Yanfly.Param.ItemRandomVariance;
            obj.textColor = 0;
            if (Imported.YEP_CoreEngine) obj.textColor = Yanfly.Param.ColorNormal;
            obj.nonIndependent = false;
            obj.setPriorityName = false;
            obj.infoEval = '';
            obj.infoTextTop = '';
            obj.infoTextBottom = '';
            obj.onCreationEval = '';
            var evalMode = 'none';

            for (var i = 0; i < notedata.length; i++) {
                var line = notedata[i];
                if (line.match(note1)) {
                    obj.randomVariance = parseInt(RegExp.$1);
                } else if (line.match(note2)) {
                    obj.nonIndependent = true;
                } else if (line.match(note3)) {
                    obj.setPriorityName = true;
                } else if (line.match(/<(?:INFO EVAL)>/i)) {
                    evalMode = 'info eval';
                } else if (line.match(/<\/(?:INFO EVAL)>/i)) {
                    evalMode = 'none';
                } else if (line.match(/<(?:INFO TEXT TOP)>/i)) {
                    evalMode = 'info text top';
                } else if (line.match(/<\/(?:INFO TEXT TOP)>/i)) {
                    evalMode = 'none';
                } else if (line.match(/<(?:INFO TEXT BOTTOM)>/i)) {
                    evalMode = 'info text bottom';
                } else if (line.match(/<\/(?:INFO TEXT BOTTOM)>/i)) {
                    evalMode = 'none';
                } else if (evalMode === 'info eval') {
                    obj.infoEval = obj.infoEval + line + '\n';
                } else if (evalMode === 'info text top') {
                    if (obj.infoTextTop !== '') obj.infoTextTop += '\n';
                    obj.infoTextTop = obj.infoTextTop + line;
                } else if (evalMode === 'info text bottom') {
                    if (obj.infoTextBottom !== '') obj.infoTextBottom += '\n';
                    obj.infoTextBottom = obj.infoTextBottom + line;
                } else if (line.match(/<(?:TEXT COLOR):[ ](\d+)>/i)) {
                    obj.textColor = parseInt(RegExp.$1);
                } else if (line.match(/<(?:ON CREATE EVAL|ON CREATION EVAL)>/i)) {
                    evalMode = 'on create eval';
                } else if (line.match(/<\/(?:ON CREATE EVAL|ON CREATION EVAL)>/i)) {
                    evalMode = 'none';
                } else if (evalMode === 'on create eval') {
                    obj.onCreationEval = obj.onCreationEval + line + '\n';
                }
            }
        }
    }
};
///////////////////////////////////////////////////////////////////////////////////////
//					YEP_QuestJournal.js
///////////////////////////////////////////////////////////////////////////////////////
if (Imported.YEP_QuestJournal) {
    ROC.language.Window_QuestData_drawQuestTextEx = Window_QuestData.prototype.drawQuestTextEx
    Window_QuestData.prototype.drawQuestTextEx = function (text, x, y) {
        text = $gameLanguage.changeText(text);
        return ROC.language.Window_QuestData_drawQuestTextEx.call(this, text, x, y);
    };
}
///////////////////////////////////////////////////////////////////////////////////////
//					YEP_X_AttachAugments.js
///////////////////////////////////////////////////////////////////////////////////////
if (Imported.YEP_ItemCore) {


    DataManager.processAugmentNotetagsS = function (group) {
        if (Yanfly.SkillIdRef) return;
        Yanfly.SkillIdRef = {};
        for (var n = 1; n < group.length; n++) {
            var obj = group[n];
            if (obj) {
                if (obj.name.length <= 0) continue;
                Yanfly.SkillIdRef[obj.name.toUpperCase()] = n;
            }
        }
    };

    DataManager.processAugmentNotetagsT = function (group) {
        if (Yanfly.StateIdRef) return;
        Yanfly.StateIdRef = {};
        for (var n = 1; n < group.length; n++) {
            var obj = group[n];
            if (obj) {
                if (obj.name.length <= 0) continue;
                Yanfly.StateIdRef[obj.name.toUpperCase()] = n;
            }
        }
    };

    DataManager.processAugmentNotetagsSys = function (group) {
        Yanfly.STypeIdRef = {};
        for (var i = 1; i < group.skillTypes.length; ++i) {
            var name = group.skillTypes[i].toUpperCase();
            name = name.replace(/\\I\[(\d+)\]/gi, '');
            Yanfly.STypeIdRef[name] = i;
        }
        Yanfly.ElementIdRef = {};
        for (var i = 1; i < group.elements.length; ++i) {
            var name = group.elements[i].toUpperCase();
            name = name.replace(/\\I\[(\d+)\]/gi, '');
            Yanfly.ElementIdRef[name] = i;
        }
    };

    DataManager.processAugmentNotetags1 = function (group, isWeapon) {
        for (var n = 1; n < group.length; n++) {
            var obj = group[n];
            if (obj) {
                var notedata = obj.note.split(/[\r\n]+/);

                if (isWeapon) {
                    obj.augmentSlots = JsonEx.makeDeepCopy(Yanfly.Param.AugmentWeapons);
                } else {
                    obj.augmentSlots = JsonEx.makeDeepCopy(Yanfly.Param.AugmentArmors);
                }

                var evalMode = 'none';

                for (var i = 0; i < notedata.length; i++) {
                    var line = notedata[i];
                    if (line.match(/<(?:AUGMENT SLOT|AUGMENT SLOTS)>/i)) {
                        var evalMode = 'augment slots';
                        obj.augmentSlots = [];
                    } else if (line.match(/<\/(?:AUGMENT SLOT|AUGMENT SLOTS)>/i)) {
                        var evalMode = 'none';
                    } else if (evalMode === 'augment slots') {
                        obj.augmentSlots.push(line.trim());
                    } else if (line.match(/<(?:NO AUGMENTS|NO AUGMENT SLOTS)>/i)) {
                        obj.augmentSlots = [];
                    }
                }
            }
        }
    };

    DataManager.processAugmentNotetags2 = function (group, isWeapon) {
        for (var n = 1; n < group.length; n++) {
            var obj = group[n];
            if (obj) {
                var notedata = obj.note.split(/[\r\n]+/);
                obj.augmentTypes = [];
                obj.augmentDataAttach = {};
                obj.augmentDataDetach = {};
                var evalMode = 'none';
                var evalType = 'none';
                obj.augmentEvalAttach = {};
                obj.augmentEvalDetach = {};

                for (var i = 0; i < notedata.length; i++) {
                    var line = notedata[i];
                    if (line.match(/<AUGMENT:[ ](.*)>/i)) {
                        var evalMode = 'augment auto';
                        var evalType = String(RegExp.$1).toUpperCase().trim();
                        this.makeAugmentEvalType(obj, evalType);
                    } else if (line.match(/<\/AUGMENT:[ ](.*)>/i)) {
                        var evalMode = 'none';
                        var evalType = 'none';
                    } else if (evalMode === 'augment auto') {
                        obj.augmentDataAttach[evalType].push(line);
                        obj.augmentDataDetach[evalType].push(this.reverseAugmentAutoLine(line));
                    } else if (line.match(/<AUGMENT ATTACH:[ ](.*)>/i)) {
                        var evalMode = 'augment attach';
                        var evalType = String(RegExp.$1).toUpperCase().trim();
                        this.makeAugmentEvalType(obj, evalType);
                    } else if (line.match(/<\/AUGMENT ATTACH:[ ](.*)>/i)) {
                        var evalMode = 'none';
                        var evalType = 'none';
                    } else if (evalMode === 'augment attach') {
                        obj.augmentDataAttach[evalType].push(line);
                    } else if (line.match(/<AUGMENT DETACH:[ ](.*)>/i)) {
                        var evalMode = 'augment detach';
                        var evalType = String(RegExp.$1).toUpperCase().trim();
                        this.makeAugmentEvalType(obj, evalType);
                    } else if (line.match(/<\/AUGMENT DETACH:[ ](.*)>/i)) {
                        var evalMode = 'none';
                        var evalType = 'none';
                    } else if (evalMode === 'augment detach') {
                        obj.augmentDataDetach[evalType].push(line);
                    } else if (line.match(/<AUGMENT ATTACH EVAL:[ ](.*)>/i)) {
                        var evalMode = 'augment eval attach';
                        var evalType = String(RegExp.$1).toUpperCase().trim();
                        this.makeAugmentEvalType(obj, evalType);
                    } else if (line.match(/<\/AUGMENT ATTACH EVAL:[ ](.*)>/i)) {
                        var evalMode = 'none';
                        var evalType = 'none';
                    } else if (evalMode === 'augment eval attach') {
                        obj.augmentEvalAttach[evalType] += line + '\n';
                    } else if (line.match(/<AUGMENT DETACH EVAL:[ ](.*)>/i)) {
                        var evalMode = 'augment eval detach';
                        var evalType = String(RegExp.$1).toUpperCase().trim();
                        this.makeAugmentEvalType(obj, evalType);
                    } else if (line.match(/<\/AUGMENT DETACH EVAL:[ ](.*)>/i)) {
                        var evalMode = 'none';
                        var evalType = 'none';
                    } else if (evalMode === 'augment eval detach') {
                        obj.augmentEvalDetach[evalType] += line + '\n';
                    }
                }
            }
        }
    }
};


if (Imported.YEP_QuestJournal) {
    Window_QuestData.prototype.drawQuestData = function () {
        var data = Yanfly.Param.QuestDataWindow['Quest Data Format'] || "";
        if (data) {
            var text = data.substr(1, data.length - 2);
            text = $gameLanguage.changeText(text);
            data = '"' + text.replace(/\n/g, '\\n<br>') + '"';
        }
        Window_QuestData._questDataFmt = JSON.parse(data);
        var questData = $dataQuests[this._questId];
        if (!questData) return;
        var fmt = Window_QuestData._questDataFmt;
        var wordwrap = fmt.match(/<(?:WordWrap)>/i);
        var title = $gameLanguage.changeText(questData.name);
        title = title.replace(/\\I\[(\d+)\]/gi, '').trim();
        title = title.replace(/\\C\[(\d+)\]/gi, '').trim();
        var difficulty = $gameLanguage.changeText(questData.difficulty);
        var from = $gameLanguage.changeText(questData.from);
        var location = $gameLanguage.changeText(questData.location);
        var description = $gameLanguage.changeText(this.getQuestDescription());
        var objectives = this.getQuestObjectives(wordwrap);
        var rewards = this.getQuestRewards(wordwrap);
        var subtext = this.getQuestSubtext();
        var y = this.drawTextEx(title, 0, 0);
        var text = fmt.format(title, difficulty, from, location, description,
            objectives, rewards, subtext);
        var textState = { index: 0 };
        textState.originalText = text;
        textState.text = this.convertEscapeCharacters(text);
        this.resetFontSettings();
        this._allTextHeight = this.calcTextHeight(textState, true);
        this._allTextHeight *= (wordwrap) ? 10 : 1;
        this.createContents();
        this.drawQuestTextEx(text, 0, 0);
    };

    // 	<WordWrap>\{% 1\}
    // <br>\c[4]難度:\c[0] %2
    // <br>\c[4]來源:\c[0] %3
    // <br>\c[4]位置:\c[0] %4
    // <br>
    // <br>\c[4]描述:\c[0]
    // <br>%5
    // <br>
    // <br>\c[4]目標:\c[0]
    // <br>%6
    // <br>
    // <br>\c[4]獎勵:\c[0]
    // <br>%7
    // <br>\c[4]細節:\c[0]
    // <br>%8

    Window_QuestData.prototype.drawQuestTextEx = function (text, x, y) {
        if (text) {
            var textState = { index: 0, x: x, y: y, left: x };
            textState.text = this.convertEscapeCharacters(text);
            textState.height = this.calcTextHeight(textState, false);
            this.resetFontSettings();
            while (textState.index < textState.text.length) {
                this.processCharacter(textState);
            }
            this._allTextHeight = textState.y - y + this.lineHeight();
            return textState.x - x;
        } else {
            return 0;
        }
    };

    Window_QuestData.prototype.getQuestDescription = function () {
        var questData = $dataQuests[this._questId];
        var index = $gameSystem.getQuestDescriptionIndex(this._questId);
        var obj = JSON.parse(questData.description[index]);
        obj = $gameLanguage.changeText(obj);
        return obj;
    };

    Window_QuestData.prototype.getQuestObjectives = function (wordwrap) {
        var questData = $dataQuests[this._questId];
        var lineData = questData.objectives;
        var visibleObjectives = $gameSystem.getQuestObjectives(this._questId);
        var length = visibleObjectives.length;
        var text = '';
        for (var i = 0; i < length; ++i) {
            if (i > 0) text += wordwrap ? '<br>' : '\n';
            var objectiveId = visibleObjectives[i];
            var key = $gameSystem.getQuestObjectiveStatus(this._questId, objectiveId);
            var fmt = this.settings(key);
            var obj = JSON.parse(lineData[objectiveId]);
            obj = $gameLanguage.changeText(obj);
            text += fmt.format(obj);
        }
        return text;
    };

    Window_QuestData.prototype.getQuestRewards = function (wordwrap) {
        var questData = $dataQuests[this._questId];
        var lineData = questData.rewards;
        var visibleRewards = $gameSystem.getQuestRewards(this._questId);
        var length = visibleRewards.length;
        var text = '';
        for (var i = 0; i < length; ++i) {
            if (i > 0) text += wordwrap ? '<br>' : '\n';
            var rewardId = visibleRewards[i];
            var key = $gameSystem.getQuestRewardStatus(this._questId, rewardId);
            var fmt = this.settings(key);
            var obj = JSON.parse(lineData[rewardId]);
            obj = $gameLanguage.changeText(obj);
            text += fmt.format(obj);
        }
        return text;
    };

    Window_QuestData.prototype.getQuestSubtext = function () {
        var questData = $dataQuests[this._questId];
        var index = $gameSystem.getQuestSubtextIndex(this._questId);
        var obj = JSON.parse(questData.subtext[index]);
        obj = $gameLanguage.changeText(obj);
        return obj;
    };


    Window_QuestList.prototype.addQuestCommands = function (category, type) {
        category = category || this._currentCategory;
        type = type || '';
        var list = $gameSystem.getTypeQuests(category, type);
        var length = list.length;
        for (var i = 0; i < length; ++i) {
            var questId = list[i];
            var questData = $dataQuests[questId];
            if (!questData) continue;
            var text = $gameLanguage.changeText(questData.name);
            this.addCommand(text, 'quest', true, questId);
        }
    };
    Window_QuestList.prototype.makeQuestList = function () {
        if (this.showType()) {
            var list = JSON.parse(this.settings('Type Order'));
            var length = list.length;
            for (var i = 0; i < length; ++i) {
                var listItem = list[i];
                var listText = $gameLanguage.changeText(listItem);
                var fmt = this.settings('Type Text Format');
                var type = listItem.replace(/\\I\[(\d+)\]/gi, '').trim();
                var type = listItem.replace(/\\C\[(\d+)\]/gi, '').trim();
                if (this._closedQuestTypes.contains(type)) {
                    var closed = this.settings('List Closed Symbol');
                } else {
                    var closed = this.settings('List Open Symbol');
                }
                var number = $gameSystem.getTypeQuests(this._currentCategory,
                    type).length;
                if (!this.showEmptyTypes() && number <= 0) continue;
                number = Yanfly.Util.toGroup(number);
                var text = fmt.format(closed, listText, number);
                this.addCommand(text, 'type', true, type);
                if (!this._closedQuestTypes.contains(type)) {
                    this.addQuestCommands(this._currentCategory, type);
                }
            }
        } else {
            this.addQuestCommands(this._currentCategory)
        }
    };
    Window_QuestCategories.prototype.makeCommandList = function () {
        var list = JSON.parse(this.settings('Category Order'));
        var length = list.length;
        for (var i = 0; i < length; ++i) {
            var listItem = list[i];
            switch (listItem) {
                case 'available':
                    var fmt = this.settings('Available Text');
                    var number = $gameSystem.totalQuestsAvailable();
                    break;
                case 'completed':
                    var fmt = this.settings('Completed Text');
                    var number = $gameSystem.totalQuestsCompleted();
                    break;
                case 'failed':
                    var fmt = this.settings('Failed Text');
                    var number = $gameSystem.totalQuestsFailed();
                    break;
                case 'all':
                    var fmt = this.settings('All Text');
                    var number = $gameSystem.totalQuestsKnown();
                    break;
                case 'cancel':
                    var text = this.settings('Cancel Text');
                    this.addCommand(text, 'cancel');
                    continue;
                    break;
            }
            number = Yanfly.Util.toGroup(number);
            fmt = $gameLanguage.changeText(fmt);
            var text = fmt.format(number);
            this.addCommand(text, 'category', true, listItem);
        }
    };
};

////////////////////////Scene_Title////////////////////////
var FlyCat_createCommandWindow = Scene_Title.prototype.createCommandWindow;
Scene_Title.prototype.createCommandWindow = function () {
    FlyCat_createCommandWindow.call(this);
    this._commandWindow.setHandler('FlyCat_biaoti', this.OpenLanauge.bind(this));
};

var FlyCat_makeCommandList = Window_TitleCommand.prototype.makeCommandList;
Window_TitleCommand.prototype.makeCommandList = function () {
    FlyCat_makeCommandList.call(this);
    this.addCommand("选择语言", "FlyCat_biaoti", true);
};
Scene_Title.prototype.OpenLanauge = function () {
    this._commandWindow.close();
    this._commandWindow.deactivate();
    this._langWindow.open();
    this._langWindow.activate();
}
/////////标题场景处理////////////
ROC.language.Scene_Title_create = Scene_Title.prototype.create;
Scene_Title.prototype.create = function () {
    ROC.language.Scene_Title_create.call(this);
    this.createLangWindow();
};
Scene_Title.prototype.createLangWindow = function () {
    this._langWindowBackGroundSprite = new Sprite();
    this.addChild(this._langWindowBackGroundSprite);
    this._langWindowBackGroundSprite.x = ROC.language.imgX;
    this._langWindowBackGroundSprite.y = ROC.language.imgY;
    this._langWindow = new Window_SelLanguage();
    this._langWindow.setHandler('cancel', this.closeLangwindow.bind(this))
    this._langWindow.setHandler('change', this.onLangWindowChange.bind(this))
    this.addChild(this._langWindow);
    if (ConfigManager._openLanguage == false) {
        SceneManager._scene._commandWindow.deactivate();
        SceneManager._scene._commandWindow.close();
        this._langWindow.activate();
        this._langWindow.open();
        this._langWindowBackGroundSprite.bitmap = ImageManager.loadSystem(ROC.language.backgroundImg);
    }
};

Scene_Title.prototype.onLangWindowChange = function () {
    this._langWindowBackGroundSprite.bitmap = '';
    this._langWindow.deactivate();
    this._langWindow.close();
    if (ConfigManager._openLanguage == false) {
        ConfigManager._openLanguage = true;
        ConfigManager.save();
    }
    this.refwindow();
};

Scene_Title.prototype.refwindow = function () {
    if (SceneManager._scene._categoryWindow) {
        SceneManager._scene._categoryWindow.refresh();
    }
    SceneManager._scene._commandWindow.refresh();
    SceneManager._scene._commandWindow.activate();
    SceneManager._scene._commandWindow.open();
    SceneManager.goto(Scene_Title);
};

Scene_Title.prototype.playTitleMusic = function () {
    if (ConfigManager._openLanguage == true) {
        AudioManager.playBgm($dataSystem.titleBgm);
        AudioManager.stopBgs();
        AudioManager.stopMe();
    }
};
Scene_Title.prototype.closeLangwindow = function () {
    if (ConfigManager._openLanguage == false) {
        // SceneManager.exit();
        this._langWindow.activate();
    }
    else {
        this._langWindowBackGroundSprite.bitmap = '';
        this._langWindow.deactivate();
        this._langWindow.close();
        SceneManager._scene._commandWindow.refresh();
        SceneManager._scene._commandWindow.activate();
        SceneManager._scene._commandWindow.open();
        SceneManager.goto(Scene_Title);
    }
};
if (Imported.MOG_Picture_Command) {
    Scene_Title.prototype.updateComInput = function () {
        if (TouchInput.isTriggered() && ConfigManager._openLanguage == true) {
            for (i = 0; i < this._com_sprites.length; i++) {
                if (this.on_picture_com(i) && !this._csel) {
                    this._commandWindow._index = i; this._commandWindow.processOk();
                    if (this._commandWindow.isCommandEnabled(i)) { this._csel = true };
                };
            };
        };
        if (this._sideInput) { this.updateComSideInput() };
    };
}

