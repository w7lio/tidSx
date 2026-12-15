//=============================================================================
// RPG Maker MV - Gif播放
//=============================================================================

/*:
 * @target MV
 * @plugindesc v1.0.0 飞天大胖喵-<Gif播放>
 * @author 飞天大胖喵
 * @help
 * 图片存放位置：img/gif/下
 * 
 * 插件指令：播放GIF/播放gif 图片id 图片名字 x y 宽度 高度 播放时间 层级
 * 范例：
 * 播放GIF 1 1.gif 0 0 300 300 1000 999
 * 
 * 插件指令：停止GIF/停止gif 图片id
 * 范例：
 * 停止GIF 1
 * 
 * 注意：播放时间单位为：毫秒  1000毫秒=1秒
 * 注意：层级不写即为最大层级
 * 注意：图片名字需带图片格式
 * 支持：1.png 1.jpg 1.gif等格式
 * 
 * 
 */
'use strict';
var Imported = Imported || {};
Imported.FlyCat_Gif = true;

var FlyCat = FlyCat || {};
FlyCat.Gif = {};
FlyCat.Gif.parameters = PluginManager.parameters('FlyCat_Gif');

FlyCat.Gif.Game_Interpreter_pluginCommand = Game_Interpreter.prototype.pluginCommand;
Game_Interpreter.prototype.pluginCommand = function (command, args) {
    FlyCat.Gif.Game_Interpreter_pluginCommand.call(this, command, args);
    if (command === '播放GIF' || command === '播放gif') {
        const id = args[0];
        const filename = args[1];
        const x = args[2];
        const y = args[3];
        const width = args[4];
        const height = args[5];
        const time = Number(args[6] || 0);
        const zIndex = Number(args[7] || 10000);
        Gif_Show(id, filename, x, y, width, height, time, zIndex);
    }
    if (command === '停止GIF' || command === '停止gif') {
        const id = args[0];
        if (document.getElementById("Cat" + id)) document.getElementById("Cat" + id).remove();
    };
};

function Gif_Show(id, filename, x, y, width, height, time, zIndex) {
    if (document.getElementById("Cat" + id)) {
        return;
    }
    var box = document.createElement('div');
    box.id = 'Cat' + id;
    box.class = 'Cat';
    box.style.visibility = 'hidden';
    box.style.position = 'fixed';
    box.style.left = '0px';
    box.style.top = '0px';
    box.style.zIndex = zIndex || 10000;

    var img = document.createElement('img');
    var imagePath = "img/gif/" + filename;
    img.src = typeof TODArtwork !== "undefined" ? TODArtwork.resolve(imagePath) : imagePath;
    img.width = width;
    img.height = height;
    box.append(img);
    document.body.append(box);
    document.getElementById("Cat" + id).getElementsByTagName("img")[0].onload = function () {
        document.getElementById("Cat" + id).getElementsByTagName("img")[0].width = width;
        document.getElementById("Cat" + id).getElementsByTagName("img")[0].height = height;
        document.getElementById("Cat" + id).style.left = x + 'px';
        document.getElementById("Cat" + id).style.top = y + 'px';
        document.getElementById("Cat" + id).style.visibility = 'visible';
        var times = time;
        if (times > 0) {
            setTimeout(function () {
                if (document.getElementById('Cat' + id)) document.getElementById('Cat' + id).remove()
            }, times);
        }
    };
};
