/* ==========================================================================
   FLASH GREEN SOLAR — Language Switcher (TH | EN | 中文), Shadow DOM CI Bridge,
   Google Sheets Mapping (22 Tabs) & Studio Contextual '?' Help System
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'fg_lang';
  var LANGS = [
    { code: 'th', short: 'TH', label: 'ภาษาไทย' },
    { code: 'en', short: 'EN', label: 'English' },
    { code: 'zh', short: '中文', label: '简体中文' }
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
    else {
      var htmlLang = normalizeLang(document.documentElement.getAttribute('lang'));
      if (htmlLang === 'en' && /\/en(\/|$)/i.test(pathname)) pathLang = 'en';
      else if (htmlLang === 'zh' && /\/zh(\/|$)/i.test(pathname)) pathLang = 'zh';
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
    } catch (_) {}
  }

  var loc = detectLocationInfo();

  try {
    var params = new URLSearchParams(window.location.search);
    var reqLang = normalizeLang(params.get('lang'));
    if (reqLang) {
      saveLang(reqLang);
      if (reqLang !== loc.lang) {
        window.location.replace(buildTargetUrl(loc.lang, reqLang, loc.filename, window.location.hash));
        return;
      }
    }
  } catch (_) {}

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

  function resolveBrandCssHref() {
    var link = document.querySelector('link[href*="fg-brand.css"]');
    if (link && link.href) return link.href;
    return loc.lang === 'th' ? 'assets/fg-brand.css?v=4' : '../assets/fg-brand.css?v=4';
  }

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

  function injectBrandCssIntoShadow(root) {
    if (!root || typeof root.querySelector !== 'function') return;
    var existing = root.querySelector('link[data-fg-brand-ci="1"]');
    if (!existing) {
      var link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = resolveBrandCssHref();
      link.setAttribute('data-fg-brand-ci', '1');
      root.appendChild(link);
    }
    rewriteSheetLinks(root);
    upgradeMultiRowTocs(root);
  }

  function scanShadowRoots() {
    var nodes = document.querySelectorAll('*');
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].shadowRoot) injectBrandCssIntoShadow(nodes[i].shadowRoot);
    }
  }

  // Expose Shadow DOM hook in case tab lazy-mount triggers after DOMContentLoaded
  if (typeof Element !== 'undefined' && Element.prototype.attachShadow) {
    var origAttach = Element.prototype.attachShadow;
    Element.prototype.attachShadow = function (opts) {
      var sr = origAttach.call(this, opts);
      if (opts && opts.mode === 'open') {
        setTimeout(function () { injectBrandCssIntoShadow(sr); }, 0);
      }
      return sr;
    };
  }

  // ==========================================================================
  // Studio Contextual '?' Help Dictionary (TH / EN / 中文)
  // ==========================================================================
  var I18N = {
    th: {
      guideBtn: 'คู่มือหน้านี้',
      guideKicker: 'FLASH GREEN · SOLAR DEALER ENGINE GUIDE',
      guideTitle: 'คู่มือการใช้งานหน้านี้',
      close: 'ปิด',
      whatLbl: 'คืออะไร',
      whenLbl: 'ใช้เมื่อไหร่',
      effectLbl: 'วิธีอ่าน / ผลลัพธ์',
      legendTitle: 'มาตรฐานสีสถานะข้อมูล (Data Provenance)',
      legOk: 'ยืนยันหลายแหล่ง (Verified / Official)',
      legEst: 'ตัวเลขจำลอง / ประมาณการ (Estimate)',
      legWarn: 'รอบริษัทยืนยัน (Pending Reply)',
      legErr: 'ยังไม่ยืนยัน / ต้องตรวจเพิ่ม (Unconfirmed)',
      howTitle: 'วิธีใช้งานเครื่องมือในหน้านี้',
      pageSummaryTitle: 'บทบาทของหน้านี้ในระบบ Solar Dealer Engine',
      pages: {
        'index.html': 'หน้าศูนย์กลางแผนโซลาร์เซลล์ Flash Green · รวม 9 โมดูล (Funnel, ปฏิทิน, ผู้ถือหุ้น, YouTube, เอเจนซี, TikTok, ดีลเลอร์ 225 ราย, แผนธุรกิจ, คู่มือขาย) พร้อมตัวจำลองลดหย่อนภาษี 50,000 บาท',
        'market-survey.html': 'งานวิจัยตลาดโซลาร์ภาคบ้าน/พาณิชย์ · อ้างอิงมาตรการภาษีสูงสุด 50,000 บาท ยอดลงทะเบียน และต้นทุนแอดต่อ Lead',
        'market-cost.html': 'โครงสร้างต้นทุนค่าติดตั้ง ราคา kW ตลาด และเปรียบเทียบส่วนต่างกำไรต่อหลัง',
        'deck.html': 'สไลด์นำเสนอ 15 หน้าสำหรับผู้บริหารและพันธมิตร Flash Green Solar',
        'calls.html': 'สคริปต์และแนวทางโทรคัดกรองดีลเลอร์ พร้อมปุ่มคัดลอกสคริปต์ 1 คลิก',
        'data-request.html': 'รายการขอข้อมูล 30+ ข้อแยกตามหมวดการเงิน สต็อก สเปก และเอกสารรับรองเพื่อล็อกความแม่นยำ',
        'default': 'รายงานเชิงลึกและฐานข้อมูล Flash Green Solar Dealer Engine (สลับภาษา TH / EN / 中文 ได้ที่มุมขวาบน)'
      },
      howTips: [
        'กดแท็บเมนูด้านบนเพื่อสลับมุมมอง Funnel, รายชื่อดีลเลอร์, YouTube/TikTok และตัวจำลองการเงินในหน้าเดียว',
        'คลิกปุ่ม TH | EN | 中文 มุมขวาบนเพื่อสลับภาษา โดยลิงก์ Google Sheets จะเปลี่ยนแท็บ 22 หน้าให้ตรงภาษาทันที',
        'คลิก (?) ท้ายหัวข้อหรือปุ่มเครื่องคำนวณเพื่ออ่านที่มาตัวเลข 3 บรรทัดก่อนตัดสินใจ'
      ],
      tips: {
        hero: {
          title: 'ตัวชี้วัดหลัก Flash Green Solar Engine',
          what: 'สรุปขอบเขตตลาด 225 ดีลเลอร์ ผลวิจัย 22 เรื่อง และเครื่องคำนวณสิทธิภาษี 50,000 บาท',
          when: 'ใช้ตรวจขนาดโอกาสตลาดก่อนเลือกเปิดแท็บย่อยหรืออ่านรายงานวิจัย',
          effect: 'เห็นภาพรวมทั้งหมดของระบบนิเวศโซลาร์ Flash Green ภายในไม่กี่วินาที'
        },
        cards: {
          title: 'คลังรายงานและฐานข้อมูลโซลาร์',
          what: 'ทางลัดเปิดงานวิจัยตลาด งบต้นทุน สไลด์บอร์ด 15 หน้า สคริปต์โทร และข้อมูลขอเพิ่ม',
          when: 'คลิกเปิดเฉพาะหัวข้อที่ต้องนำไปใช้ประชุมหรือตัดสินใจปฏิบัติการ',
          effect: 'เปิดรายงานในภาษาที่คุณเลือกใช้อยู่โดยคงเมนูหลักด้านบนไว้ครบ'
        },
        facts: {
          title: 'ข้อเท็จจริงสำคัญที่ล็อกแหล่งอ้างอิงแล้ว',
          what: 'ชุดตัวเลขตลาดและกติกาภาครัฐที่มีแหล่งอ้างอิงชัดเจน พร้อมข้อจำกัดเพดานราคา 140,000 บาท / 5 kW',
          when: 'ใช้ตรวจสอบก่อนเขียนแคมเปญโฆษณาหรือเสนอแพ็กเกจให้เจ้าของบ้าน',
          effect: 'ป้องกันการสื่อสารตัวเลขคลาดเคลื่อนจากเงื่อนไขลดหย่อนภาษีจริง'
        },
        section: {
          title: 'สรุปส่วนวิเคราะห์ข้อมูล',
          what: 'ตารางและบทสรุปแยกตามระดับความน่าเชื่อถือของแหล่งที่มา',
          when: 'ใช้ตรวจเปรียบเทียบสมมติฐานทางการเงินกับข้อมูลภาคสนามจริง',
          effect: 'ช่วยให้ทีมบริหารและฝ่ายขายอ้างอิงชุดตัวเลขเดียวกันทั้งองค์กร'
        }
      }
    },
    en: {
      guideBtn: 'Page Guide',
      guideKicker: 'FLASH GREEN · SOLAR DEALER ENGINE GUIDE',
      guideTitle: 'How to Read This Workspace',
      close: 'Close',
      whatLbl: 'What this is',
      whenLbl: 'When to use',
      effectLbl: 'How to read / output',
      legendTitle: 'Data Provenance Indicators',
      legOk: 'Multi-source verified / Official policy',
      legEst: 'Financial estimate / Modeled case',
      legWarn: 'Pending company confirmation',
      legErr: 'Unconfirmed / Needs audit',
      howTitle: 'Using Workspace Controls',
      pageSummaryTitle: 'Role in Flash Green Solar Engine',
      pages: {
        'index.html': 'Master hub integrating 9 live workspace views (Funnel, Calendar, Shareholders, YouTube, Agencies, TikTok, 225 Dealers, BizPlan, Playbook) and the 50k THB tax-deduction simulator.',
        'market-survey.html': 'Residential solar demand audit covering Thailand 50,000 THB tax deduction cap, registered households, and CPA benchmarks.',
        'market-cost.html': 'Installed system pricing per kW, BOM breakdown, and dealer contribution margin.',
        'deck.html': '15-slide executive board presentation for Flash Green Solar.',
        'calls.html': 'Dealer outbound qualification scripts with 1-click clipboard copy.',
        'data-request.html': 'Categorized onboarding checklist covering finance, inventory, specs, and certifications.',
        'default': 'Analytical report inside Flash Green Solar Dealer Engine. Switch TH / EN / 中文 anytime from the top bar.'
      },
      howTips: [
        'Use top navigation tabs to inspect Funnel, 225-dealer directory, YouTube/TikTok benchmarks, and Business Plan.',
        'Switching TH | EN | 中文 automatically updates all 22 Google Sheets tab links to your chosen language.',
        'Click any (?) trigger beside KPI headers or sections for a concise 3-part methodology note.'
      ],
      tips: {
        hero: {
          title: 'Flash Green Solar Core Telemetry',
          what: 'Headline scope: 225 installers, 22 market sheets, and the 50,000 THB residential tax incentive model.',
          when: 'Review before diving into specific Shadow DOM workspace modules.',
          effect: 'Aligns market demand and dealer capacity within one summary grid.'
        },
        cards: {
          title: 'Solar Strategy & Field Reports',
          what: 'Direct cards opening the market survey, cost study, 15-slide deck, call scripts, and checklist.',
          when: 'Pick the report needed by executive leadership, marketing ops, or dealer acquisition.',
          effect: 'Navigates cleanly in your active language.'
        },
        facts: {
          title: 'Verified Program Guardrails',
          what: 'Policy thresholds including 50,000 THB deduction cap and 140,000 THB / 5 kW system ceiling.',
          when: 'Cross-check before publishing consumer ad copy or quoting homeowner ROI.',
          effect: 'Keeps field quotes 100% compliant with official program caps.'
        },
        section: {
          title: 'Analytical Section & Sources',
          what: 'Verified market facts paired with status indicator dots.',
          when: 'Audit source confidence and inspect supporting sheets.',
          effect: 'Ensures management and sales reference identical benchmarks.'
        }
      }
    },
    zh: {
      guideBtn: '页面指南',
      guideKicker: 'FLASH GREEN · 光伏经销商引擎指南',
      guideTitle: '本页使用与数据指南',
      close: '关闭',
      whatLbl: '这是什么',
      whenLbl: '何时使用',
      effectLbl: '阅读方式与效果',
      legendTitle: '数据来源状态标识',
      legOk: '多方核实 / 官方政策来源',
      legEst: '财务模型测算 / 估算值',
      legWarn: '待公司补充确认',
      legErr: '尚未核实 / 需尽调',
      howTitle: '交互操作指南',
      pageSummaryTitle: '本页在 Flash Green 光伏业务计划中的定位',
      pages: {
        'index.html': 'Flash Green 光伏经销商引擎总控台：整合漏斗、执行日历、股权回报、YouTube/TikTok 达人库、225家安装商名录及 50,000 泰铢税收抵扣模拟器。',
        'market-survey.html': '泰国户用光伏市场调研：解析 50,000 泰铢税收减免政策上限、登记规模与获客成本。',
        'market-cost.html': '单千瓦装机成本、设备 BOM 结构与经销商毛利对比。',
        'deck.html': '15页高管及合伙人汇报演示文稿。',
        'calls.html': '经销商外呼筛选话术与一键复制工具。',
        'data-request.html': '按财务、库存、技术参数与认证分类的尽调数据清单。',
        'default': 'Flash Green 光伏经销商扩展计划专题报告（可随时在右上角切换 TH / EN / 中文）。'
      },
      howTips: [
        '点击顶部导航标签可实时切换漏斗、达人矩阵、225家门店名录与财务测算表。',
        '右上角 TH | EN | 中文 切换后，22个 Google Sheets 工作表链接会自动跳转到对应语言版本。',
        '点击任意 (?) 图标即可查看三段式指标口径说明。'
      ],
      tips: {
        hero: {
          title: 'Flash Green 光伏核心指标',
          what: '汇总 225 家安装商网络、22 项研究表格与 50,000 泰铢抵税模型的核心尺度。',
          when: '深入查阅分模块报告前快速把握整体格局。',
          effect: '数秒内了解市场体量、合规上限与渠道边界。'
        },
        cards: {
          title: '专题研究与执行手册',
          what: '直达市场调研、成本测算、15页高管PPT、外呼脚本与资料清单。',
          when: '按职能团队需求快速跳转对应文档。',
          effect: '保留当前语言偏好与完整顶部导航条。'
        },
        facts: {
          title: '已核实政策边界条件',
          what: '明确 50,000 泰铢个税减免及 140,000 泰铢 / 5 kW 上限约束。',
          when: '发布广告素材或向业主报价前核对红线。',
          effect: '避免对外宣传超标配置导致客户无法享受补贴。'
        },
        section: {
          title: '章节与数据源状态',
          what: '标明每个结论对应的实证或测算状态。',
          when: '用于团队评审、财务尽调与报价对齐。',
          effect: '确保管理层与一线销售口径完全一致。'
        }
      }
    }
  };

  function t(k) {
    return (I18N[loc.lang] || I18N.th)[k];
  }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  var popEl = null;
  var activeTrigger = null;
  var guideBackdrop = null;

  function ensurePopover() {
    if (popEl) return popEl;
    popEl = document.createElement('div');
    popEl.className = 'fg-help-pop';
    popEl.setAttribute('role', 'dialog');
    document.body.appendChild(popEl);

    document.addEventListener('click', function (e) {
      if (!popEl.classList.contains('open')) return;
      if (popEl.contains(e.target)) return;
      if (activeTrigger && activeTrigger.contains(e.target)) return;
      closePopover();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closePopover();
        closeGuideModal();
      }
    });
    window.addEventListener('resize', function () {
      if (popEl.classList.contains('open') && activeTrigger) positionPopover(activeTrigger);
    });
    return popEl;
  }

  function closePopover() {
    if (popEl) popEl.classList.remove('open');
    if (activeTrigger) {
      activeTrigger.setAttribute('aria-expanded', 'false');
      activeTrigger = null;
    }
  }

  function positionPopover(btn) {
    if (!popEl || !btn) return;
    var r = btn.getBoundingClientRect();
    var vw = document.documentElement.clientWidth || window.innerWidth;
    var vh = document.documentElement.clientHeight || window.innerHeight;
    popEl.style.visibility = 'hidden';
    popEl.classList.add('open');
    var pw = popEl.offsetWidth || 320;
    var ph = popEl.offsetHeight || 190;
    var left = Math.max(12, Math.min(vw - pw - 12, r.left + r.width / 2 - pw / 2));
    var top = r.bottom + 8;
    if (top + ph > vh - 12) top = Math.max(12, r.top - ph - 8);
    popEl.style.left = Math.round(left) + 'px';
    popEl.style.top = Math.round(top) + 'px';
    popEl.style.visibility = 'visible';
  }

  function openTip(btn, tipObj) {
    ensurePopover();
    if (activeTrigger === btn && popEl.classList.contains('open')) {
      closePopover();
      return;
    }
    if (activeTrigger) activeTrigger.setAttribute('aria-expanded', 'false');
    activeTrigger = btn;
    btn.setAttribute('aria-expanded', 'true');
    popEl.innerHTML =
      '<div class="fg-help-pop-hd">' +
        '<h4 class="fg-help-pop-title">' + escapeHtml(tipObj.title) + '</h4>' +
        '<button type="button" class="fg-help-pop-close" aria-label="' + t('close') + '">&times;</button>' +
      '</div>' +
      '<p class="fg-help-row"><strong>' + t('whatLbl') + '</strong>' + escapeHtml(tipObj.what) + '</p>' +
      '<p class="fg-help-row"><strong>' + t('whenLbl') + '</strong>' + escapeHtml(tipObj.when) + '</p>' +
      '<p class="fg-help-row"><strong>' + t('effectLbl') + '</strong>' + escapeHtml(tipObj.effect) + '</p>';
    popEl.querySelector('.fg-help-pop-close').addEventListener('click', closePopover);
    positionPopover(btn);
  }

  function attachHelpButton(targetEl, tipKey) {
    if (!targetEl || targetEl.querySelector('.fg-help-tip')) return;
    var tips = t('tips');
    var tipObj = tips[tipKey] || tips.section;
    var wrap = document.createElement('span');
    wrap.className = 'fg-help-wrap';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'fg-help-tip';
    btn.textContent = '?';
    btn.setAttribute('aria-label', tipObj.title);
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      openTip(btn, tipObj);
    });
    wrap.appendChild(btn);
    targetEl.appendChild(wrap);
  }

  function openGuideModal() {
    closePopover();
    if (!guideBackdrop) {
      guideBackdrop = document.createElement('div');
      guideBackdrop.className = 'fg-guide-backdrop';
      guideBackdrop.setAttribute('role', 'dialog');
      guideBackdrop.setAttribute('aria-modal', 'true');
      guideBackdrop.addEventListener('click', function (e) {
        if (e.target === guideBackdrop) closeGuideModal();
      });
      document.body.appendChild(guideBackdrop);
    }
    var pagesMap = t('pages');
    var summary = pagesMap[loc.filename] || pagesMap['default'];
    var howList = t('howTips');
    var liHtml = '';
    for (var i = 0; i < howList.length; i++) {
      liHtml += '<li>' + escapeHtml(howList[i]) + '</li>';
    }
    guideBackdrop.innerHTML =
      '<div class="fg-guide-modal">' +
        '<div class="fg-guide-top">' +
          '<div>' +
            '<div class="fg-guide-kicker">' + escapeHtml(t('guideKicker')) + '</div>' +
            '<h2>' + escapeHtml(t('guideTitle')) + '</h2>' +
          '</div>' +
          '<button type="button" class="fg-help-pop-close" id="fg-guide-close" aria-label="' + t('close') + '">&times;</button>' +
        '</div>' +
        '<div class="fg-guide-grid">' +
          '<div class="fg-guide-box"><h3>' + escapeHtml(t('pageSummaryTitle')) + '</h3><p>' + escapeHtml(summary) + '</p></div>' +
          '<div class="fg-guide-box"><h3>' + escapeHtml(t('howTitle')) + '</h3><ul style="margin:0;padding-left:18px;display:grid;gap:6px;">' + liHtml + '</ul></div>' +
        '</div>' +
        '<div class="fg-guide-legend">' +
          '<strong style="width:100%;font-size:12px;color:var(--ink);">' + escapeHtml(t('legendTitle')) + '</strong>' +
          '<span class="fg-guide-legend-item"><span class="fg-dot fg-dot--ok"></span>' + escapeHtml(t('legOk')) + '</span>' +
          '<span class="fg-guide-legend-item"><span class="fg-dot fg-dot--est"></span>' + escapeHtml(t('legEst')) + '</span>' +
          '<span class="fg-guide-legend-item"><span class="fg-dot fg-dot--warn"></span>' + escapeHtml(t('legWarn')) + '</span>' +
          '<span class="fg-guide-legend-item"><span class="fg-dot fg-dot--err"></span>' + escapeHtml(t('legErr')) + '</span>' +
        '</div>' +
      '</div>';
    guideBackdrop.classList.add('open');
    var cb = guideBackdrop.querySelector('#fg-guide-close');
    if (cb) cb.addEventListener('click', closeGuideModal);
    var gb = document.getElementById('fg-guide-btn');
    if (gb) gb.setAttribute('aria-expanded', 'true');
  }

  function closeGuideModal() {
    if (guideBackdrop) guideBackdrop.classList.remove('open');
    var gb = document.getElementById('fg-guide-btn');
    if (gb) gb.setAttribute('aria-expanded', 'false');
  }

  function mountNavControls() {
    var navIn = document.querySelector('#evnav .ux6-in, #evnav .ev-in');
    var vbar = document.querySelector('.vbar');
    var target = navIn || vbar || document.querySelector('#evnav') || document.body;

    var oldSw = document.querySelector('.fg-lang-sw');
    if (oldSw && oldSw.parentNode) oldSw.parentNode.removeChild(oldSw);

    var cluster = document.querySelector('.fg-nav-right');
    if (!cluster) {
      cluster = document.createElement('div');
      cluster.className = 'fg-nav-right';
      if (target === document.body) {
        cluster.style.cssText = 'position:fixed;top:12px;right:12px;z-index:1100;background:#0E1210;padding:4px;border-radius:6px;border:1px solid #27322C;';
      }
      target.appendChild(cluster);
    }

    if (!document.getElementById('fg-guide-btn')) {
      var gBtn = document.createElement('button');
      gBtn.type = 'button';
      gBtn.id = 'fg-guide-btn';
      gBtn.className = 'fg-guide-btn';
      gBtn.setAttribute('aria-haspopup', 'dialog');
      gBtn.setAttribute('aria-expanded', 'false');
      gBtn.innerHTML = '<span class="fg-q-ring" aria-hidden="true">?</span>' +
        '<span class="fg-guide-lbl">' + escapeHtml(t('guideBtn')) + '</span>';
      gBtn.addEventListener('click', openGuideModal);
      cluster.appendChild(gBtn);
    }

    var sw = document.createElement('div');
    sw.className = 'fg-lang-sw';
    sw.setAttribute('role', 'navigation');
    sw.setAttribute('aria-label', 'Language switcher');
    for (var i = 0; i < LANGS.length; i++) {
      (function (item) {
        var a = document.createElement('a');
        a.href = buildTargetUrl(loc.lang, item.code, loc.filename, window.location.hash);
        a.textContent = item.short;
        a.title = item.label;
        if (item.code === loc.lang) a.setAttribute('aria-current', 'page');
        a.addEventListener('click', function () { saveLang(item.code); });
        sw.appendChild(a);
      })(LANGS[i]);
    }
    cluster.appendChild(sw);
  }

  function mountHelpTips() {
    var ov = document.getElementById('ov-h') || document.querySelector('.hero h1');
    if (ov) attachHelpButton(ov, 'hero');
    var heads = document.querySelectorAll('.hub-sec h2, .facts-h, .sec-h, h2');
    var added = 0;
    for (var i = 0; i < heads.length && added < 4; i++) {
      var h = heads[i];
      if (h.closest && h.closest('.fg-guide-modal')) continue;
      var host = h.querySelector('h2, h3') || h;
      if (host.querySelector('.fg-help-tip')) continue;
      var cls = h.nextElementSibling ? h.nextElementSibling.className : '';
      var k = cls.indexOf('ev-cards') !== -1 ? 'cards' : (cls.indexOf('facts') !== -1 ? 'facts' : 'section');
      attachHelpButton(host, k);
      added++;
    }
  }

  function upgradeMultiRowTocs(scope) {
    if (!scope || typeof scope.querySelectorAll !== 'function') return;
    var tocLabels = {
      th: { title: 'สารบัญหัวข้อในหน้านี้', unit: 'หัวข้อ' },
      en: { title: 'Jump to section', unit: 'sections' },
      zh: { title: '页面章节目录', unit: '章节' }
    };
    var lbl = tocLabels[loc.lang] || tocLabels.th;
    var tocs = scope.querySelectorAll('nav.toc, ul.toc, nav.bp-toc, nav.cp-toc');
    for (var i = 0; i < tocs.length; i++) {
      var el = tocs[i];
      if (el.getAttribute('data-fg-toc-upgraded') === '1') continue;
      if (el.closest && el.closest('.fg-toc-dd')) continue;
      var links = el.querySelectorAll('a[href]');
      if (links.length < 6) continue;

      var dd = document.createElement('details');
      dd.className = 'fg-toc-dd';
      var sum = document.createElement('summary');
      var ariaLbl = el.getAttribute('aria-label') || lbl.title;
      sum.innerHTML =
        '<span>' + escapeHtml(ariaLbl) + '</span>' +
        '<span class="fg-toc-dd-meta">' + links.length + ' ' + escapeHtml(lbl.unit) +
        '<span class="fg-toc-dd-chev" aria-hidden="true"></span></span>';
      dd.appendChild(sum);

      var grid = document.createElement('div');
      grid.className = 'fg-toc-dd-grid';
      for (var j = 0; j < links.length; j++) {
        var cloned = links[j].cloneNode(true);
        cloned.addEventListener('click', (function (detailsEl) {
          return function () { detailsEl.removeAttribute('open'); };
        })(dd));
        grid.appendChild(cloned);
      }
      dd.appendChild(grid);

      el.setAttribute('data-fg-toc-upgraded', '1');
      if (el.parentNode) {
        el.parentNode.replaceChild(dd, el);
      }
    }
  }

  function init() {
    mountNavControls();
    rewriteSheetLinks(document);
    upgradeMultiRowTocs(document);
    scanShadowRoots();
    mountHelpTips();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
