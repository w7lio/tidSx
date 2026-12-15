/*:
 * @plugindesc TOD: show release version and artwork mode on the title screen.
 * @author TOD
 *
 * @param Version
 * @text Release version
 * @desc Update before exporting a new QA/Steam build. Independent of save versionId.
 * @default 1.0.8
 *
 * @help
 * Place after TOD_ArtworkVersion and title/language plugins.
 * Change Version in Plugin Manager before deploying a new release.
 * Shows two lines at bottom right: v1.0.8 and Original / Remastered.
 * Text is drawn directly; no images, translations or encryption keys required.
 * Does not modify saves, game data, title commands or artwork selection.
 */
(function () {
    'use strict';
    var params = PluginManager.parameters('TOD_TitleVersion');
    var version = String(params.Version || '1.0.8').trim().replace(/^v/i, '');
    var width = 144;
    var height = 44;
    var rightMargin = 42;
    var bottomMargin = 22;

    function refreshLabel(scene) {
        var sprite = scene._todVersionLabel;
        if (!sprite) {
            sprite = new Sprite(new Bitmap(width, height));
            scene._todVersionLabel = sprite;
            scene.addChild(sprite);
        }
        var mode = typeof TODArtwork !== 'undefined' && TODArtwork.mode === 'original'
            ? 'Original' : 'Remastered';
        var text = 'v' + version + '\n' + mode;
        if (sprite._todText !== text) {
            var bitmap = sprite.bitmap;
            bitmap.clear();
            bitmap.fontFace = 'Arial';
            bitmap.textColor = '#ffffff';
            bitmap.outlineColor = 'rgba(0, 0, 0, 0.85)';
            bitmap.outlineWidth = 4;
            bitmap.fontSize = 16;
            bitmap.drawText('v' + version, 4, 2, width - 8, 20, 'right');
            bitmap.fontSize = 14;
            bitmap.drawText(mode, 4, 22, width - 8, 20, 'right');
            sprite._todText = text;
        }
        sprite.x = Math.max(0, Graphics.width - width - rightMargin);
        sprite.y = Math.max(0, Graphics.height - height - bottomMargin);

        // Some title plugins add foreground sprites on their first update.
        // Keep text above those sprites, but below the scene's fade overlay.
        var index = scene.children.indexOf(sprite);
        var fadeIndex = scene.children.indexOf(scene._fadeSprite);
        if (fadeIndex >= 0 && fadeIndex !== scene.children.length - 1) {
            scene.setChildIndex(scene._fadeSprite, scene.children.length - 1);
            index = scene.children.indexOf(sprite);
        }
        var target = scene.children.length - (fadeIndex < 0 ? 1 : 2);
        if (index !== target) scene.setChildIndex(sprite, target);
    }

    var create = Scene_Title.prototype.create;
    Scene_Title.prototype.create = function () {
        create.call(this);
        refreshLabel(this);
    };

    var update = Scene_Title.prototype.update;
    Scene_Title.prototype.update = function () {
        update.call(this);
        refreshLabel(this);
    };
}());
