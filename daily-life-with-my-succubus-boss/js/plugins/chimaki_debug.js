/*:
 * @plugindesc 追查memory leak
 * @author chimaki
 * 
 * @param DEBUG
 * @desc 打開記憶體追蹤 填寫 true 或 false , true是打開
 * @default false
 *
 * @help
 * YSP 對應的插件指令，先協助把 公用事件179裡面的都換成插件指令
 *   ysp.VideoPlayer.loadVideo(videoName) - WEBM LOAD webm名稱1;webm名稱2;webm名稱3;
 *   ysp.VideoPlayer.releaseVideo(videoName) - WEBM FREE webm名稱
 *   ysp.VideoPlayer.newVideo(videoName, id) - WEBM NEW webm名稱 id
 *   ysp.VideoPlayer.playVideoById(id) - WEBM PLAY id
 *   ysp.VideoPlayer.stopVideoById(id) - WEBM STOP id
 *   ysp.VideoPlayer.setLoopById(id) - WEBM SET_LOOP id
 *
 */
//=========================================================
// 改用插件指令
//=========================================================
var chimaki_debug_param = PluginManager.parameters( 'chimaki_debug' );
var DEBUG = chimaki_debug_param['DEBUG'] == 'true' ? true : false;
var OPEN_DEBUG = false;
var drawCalls = 0;

function log( ) {
    if (DEBUG) {
        console.error(...arguments)
    }
}

var optMemory = optMemory || {};
optMemory.obj = optMemory.obj || {}
optMemory.obj.Game_Interpreter_pluginCommand = Game_Interpreter.prototype.pluginCommand;
Game_Interpreter.prototype.pluginCommand = function(command, args) {
    optMemory.obj.Game_Interpreter_pluginCommand.call(this, ...arguments);
    if (command == "WEBM") {
        let method = args[0];
        let name;
        let id;
        switch (method) {
            case "LOAD":
                let nameList = args[1].split(";");
                nameList.forEach( n => {
                    ysp.VideoPlayer.loadVideo(n);
                })                
                break;
            case "FREE":
                name = args[1];
                ysp.VideoPlayer.releaseVideo(name);
                break;
            case "NEW":
                name = args[1];
                id = Number(args[2]);
                ysp.VideoPlayer.newVideo(name, id);
                break;
            case "PLAY":
                id = Number(args[1]);
                ysp.VideoPlayer.playVideoById(id)
                break;
            case "STOP":
                id = Number(args[1]);
                ysp.VideoPlayer.stopVideoById(id)                
                break;
            case "SET_LOOP":
                id = Number(args[1]);
                ysp.VideoPlayer.setLoopById(id)                                
                break;
 
            default :
                break;

        }
        
    }
};



//=========================================================
// DEBUG START 
//=========================================================
if (DEBUG) {
    var _createRenderer = Graphics._createRenderer
    Graphics._createRenderer = function() {
        _createRenderer.call(this)
        let renderer = this._renderer;
        if (!this._initDraw) {
            createPannel();
            let i = 0;
            renderer.addListener('prerender', () => {
                i = 0;
            })
            renderer.addListener('postrender', () => {
                drawCalls = i

            })
            const olGrawElements = renderer.gl.drawElements.bind(renderer.gl)
            renderer.gl.drawElements = (...args) => {
                i++
                return olGrawElements(...args)
            }
            this._initDraw = true;
        }        
    };


    /** draw call */
    function createPannel() {
        const container = document.createElement('div')
        container.id = 'stats'
        container.style.cssText = `position:fixed;
            left: 3rem;
            pointer-events: none;
            user-select: none;
            z-index:10000;
            color: #fff;
            font-size: 24px;
            line-height: 1.2em;
            font-family: -apple-system, BlinkMacSystemFont, sans-serif;
            bottom: 10px;
            text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
            `

        const content = `<div id=drawcalls>drawcalls: ${drawCalls}</div>`;
        container.innerHTML = content
        document.body.appendChild(container)

    }

    setInterval(() => {
        const drawCallContainer = document.getElementById('drawcalls')

        if (drawCallContainer) {
            let str = `drawcalls: ${drawCalls} / `;

            let all = useM();
            all.forEach( s => {
                str += s + ","
            })
            drawCallContainer.innerHTML = str;
        }
    }, 200)







    var _boot = Scene_Boot.prototype.initialize
    Scene_Boot.prototype.initialize = function() {
        _boot.call(this);
        if (OPEN_DEBUG) {
            require('nw.gui').Window.get().showDevTools();
        }
        
    };
    optMemory.obj.onKeyDown = SceneManager.onKeyDown;
    SceneManager.onKeyDown = function(event) {
        if (OPEN_DEBUG) {
            if (!event.ctrlKey && !event.altKey) {
                switch (event.keyCode) {
                case 116:   // F5
                    if (Utils.isNwjs()) {
                        chrome.runtime.reload();
                        // location.reload();
                    }
                    break;
                case 119:   // F8
                    if (Utils.isNwjs() && Utils.isOptionValid('test')) {
                        require('nw.gui').Window.get().showDevTools();
                    }
                    break;
                }
            }
        }
        else {
            optMemory.obj.onKeyDown.call(this, ...arguments);
        }

    };
    function useM() {

        var process = require('process')
        let all = []

        for (const [key,value] of Object.entries(process.memoryUsage())){
            if (key.match(/heap/)) {
                all.push(`${key}, ${Math.floor(value/1000000)}MB`);
            }

        }
        return all;

    }
}




//=========================================================
// OPT START 
//=========================================================
/** GC校正 */
PIXI.settings.GC_MAX_IDLE = 1800;
PIXI.settings.TARGET_FPMS = 0.06
PIXI.settings.RENDER_OPTIONS.width = 1920;
PIXI.settings.RENDER_OPTIONS.height = 1080;

/** Scene 系列destroy 資料 */
Scene_Base.prototype.detachReservation = function() {
    ImageManager.releaseReservation(this._imageReservationId);
    this.destroy({children : true});
};

/** 註冊remove事件 */
var _sprite_origin = Sprite.prototype.initialize;
Sprite.prototype.initialize = function () {
    _sprite_origin.call(this, ...arguments);
    this.on('removed', () => {
        if (this.bitmap ) {
            this.bitmap = null;
        }
    })
}
/** override */
Sprite.prototype.destroy = function () {
    let opt = { children : true };
    PIXI.Sprite.prototype.destroy.call(this, opt);
}
/** override  */
WindowLayer.prototype.onRemoveAsAChild = function() {
    this.children.forEach( w => {
        w && w.destroy({children : true});
    })
    this.removeChildren();
}

/** 釋放原本的events */
var _setupEvents = Game_Map.prototype.setupEvents
Game_Map.prototype.setupEvents = function() {
    if (this._events.length > 0) {
        this._events.forEach( o => {
            o = null;
        });
    }
    return _setupEvents.call(this);
};
/** 清除原設計的cache */
ImageManager.clear = function() {
    Object.keys(this._imageCache).forEach( key => {
        this._imageCache[key].bitmap = null;
        this._imageCache[key] = null;

    })    
    this._imageCache = new ImageCache();
};


var _videoUpdate_chimaki = Spriteset_Map.prototype.update
Spriteset_Map.prototype.update = function () {
    _videoUpdate_chimaki.call(this)
    if (this._videosContainer && !$gameSwitches.value(179) ) {
        ysp.VideoPlayer.isReady();
    }
}
/** 校正圖片 */
Sprite_Picture.prototype.loadBitmap = function() {
    let bitmap  = ImageManager.loadPicture(this._pictureName);
    this.bitmap = bitmap;
    bitmap.addLoadListener(() => {
        this.bitmap = bitmap;
    })
};


// function de1 () {
    
//     ysp.VideoPlayer.loadVideo('sex04_1') 
//     ysp.VideoPlayer.loadVideo('sex02_6') 
//     ysp.VideoPlayer.loadVideo('sex03_1') 
//     ysp.VideoPlayer.loadVideo('sex07_7')     
    
// }

// function de2 () {
//     ysp.VideoPlayer.stopVideoById(1);
//     ysp.VideoPlayer.newVideo('sex04_1', 1) 
//     ysp.VideoPlayer.playVideoById(1)
//     ysp.VideoPlayer.setLoopById(1)
// }


