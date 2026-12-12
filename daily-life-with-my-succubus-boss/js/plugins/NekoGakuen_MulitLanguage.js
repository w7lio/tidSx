//=============================================================================
// NekoGakuen_MulitLanguage.js
// Version: 1.4.1
//=============================================================================
/*:
 * @plugindesc 多國語言文本
 * @author Mirai
 * @help
 * 
 * ─ 插件簡介 ─
 * 在RPG Maker MV中用於支援各國語言文本內容的切換功能。
 * 本插件為「Maker製造機」多語系文本插件 (chimaki_Langugae.js)的改良加強版，
 * 當然對於「Maker製造機」有感興趣的人可以到以下網址前往喔！
 * 
 * 【Maker製造機】
 * https://www.chimakier.com
 * 
 * 
 * ─ 更新履歷 ─
 * V1.4.1 修正遊戲說明幫助視窗無法正常執行的問題。
 * V1.4 新增遊戲初期選擇語言的功能。
 * V1.3.1 修正「\Say[<參數>]」使用時無法轉換控制字符的問題。
 * V1.3 修正「!Say <參數>」使用時的錯誤問題，另外也新增插件使用說明的Google文件連結。
 * V1.2 修正讀檔時無法成功讀取「外部文本」參數問題
 * V1.1 更新插件簡介的內容
 * V1.0 初次版本的插件發佈
 * 
 * 
 * ─ 使用說明 ─
 * 1.在RPG Maker MV的「插件管理器」之中載入本插件，
 *   並在本插件的「參數」區塊設定即可。
 * 2.在事件頁中高級區塊選擇「插件命令...」，
 *   並輸入想要執行的插件命令及參數即可。
 * 
 * ※ 詳細使用說明：
 * http://hyperurl.co/rfb9zc
 * 
 * 
 * ─ 插件/腳本/文字指令 ─
 * 
 * 【變更CSV檔讀取】
 * --說明：在遊戲中變更CSV的語言。
 * 而<參數>為插件參數「外部文本語言列表」所設定的「參數」。
 * --插件指令 MulitLang CSV <參數>
 * --腳本指令 $gameSystem.mulitLangCSV("<參數>");
 * 
 * 【變更遊戲語言】
 * --說明：在遊戲中變更遊戲文本的語言。
 * 而<參數>為插件參數「自訂遊戲語言列表」所設定的「參數」，
 * 而且所設定的「參數」必須跟CSV檔案裡的欄位名稱一致。
 * --插件指令 MulitLang SET <參數>
 * --腳本指令 $gameSystem.mulitLangSET("<參數>");
 * 
 * 【呼叫多國語言文本】
 * --說明：在遊戲中呼叫目前所設定的語言文本。
 * 而<參數>為你在CSV檔案裡所輸入的參數名稱。
 * --文字指令  !Say <參數>
 * (※適用於「資料庫」中所有的文字框部分。)
 * --文字指令  \Say[<參數>]
 * (※僅在事件指令「顯示文字...」、「顯示選擇...」使用。)
 * 
 * ※注意：上述提到的參數命名方式最好不要有任何的半形空白，
 * 如有空白可以改成「_」取代半形空白。
 * 
 * ─ 版權聲明 ─
 * 修改或翻譯本插件無需向作者事前告知，但修改後的版本禁止再次發佈。
 * 如果官方的版本有BUG，可以跟作者回報。
 * 
 * 禁止利用本插件進行非法販售及詐騙。
 * 作者只單純提供此插件，如有問題請使用者自負所有法律責任。
 * 本插件著作權為貓咪學園(Neko Gakuen)的程式人員Mirai(快閃小強)所有。
 * 
 * --------------------
 * -來源標示：【△ 不需要，但有的話會很感謝】
 * -授權方式：【√ 免費】
 * -商業營利：【√ 允許】
 * -改作許可：【√ 允許】
 * -二次配佈：【× 禁止】
 * -成人用途：【√ 允許】
 * -使用範圍：【※ 僅RPG Maker系列】
 * --------------------
 * 
 * 
 * 
 * @param Lancsv List
 * @text 外部文本語言...
 * @desc 匯入各種外部文本CSV檔案。
 * @type struct<Lancsv>[]
 * @default ["{\"Lancsv Name\":\"Text01\",\"Lancsv Path\":\"data/Text.csv\"}"]
 * 
 * @param Custom Langlist
 * @text 自訂遊戲語言...
 * @desc 設定自己遊戲可以選擇切換的語言。
 * @type struct<Langlist>[]
 * @default ["{\"Lang Key\":\"zh_TW\",\"Lang Name\":\"中文\",\"Init Help\":\"請選擇語言？\"}","{\"Lang Key\":\"JP\",\"Lang Name\":\"日本語\",\"Init Help\":\"言語を選択してください？\"}","{\"Lang Key\":\"EN\",\"Lang Name\":\"English\",\"Init Help\":\"Please select language?\"}"]
 * 
 * @param Config Lang
 * @text 選項語言名稱
 * @desc 設定遊戲設定「選項」的語言設定名稱，
 * 如需要選項語言支援多國語言可以使用 !Say <參數> 。
 * @type string
 * @default 語言設定
 * 
 * @param Lancsv Var
 * @text 外部文本記錄變數
 * @desc 用於記錄「外部文本」參數的變數ID。
 * @type variable
 * @default 0
 * 
 * @param InitLang Set
 * @text 初期語言選擇...
 * @desc 設定遊戲一開始的語言選擇參數。
 * @type struct<InitLan>
 * @default {"InitLan Switch":"true","InitLan Images":"","InitLan SelectX":"283","InitLan SelectY":"250","InitLan HelpX":"0","InitLan HelpY":"0"}
 * 
 */
/*~struct~Lancsv:
 * 
 * @param Lancsv Name
 * @text 外部文本參數
 * @desc 指定外部文本CSV檔的參數名稱。
 * @type string
 * 
 * @param Lancsv Path
 * @text 外部文本CSV檔
 * @desc 指定外部文本的CSV檔案路徑。
 * @type string
 * 
 */
/*~struct~Langlist:
 * 
 * @param Lang Key
 * @text 文本語言參數
 * @desc 指定該遊戲語言的參數名稱，
 * 必須跟CSV檔案的欄位名稱一致。
 * @type string
 * 
 * @param Lang Name
 * @text 文本語言名稱
 * @desc 指定該遊戲語言的顯示名稱。
 * @type string
 * 
 * @param Init Help
 * @text 初期語言說明
 * @desc 指定初期選擇遊戲語言時顯示的文字說明，
 * 如果「初期語言選擇」為關閉時可不必填此參數。
 * @type string
 * 
 */
/*~struct~InitLan:
 * 
 * @param InitLan Switch
 * @text 初期語言選擇
 * @desc 是否需要開啟遊戲初期時的語言選擇。
 * @type boolean
 * @on 開啟
 * @off 關閉
 * @default true
 * 
 * @param InitLan Images
 * @text 初期語言背景
 * @desc 指定初期語言選擇畫面的背景圖片，
 * 圖片檔案放在img/pictures資料夾內。
 * @type file
 * @dir img/pictures/
 * @require 1
 * 
 * @param InitLan SelectX
 * @text 語言選擇X軸
 * @desc 指定語言選擇視窗的X軸顯示座標。
 * @type number
 * @min -9999
 * @default 283
 * 
 * @param InitLan SelectY
 * @text 語言選擇Y軸
 * @desc 指定語言選擇視窗的Y軸顯示座標。
 * @type number
 * @min -9999
 * @default 250
 * 
 * @param InitLan HelpX
 * @text 語言說明X軸
 * @desc 指定語言說明視窗的X軸顯示座標。
 * @type number
 * @min -9999
 * @default 0
 * 
 * @param InitLan HelpY
 * @text 語言說明Y軸
 * @desc 指定語言說明視窗的Y軸顯示座標。
 * @type number
 * @min -9999
 * @default 0
 * 
 */
//=============================================================================
'use strict';

(function () {
    let NekoGakuen = {};
    var pluginName = "NekoGakuen_MulitLanguage";
    NekoGakuen.MulitLanguage = {};
    NekoGakuen.MulitLanguage.Parameters = PluginManager.parameters(pluginName);
    NekoGakuen.MulitLanguage.Config_Lang = String(NekoGakuen.MulitLanguage.Parameters['Config Lang'] || "語言設定");
    NekoGakuen.MulitLanguage.LancsvVar = Number(NekoGakuen.MulitLanguage.Parameters['Lancsv Var'] || 0);
    var args_InitLanSet = JSON.parse(NekoGakuen.MulitLanguage.Parameters['InitLang Set']);
    var args_LanNameList = JSON.parse(NekoGakuen.MulitLanguage.Parameters['Custom Langlist']);
    var args_LancsvFileList = JSON.parse(NekoGakuen.MulitLanguage.Parameters['Lancsv List']);
    var args_Lancsv1a = Array();
    var args_Lancsv1b = Array();
    var args_Lan2a = Array();
    var args_Lan2b = Array();
    var args_Lan2c = Array();
    let args_load = false;
    let args_LancsvPath
    let args_LanName;

    for (let i = 0; i < args_LancsvFileList.length; i++) {
        args_LancsvPath = JSON.parse(args_LancsvFileList[i]);
        args_Lancsv1a.push(String(args_LancsvPath["Lancsv Name"]));
        args_Lancsv1b.push(String(args_LancsvPath["Lancsv Path"]));
    }
    for (let i = 0; i < args_LanNameList.length; i++) {
        args_LanName = JSON.parse(args_LanNameList[i]);
        args_Lan2a.push(String(args_LanName["Lang Key"]));
        args_Lan2b.push(String(args_LanName["Lang Name"]));
        args_Lan2c.push(String(args_LanName["Init Help"]));
    }

    ConfigManager.language = 0;
    NekoGakuen.MulitLanguage._Scene_Boot_start = Scene_Boot.prototype.start;
    Scene_Boot.prototype.start = function () {
        NekoGakuen.MulitLanguage._Scene_Boot_start.call(this);
        if (Utils.isNwjs()) {
            var fs = require('fs');
            if (args_InitLanSet["InitLan Switch"] == 'true' && !fs.existsSync('save/config.rpgsave')) {
                ConfigManager.language = "init";
            }
        } else {
            if (args_InitLanSet["InitLan Switch"] == 'true' && !localStorage.getItem('RPG Config')) {
                ConfigManager.language = "init";
            }
        }
        if (ConfigManager.language == "init") {
            if (!DataManager.isBattleTest() && !DataManager.isEventTest()) {
                SceneManager.goto(Scene_InitialLanguage);
            }
        }
    };

    let args_Csvindex = args_Lancsv1b[0];
    let args_Lanindex = args_Lan2a[0];
    let request = new XMLHttpRequest();
    request.open("GET", args_Csvindex, false);
    request.send(null);

    let csvData = new Array();
    let jsonObject = request.responseText.split(/\r\n|\r/);
    for (let i = 0; i < jsonObject.length; i++) {
        csvData.push(jsonObject[i].split(','));
    }

    NekoGakuen.MulitLanguage._Game_Interpreter_pluginCommand = Game_Interpreter.prototype.pluginCommand;
    Game_Interpreter.prototype.pluginCommand = function (command, args) {
        NekoGakuen.MulitLanguage._Game_Interpreter_pluginCommand.call(this, command, args);
        if (command === 'MulitLang') {
            switch (args[0]) {
                case 'CSV':
                    $gameSystem.mulitLangCSV(String(args[1]));
                    break;
                case 'SET':
                    $gameSystem.mulitLangSET(String(args[1]));
                    break;
            }
        }
    };


    NekoGakuen.MulitLanguage._Scene_Load_onLoadSuccess = Scene_Load.prototype.onLoadSuccess;
    Scene_Load.prototype.onLoadSuccess = function () {
        NekoGakuen.MulitLanguage._Scene_Load_onLoadSuccess.call(this);
        args_load = true;
    };

    Scene_Map.prototype.isReady = function () {
        if (!this._mapLoaded && DataManager.isMapLoaded()) {
            this.onMapLoaded();
            this._mapLoaded = true;
            if (args_load) {
                MulitLanguageArgs.setCsvData(args_Lancsv1a[$gameVariables.value(NekoGakuen.MulitLanguage.LancsvVar)]);
                args_load = false;
            }
        }
        return this._mapLoaded && Scene_Base.prototype.isReady.call(this);
    };
    /** init sound name */
    //==============================================================================
    // 調整區塊
    //==============================================================================

    NekoGakuen.MulitLanguage._Window_Base_convertEscapeCharacters = Window_Base.prototype.convertEscapeCharacters;
    Window_Base.prototype.convertEscapeCharacters = function (text) {
        let content = NekoGakuen.MulitLanguage._Window_Base_convertEscapeCharacters.call(this, text);
        content = content.replace(/\x1bSay\[(.*?)\]/gi, function () {
            let soundName = arguments[1];
            // soundName = 'Applause2';
            // console.error(`chimaki soundname ${soundName}`)
            if (soundName  && $gameTemp.isMatchSound(soundName)) {                                       
                AudioManager.stopSe();
                // $gameTemp.savePlaySe(soundName);

                
                // let name = $gameTemp.needPlaySe();
                // $gameTemp.clearPlaySe();
                // console.error(`play se`)
                AudioManager.playSe({ name : soundName, pitch : 100 , volume : 80 ,});                
            }            
            return MulitLanguageArgs.isLangDataText(String(arguments[1])) ? this.convertEscapeCharacters(MulitLanguageArgs.getLangDataText(String(arguments[1]))) : ''
        }.bind(this));
        return content;
    };

    let game_temp_init = Game_Temp.prototype.initialize;
Game_Temp.prototype.initialize = function () {
    game_temp_init.call(this);
    this._soundMap = {};
    if (!Utils.isNwjs()) return;
    try {
        let fs = require('fs');
        let path = require('path');
        let base = path.dirname(process.mainModule.filename);
        fs.readdirSync(path.join(base, 'audio/se')).forEach(name => {
            if (name.match(/\.ogg|\.rpgmvo/)) {
                this._soundMap[name.replace('.ogg', '').replace('.rpgmvo', '')] = 1;
            }
        });
    } catch (e) {}
};
    Game_Temp.prototype.isMatchSound = function (key) {
        return this._soundMap[key];
    }
    Game_Temp.prototype.savePlaySe = function (name) {
        // console.error(`save se`)
        this._tempPlayName = name;
    }
    Game_Temp.prototype.clearPlaySe = function () {
        // console.error(`clear se`)
        this._tempPlayName = null;
    }    
    Game_Temp.prototype.needPlaySe = function () {
        return this._tempPlayName;
    }
    AudioManager.playSe = function(se) {
        if (se.name) {
            this._seBuffers = this._seBuffers.filter(function(audio) {
                return audio.isPlaying();
            });
            var buffer = this.createBuffer('se', se.name);
            this.updateSeParameters(buffer, se);
            buffer.play(false);
            buffer.name = se.name;
            this._seBuffers.push(buffer);
        }
    };

    
    AudioManager.stopSe = function() {
        this._seBuffers.forEach(function(buffer) {
            buffer.stop();
        });
        this._seBuffers = [];
    };
    

    Game_Interpreter.prototype.checkTextByData = function (text) {
        text = text.replace(/\\/g, '\x1b');
        text = text.replace(/\x1bSay\[(.*?)\]/gi, function () {
            return MulitLanguageArgs.isLangDataText(String(arguments[1])) ? MulitLanguageArgs.getLangDataText(String(arguments[1])) : ''
        }.bind(this));
        return text;
    }
    Window_Message.prototype.startMessage = function() {
        // console.error(`play start`)
        // if ($gameTemp.needPlaySe()) {
        //     AudioManager.stopSe();
        //     let name = $gameTemp.needPlaySe();
        //     $gameTemp.clearPlaySe();
        //     // console.error(`play se`)
        //     AudioManager.playSe({ name : name, pitch : 100 , volume : 80 ,});
        // }

        
        
        this._textState = {};
        this._textState.index = 0;
        this._textState.text = this.convertEscapeCharacters($gameMessage.allText());
        this.newPage(this._textState);
        this.updatePlacement();
        this.updateBackground();
        this.open();
    };
    Window_Message.prototype.terminateMessage = function() {
        this.close();
        this._goldWindow.close();
        $gameMessage.clear();
        AudioManager.stopSe();
    };    
    //==============================================================================
    // 結束調整區塊
    //==============================================================================


    Game_Interpreter.prototype.setupChoices = function (params) {
        var choices = params[0].clone();
        for (let i = 0; i < choices.length; i++) {
            if (!matchesAny(choices[i])) {
                choices[i] = this.checkTextByData(choices[i]);    
            }
            
        }
        var cancelType = params[1];
        var defaultType = params.length > 2 ? params[2] : 0;
        var positionType = params.length > 3 ? params[3] : 2;
        var background = params.length > 4 ? params[4] : 0;
        if (cancelType >= choices.length) {
            cancelType = -2;
        }
        $gameMessage.setChoices(choices, defaultType, cancelType);
        $gameMessage.setChoiceBackground(background);
        $gameMessage.setChoicePositionType(positionType);
        $gameMessage.setChoiceCallback(function (n) {
            this._branch[this._indent] = n;
        }.bind(this));
    };

    TextManager.param = function (paramId) {
        var args = $dataSystem.terms.params[paramId].split(" ");
        var command = args.shift();
        if (command === "!Say" && MulitLanguageArgs.isLangDataText(String(args[0]))) {
            return MulitLanguageArgs.getLangDataText(String(args[0]));
        } else {
            return $dataSystem.terms.params[paramId] || "";
        }
    };

    TextManager.getter = function (method, param) {
        return {
            get: function () {
                var args = this[method](param).split(" ");
                var command = args.shift();
                if (command === "!Say" && MulitLanguageArgs.isLangDataText(String(args[0]))) {
                    return MulitLanguageArgs.getLangDataText(String(args[0]));
                } else {
                    return this[method](param);
                }
            },
            configurable: true
        };
    };

    Object.defineProperties(TextManager, {
        level: TextManager.getter('basic', 0),
        levelA: TextManager.getter('basic', 1),
        hp: TextManager.getter('basic', 2),
        hpA: TextManager.getter('basic', 3),
        mp: TextManager.getter('basic', 4),
        mpA: TextManager.getter('basic', 5),
        tp: TextManager.getter('basic', 6),
        tpA: TextManager.getter('basic', 7),
        exp: TextManager.getter('basic', 8),
        expA: TextManager.getter('basic', 9),
        fight: TextManager.getter('command', 0),
        escape: TextManager.getter('command', 1),
        attack: TextManager.getter('command', 2),
        guard: TextManager.getter('command', 3),
        item: TextManager.getter('command', 4),
        skill: TextManager.getter('command', 5),
        equip: TextManager.getter('command', 6),
        status: TextManager.getter('command', 7),
        formation: TextManager.getter('command', 8),
        save: TextManager.getter('command', 9),
        gameEnd: TextManager.getter('command', 10),
        options: TextManager.getter('command', 11),
        weapon: TextManager.getter('command', 12),
        armor: TextManager.getter('command', 13),
        keyItem: TextManager.getter('command', 14),
        equip2: TextManager.getter('command', 15),
        optimize: TextManager.getter('command', 16),
        clear: TextManager.getter('command', 17),
        newGame: TextManager.getter('command', 18),
        continue_: TextManager.getter('command', 19),
        toTitle: TextManager.getter('command', 21),
        cancel: TextManager.getter('command', 22),
        buy: TextManager.getter('command', 24),
        sell: TextManager.getter('command', 25),
        alwaysDash: TextManager.getter('message', 'alwaysDash'),
        commandRemember: TextManager.getter('message', 'commandRemember'),
        bgmVolume: TextManager.getter('message', 'bgmVolume'),
        bgsVolume: TextManager.getter('message', 'bgsVolume'),
        meVolume: TextManager.getter('message', 'meVolume'),
        seVolume: TextManager.getter('message', 'seVolume'),
        possession: TextManager.getter('message', 'possession'),
        expTotal: TextManager.getter('message', 'expTotal'),
        expNext: TextManager.getter('message', 'expNext'),
        saveMessage: TextManager.getter('message', 'saveMessage'),
        loadMessage: TextManager.getter('message', 'loadMessage'),
        file: TextManager.getter('message', 'file'),
        partyName: TextManager.getter('message', 'partyName'),
        emerge: TextManager.getter('message', 'emerge'),
        preemptive: TextManager.getter('message', 'preemptive'),
        surprise: TextManager.getter('message', 'surprise'),
        escapeStart: TextManager.getter('message', 'escapeStart'),
        escapeFailure: TextManager.getter('message', 'escapeFailure'),
        victory: TextManager.getter('message', 'victory'),
        defeat: TextManager.getter('message', 'defeat'),
        obtainExp: TextManager.getter('message', 'obtainExp'),
        obtainGold: TextManager.getter('message', 'obtainGold'),
        obtainItem: TextManager.getter('message', 'obtainItem'),
        levelUp: TextManager.getter('message', 'levelUp'),
        obtainSkill: TextManager.getter('message', 'obtainSkill'),
        useItem: TextManager.getter('message', 'useItem'),
        criticalToEnemy: TextManager.getter('message', 'criticalToEnemy'),
        criticalToActor: TextManager.getter('message', 'criticalToActor'),
        actorDamage: TextManager.getter('message', 'actorDamage'),
        actorRecovery: TextManager.getter('message', 'actorRecovery'),
        actorGain: TextManager.getter('message', 'actorGain'),
        actorLoss: TextManager.getter('message', 'actorLoss'),
        actorDrain: TextManager.getter('message', 'actorDrain'),
        actorNoDamage: TextManager.getter('message', 'actorNoDamage'),
        actorNoHit: TextManager.getter('message', 'actorNoHit'),
        enemyDamage: TextManager.getter('message', 'enemyDamage'),
        enemyRecovery: TextManager.getter('message', 'enemyRecovery'),
        enemyGain: TextManager.getter('message', 'enemyGain'),
        enemyLoss: TextManager.getter('message', 'enemyLoss'),
        enemyDrain: TextManager.getter('message', 'enemyDrain'),
        enemyNoDamage: TextManager.getter('message', 'enemyNoDamage'),
        enemyNoHit: TextManager.getter('message', 'enemyNoHit'),
        evasion: TextManager.getter('message', 'evasion'),
        magicEvasion: TextManager.getter('message', 'magicEvasion'),
        magicReflection: TextManager.getter('message', 'magicReflection'),
        counterAttack: TextManager.getter('message', 'counterAttack'),
        substitute: TextManager.getter('message', 'substitute'),
        buffAdd: TextManager.getter('message', 'buffAdd'),
        debuffAdd: TextManager.getter('message', 'debuffAdd'),
        buffRemove: TextManager.getter('message', 'buffRemove'),
        actionFailure: TextManager.getter('message', 'actionFailure'),
    });

    Game_Enemy.prototype.originalName = function () {
        var args = this.enemy().name.split(" ");
        var command = args.shift();
        if (command === "!Say" && MulitLanguageArgs.isLangDataText(String(args[0]))) {
            return MulitLanguageArgs.getLangDataText(String(args[0]));
        } else {
            return this.enemy().name;
        }
    };

    Game_Actor.prototype.name = function () {
    
        if (typeof this._name === 'object' && this._name.length > 0) {
            var args = this._name.split(" ");
            var command = args.shift();
            if (command === "!Say" && MulitLanguageArgs.isLangDataText(String(args[0]))) {
                return MulitLanguageArgs.getLangDataText(String(args[0]));
            } else {
                return this._name;
            }            
        }
        else {
            return this._name
        }

    };

    Game_Party.prototype.name = function () {
        var numBattleMembers = this.battleMembers().length;
        if (numBattleMembers === 0) {
            return "";
        } else if (numBattleMembers === 1) {
            var args = this.leader().name().split(" ");
            var command = args.shift();
            if (command === "!Say" && MulitLanguageArgs.isLangDataText(String(args[0]))) {
                return MulitLanguageArgs.getLangDataText(String(args[0]));
            } else {
                return this.leader().name();
            }
        } else {
            var args = this.leader().name().split(" ");
            var command = args.shift();
            if (command === "!Say" && MulitLanguageArgs.isLangDataText(String(args[0]))) {

                return MulitLanguageArgs.getLangDataText(String(args[0]));
            } else {
                return TextManager.partyName.format(this.leader().name());
            }
        }
    };

    Window_MapName.prototype.refresh = function () {
        this.contents.clear();
        if ($gameMap.displayName()) {
            var width = this.innerWidth;
            this.drawBackground(0, 0, width, this.lineHeight());
            var args = $gameMap.displayName().split(" ");
            var command = args.shift();
            if (command === "!Say" && MulitLanguageArgs.isLangDataText(String(args[0]))) {
                this.drawText(MulitLanguageArgs.getLangDataText(String(args[0])), 0, 0, width, "center");
            } else {
                this.drawText($gameMap.displayName(), 0, 0, width, "center");
            }
        }
    };

    Window_Help.prototype.refresh = function () {
        this.contents.clear();
        var args = this._text.split(" ");
        var command = args.shift();
        if (command === "!Say" && MulitLanguageArgs.isLangDataText(String(args[0]))) {
            this.drawTextEx(MulitLanguageArgs.getLangDataText(String(args[0])), this.textPadding(), 0);
        } else {
            this.drawTextEx(this._text, this.textPadding(), 0);
        }
    };

    Window_Base.prototype.drawItemName = function (item, x, y, width) {
        width = width || 312;
        if (item) {
            var iconBoxWidth = Window_Base._iconWidth + 4;
            this.resetTextColor();
            this.drawIcon(item.iconIndex, x + 2, y + 2);
            var args = item.name.split(" ");
            var command = args.shift();
            if (command === "!Say" && MulitLanguageArgs.isLangDataText(String(args[0]))) {
                this.drawText(MulitLanguageArgs.getLangDataText(String(args[0])), x + iconBoxWidth, y, width - iconBoxWidth);
            } else {
                this.drawText(item.name, x + iconBoxWidth, y, width - iconBoxWidth);
            }
        }
    };

    Window_Base.prototype.drawActorName = function (actor, x, y, width) {
        width = width || 168;
        this.changeTextColor(this.hpColor(actor));
        var args = actor.name().split(" ");
        var command = args.shift();
        if (command === "!Say" && MulitLanguageArgs.isLangDataText(String(args[0]))) {
            this.drawText(MulitLanguageArgs.getLangDataText(String(args[0])), x, y, width);
        } else {
            this.drawText(actor.name(), x, y, width);
        }
    };

    Window_Base.prototype.drawActorClass = function (actor, x, y, width) {
        width = width || 168;
        this.resetTextColor();
        var args = actor.currentClass().name.split(" ");
        var command = args.shift();
        if (command === "!Say" && MulitLanguageArgs.isLangDataText(String(args[0]))) {
            this.drawText(MulitLanguageArgs.getLangDataText(String(args[0])), x, y, width);
        } else {
            this.drawText(actor.currentClass().name, x, y, width);
        }
    };

    Window_Base.prototype.drawActorNickname = function (actor, x, y, width) {
        width = width || 270;
        this.resetTextColor();
        var args = actor.nickname().split(" ");
        var command = args.shift();
        if (command === "!Say" && MulitLanguageArgs.isLangDataText(String(args[0]))) {
            this.drawText(MulitLanguageArgs.getLangDataText(String(args[0])), x, y, width);
        } else {
            this.drawText(actor.nickname(), x, y, width);
        }
    };

    Window_Status.prototype.drawProfile = function (x, y) {
        var args = this._actor.profile().split(" ");
        var command = args.shift();
        if (command === "!Say" && MulitLanguageArgs.isLangDataText(String(args[0]))) {
            this.drawTextEx(MulitLanguageArgs.getLangDataText(String(args[0])), x, y);
        } else {
            this.drawTextEx(this._actor.profile(), x, y);
        }
    };


    function Window_LanguageSelect() {
        this.initialize.apply(this, arguments);
    }

    Window_LanguageSelect.prototype = Object.create(Window_Selectable.prototype);
    Window_LanguageSelect.prototype.constructor = Window_LanguageSelect;

    Window_LanguageSelect.prototype.initialize = function (x, y, width, height) {
        var width = this.windowWidth();
        var height = this.windowHeight();
        Window_Selectable.prototype.initialize.call(this, x, y, width, height);
        this.setTopRow(0);
        this.select(0);
        this.activate();
        this.refresh();
    };

    Window_LanguageSelect.prototype.maxCols = function () {
        return 1;
    };

    Window_LanguageSelect.prototype.spacing = function () {
        return 48;
    };

    Window_LanguageSelect.prototype.maxItems = function () {
        return args_LanNameList ? args_LanNameList.length : 1;
    };

    Window_LanguageSelect.prototype.windowWidth = function () {
        return 250;
    };

    Window_LanguageSelect.prototype.windowHeight = function () {
        return this.fittingHeight(this.numVisibleRows());
    };

    Window_LanguageSelect.prototype.drawItem = function (index) {
        var name = args_Lan2b[index];
        var rect = this.itemRectForText(index);
        this.drawText(name, rect.x, rect.y, rect.width);
    };

    Window_LanguageSelect.prototype.numVisibleRows = function () {
        return args_LanNameList.length;
    };

    Window_LanguageSelect.prototype.item = function () {
        return args_LanNameList ? args_Lan2b[this.index()] : null;
    };
    Window_LanguageSelect.prototype.makeItemList = function () {

    };
    Window_LanguageSelect.prototype.refresh = function () {
        this.createContents();
        this.drawAllItems();
    };


    function Window_LanguageHelp() {
        this.initialize.apply(this, arguments);
    }

    Window_LanguageHelp.prototype = Object.create(Window_Base.prototype);
    Window_LanguageHelp.prototype.constructor = Window_LanguageHelp;

    Window_LanguageHelp.prototype.initialize = function (numLines) {
        var width = Graphics.boxWidth;
        var height = this.fittingHeight(1);
        Window_Base.prototype.initialize.call(this, 0, 0, width, height);
        this._text = '';
    };

    Window_LanguageHelp.prototype.setText = function (text) {
        if (this._text !== text) {
            this._text = text;
            this.refresh();
        }
    };

    Window_LanguageHelp.prototype.clear = function () {
        this.setText("");
    };

    Window_LanguageHelp.prototype.setItem = function (value) {
        this.setText(args_Lan2c[value]);
    };

    Window_LanguageHelp.prototype.refresh = function () {
        this.contents.clear();
        this.drawTextEx(this._text, this.textPadding(), 0);
    };


    function Scene_InitialLanguage() {
        this.initialize.apply(this, arguments);
    }

    Scene_InitialLanguage.prototype = Object.create(Scene_MenuBase.prototype);
    Scene_InitialLanguage.prototype.constructor = Scene_InitialLanguage;

    Scene_InitialLanguage.prototype.initialize = function () {
        Scene_MenuBase.prototype.initialize.call(this);
    };

    Scene_InitialLanguage.prototype.create = function () {
        Scene_MenuBase.prototype.create.call(this);
        this.createLanguageSelectWindow();
        this.createHelpWindow();
    };

    Scene_InitialLanguage.prototype.createBackground = function () {
        this._background = new Sprite(ImageManager.loadPicture(args_InitLanSet["InitLan Images"]));
        this._background.x = 0;
        this._background.y = 0;
        this.addChild(this._background);
    };

    Scene_InitialLanguage.prototype.createLanguageSelectWindow = function () {
        this._langSelectWindow = new Window_LanguageSelect();
        this._langSelectWindow.x = Number(args_InitLanSet["InitLan SelectX"] || 283);
        this._langSelectWindow.y = Number(args_InitLanSet["InitLan SelectY"] || 250);
        this._langSelectWindow.setHandler("ok", this.onLangSetOk.bind(this));
        this.addWindow(this._langSelectWindow);
    };

    Scene_InitialLanguage.prototype.createHelpWindow = function () {
        this._langhelpWindow = new Window_LanguageHelp();
        this._langhelpWindow.x = Number(args_InitLanSet["InitLan HelpX"]);
        this._langhelpWindow.y = Number(args_InitLanSet["InitLan HelpY"]);
        this.addWindow(this._langhelpWindow);
    };

    Scene_InitialLanguage.prototype.update = function () {
        Scene_Base.prototype.update.call(this);
        this._lastSelect = this._langSelectWindow.index();
        this._langhelpWindow.setItem(this._lastSelect);
    };

    Scene_InitialLanguage.prototype.onLangSetOk = function () {
        let langset = args_Lan2a[this._langSelectWindow.index()]
        ConfigManager.language = this._langSelectWindow.index();
        ConfigManager.save();
        MulitLanguageArgs.setLangData(String(langset));
        this._langSelectWindow.close();
        this.fadeOutAll();
        SceneManager.goto(Scene_Title);
    };

    Window_Options.prototype.statusText = function (index) {
        var symbol = this.commandSymbol(index);
        var value = this.getConfigValue(symbol);
        if (this.isVolumeSymbol(symbol)) {
            return this.volumeStatusText(value);
        } else if (this.isLanguageSymbol(symbol)) {

            return this.langSymbol(value);
        } else {
            return this.booleanStatusText(value);
        }
    };

    Window_Options.prototype.isLanguageSymbol = function (symbol) {
        return symbol.contains('language');
    };

    Window_Options.prototype.langSymbol = function (value) {
        return args_Lan2b[value];
    }

    Window_Options.prototype.addGeneralOptions = function () {
        var args = NekoGakuen.MulitLanguage.Config_Lang.split(" ");
        var command = args.shift();
        if (command === "!Say" && MulitLanguageArgs.isLangDataText(String(args[0]))) {
            this.addCommand(MulitLanguageArgs.getLangDataText(String(args[0])), 'language');
        } else {
            this.addCommand(NekoGakuen.MulitLanguage.Config_Lang, 'language');
        }
        this.addCommand(TextManager.alwaysDash, 'alwaysDash');
        this.addCommand(TextManager.commandRemember, 'commandRemember');
    };

    Window_Options.prototype.processOk = function () {
        var index = this.index();
        var symbol = this.commandSymbol(index);
        var value = this.getConfigValue(symbol);
        if (this.isVolumeSymbol(symbol)) {
            value += this.volumeOffset();
            if (value > 100) {
                value = 0;
            }
            value = value.clamp(0, 100);
            this.changeValue(symbol, value);
        } else if (this.isLanguageSymbol(symbol)) {
            value += this.langOffset();
            let config = args_Lan2a;
            if (value > config.length - 1) {
                value = 0;
            }
            MulitLanguageArgs.setLangData(args_Lan2a[value]);
            this.changeValue(symbol, value);
        } else {
            this.changeValue(symbol, !value);
        }
    };

    Window_Options.prototype.langOffset = function () {
        return 1;
    }

    Window_Options.prototype.cursorLeft = function (wrap) {
        var index = this.index();
        var symbol = this.commandSymbol(index);
        var value = this.getConfigValue(symbol);
        if (this.isVolumeSymbol(symbol)) {
            value -= this.volumeOffset();
            value = value.clamp(0, 100);
            this.changeValue(symbol, value);
        } else if (this.isLanguageSymbol(symbol)) {
            value--;
            value = value.clamp(0, args_LanNameList.length);
            MulitLanguageArgs.setLangData(args_Lan2a[value]);
            this.changeValue(symbol, value);
        } else {
            this.changeValue(symbol, false);
        }
    };

    Window_Options.prototype.cursorRight = function (wrap) {
        var index = this.index();
        var symbol = this.commandSymbol(index);
        var value = this.getConfigValue(symbol);
        if (this.isVolumeSymbol(symbol)) {
            value += this.volumeOffset();
            value = value.clamp(0, 100);
            this.changeValue(symbol, value);
        } else if (this.isLanguageSymbol(symbol)) {
            value++;
            value = value.clamp(0, args_LanNameList.length);
            MulitLanguageArgs.setLangData(args_Lan2a[value]);
            this.changeValue(symbol, value);
        } else {
            this.changeValue(symbol, true);
        }
    };

    NekoGakuen.MulitLanguage._configManager_makeData = ConfigManager.makeData;
    ConfigManager.makeData = function () {
        var config = NekoGakuen.MulitLanguage._configManager_makeData.call(this);
        config.language = this.language;
        return config;
    };

    NekoGakuen.MulitLanguage._configManager_applyData = ConfigManager.applyData;
    ConfigManager.applyData = function (config) {
        NekoGakuen.MulitLanguage._configManager_applyData.call(this, config);
        this.language = this.readVolume(config, 'language');
        args_Lanindex = args_Lan2a[this.language];
    };

    ConfigManager.readVolume = function (config, name) {
        var value = config[name];
        if (name != 'language') {
            if (name in config) {
                return Number(config[name]).clamp(0, 100);
            } else {
                return 100;
            }
        } else {
            if (name in config) {
                return Number(config[name]).clamp(0, args_LanNameList.length);
            } else {
                return 0;
            }
        }
    };

    Game_System.prototype.mulitLangSET = function (lanargs) {
        ConfigManager.language = args_Lan2a.indexOf(lanargs);
        ConfigManager.save();
        MulitLanguageArgs.setLangData(String(lanargs));
    };

    Game_System.prototype.mulitLangCSV = function (csvargs) {
        $gameVariables.setValue(NekoGakuen.MulitLanguage.LancsvVar, args_Lancsv1a.indexOf(csvargs));
        MulitLanguageArgs.setCsvData(String(csvargs));
    };

    function MulitLanguageArgs() {
        throw new Error('This is a static class');
    }

    MulitLanguageArgs.setLangData = function (lanindex) {
        if (args_Lan2a[args_Lan2a.indexOf(lanindex)] != undefined) {
            args_Lanindex = args_Lan2a[args_Lan2a.indexOf(lanindex)];
        }
    }

    MulitLanguageArgs.setCsvData = function (csvindex) {
        args_Csvindex = args_Lancsv1b[args_Lancsv1a.indexOf(csvindex)];
        if (args_Csvindex != undefined) {
            request.open("GET", args_Csvindex, false);
            request.send(null);
            csvData = new Array();
            jsonObject = request.responseText.split(/\r\n|\r/);
            for (let i = 0; i < jsonObject.length; i++) {
                csvData.push(jsonObject[i].split(','));
            }
        }
    }

    MulitLanguageArgs.isLangDataText = function (textArgs) {
        var idList = csvData.map(x => x[0]).indexOf(textArgs);
        return idList == -1 ? false : true;
    }

    MulitLanguageArgs.getLangDataText = function (textArgs) {
        let text = '';
        var idList = csvData.map(x => x[0]).indexOf(textArgs);
        var nameList = csvData["0"].indexOf(args_Lanindex);
        text = csvData[idList][nameList];
        text = text.replace(/^\"|\"$/g, '');
        return text;
    }
})();
