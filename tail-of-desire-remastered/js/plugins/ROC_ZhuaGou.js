//===========================================================================
// ROC_ZhuaGou.js                     
//===========================================================================

/*:
*@plugindesc 抓钩功能
*@author RocFly 2020/07/27 ver1.0000
*
*@param showShadowId
*@text 显示残影开关
*@type number
*@default 0
*/

var Imported = Imported || {};
Imported.ROC_ZhuaGou = true;
var ROC = ROC || {};
ROC.ZhuaGou = {};

ROC.ZhuaGou.config = PluginManager.parameters('ROC_ZhuaGou')
ROC.ZhuaGou.config.varId = eval(ROC.ZhuaGou.config.showShadowId) || 0;

ROC.ZhuaGou.Game_Interpreter_pluginCommand = Game_Interpreter.prototype.pluginCommand;
Game_Interpreter.prototype.pluginCommand = function (command, args) {
    ROC.ZhuaGou.Game_Interpreter_pluginCommand.call(this, command, args);
    if (command === '使用抓钩') {
        if (SceneManager._scene instanceof Scene_Map) {
            SceneManager._scene.useZhuaGou();
        }
    }
}

Scene_Map.prototype.useZhuaGou = function () {
    if ($gamePlayer.isStopping()) {
        if (!$gameTemp._isZhuaGouBusy) {
            $gameTemp._isZhuaGouBusy = true;
            if ($gameMap._zhuagouSprite) {
                this._spriteset.removeChild($gameMap._zhuagouSprite);
                $gameMap._zhuagouSprite = null;
            }
            $gameMap._zhuagouSprite = new Sprite_ZhuaGou(this);
            this._spriteset.addChild($gameMap._zhuagouSprite);
        }
    }
}

ROC.ZhuaGou.Scene_Map_update = Scene_Map.prototype.update;
Scene_Map.prototype.update = function () {
    if ($gameMap._zhuagouSprite) {
        if ($gameMap._zhuagouSprite.isEnd()) {
            this._spriteset.removeChild($gameMap._zhuagouSprite);
            $gameMap._zhuagouSprite = null;
        }
        TouchInput.clear();
        Input.clear();
    }
    ROC.ZhuaGou.Scene_Map_update.call(this);
}

function Sprite_ZhuaGou() {
    this.initialize.apply(this, arguments);
}

Sprite_ZhuaGou.prototype = Object.create(Sprite.prototype)
Sprite_ZhuaGou.prototype.constructor = Sprite_ZhuaGou;

Sprite_ZhuaGou.prototype.initialize = function (scene) {
    Sprite.prototype.initialize.call(this);
    this._targetId = 0;
    this._limit = this.findTarget();
    this._scene = scene;
    this._opening = true;
    this._closing = false;
    this._go = false;
    this._isEnd = false;
    this.x = $gamePlayer.screenX();
    this.y = $gamePlayer.screenY();
    this.initMembers();
}

Sprite_ZhuaGou.prototype.initMembers = function (scene) {
    this._shengziImage = ImageManager.loadSystem('shengzi');
    this._gouzi = new Sprite(ImageManager.loadSystem('zhuagou'));
    this._shengzi = new TilingSprite();
    this._shengzi.bitmap = this._shengziImage;
    this._shengzi.move(0, 0, 5, 3);
    this._direction = $gamePlayer._direction;
    let r = 0;
    switch (this._direction) {
        case 2:
            r = 1.57;
            x = 0;
            y = 0.4;
            this._gouzi.rotation = r;
            break;
        case 4:
            r = 3.1415926;
            x = 0;
            y = 0.6;
            this._gouzi.scale.x = -1;
            break;
        case 6:
            r = 0;
            x = 0;
            y = 0.4;
            break;
        case 8:
            r = 4.712;
            x = 0;
            y = 0.4;
            this._gouzi.rotation = r;
    }
    this._shengzi.rotation = r;
    this._gouzi.anchor.x = x;
    this._gouzi.anchor.y = y;
    this.addChild(this._shengzi);
    this.addChild(this._gouzi);

}

Sprite_ZhuaGou.prototype.update = function (scene) {
    Sprite.prototype.update.call(this);
    this.x = $gamePlayer.screenX();
    this.y = $gamePlayer.screenY() - 15;
    if (this._opening) {
        this.updateOpen();
    } else if (this._closing) {
        this.updateClose();
    }
    if (this._go) {
        this.updateGo();
    }
}

Sprite_ZhuaGou.prototype.updateOpen = function (scene) {
    let w = this._shengzi.width;
    let limit = $gameMap.tileWidth() * this._limit;
    if (w < limit) {
        w += Math.floor(limit - w) / 10 + 5;
        this._shengzi.move(0, 0, w, 3);
        this._shengzi.origin.x -= 1;
        let x = 0;
        let y = 0;
        switch (this._direction) {
            case 6:
                x = w;
                break;
            case 4:
                x = -w;
                break;
            case 8:
                y = -w;
                break;
            case 2:
                y = w;
        }
        this._gouzi.y = y;
        this._gouzi.x = x;
    } else {
        this._opening = false;
        if (this._targetId) {
            $gamePlayer.setPriorityType(2);
            this._go = true;
            let x = $gameMap.event(this._targetId).x;
            let y = $gameMap.event(this._targetId).y;
            let distance = Math.max(Math.abs($gamePlayer.x - x), Math.abs($gamePlayer.y - y))
            $gameMap.startScroll(this._direction, distance, 5);
        } else {
            this._closing = true;
        }

    }
}

Sprite_ZhuaGou.prototype.updateClose = function (scene) {
    let w = this._shengzi.width;
    if (w > 30) {
        let limit = $gameMap.tileWidth() * this._limit;
        w -= Math.floor(limit - w) / 10 + 5;
    } else {
        this._closing = false;
        w = 0;
        $gameTemp._isZhuaGouBusy = false;
        this._isEnd = true;
    }
    this._shengzi.move(0, 0, w, 3);
    this._shengzi.origin.x += 1;
    let x = 0;
    let y = 0;
    switch (this._direction) {
        case 6:
            x = w;
            break;
        case 4:
            x = -w;
            break;
        case 8:
            y = -w;
            break;
        case 2:
            y = w;
    }
    this._gouzi.y = y;
    this._gouzi.x = x;

}
Sprite_ZhuaGou.prototype.isEnd = function () {
    return this._isEnd;
}
Sprite_ZhuaGou.prototype.findTarget = function () {
    let x = $gamePlayer.x;
    let y = $gamePlayer.y;
    let d = $gamePlayer._direction;
    let limit = this.maxLimit();
    for (i = 1; i <= limit; i++) {
        switch (d) {
            case 2:
                y++;
                break;
            case 8:
                y--;
                break;
            case 4:
                x--;
                break;
            case 6:
                x++;
                break;
        }
        let id = $gameMap.eventIdXy(x, y);
        if (id) {
            event = $dataMap.events[id];
            if (event) {
                if (event.meta.gouzi) {
                    this._targetId = id;
                    limit = i;
                    break;
                }
            }
        }
    }
    return limit;
}

Sprite_ZhuaGou.prototype.updateGo = function () {
    this._targetX = $gameMap.event(this._targetId).screenX();
    this._targetY = $gameMap.event(this._targetId).screenY() - 24;
    let w = this._shengzi.width;
    let step = 0
    if (w > 30) {
        let limit = $gameMap.tileWidth() * this._limit;
        step = Math.floor(limit - w) / 30 + 5;
        w -= step;
    } else {
        w = 0;
        $gameTemp._isZhuaGouBusy = false;
        this._isEnd = true;
    }
    this._shengzi.move(0, 0, w, 3);
    let x = 0;
    let y = 0;
    let jx = 0;
    let jy = 0;
    switch (this._direction) {
        case 6:
            x = w;
            jx = 1;
            this.x = this._targetX - w;
            break;
        case 4:
            x = -w;
            jx = -1;
            this.x = this._targetX + w;
            break;
        case 8:
            y = -w;
            jy = -1;
            this.y = this._targetY + w;
            break;
        case 2:
            jy = 1;
            y = w;
            this.y = this._targetY - w;
    }
    this._gouzi.y = y;
    this._gouzi.x = x;
    if (this._isEnd) {
        let x = $gameMap.event(this._targetId).x;
        let y = $gameMap.event(this._targetId).y;
        let distance = Math.max(Math.abs($gamePlayer.x - x), Math.abs($gamePlayer.y - y))
        this.anchor.x = 0.5;
        this.anchor.y = 1;
        $gamePlayer._x = x;
        $gamePlayer._y = y;
        $gamePlayer._realX = $gamePlayer._x;
        $gamePlayer._realY = $gamePlayer._y;
        this._go = false;
        $gamePlayer.jump(jx, jy);
        $gamePlayer.setPriorityType(1);
    }
}

Sprite_ZhuaGou.prototype.maxLimit = function () {
    return 15;
}

ROC.ZhuaGou.Sprite_Character_initialize = Sprite_Character.prototype.initialize;
Sprite_Character.prototype.initialize = function (character) {
    ROC.ZhuaGou.Sprite_Character_initialize.call(this, character);
    this._shadowInterval = 10;
    this._shadowSprite = [];
};

ROC.ZhuaGou.Sprite_Character_update = Sprite_Character.prototype.update;
Sprite_Character.prototype.update = function () {
    ROC.ZhuaGou.Sprite_Character_update.call(this);
    if (this._character === $gamePlayer && $gameTemp._isZhuaGouBusy) {
        let id = ROC.ZhuaGou.config.varId;
        if (id > 0) {
            if ($gameSwitches.value(id)) {
                if ($gameMap._zhuagouSprite._go) {
                    this._shadowInterval++;
                    if (this._shadowInterval > 1) {
                        this._shadowInterval = 0
                        this.addShadow();
                    }
                }

            }
        }
    }
    this.updateShadows();
};
ROC.ZhuaGou.Sprite_Character_updatePosition = Sprite_Character.prototype.updatePosition;
Sprite_Character.prototype.updatePosition = function () {
    if (this._character === $gamePlayer && $gameTemp._isZhuaGouBusy) {
        if ($gameMap._zhuagouSprite._go) {
            this.z = this._character.screenZ();
            this.x = $gameMap._zhuagouSprite.x;
            this.y = $gameMap._zhuagouSprite.y + 15;
            let x = $gameMap.canvasToMapXEx(this.x);
            let y = $gameMap.canvasToMapYEx(this.y - 15);
            // console.log(x, y)
            // $gamePlayer.center(x, y)
            return;
        }
    }
    ROC.ZhuaGou.Sprite_Character_updatePosition.call(this);
};

Sprite_Character.prototype.addShadow = function () {
    let sprite = new Sprite(ImageManager.loadCharacter(this._characterName));
    var pw = this.patternWidth();
    var ph = this.patternHeight();
    var sx = (this.characterBlockX() + this.characterPatternX()) * pw;
    var sy = (this.characterBlockY() + this.characterPatternY()) * ph;
    sprite.setFrame(sx, sy, pw, ph);
    sprite.anchor.y = 1;
    sprite.anchor.x = 0.5;
    sprite.x = $gameMap._zhuagouSprite.x;
    sprite.y = $gameMap._zhuagouSprite.y + 15;
    sprite._displayX = $gameMap._displayX * $gameMap.tileWidth();
    sprite._displayY = $gameMap._displayY * $gameMap.tileHeight();
    sprite._ox = sprite.x + sprite._displayX;
    sprite._oy = sprite.y + sprite._displayY;
    sprite.z = this.z;
    this._shadowSprite.push(sprite);
    SceneManager._scene._spriteset.addChild(sprite);
}

Sprite_Character.prototype.updateShadows = function () {
    this._shadowSprite.forEach((sprite, index) => {
        let displayX = $gameMap._displayX * $gameMap.tileWidth();
        let displayY = $gameMap._displayY * $gameMap.tileHeight();
        sprite.x = sprite._ox - displayX;
        sprite.y = sprite._oy - displayY;
        sprite.opacity -= 10;
        if (sprite.opacity <= 0) {
            SceneManager._scene._spriteset.removeChild(sprite);
            this._shadowSprite.splice(index, 1);
        }
    })
}

Game_Map.prototype.canvasToMapXEx = function (x) {
    var tileWidth = this.tileWidth();
    var originX = this._displayX * tileWidth;
    var mapX = (originX + x) / tileWidth;
    return this.roundX(mapX);
};

Game_Map.prototype.canvasToMapYEx = function (y) {
    var tileHeight = this.tileHeight();
    var originY = this._displayY * tileHeight;
    var mapY = (originY + y) / tileHeight;
    return this.roundY(mapY);
};
