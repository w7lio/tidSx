//=============================================================================
// RPG Maker MV - FlyCat-图片公共事件
//=============================================================================

/*:
 * @target MV
 * @plugindesc v1.0.0 FlyCat-<图片公共事件>
 * @author FlyCat
 * 
 * @param pictureDate
 * @text 图片设置
 * @type struct<pictureDate>[]
 * @default
 * 
 * @help
 * 2021.10.29  修复splice方法导致的数组索引错误
 * 插件设置内设置图片和绑定公共事件Id
 * 插件指令：
 * 
 * 显示图片 Id x y lock(true锁定/false解除锁定)
 * 范例： 显示图片 1 500 10 false   
 * 显示插件设置内1号图片，坐标 X500 Y10 不锁定
 * 
 * 关闭图片 Id
 * 范例：关闭图片 1  
 * 关闭插件设置内1号图片
 * 
 * 图片锁定 Id true/false
 * 范例：图片锁定 1
 * 锁定1号图片点击后无法触发公共事件
 * 
 * 全部锁定   锁定所有显示的图片
 * 
 * 全部解锁   解除所有显示图片的锁定
 */
/*~struct~pictureDate:
@param event
@text 公共事件Id
@type common_event
@desc 公共事件Id

@param picture
@text 绑定图片
@desc 选择绑定图片
@require 1
@dir img/pictures/
@type file
*/
'use strict';
var Imported = Imported || {};
Imported.FlyCat_PictureCommonEvent = true;

var FlyCat = FlyCat || {};
FlyCat.PictureCommonEvent = {};
FlyCat.PictureCommonEvent.parameters = PluginManager.parameters('FlyCat_PictureCommonEvent');
FlyCat.PictureCommonEvent.pictureDate = JSON.parse(FlyCat.PictureCommonEvent.parameters['pictureDate'] || '[]');
if (FlyCat.PictureCommonEvent.pictureDate) {
    const max = FlyCat.PictureCommonEvent.pictureDate.length;
    for (let i = 0; i < max; i++) {
        FlyCat.PictureCommonEvent.pictureDate[i] = JSON.parse(FlyCat.PictureCommonEvent.pictureDate[i]);
        FlyCat.PictureCommonEvent.pictureDate[i].id = i;
        FlyCat.PictureCommonEvent.pictureDate[i].x = 0;
        FlyCat.PictureCommonEvent.pictureDate[i].y = 0;
        FlyCat.PictureCommonEvent.pictureDate[i].lock = false;
    }
};
FlyCat.PictureCommonEvent.Game_Interpreter_pluginCommand = Game_Interpreter.prototype.pluginCommand;
Game_Interpreter.prototype.pluginCommand = function (command, args) {
    FlyCat.PictureCommonEvent.Game_Interpreter_pluginCommand.call(this, command, args);
    if (command === '显示图片') {
        const id = args[0];
        const x = args[1];
        const y = args[2];
        const type = eval(args[3]);
        $gameSystem.addPictureCommonEvent(id, x, y, type);
    }
    if (command === '关闭图片') {
        const id = args[0];
        $gameSystem.removePictureCommonEvent(id);
    }
    if (command === '图片锁定') {
        const id = args[0];
        const type = eval(args[1]);
        $gameSystem.changePictureCommonEvent(id, type);
    }
    if (command === '全部锁定') {
        $gameSystem.changePictureCommonEvent(-1);
    }
    if (command === '全部解锁') {
        $gameSystem.changePictureCommonEvent(-2);
    }
};

Game_System.prototype.addPictureCommonEvent = function (id, x, y, type) {
    if (!this._pictureCommonEvent) this._pictureCommonEvent = [];
    const eventId = id - 1;
    if (!FlyCat.PictureCommonEvent.pictureDate) return;
    const event = FlyCat.PictureCommonEvent.pictureDate[eventId];
    this._pictureCommonEvent[eventId] = [];
    this._pictureCommonEvent[eventId] = event;
    this._pictureCommonEvent[eventId].x = Number(x);
    this._pictureCommonEvent[eventId].y = Number(y);
    this._pictureCommonEvent[eventId].lock = type;
    if (SceneManager._scene instanceof Scene_Map) {
        if (this._pictureCommonEvent[eventId]) {
            if (!SceneManager._scene._mapPictureCommonEventSprite[eventId]) {
                SceneManager._scene._mapPictureCommonEventSprite[eventId] = new Sprite_Button();
                SceneManager._scene.addChild(SceneManager._scene._mapPictureCommonEventSprite[eventId]);
            }
            SceneManager._scene._mapPictureCommonEventSprite[eventId].bitmap = ImageManager.loadPicture(this._pictureCommonEvent[eventId].picture);
            SceneManager._scene._mapPictureCommonEventSprite[eventId].x = this._pictureCommonEvent[eventId].x;
            SceneManager._scene._mapPictureCommonEventSprite[eventId].y = this._pictureCommonEvent[eventId].y;
            SceneManager._scene._mapPictureCommonEventSprite[eventId].setClickHandler(SceneManager._scene.openCommandEvent.bind(this, eventId));
        }
    }
};
Game_System.prototype.removePictureCommonEvent = function (id) {
    if (!this._pictureCommonEvent) this._pictureCommonEvent = [];
    const eventId = id - 1;
    for (let i = 0; i < this._pictureCommonEvent.length; i++) {
        if (this._pictureCommonEvent[i] && this._pictureCommonEvent[i].id == eventId) {
            SceneManager._scene._mapPictureCommonEventSprite[eventId].bitmap = '';
            SceneManager._scene._mapPictureCommonEventSprite[eventId] = null;
            // this._pictureCommonEvent.splice(i, 1);
            delete this._pictureCommonEvent[i];
        }
    }

};
Game_System.prototype.changePictureCommonEvent = function (id, type) {
    if (!this._pictureCommonEvent) this._pictureCommonEvent = [];
    if (id == -1) {
        for (let i = 0; i < this._pictureCommonEvent.length; i++) {
            if (this._pictureCommonEvent[i]) {
                this._pictureCommonEvent[i].lock = true;
            }
        }
    } else if (id == -2) {
        for (let i = 0; i < this._pictureCommonEvent.length; i++) {
            if (this._pictureCommonEvent[i]) {
                this._pictureCommonEvent[i].lock = false;
            }
        }
    } else {
        const eventId = id - 1;
        for (let i = 0; i < this._pictureCommonEvent.length; i++) {
            if (this._pictureCommonEvent[i] && this._pictureCommonEvent[i].id == eventId) {
                this._pictureCommonEvent[i].lock = type;
            }
        }
    }
};
FlyCat.PictureCommonEvent.Scene_Map_createSpriteset = Scene_Map.prototype.createSpriteset;
Scene_Map.prototype.createSpriteset = function () {
    this._mapPictureCommonEventSprite = [];
    FlyCat.PictureCommonEvent.Scene_Map_createSpriteset.call(this);
    for (let i = 0; i < FlyCat.PictureCommonEvent.pictureDate.length; i++) {
        this._mapPictureCommonEventSprite[i] = new Sprite_Button();
        this.addChild(this._mapPictureCommonEventSprite[i]);
    }
    if ($gameSystem._pictureCommonEvent) {
        const max = $gameSystem._pictureCommonEvent.length;
        for (let i = 0; i < max; i++) {
            if (this._mapPictureCommonEventSprite[i]) {
                this._mapPictureCommonEventSprite[i].bitmap = ImageManager.loadPicture($gameSystem._pictureCommonEvent[i].picture);
                this._mapPictureCommonEventSprite[i].x = $gameSystem._pictureCommonEvent[i].x;
                this._mapPictureCommonEventSprite[i].y = $gameSystem._pictureCommonEvent[i].y;
                this._mapPictureCommonEventSprite[i].setClickHandler(this.openCommandEvent.bind(this, i));
            };
        }
    };
};
Scene_Map.prototype.openCommandEvent = function (id) {
    const event = $gameSystem._pictureCommonEvent[id];
    if (!event) return;
    const lock = event.lock;
    if (!lock && event) {
        $gameTemp.reserveCommonEvent(Number(event.event));
    }
};
Scene_Map.prototype.isPictureCommonEventButtonPressed = function () {
    for (let i = 0; i < this._mapPictureCommonEventSprite.length; i++) {
        if (this._mapPictureCommonEventSprite[i] && this._mapPictureCommonEventSprite[i].isButtonTouched()) {
            return true;
        }
    }
    return false;
};
Scene_Map.prototype.processMapTouch = function () {
    if (TouchInput.isTriggered() || this._touchCount > 0) {
        if (TouchInput.isPressed() && !this.isPictureCommonEventButtonPressed()) {
            if (this._touchCount === 0 || this._touchCount >= 15) {
                this.onMapTouch();
            }
            this._touchCount++;
        } else {
            this._touchCount = 0;
        }
    }
};