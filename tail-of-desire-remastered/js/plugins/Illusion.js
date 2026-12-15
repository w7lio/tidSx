
//=============================================================================
// Illusion.js
//=============================================================================
/*:
 * @plugindesc 移动幻影（V1.0）
 * @author Roc_Fly
 *
 * @param 幻影开启开关
 * @parent 
 * @desc  选择系统开关ID (默认20)
 * @default 20
 *
 * @param 幻影产生间隔变量ID
 * @parent 
 * @desc  变量ID赋予数值越大产生幻影越少（默认变量数值为17，默认变量ID为0）
 * @default 0
 * @help 
 * =============================================================================
 *1.移动时显示幻影
 *2.需要自己配置幻影数值，默认为17，默认变量ID为0
 * =============================================================================
*/
var Imported = Imported || {};
Imported.Illusion = true;
var Roc_Fly =Roc_Fly || {};
Roc_Fly.parameters = PluginManager.parameters('Illusion');
Roc_Fly.Illusion_Switch = Number(Roc_Fly.parameters['幻影开启开关'] || 20);
Roc_Fly.Illusion_Interval = Number(Roc_Fly.parameters['幻影产生间隔变量ID'] || 0);

Sprite_Character.prototype.initialize = function (character) {
    Sprite_Base.prototype.initialize.call(this);
    this.initMembers();
    this.setCharacter(character);
    this._isPlayer = character == $gamePlayer;
    this._ghostingSprites = [];
    this._time = 0;
};
Sprite_Character.prototype.updatePosition = function () {
    this.x = this._character.screenX();
    this.y = this._character.screenY();
    this.z = this._character.screenZ();
    this._ghostingSprites && this._ghostingSprites.forEach(function (sprite, index) {
        var opacity_1 = $gameVariables.value(Roc_Fly.Illusion_Interval);
        if (opacity_1 == 0) { var opacity_1 = 17; }

       sprite.opacity -= opacity_1;
    
    if (sprite.opacity <= 0){
        SceneManager._scene._spriteset._tilemap.removeChild(sprite);
        this._ghostingSprites.splice(index,1);
    }
    }.bind(this))
    if ($gamePlayer.isMoving() && $gamePlayer.isDashing() && this._isPlayer && !this._time && $gameSwitches.value(Roc_Fly.Illusion_Switch) && SceneManager._scene instanceof Scene_Map)
    {
        var sprite = new Sprite_Base();
        sprite.anchor.x = 0.5;
        sprite.anchor.y = 1;
        sprite.bitmap = ImageManager.loadCharacter(this._characterName);
        var pw = this.patternWidth();
        var ph = this.patternHeight();
        var sx = (this.characterBlockX() + this.characterPatternX()) * pw;
        var sy = (this.characterBlockY() + this.characterPatternY()) * ph;
        sprite.setFrame(sx,sy,pw,ph);
        sprite.x = this.x;
        sprite.y = this.y;
        sprite.z = this.z;
        this._ghostingSprites.push(sprite);
        SceneManager._scene._spriteset._tilemap.addChild(sprite);
    }
    this._time++;
    this._time %= 1;
};
