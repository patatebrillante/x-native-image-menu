// ==UserScript==
// @name         X - Native image context menu
// @namespace    https://github.com/patatebrillante/x-native-image-menu
// @version      1.0.0
// @description  Restore the browser right-click menu on X/Twitter images.
// @match        https://x.com/*
// @match        https://*.x.com/*
// @match        https://twitter.com/*
// @match        https://*.twitter.com/*
// @homepageURL  https://github.com/patatebrillante/x-native-image-menu
// @supportURL   https://github.com/patatebrillante/x-native-image-menu/issues
// @downloadURL  https://raw.githubusercontent.com/patatebrillante/x-native-image-menu/main/x-native-image-menu.user.js
// @updateURL    https://raw.githubusercontent.com/patatebrillante/x-native-image-menu/main/x-native-image-menu.user.js
// @license      MIT
// @run-at       document-start
// @grant        none
// @noframes
// ==/UserScript==

(() => {
    'use strict';

    function isImageEvent(event) {
        return event.composedPath().some(node => {
            if (!(node instanceof Element)) return false;
            if (node.tagName === 'IMG') return true;
            // Also handle transparent overlays inside X's photo containers.
            return node.matches('[data-testid="tweetPhoto"]') &&
                node.querySelector('img') !== null;
        });
    }

    function keepNativeMenu(event) {
        if (!isImageEvent(event)) return;
        if (event.type !== 'contextmenu' && event.button !== 2) return;

        // Stop X's handlers before they can open a menu or cancel the default.
        // Do NOT preventDefault(): the browser needs that default action.
        event.stopImmediatePropagation();
    }

    // Capture on window, ahead of document/root-level delegated handlers.
    // Delegation also covers images added during scrolling or navigation.
    for (const type of ['contextmenu', 'pointerdown', 'pointerup', 'mousedown', 'mouseup', 'auxclick']) {
        window.addEventListener(type, keepNativeMenu, { capture: true });
    }
})();
