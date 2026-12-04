/* ==========================================================================
   FLASH GREEN — Multilingual Compact Dropdown (TH / EN / 中文) & Shadow CI
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'fg_lang';
  var LANGS = [
    { code: 'th', short: 'TH', label: 'ไทย (TH)', title: 'ภาษาไทย' },
    { code: 'en', short: 'EN', label: 'English (EN)', title: 'English' },
    { code: 'zh', short: '中文', label: '中文 (简体)', title: '简体中文' }
  ];

  function normalizeLang(val) {
    if (!val) return null;
    var v = String(val).trim().toLowerCase();
    if (v === 'th' || v === 'th-th') return 'th';
    if (v === 'en' || v === 'en-us' || v === 'en-gb') return 'en';
    if (v === 'zh' || v === 'zh-cn' || v === 'zh-hans' || v === 'cn') return 'zh';
    return null;
  }

  function detectLocationInfo() {
    var pathname = window.location.pathname || '';
    var parts = pathname.split('/');
    var last = parts[parts.length - 1] || '';
    var filename = last && last.indexOf('.') !== -1 ? last : 'index.html';

    var parentDir = parts.length >= 2 ? parts[parts.length - 2].toLowerCase() : '';
    var pathLang = 'th';
    if (parentDir === 'en') pathLang = 'en';
    else if (parentDir === 'zh') pathLang = 'zh';

    if (pathLang === 'th') {
      var htmlLang = normalizeLang(document.documentElement.getAttribute('lang'));
      if (htmlLang === 'en' || htmlLang === 'zh') {
        if (/\/en(\/|$)/i.test(pathname)) pathLang = 'en';
        else if (/\/zh(\/|$)/i.test(pathname)) pathLang = 'zh';
      }
    }

    return { lang: pathLang, filename: filename };
  }

  function buildTargetUrl(currentLang, targetLang, filename, hash) {
    var safeHash = hash || '';
    var prefix = '';
    if (currentLang === 'th') {
      prefix = targetLang === 'th' ? '' : targetLang + '/';
    } else {
      prefix = targetLang === 'th' ? '../' : '../' + targetLang + '/';
    }
    return prefix + filename + safeHash;
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage errors in restricted environments
    }
  }

  // Handle ?lang=th|en|zh query parameter on initial load
  var loc = detectLocationInfo();
  try {
    var params = new URLSearchParams(window.location.search);
    var reqLang = normalizeLang(params.get('lang'));
    if (reqLang) {
      saveLang(reqLang);
      if (reqLang !== loc.lang) {
        var redirectUrl = buildTargetUrl(loc.lang, reqLang, loc.filename, window.location.hash);
        window.location.replace(redirectUrl);
        return;
      }
    }
  } catch (_) {
    // Ignore URLSearchParams errors in legacy browsers
  }

  // --------------------------------------------------------------------------
  // Shadow DOM Brand CI Bridge
  // --------------------------------------------------------------------------
  function resolveBrandCssHref() {
    var link = document.querySelector('link[href*="fg-brand.css"]');
    if (link && link.href) return link.href;
    return loc.lang === 'th' ? 'assets/fg-brand.css' : '../assets/fg-brand.css';
  }

  var BRAND_CSS_HREF = resolveBrandCssHref();

  function injectBrandCssIntoShadow(root) {
    if (!root || typeof root.querySelector !== 'function') return;
    var existing = root.querySelector('link[data-fg-brand-ci="1"]');
    if (existing) {
      if (root.lastChild !== existing) {
        root.appendChild(existing);
      }
      return;
    }
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = BRAND_CSS_HREF;
    link.setAttribute('data-fg-brand-ci', '1');
    root.appendChild(link);
  }

  function scanShadowRoots() {
    var nodes = document.querySelectorAll('*');
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].shadowRoot) {
        injectBrandCssIntoShadow(nodes[i].shadowRoot);
      }
    }
  }

  if (typeof Element !== 'undefined' && Element.prototype && Element.prototype.attachShadow) {
    var origAttachShadow = Element.prototype.attachShadow;
    Element.prototype.attachShadow = function (init) {
      var sr = origAttachShadow.call(this, init);
      if (sr) {
        var obs = new MutationObserver(function () {
          injectBrandCssIntoShadow(sr);
        });
        obs.observe(sr, { childList: true });
        Promise.resolve().then(function () {
          injectBrandCssIntoShadow(sr);
        });
      }
      return sr;
    };
  }

  // --------------------------------------------------------------------------
  // Compact Dropdown Language Switcher (Globe + TH/EN/中文 + Caret)
  // --------------------------------------------------------------------------
  function mountSwitcher() {
    if (document.querySelector('.fg-lang-sw')) return;

    var currentItem = LANGS[0];
    for (var i = 0; i < LANGS.length; i++) {
      if (LANGS[i].code === loc.lang) {
        currentItem = LANGS[i];
        break;
      }
    }

    var wrap = document.createElement('div');
    wrap.className = 'fg-lang-sw';
    wrap.setAttribute('data-lang-current', currentItem.code);

    var trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'fg-lang-btn';
    trigger.setAttribute('aria-haspopup', 'menu');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-label', 'Switch language (' + currentItem.label + ')');
    trigger.title = currentItem.label;
    trigger.innerHTML =
      '<svg class="fg-lang-ico" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="10"></circle>' +
      '<path d="M2 12h20"></path>' +
      '<path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>' +
      '</svg>' +
      '<span class="fg-lang-cur">' + currentItem.short + '</span>' +
      '<span class="fg-lang-caret" aria-hidden="true"></span>';

    var menu = document.createElement('div');
    menu.className = 'fg-lang-menu';
    menu.setAttribute('role', 'menu');
    menu.setAttribute('aria-label', 'Language options');
    menu.hidden = true;

    function setOpen(open) {
      menu.hidden = !open;
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) wrap.classList.add('open');
      else wrap.classList.remove('open');
    }

    LANGS.forEach(function (item) {
      var opt = document.createElement('button');
      opt.type = 'button';
      opt.className = 'fg-lang-opt';
      opt.setAttribute('role', 'menuitemradio');
      opt.setAttribute('data-lang', item.code);
      var isCurrent = item.code === loc.lang;
      opt.setAttribute('aria-checked', isCurrent ? 'true' : 'false');
      if (isCurrent) opt.setAttribute('aria-current', 'true');
      opt.innerHTML =
        '<span class="fg-lang-opt-label">' + item.label + '</span>' +
        '<span class="fg-lang-check" aria-hidden="true">' + (isCurrent ? '✓' : '') + '</span>';

      opt.addEventListener('click', function () {
        saveLang(item.code);
        setOpen(false);
        if (item.code === loc.lang) return;
        var nextUrl = buildTargetUrl(loc.lang, item.code, loc.filename, window.location.hash);
        window.location.href = nextUrl;
      });
      menu.appendChild(opt);
    });

    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(menu.hidden);
    });

    document.addEventListener('click', function (e) {
      if (!menu.hidden && !wrap.contains(e.target)) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) {
        setOpen(false);
        trigger.focus();
      }
    });

    wrap.appendChild(trigger);
    wrap.appendChild(menu);

    var navInner = document.querySelector('#evnav .ev-in');
    if (navInner) {
      navInner.appendChild(wrap);
    } else {
      var nav = document.getElementById('evnav');
      if (nav) {
        nav.appendChild(wrap);
      } else {
        wrap.classList.add('fg-lang-float');
        document.body.appendChild(wrap);
      }
    }
  }

  function init() {
    mountSwitcher();
    scanShadowRoots();
    window.addEventListener('hashchange', function () {
      setTimeout(scanShadowRoots, 0);
      setTimeout(scanShadowRoots, 120);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
