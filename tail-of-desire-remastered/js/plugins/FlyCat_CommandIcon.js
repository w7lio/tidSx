//=============================================================================
// RPG Maker MV - 菜单命令窗口图标
//=============================================================================

/*:
 * @target MV
 * @plugindesc v1.0.0 飞天大胖喵-<菜单命令窗口图标>
 * @author 飞天大胖喵
 * 
 * @param itemIcon
 * @text 物品图标Id
 * @desc 物品图标Id
 * @type number
 * @default 
 * 
 * @param skillIcon
 * @text 技能图标Id
 * @desc 技能图标Id
 * @type number
 * @default
 * 
 * @param equipIcon
 * @text 装备图标Id
 * @desc 装备图标Id
 * @type number
 * @default
 * 
 * @param statusIcon
 * @text 状态图标Id
 * @desc 状态图标Id
 * @type number
 * @default
 * 
 * @param formationIcon
 * @text 整队图标Id
 * @desc 整队图标Id
 * @type number
 * @default
 * 
 * @param optionsIcon
 * @text 设置图标Id
 * @desc 设置图标Id
 * @type number
 * @default
 * 
 * @param saveIcon
 * @text 存档图标Id
 * @desc 存档图标Id
 * @type number
 * @default
 * 
 * @param haoganIcon
 * @text 好感图标Id
 * @desc 好感图标Id
 * @type number
 * @default
 * 
 * @param gameEndIcon
 * @text 游戏结束图标Id
 * @desc 游戏结束图标Id
 * @type number
 * @default
 * 
 * 
 * @help
 * 
 */
var Imported = Imported || {};
Imported.FlyCat_CommandIcon = true;

var FlyCat = FlyCat || {};
FlyCat.CommandIcon = {};
FlyCat.CommandIcon.parameters = PluginManager.parameters('FlyCat_CommandIcon');
FlyCat.CommandIcon.itemIcon = Number(FlyCat.CommandIcon.parameters['itemIcon'] || 0);
FlyCat.CommandIcon.skillIcon = Number(FlyCat.CommandIcon.parameters['skillIcon'] || 0);
FlyCat.CommandIcon.equipIcon = Number(FlyCat.CommandIcon.parameters['equipIcon'] || 0);
FlyCat.CommandIcon.statusIcon = Number(FlyCat.CommandIcon.parameters['statusIcon'] || 0);
FlyCat.CommandIcon.formationIcon = Number(FlyCat.CommandIcon.parameters['formationIcon'] || 0);
FlyCat.CommandIcon.optionsIcon = Number(FlyCat.CommandIcon.parameters['optionsIcon'] || 0);
FlyCat.CommandIcon.saveIcon = Number(FlyCat.CommandIcon.parameters['saveIcon'] || 0);
FlyCat.CommandIcon.haoganIcon = Number(FlyCat.CommandIcon.parameters['haoganIcon'] || 0);
FlyCat.CommandIcon.gameEndIcon = Number(FlyCat.CommandIcon.parameters['gameEndIcon'] || 0);


Window_MenuCommand.prototype.getIcon = function (type) {
    if (type == 0) return String('\\I[' + FlyCat.CommandIcon.itemIcon + ']');
    if (type == 1) return String('\\I[' + FlyCat.CommandIcon.skillIcon + ']');
    if (type == 2) return String('\\I[' + FlyCat.CommandIcon.equipIcon + ']');
    if (type == 3) return String('\\I[' + FlyCat.CommandIcon.statusIcon + ']');
    if (type == 4) return String('\\I[' + FlyCat.CommandIcon.formationIcon + ']');
    if (type == 5) return String('\\I[' + FlyCat.CommandIcon.optionsIcon + ']');
    if (type == 6) return String('\\I[' + FlyCat.CommandIcon.saveIcon + ']');
    if (type == 7) return String('\\I[' + FlyCat.CommandIcon.gameEndIcon + ']');
    if (type == 8) return FlyCat.CommandIcon.haoganIcon;
}

Window_MenuCommand.prototype.addMainCommands = function () {
    var enabled = this.areMainCommandsEnabled();
    if (this.needsCommand('item')) {
        this.addCommand(this.getIcon(0) + TextManager.item, 'item', enabled);
    }
    if (this.needsCommand('skill')) {
        this.addCommand(this.getIcon(1) + TextManager.skill, 'skill', enabled);
    }
    if (this.needsCommand('equip')) {
        this.addCommand(this.getIcon(2) + TextManager.equip, 'equip', enabled);
    }
    if (this.needsCommand('status')) {
        this.addCommand(this.getIcon(3) + TextManager.status, 'status', enabled);
    }
};
Window_MenuCommand.prototype.addFormationCommand = function () {
    if (this.needsCommand('formation')) {
        var enabled = this.isFormationEnabled();
        this.addCommand(this.getIcon(4) + TextManager.formation, 'formation', enabled);
    }
};
Window_MenuCommand.prototype.addOptionsCommand = function () {
    if (this.needsCommand('options')) {
        var enabled = this.isOptionsEnabled();
        this.addCommand(this.getIcon(5) + TextManager.options, 'options', enabled);
    }
};

Window_MenuCommand.prototype.addSaveCommand = function () {
    if (this.needsCommand('save')) {
        var enabled = this.isSaveEnabled();
        this.addCommand(this.getIcon(6) + TextManager.save, 'save', enabled);
    }
};

Window_MenuCommand.prototype.addGameEndCommand = function () {
    var enabled = this.isGameEndEnabled();
    this.addCommand(this.getIcon(7) + TextManager.gameEnd, 'gameEnd', enabled);
};

Window_MenuCommand.prototype.drawItem = function (index) {
    var rect = this.itemRectForText(index);
    var align = this.itemTextAlign();
    this.resetTextColor();
    this.changePaintOpacity(this.isCommandEnabled(index));
    this.drawTextEx(this.commandName(index), rect.x, rect.y, rect.width, align);
};