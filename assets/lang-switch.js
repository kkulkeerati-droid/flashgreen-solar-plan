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
      rewriteSheetLinks(root);
      return;
    }
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = BRAND_CSS_HREF;
    link.setAttribute('data-fg-brand-ci', '1');
    root.appendChild(link);
    rewriteSheetLinks(root);
    initMotion(root);
  }

  // --------------------------------------------------------------------------
  // Multilingual Google Sheets Link Rewriter (TH -> EN / ZH with exact #gid)
  // --------------------------------------------------------------------------
  var TH_SURVEY_ID = '1AFdCeGYUZTVGbf5gAJxl4lHSAZ2rCnIA2L-f3onJujg';
  var TH_DEALERS_ID = '1-m5dvA6dCtY_Tz3vXRdnkHvPlgvylCq_NZ9Lgdv-G10';

  var SHEET_IDS = {
    survey: {
      en: '1JGpdBlFKJtpYLkKZAy8kkNzCuKqvocu19HqsYuPp9TQ',
      zh: '1XFbS8-o45Z6vCTg7vVgGJfOLcROn8Ohq5eoGrGpjo_E'
    },
    dealers: {
      en: '1D4DCZn_sBgrq-96-Kh4VuN7lwFLrjyaFtydlY3oMv60',
      zh: '1LJGpXRmmNCEBTuWzwZjbg6ci6CPlha5Z2cDRDoNSBeA'
    }
  };

  var SURVEY_GIDS = {
    en: {
      '766482968': '1019087010',
      '5578068': '2012866101',
      '168633547': '546117944',
      '1623320800': '273595179',
      '1930278937': '1865093343',
      '1317197810': '1508466843',
      '1624136348': '809986778',
      '219592638': '1451117322',
      '402683831': '1702461609',
      '1013341294': '1336748665',
      '1075178435': '1151054788',
      '118483278': '1270433495',
      '1152342656': '383148679',
      '1640139506': '140867130',
      '1464059802': '2082858727',
      '448474723': '1452437793',
      '1412304489': '845182291',
      '1152474811': '2159440',
      '104624306': '871651194',
      '1443631950': '939896602',
      '1730680440': '862231884',
      '782817456': '554942850'
    },
    zh: {
      '766482968': '223904598',
      '5578068': '2102064834',
      '168633547': '420336226',
      '1623320800': '1496657727',
      '1930278937': '1227749051',
      '1317197810': '619390140',
      '1624136348': '425719295',
      '219592638': '1888820697',
      '402683831': '1084254085',
      '1013341294': '488421867',
      '1075178435': '1409760686',
      '118483278': '216963192',
      '1152342656': '277094964',
      '1640139506': '1838703592',
      '1464059802': '1323560717',
      '448474723': '1887558684',
      '1412304489': '869297889',
      '1152474811': '1611601274',
      '104624306': '1059335307',
      '1443631950': '1390660800',
      '1730680440': '494845558',
      '782817456': '207832159'
    }
  };

  function rewriteSheetUrl(href, lang) {
    if (!href || (lang !== 'en' && lang !== 'zh')) return href;
    if (href.indexOf(TH_SURVEY_ID) !== -1) {
      var next = href.replace(TH_SURVEY_ID, SHEET_IDS.survey[lang]);
      var gidMap = SURVEY_GIDS[lang];
      next = next.replace(/([#?&]gid=)(\d+)/g, function (_, prefix, gid) {
        return prefix + (gidMap[gid] || gid);
      });
      return next;
    }
    if (href.indexOf(TH_DEALERS_ID) !== -1) {
      return href.replace(TH_DEALERS_ID, SHEET_IDS.dealers[lang]);
    }
    return href;
  }

  function rewriteSheetLinks(scope) {
    if (loc.lang !== 'en' && loc.lang !== 'zh') return;
    if (!scope || typeof scope.querySelectorAll !== 'function') return;
    var links = scope.querySelectorAll('a[href*="docs.google.com/spreadsheets/d/"]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      var orig = a.getAttribute('href');
      var updated = rewriteSheetUrl(orig, loc.lang);
      if (updated !== orig) {
        a.setAttribute('href', updated);
        a.setAttribute('data-fg-sheet-lang', loc.lang);
      }
    }
  }

  // --------------------------------------------------------------------------
  // Studio-Grade Scroll-Triggered Motion (Bars, KPI Count-Up, Card Reveals)
  // --------------------------------------------------------------------------
  var NUM_RE = /^([≥≤~+\-−฿$€¥]?\s*(?:THB\s*)?)(\d{1,3}(?:,\d{3})*(?:\.\d+)?|\d+(?:\.\d+)?)(\s*(?:%|GW|MW|kW|kWh|M|K|B|×|x|\+|฿|THB|บาท|วัน|เดือน|ปี|ราย|รุ่น|ช่อง|หน้า|แท็บ|家|天|个月|月|年|款|页)?)$/;

  function parseAnimatableNumber(text) {
    if (!text) return null;
    var trimmed = text.trim();
    if (!trimmed || trimmed.length > 24) return null;
    var m = NUM_RE.exec(trimmed);
    if (!m) return null;
    var prefix = m[1] || '';
    var numStr = m[2];
    var suffix = m[3] || '';
    var hasComma = numStr.indexOf(',') !== -1;
    var dotIdx = numStr.indexOf('.');
    var decimals = dotIdx !== -1 ? numStr.length - dotIdx - 1 : 0;
    var val = parseFloat(numStr.replace(/,/g, ''));
    if (!isFinite(val) || val === 0) return null;
    // Skip bare calendar years (CE 2020-2035 or BE 2560-2575) with no currency/unit/comma
    if (!hasComma && !prefix.trim() && !suffix.trim() && decimals === 0) {
      if ((val >= 2020 && val <= 2035) || (val >= 2560 && val <= 2575)) return null;
    }
    var leadSpace = text.slice(0, text.indexOf(trimmed));
    var trailSpace = text.slice(text.indexOf(trimmed) + trimmed.length);
    return {
      orig: text,
      prefix: leadSpace + prefix,
      suffix: suffix + trailSpace,
      val: val,
      hasComma: hasComma,
      decimals: decimals
    };
  }

  function formatNumber(val, decimals, hasComma) {
    if (hasComma) {
      return val.toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      });
    }
    return decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
  }

  function runCountUp(node, spec) {
    var start = null;
    var duration = 740;
    function step(ts) {
      if (start === null) start = ts;
      var t = Math.min(1, (ts - start) / duration);
      if (t >= 1) {
        node.nodeValue = spec.orig;
        return;
      }
      var eased = 1 - Math.pow(1 - t, 3);
      node.nodeValue = spec.prefix + formatNumber(spec.val * eased, spec.decimals, spec.hasComma) + spec.suffix;
      window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }

  function bindBarRowSpotlight(scope) {
    var lists = scope.querySelectorAll('.v-bars');
    for (var i = 0; i < lists.length; i++) {
      var list = lists[i];
      if (list.getAttribute('data-fg-pin-bound') === '1') continue;
      list.setAttribute('data-fg-pin-bound', '1');
      list.addEventListener('click', function (e) {
        var li = e.target && e.target.closest ? e.target.closest('li') : null;
        if (!li || !this.contains(li)) return;
        var wasPinned = li.classList.contains('fg-pinned');
        var siblings = this.querySelectorAll('li.fg-pinned');
        for (var j = 0; j < siblings.length; j++) {
          siblings[j].classList.remove('fg-pinned');
        }
        if (!wasPinned) li.classList.add('fg-pinned');
      });
    }
  }

  function initMotion(scope) {
    if (!scope || typeof scope.querySelectorAll !== 'function') return;
    bindBarRowSpotlight(scope);

    var reduced = false;
    try {
      reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (_) {
      reduced = false;
    }
    if (reduced || typeof window.IntersectionObserver !== 'function') return;

    var vh = window.innerHeight || 800;

    // 1. Horizontal bar & progress fills
    var bars = scope.querySelectorAll('.v-bar, .v-dbar, .bp-fn-fill, .bp-cmp-fill, .bar > i');
    var barObs = new IntersectionObserver(function (entries, obs) {
      for (var i = 0; i < entries.length; i++) {
        if (!entries[i].isIntersecting) continue;
        var el = entries[i].target;
        el.classList.add('fg-in');
        obs.unobserve(el);
      }
    }, { threshold: 0.05, rootMargin: '0px 0px -16px 0px' });

    for (var b = 0; b < bars.length; b++) {
      var bar = bars[b];
      if (bar.getAttribute('data-fg-bar') === '1') continue;
      bar.setAttribute('data-fg-bar', '1');
      var parentList = bar.closest('ul, .bp-fn, .bp-cmp, .card, section');
      var idx = 0;
      if (parentList) {
        var c = parseInt(parentList.getAttribute('data-fg-bc') || '0', 10);
        idx = Math.min(c, 10);
        parentList.setAttribute('data-fg-bc', String(c + 1));
      }
      bar.style.setProperty('--fg-i', String(idx));
      bar.classList.add('fg-bar-ready');
      var br = bar.getBoundingClientRect();
      if (br.top < vh && br.bottom > 0 && br.width > 0) {
        (function (target) {
          window.requestAnimationFrame(function () {
            window.requestAnimationFrame(function () {
              target.classList.add('fg-in');
            });
          });
        })(bar);
      } else {
        barObs.observe(bar);
      }
    }

    // 2. Smooth KPI & chart-value count-up
    var numEls = scope.querySelectorAll(
      '.stats .st > b, .ev-stats .ev-st > b, .cstats > div > b, .bp-kpi-n, .kpi > b, .kpi > strong, .v-kpi > b, .v-kpi > strong, .v-bars .v-val.n'
    );
    var numObs = new IntersectionObserver(function (entries, obs) {
      for (var i = 0; i < entries.length; i++) {
        if (!entries[i].isIntersecting) continue;
        var el = entries[i].target;
        obs.unobserve(el);
        var spec = el._fgNumSpec;
        var textNode = el._fgNumNode;
        if (spec && textNode) {
          runCountUp(textNode, spec);
        }
      }
    }, { threshold: 0.12 });

    for (var n = 0; n < numEls.length; n++) {
      var ne = numEls[n];
      if (ne.getAttribute('data-fg-num') === '1') continue;
      var first = ne.firstChild;
      if (!first || first.nodeType !== 3) continue;
      var parsed = parseAnimatableNumber(first.nodeValue);
      if (!parsed) continue;
      ne.setAttribute('data-fg-num', '1');
      ne._fgNumSpec = parsed;
      ne._fgNumNode = first;
      var nr = ne.getBoundingClientRect();
      if (nr.top < vh && nr.bottom > 0 && nr.width > 0) {
        runCountUp(first, parsed);
      } else {
        numObs.observe(ne);
      }
    }

    // 3. Staggered fade-up reveal for below-the-fold cards (never hides above-the-fold)
    var cards = scope.querySelectorAll('.v-card, .ev-card, .bp-kpi, .kpi');
    var revObs = new IntersectionObserver(function (entries, obs) {
      for (var i = 0; i < entries.length; i++) {
        if (!entries[i].isIntersecting) continue;
        var el = entries[i].target;
        el.classList.add('fg-in');
        obs.unobserve(el);
      }
    }, { threshold: 0.06, rootMargin: '0px 0px -20px 0px' });

    var hiddenCards = [];
    for (var k = 0; k < cards.length; k++) {
      var card = cards[k];
      if (card.getAttribute('data-fg-rev') === '1') continue;
      card.setAttribute('data-fg-rev', '1');
      var cr = card.getBoundingClientRect();
      if (cr.top <= vh * 0.92 || cr.height === 0) continue;
      card.style.setProperty('--fg-i', String(k % 5));
      card.classList.add('fg-rev-ready');
      revObs.observe(card);
      hiddenCards.push(card);
    }

    // Safety net: ensure no card ever remains invisible if scroll container is non-standard
    if (hiddenCards.length > 0) {
      setTimeout(function () {
        for (var s = 0; s < hiddenCards.length; s++) {
          var rect = hiddenCards[s].getBoundingClientRect();
          if (rect.top < (window.innerHeight || 800) + 80) {
            hiddenCards[s].classList.add('fg-in');
          }
        }
      }, 1500);
    }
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
    rewriteSheetLinks(document);
    initMotion(document);
    window.addEventListener('hashchange', function () {
      setTimeout(function () {
        scanShadowRoots();
        rewriteSheetLinks(document);
        initMotion(document);
      }, 20);
      setTimeout(function () {
        scanShadowRoots();
        rewriteSheetLinks(document);
        initMotion(document);
      }, 160);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
