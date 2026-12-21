// ==UserScript==
// @name        Twitterᴾˡᵘˢ
// @name:zh-TW  Twitterᴾˡᵘˢ
// @name:zh-CN  Twitterᴾˡᵘˢ
// @name:ja     Twitterᴾˡᵘˢ
// @namespace   https://github.com/Pixmi/twitter-plus
// @version     0.5.1
// @description         Enhance the X(Twitter) user experience. View original quality images and customize the removal of spam tweets.
// @description:zh-TW   增強 X(Twitter) 使用體驗。讀取原始畫質圖片、自定義移除垃圾推文。
// @description:zh-CN   增强 X(Twitter) 使用体验。读取原始画质图片、自定义移除垃圾推文。
// @description:ja      X（Twitter）のユーザー体験を向上させる。オリジナル品質の画像を表示し、スパムツイートの削除をカスタマイズする。
// @author      Pixmi
// @homepage    https://github.com/Pixmi/twitter-plus
// @updateURL   https://github.com/Pixmi/twitter-plus/raw/main/twitter-plus.meta.js
// @downloadURL https://github.com/Pixmi/twitter-plus/raw/main/twitter-plus.user.js
// @supportURL  https://github.com/Pixmi/twitter-plus/issues
// @icon        https://www.google.com/s2/favicons?sz=64&domain=twitter.com
// @match       https://x.com/*
// @match       https://twitter.com/*
// @match       https://mobile.twitter.com/*
// @match       https://pbs.twimg.com/media/*
// @require     https://openuserjs.org/src/libs/sizzle/GM_config.js
// @grant       GM_setValue
// @grant       GM_getValue
// @grant       GM_addStyle
// @grant       GM_registerMenuCommand
// @license     MPL-2.0
// @noframes
// @compatible  Chrome
// @compatible  Firefox
// ==/UserScript==

GM_addStyle(`
iframe#twitter_plus_setting {
    max-width: 300px !important;
    max-height: 350px !important;
}
/* collapse instead of display: none, X's virtual list ignores rows without height and leaves a blank space. */
[data-twitter-plus-hidden] {
    height: 1px !important;
    min-height: 0 !important;
    padding: 0 !important;
    border: 0 !important;
    overflow: hidden !important;
    visibility: hidden !important;
}
/* legacy layout */
[data-testid="cellInnerDiv"][data-twitter-plus-hidden] {
    display: none !important;
}`);

(function () {
    'use strict';

    // get the original quality URL, returns false if it is not a tweet image.
    const getOriginUrl = (imgUrl) => {
        const match = imgUrl.match(/^https:\/\/pbs\.twimg\.com\/media\/([\w-]+)(?:\.(\w+))?/);
        if (!match) return false;
        let format = match[2] || imgUrl.match(/[?&]format=(\w+)/)?.[1];
        if (!/^(jpg|jpeg|png|webp)$/.test(format)) return false;
        // webp change to jpg
        if (format == 'webp') format = 'jpg';
        return `https://pbs.twimg.com/media/${match[1]}.${format}?name=orig`;
    }
    // browsing an image URL
    if (location.hostname == 'pbs.twimg.com') {
        const originUrl = getOriginUrl(location.href);
        if (originUrl && originUrl != location.href) location.replace(originUrl);
    }
    // if browsing tweets, activate the observer.
    else {
        const MAX_HASHTAGS = Number(GM_getValue('MAX_HASHTAGS', 20));
        const OUT_HASHTAGS = GM_getValue('OUT_HASHTAGS', '#tag1,#tag2').split(',').map(tag => tag.trim()).filter(Boolean);
        const HIDE_ADS = GM_getValue('HIDE_ADS', false);
        // what X set before the rewrite, and the original URLs that failed to load.
        const sources = new WeakMap();
        const failedUrls = new Set();
        // load the original quality image.
        const updateImage = (image) => {
            const originUrl = getOriginUrl(image.src);
            if (!originUrl || failedUrls.has(originUrl)) return;
            const src = image.src;
            const srcset = image.getAttribute('srcset');
            if (src == originUrl && (srcset === null || srcset == originUrl)) return;
            sources.set(image, { src, srcset });
            image.src = originUrl;
            // srcset takes precedence over src, so point it to the original image as well.
            // removing it makes Chrome report a wrong image size.
            if (srcset !== null) image.srcset = originUrl;
        };
        // put back the image X provided when the original one is not available.
        const restoreImage = (image) => {
            const source = sources.get(image);
            const originUrl = getOriginUrl(image.src);
            if (!source || image.src != originUrl) return;
            failedUrls.add(originUrl);
            sources.delete(image);
            image.src = source.src;
            if (source.srcset !== null) image.srcset = source.srcset;
        };
        const FILTER_ENABLED = HIDE_ADS || MAX_HASHTAGS > 0 || OUT_HASHTAGS.length > 0;
        // promoted tweets have no mark in the DOM, only a `promotion` prop in the React components around them.
        // if X changes it the ads are just shown again, normal tweets are not affected.
        const isAd = (container) => {
            const article = container.matches('article') ? container : container.querySelector('article');
            // Firefox hides the properties added by the page behind wrappedJSObject.
            const element = article?.wrappedJSObject || article;
            const fiberKey = element && Object.keys(element).find(key => key.startsWith('__reactFiber$'));
            let fiber = fiberKey && element[fiberKey];
            // do not go beyond the list item.
            for (let depth = 0; fiber && fiber.type != 'li' && depth < 12; depth++) {
                if (fiber.memoizedProps?.promotion) return true;
                fiber = fiber.return;
            }
            return false;
        };
        const isSpam = (container) => {
            const hashtags = Array.from(container.querySelectorAll('a[href^="/hashtag/"]'), tag => tag.textContent.trim());
            // reaching the numbers of hashtags, 0 to disable.
            if (MAX_HASHTAGS > 0 && hashtags.length >= MAX_HASHTAGS) return true;
            // containing specified hashtags.
            return hashtags.some(tag => OUT_HASHTAGS.includes(tag));
        };
        // the container of a single tweet, a list item may hold several tweets of a thread.
        const getContainer = (article) => {
            return article.closest('[data-testid="cellInnerDiv"]')
                || article.closest('[data-navigation-stop]')
                || article;
        };
        const updateContainer = (container) => {
            container.toggleAttribute('data-twitter-plus-hidden', (HIDE_ADS && isAd(container)) || isSpam(container));
        };
        const scan = (node, containers) => {
            if (node.nodeName == 'IMG') return updateImage(node);
            node.querySelectorAll('img').forEach(updateImage);
            if (!FILTER_ENABLED) return;
            // the content may be rendered later than the tweet itself, a quoted tweet also affects the outer one.
            for (let article = node.closest('article'); article; article = article.parentElement?.closest('article')) {
                containers.add(getContainer(article));
            }
            node.querySelectorAll('article').forEach(article => containers.add(getContainer(article)));
        };
        const callback = (mutationsList) => {
            const containers = new Set();
            for (const mutation of mutationsList) {
                if (mutation.type == 'attributes') {
                    if (mutation.target.nodeName == 'IMG') updateImage(mutation.target);
                    continue;
                }
                for (const node of mutation.addedNodes) {
                    if (node.nodeType == Node.ELEMENT_NODE) scan(node, containers);
                }
            }
            containers.forEach(updateContainer);
        };
        // error events do not bubble, listen in the capture phase.
        window.addEventListener('error', (event) => {
            if (event.target.nodeName == 'IMG') restoreImage(event.target);
        }, true);
        const observer = new MutationObserver(callback);
        // start observe
        observer.observe(document.body, { attributes: true, attributeFilter: ['src', 'srcset'], childList: true, subtree: true });
        // tweets rendered before the observer started.
        const containers = new Set();
        scan(document.body, containers);
        containers.forEach(updateContainer);
        // X replaces the context menu of images, keep the event away from it to restore the browser one.
        window.addEventListener('contextmenu', (event) => {
            if (event.target.nodeName == 'IMG' && getOriginUrl(event.target.src)) event.stopImmediatePropagation();
        }, true);
    }
})();

// the settings may have been changed in another tab, read them again before opening the dialog.
const loadSettings = () => {
    config.set('MAX_HASHTAGS', GM_getValue('MAX_HASHTAGS', 20));
    config.set('OUT_HASHTAGS', GM_getValue('OUT_HASHTAGS', '#tag1,#tag2'));
    config.set('HIDE_ADS', GM_getValue('HIDE_ADS', false));
};

GM_registerMenuCommand('Setting', () => {
    if (config.isOpen) return;
    loadSettings();
    config.open();
});

const config = new GM_config({
    'id': 'twitter_plus_setting',
    'css': `
        #twitter_plus_setting_wrapper {
            height: 100%;
            display: flex;
            flex-direction: column;
        }
        #twitter_plus_setting_section_0 {
            flex: 1;
        }
        #twitter_plus_setting_buttons_holder {
            text-align: center;
        }
        .config_var {
            display: flex;
            flex-direction: column;
            margin-bottom: 1rem !important;
        }
        #twitter_plus_setting_HIDE_ADS_var {
            flex-direction: row;
            align-items: center;
        }
    `,
    'title': 'Remove Spam',
    'fields': {
        'MAX_HASHTAGS': {
            'label': 'When exceeding how many hashtags?',
            'type': 'number',
            'title': 'input 0 to disable',
            'min': 0,
            'max': 100,
            'default': 20,
        },
        'OUT_HASHTAGS': {
            'label': 'When containing which hashtags?',
            'type': 'textarea',
            'title': 'Must include # and separated by commas.',
            'default': '#tag1,#tag2',
        },
        'HIDE_ADS': {
            'label': '[Experimental] Hide promoted tweets',
            'type': 'checkbox',
            'title': 'Reload the page after saving.',
            'default': false,
        }
    },
    'events': {
        'init': () => loadSettings(),
        'save': () => {
            GM_setValue('OUT_HASHTAGS', config.get('OUT_HASHTAGS'));
            GM_setValue('MAX_HASHTAGS', config.get('MAX_HASHTAGS'));
            GM_setValue('HIDE_ADS', config.get('HIDE_ADS'));
            config.close();
        }
    }
});