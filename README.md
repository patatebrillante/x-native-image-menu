# X Native Image Menu

A small Tampermonkey userscript that restores the browser's right-click menu on X/Twitter images instead of X's custom photo menu.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) for your browser.
2. [Install the userscript](https://raw.githubusercontent.com/patatebrillante/x-native-image-menu/main/x-native-image-menu.user.js) and confirm installation in Tampermonkey.
3. Reload any open X/Twitter tabs, then right-click a photo.

If the install link displays source code, save it as `x-native-image-menu.user.js`, then use **Tampermonkey → Dashboard → Utilities → Import from file**. Alternatively, create a new script in Tampermonkey, replace the template with the file's contents, and save.

## How it works

The script captures image context-menu events on `window` and stops them from reaching X's handlers without canceling the browser's default action. It also intercepts right-button pointer/mouse events on images to prevent custom menus opened by those events.

- Runs on HTTPS pages at `x.com`, `twitter.com`, and their subdomains.
- Covers images loaded while scrolling or navigating, plus overlays inside X's `tweetPhoto` containers.
- Leaves ordinary left clicks and non-image events alone.
- No dependencies, network requests, or privileged userscript APIs.

Tampermonkey can check the GitHub-hosted script for updates using the URLs in its metadata. Disable or remove the script in Tampermonkey to restore X's behavior.

## Validation and limitations

Syntax and event handling were checked in headless Chrome with a local fixture covering image and overlay context menus, dynamic images, left clicks, and non-image events. This was not an end-to-end test against a signed-in X session or a Tampermonkey installation.

X can change its markup or event handling. The script must run early enough to intercept its handlers. For an overlay, the browser may show a general context menu rather than image-specific commands because the underlying target is not an image.

## License

MIT
