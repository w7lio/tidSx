# Project maintenance

## Release version

- The title release version is the `Version` parameter of `TOD_TitleVersion` in `js/plugins.js`. Edit it through RPG Maker MV Plugin Manager or update that one parameter. The `@default` in the plugin is only a fallback.
- Do not use `data/System.json`'s `versionId` as the displayed release version. It serves a different engine/save purpose.
- Before work on this project, check the displayed version against version directories under the sibling `../../2609BUILD` folder. If a newer build folder is present or a target build's label disagrees with its folder, tell the user the exact mismatch. A folder name alone does not authorize changing release numbers.
- Do not increment the release version for every bug fix. When the user is preparing a new QA/Steam package, use their requested version; if no version is specified, ask once at that packaging step. During an ordinary fix, retain the current version.
- Do not infer the displayed version from the player's installation path. Steam installations can have arbitrary folder names.
- There is no background directory monitor. Perform the check when working on the project; do not claim ongoing monitoring outside an active session.

## Preserve current fixes

- Read the applicable recent records in `../維護紀錄與備份` when changing previously repaired behavior. Patch current files; never replace a whole plugin, language file, or map with an older backup.
- `TOD_ArtworkVersion` selects artwork and supports encrypted `.rpgmvp` plus plain images. Keep it after existing image/localization plugins.
- `TOD_TitleVersion` only draws release/mode text; keep it after artwork and title plugins. It must not change save paths, scene commands, language settings or encryption flags.
- Preserve the current source and each build's own `System.json` encryption settings/key. Do not copy a source `System.json` into an encrypted build.
- Before writing deployment copies, identify the user's intended/current build. Do not stamp the newest release number into archived builds. Record exact changed files and preserve a rollback backup.
- Verify only the intended files/fields changed, and report code checks separately from actual game/Steam playtests.
