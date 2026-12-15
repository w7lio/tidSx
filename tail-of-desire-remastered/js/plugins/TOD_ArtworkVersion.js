/*:
 * @plugindesc TOD: select Original or Remastered artwork at launch.
 * @author TOD
 * @help
 * Keep this plugin after ROC_MultiLanguage and other image plugins.
 * Steam arguments: art=original / art=remastered (default).
 * Original uses matching files in img_origin; missing files use img.
 * Keep subfolders and filenames identical. Restart to change versions.
 * Supports MV encrypted .rpgmvp images and plain .png images.
 * This plugin does not change language, game data or save locations.
 */
var TODArtwork = (function () {
    'use strict';

    function launchMode() {
        var app = null;
        try {
            if (typeof nw !== 'undefined' && nw.App) app = nw.App;
            else if (Utils.isNwjs()) app = require('nw.gui').App;
        } catch (error) {
            // Browser playtests use the default artwork.
        }
        var args = app ? [].concat(app.argv || [], app.fullArgv || []) : [];
        for (var i = 0; i < args.length; i++) {
            var options = String(args[i]).split('&');
            for (var j = 0; j < options.length; j++) {
                var match = /^(?:--)?art=(original|remastered)$/i.exec(options[j]);
                if (match) return match[1].toLowerCase();
            }
        }
        return 'remastered';
    }

    var mode = launchMode();
    var fs = null;
    var path = null;
    var root = null;
    var files = Object.create(null);
    if (Utils.isNwjs()) {
        try {
            fs = require('fs');
            path = require('path');
            // Same www root used by RPG Maker MV's local save manager.
            root = path.dirname(process.mainModule.filename);
        } catch (error) {
            console.warn('[TOD Artwork] Cannot inspect local artwork files.', error);
        }
    }

    function relativeImage(url) {
        if (!root || typeof url !== 'string') return null;
        var decoded;
        try { decoded = decodeURIComponent(url); }
        catch (error) { return null; }
        if (!/^(?:img|img_origin)\/.+\.(?:png|jpe?g|gif|webp|bmp|cur)$/i.test(decoded)) return null;
        var parts = decoded.split('/');
        for (var i = 0; i < parts.length; i++) {
            if (!parts[i] || parts[i] === '.' || parts[i] === '..' ||
                /[\\\x00]/.test(parts[i])) return null;
        }
        return decoded;
    }

    function isFile(relative) {
        try { return fs.statSync(path.join(root, relative)).isFile(); }
        catch (error) { return false; }
    }

    function fileState(relative) {
        if (!Object.prototype.hasOwnProperty.call(files, relative)) {
            files[relative] = {
                plain: isFile(relative),
                encrypted: /\.png$/i.test(relative) &&
                    isFile(relative.replace(/\.png$/i, '.rpgmvp'))
            };
        }
        return files[relative];
    }

    function resolve(url) {
        if (mode !== 'original') return url;
        var relative = relativeImage(url);
        if (!relative || !/^img\//i.test(relative)) return url;
        var alternate = relative.replace(/^img\//i, 'img_origin/');
        var state = fileState(alternate);
        if (!state.plain && !(Decrypter.hasEncryptedImages && state.encrypted)) return url;
        // Do not return .rpgmvp here: the MV loader converts the logical URL
        // and decrypts it with this build's own key.
        return alternate.split('/').map(function (part) {
            return encodeURIComponent(part);
        }).join('/');
    }

    // MV leaves img/system/Window.png plain, but its img_origin counterpart
    // may be encrypted. Inspect each actual file without changing global flags.
    // This also supports plain overrides added to an encrypted deployment.
    var checkImgIgnore = Decrypter.checkImgIgnore;
    Decrypter.checkImgIgnore = function (url) {
        var relative = relativeImage(url);
        if (this.hasEncryptedImages && relative) {
            var state = fileState(relative);
            if (state.encrypted) return false;
            if (state.plain) return true;
        }
        return checkImgIgnore.call(this, url);
    };

    // Run after ROC_MultiLanguage has chosen its localized image. Also covers
    // direct Bitmap.load(), preloaded requests and custom image folders.
    var requestImage = Bitmap.prototype._requestImage;
    Bitmap.prototype._requestImage = function (url) {
        return requestImage.call(this, resolve(url));
    };

    return { mode: mode, resolve: resolve };
}());
