SkyExp.define({
  id: 'sky-exp',
  api: 1,
  version: '1.2.0',
  build: 24,
  cfgUrl: 'exp-config.json',
  cfgRemote: 'https://skyheight.pages.dev/exp-config.json',
  date: '2026-12-10',

  css: `
html[data-fx="frost"] .ibtn,html[data-fx="frost"] .top-avatar,html[data-fx="liquid"] .ibtn,html[data-fx="liquid"] .top-avatar{
  background:color-mix(in srgb, var(--surface) 46%, transparent);
  -webkit-backdrop-filter:blur(12px) saturate(2) brightness(1.08);backdrop-filter:blur(12px) saturate(2) brightness(1.08);
  background-image:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,.03) 70%);
  box-shadow:0 6px 18px rgba(0,0,0,.18),inset 0 1px 1px rgba(255,255,255,.14)}
html[data-fx="liquid"] .ibtn,html[data-fx="liquid"] .top-avatar{background-color:transparent;
  background-image:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,.03) 70%)}
html[data-fx="liquid"] .ibtn,html[data-fx="liquid"] .top-avatar{background-color:color-mix(in srgb, var(--surface) 28%, transparent)}
html[data-fx="liquid"].fx-lens .ibtn,html[data-fx="liquid"].fx-lens .top-avatar{
  -webkit-backdrop-filter:var(--lens) blur(1.5px) saturate(1.8);backdrop-filter:var(--lens) blur(1.5px) saturate(1.8)}
html[data-fx="liquid"] :is(.ibtn,.top-avatar){
  background-color:color-mix(in srgb,var(--surface) 9%,transparent);
  background-image:linear-gradient(180deg,rgba(255,255,255,.10),rgba(255,255,255,.015) 65%);
  -webkit-backdrop-filter:blur(2px) saturate(1.5);backdrop-filter:blur(2px) saturate(1.5);
  box-shadow:0 4px 14px rgba(0,0,0,.10),inset 0 0 0 1px rgba(255,255,255,.065),inset 1px 1.5px 3px rgba(255,255,255,.3),inset -1px -1.5px 3px rgba(255,255,255,.11),inset 0 0 14px rgba(255,255,255,.05)}
html[data-fx="liquid"].fx-lens :is(.ibtn,.top-avatar){
  -webkit-backdrop-filter:var(--lens) blur(.4px) saturate(1.45) brightness(1.05);backdrop-filter:var(--lens) blur(.4px) saturate(1.45) brightness(1.05)}
html[data-fabvis="liquid"] .fab{background:transparent!important;color:#fff;
  background-image:linear-gradient(180deg,rgba(255,255,255,.10),rgba(255,255,255,.015) 65%)!important;
  -webkit-backdrop-filter:blur(2px) saturate(1.5);backdrop-filter:blur(2px) saturate(1.5);
  box-shadow:0 4px 14px rgba(0,0,0,.10),inset 0 0 0 1px rgba(255,255,255,.065),inset 1px 1.5px 3px rgba(255,255,255,.3),inset -1px -1.5px 3px rgba(255,255,255,.11),inset 0 0 14px rgba(255,255,255,.05)!important}
html[data-fabvis="liquid"][data-theme="light"] .fab{color:#000}
html[data-fabvis="liquid"] .fab.fab-lens{-webkit-backdrop-filter:var(--lens) blur(.4px) saturate(1.45) brightness(1.05);backdrop-filter:var(--lens) blur(.4px) saturate(1.45) brightness(1.05)}
html[data-fx="liquid"]:not([data-btnvis="aura"]):not(#x) :is(.ibtn,.top-avatar)::before,html[data-fabvis="liquid"]:not([data-btnvis="aura"]):not(#x) .fab::before{content:none}
html[data-fabvis="liquid"]:not(#x) .fab,html[data-fx="liquid"]:not(#x) :is(.ibtn,.top-avatar){isolation:isolate}
html[data-btnvis="aura"] :is(.ibtn,.top-avatar,.avatar-btn,.btn,.dev-btn,.fab,.seg,.profile-card,.more-card){isolation:isolate}
html[data-btnvis="aura"] :is(.btn,.dev-btn,.avatar-btn,.profile-card,.more-card){position:relative}
html[data-btnvis="aura"]:not(#x) :is(.ibtn,.top-avatar,.avatar-btn,.btn,.dev-btn,.fab,.seg,.profile-card,.more-card){
  box-shadow:0 9px 14px -7px rgba(255,255,255,.13),0 20px 26px -12px rgba(255,255,255,.065)!important}
html[data-btnvis="aura"] :is(.ibtn,.top-avatar,.avatar-btn,.btn,.dev-btn,.fab,.seg,.profile-card,.more-card)::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:-1;
  background:linear-gradient(180deg,rgba(255,255,255,0) 0,rgba(255,255,255,0) 55%,rgba(255,255,255,.05) 100%);
  box-shadow:inset 0 1px 1px rgba(255,255,255,.2),inset 0 -1px 1px rgba(255,255,255,.34),inset 0 -10px 14px -9px rgba(255,255,255,.1)}
html[data-btnvis="aura"] :is(.top-avatar,.avatar-btn)::before{z-index:2}
html[data-btnvis="aura"][data-theme="light"]:not(#x) :is(.ibtn,.top-avatar,.avatar-btn,.btn,.dev-btn,.fab,.seg,.profile-card,.more-card){
  box-shadow:0 9px 14px -7px rgba(0,0,0,.12),0 20px 26px -12px rgba(0,0,0,.07)!important}
html[data-btnvis="aura"][data-theme="light"] :is(.ibtn,.top-avatar,.avatar-btn,.btn,.dev-btn,.fab,.seg,.profile-card,.more-card)::before{
  background:linear-gradient(180deg,rgba(255,255,255,.25),rgba(255,255,255,0) 45%,rgba(0,0,0,.02));
  box-shadow:inset 0 1px 1px rgba(255,255,255,.9),inset 0 -1px 1px rgba(0,0,0,.09)}
html[data-ctrl="pill"] :is(.ibtn,.top-avatar,.fab,.btn,.dev-btn,.seg,.seg button,.seg-thumb,.avatar-btn){border-radius:999px!important}
html[data-ctrl="pill"] .profile-card{border-radius:999px!important;padding-right:24px}
html[data-ctrl="pill"] .more-card{border-radius:28px!important}
#fx-defs{position:absolute;width:0;height:0;overflow:hidden;pointer-events:none}
html[data-btnfx="on"] :is(.ibtn,.top-avatar,.avatar-btn,.btn,.dev-btn,.fab,.social-links a){isolation:isolate;-webkit-tap-highlight-color:transparent}
html[data-btnfx="on"] :is(.btn,.dev-btn,.avatar-btn),html[data-btnvis="glow"] :is(.btn,.dev-btn,.avatar-btn,.profile-card,.more-card){position:relative}
html[data-btnvis="glow"] :is(.ibtn,.top-avatar,.avatar-btn,.btn,.dev-btn,.fab,.seg,.profile-card,.more-card){isolation:isolate}
html[data-btnvis="glow"] :is(.ibtn,.top-avatar,.avatar-btn,.btn,.dev-btn,.fab,.seg,.profile-card,.more-card)::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:-1;
  background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,0) 45%,rgba(255,255,255,.025));
  box-shadow:inset 0 1px 1px rgba(255,255,255,.3),inset 0 -1px 1px rgba(255,255,255,.1),inset 0 0 0 1px rgba(255,255,255,.06),inset 0 0 10px rgba(255,255,255,.06)}
html[data-btnvis="glow"][data-theme="light"] :is(.ibtn,.top-avatar,.avatar-btn,.btn,.dev-btn,.fab,.seg,.profile-card,.more-card)::before{
  background:linear-gradient(180deg,rgba(255,255,255,.3),rgba(255,255,255,0) 45%,rgba(0,0,0,.02));
  box-shadow:inset 0 1px 1px rgba(255,255,255,.8),inset 0 -1px 1px rgba(0,0,0,.07),inset 0 0 0 1px rgba(0,0,0,.035),inset 0 0 8px rgba(255,255,255,.35)}
html[data-btnvis="glow"] :is(.top-avatar,.avatar-btn)::before{z-index:2}
html[data-btnfx="on"] .social-links a{position:relative;padding:12px;margin:-12px;border-radius:50%}
html[data-btnfx="on"] .seg{touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
html[data-btnfx="on"] :is(.ibtn,.top-avatar,.avatar-btn,.btn,.dev-btn,.fab,.social-links a){touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-user-drag:none}
html[data-btnfx="on"] .fxb-on{transition:none!important;will-change:transform}
.fxb-glow{position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;z-index:-1;
  background:radial-gradient(circle var(--lr,70px) at var(--lx,50%) var(--ly,50%),rgba(255,255,255,.62),rgba(255,255,255,.2) 45%,rgba(255,255,255,0) 100%),
    radial-gradient(circle calc(var(--lr,70px)*1.7) at var(--lx,50%) var(--ly,50%),color-mix(in srgb,var(--primary) 28%,transparent),transparent 100%);
  box-shadow:inset 0 1px 1px rgba(255,255,255,.6),inset 0 -1px 1px rgba(255,255,255,.2),inset 0 0 14px rgba(255,255,255,.22)}
.ibtn>.fxb-glow{position:absolute;z-index:-1}
.top-avatar>.fxb-glow,.avatar-btn>.fxb-glow{z-index:2}
.seg>.fxb-glow{z-index:0}
.exp-ver{margin:22px 0 4px;text-align:center;font-size:12px;color:var(--on-surface-variant);opacity:.7;letter-spacing:.3px}

#snow-canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:130;opacity:0;transition:opacity .9s ease}
html[data-weather="snow"] #snow-canvas{opacity:1}
#snow-pile{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:19;opacity:0;transition:opacity .9s ease}
#rain-canvas,#rain-drop{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;opacity:0;transition:opacity .9s ease}
#rain-canvas{z-index:130}
#rain-drop{z-index:19}
html[data-weather="snow"] #snow-pile{opacity:1}
html[data-theme="light"][data-weather="snow"] #snow-pile{opacity:.92}
html[data-weather="snow"] body::after{content:"";position:fixed;inset:0;pointer-events:none;z-index:129;background:radial-gradient(120% 62% at 50% -8%,rgba(168,200,246,.15),rgba(168,200,246,0) 62%)}
html[data-weather="snow"] :is(.zone,.hero,.cell,.more,.hrow,.profile-card,.more-card){box-shadow:inset 0 1px 0 rgba(255,255,255,.34),0 1px 2px rgba(210,230,255,.14)}
html[data-theme="light"][data-weather="snow"] :is(.zone,.hero,.cell,.more,.hrow,.profile-card,.more-card){box-shadow:inset 0 1px 0 rgba(255,255,255,.7),0 1px 2px rgba(200,220,245,.2)}
html[data-theme="dark"][data-weather="snow"] :is(.zone,.hero,.cell,.more,.hrow,.profile-card,.more-card){box-shadow:inset 0 1px 0 rgba(200,220,255,.28)}
html[data-weather="rain"] #rain-canvas,html[data-weather="rain"] #rain-drop{opacity:1}
html[data-theme="light"][data-weather="rain"] #rain-drop{opacity:.9}
html[data-weather="rain"] body::after{content:"";position:fixed;inset:0;pointer-events:none;z-index:129;background:radial-gradient(120% 62% at 50% -8%,rgba(140,180,215,.13),rgba(140,180,215,0) 62%)}
html[data-weather="rain"] :is(.zone,.hero,.cell,.more,.hrow,.profile-card,.more-card){box-shadow:inset 0 1px 0 rgba(190,220,245,.3),0 1px 2px rgba(180,210,240,.12)}
`,

  strings: {
    zh: {
      secWeather: '天气效果', weatherOff: '关闭', weatherSnow: '飘雪', weatherRain: '雨天',
      secUiFx: '界面效果', secCtrl: '控件效果', secBtnFx: '按钮动效',
      btnFxOff: '关闭', btnFxOn: '流光视效', secBtnVis: '按钮视效', btnVisOff: '关闭', btnVisOn: '浮光视效', btnVisAura: '辉光视效', secFabVis: '重测视钮', fabVisOff: '关闭', fabVisOn: '适配液态',
      fxFlat: '扁平风格', fxLiquid: '液态玻璃', fxFrost: '磨砂玻璃',
      ctrlRound: '圆角UI控件', ctrlPill: '胶囊UI控件',
      expModVer: '实验性功能模块 v{v}',
      L_fxSet: '界面效果 → {v}', L_ctrlSet: '控件效果 → {v}', L_btnFxSet: '按钮动效 → {v}', L_btnVisSet: '按钮视效 → {v}', L_fabVisSet: '重测视钮 → {v}',
      L_fxLens: '液态玻璃：{n} 个控件滤镜已生成',
      L_fxNoLens: '当前环境不支持折射滤镜，已降级为磨砂'
    },
    en: {
      secWeather: 'Weather', weatherOff: 'Off', weatherSnow: 'Snowfall', weatherRain: 'Rainy',
      secUiFx: 'UI effect', secCtrl: 'Control style', secBtnFx: 'Button effects',
      btnFxOff: 'Off', btnFxOn: 'Morphlight', secBtnVis: 'Button look', btnVisOff: 'Off', btnVisOn: 'Glass rim', btnVisAura: 'Aura', secFabVis: 'Re-measure button', fabVisOff: 'Off', fabVisOn: 'Liquid adapt',
      fxFlat: 'Flat', fxLiquid: 'Liquid glass', fxFrost: 'Frosted glass',
      ctrlRound: 'Rounded controls', ctrlPill: 'Pill controls',
      expModVer: 'Experimental module v{v}',
      L_fxSet: 'UI effect → {v}', L_ctrlSet: 'Control style → {v}', L_btnFxSet: 'Button effects → {v}', L_btnVisSet: 'Button look → {v}', L_fabVisSet: 'Re-measure button → {v}',
      L_fxLens: 'Liquid glass: {n} control filters built',
      L_fxNoLens: 'Refraction filter unsupported here, fell back to frosted'
    }
  },

  init: function (host) {
    var M = this;
    var $ = host.$;
    var K_FX = 'sky-height-fx', K_CTRL = 'sky-height-ctrl', K_BTN = 'sky-height-btnfx', K_VIS = 'sky-height-btnvis', K_FAB = 'sky-height-fabvis';
    var K_WEATHER = 'sky-height-weather';
    var K_PUSH = 'sky-height-exp-push', K_PREV = 'sky-height-exp-prev', K_PICK = 'sky-height-exp-pick';
    function expPushInfo() {
      var raw = host.lsGet(K_PUSH);
      if (!raw) return null;
      try { var o = JSON.parse(raw); if (o && typeof o.t === 'number') return o; } catch (_) {}
      return null;
    }
    function expExpireCheck() {
      var p = expPushInfo();
      if (!p) return;
      var due = 0;
      if (typeof p.u === 'number' && p.u > 0) due = p.u;
      else if (typeof p.d === 'number' && p.d > 0) due = p.t + p.d * 86400000;
      if (!due || Date.now() <= due) return;
      var picked = host.lsGet(K_PICK) || '';
      if (picked !== p.v) {
        var prev = host.lsGet(K_PREV);
        if (prev === 'snow' || prev === 'rain' || prev === 'off') {
          weatherPref = prev;
          host.lsSet(K_WEATHER, prev);
        }
      }
      host.lsSet(K_PUSH, '');
      host.lsSet(K_PICK, '');
    }
    var fxPref = 'flat', ctrlPref = 'round', btnPref = 'off', visPref = 'off', fabPref = 'off', weatherPref = 'off';
    var FX_TARGETS = ['btn-top-avatar', 'btn-help', 'btn-history', 'btn-settings'];
    var NS = 'http://www.w3.org/2000/svg';
    var lensOK = !!(window.chrome || /Chrom(e|ium)\//.test(navigator.userAgent)) && !/Firefox\//.test(navigator.userAgent);
    var lensCount = 0, lensRO = null, lensTimer = 0;

    var lf = host.lsGet(K_FX), lc = host.lsGet(K_CTRL);
    if (lf === 'liquid' || lf === 'frost') fxPref = lf;
    if (lc === 'pill') ctrlPref = 'pill';
    if (host.lsGet(K_BTN) === 'on') btnPref = 'on';
    var lv = host.lsGet(K_VIS); if (lv === 'glow' || lv === 'aura') visPref = lv;
    if (host.lsGet(K_FAB) === 'liquid') fabPref = 'liquid';
    expExpireCheck();
    var lw = host.lsGet(K_WEATHER);
    if (lw === 'snow' || lw === 'rain') weatherPref = lw;

    function fxDefs() {
      var d = $('fx-defs');
      if (!d) {
        d = document.createElementNS(NS, 'svg');
        d.setAttribute('id', 'fx-defs'); d.setAttribute('aria-hidden', 'true');
        d.appendChild(document.createElementNS(NS, 'defs'));
        document.body.appendChild(d);
      }
      return d.firstChild;
    }

    function lensMap(w, h, r) {
      var sc = Math.min(2, window.devicePixelRatio || 1), cw = Math.max(1, Math.round(w * sc)), ch = Math.max(1, Math.round(h * sc));
      var cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
      var cx = cv.getContext('2d'), im = cx.createImageData(cw, ch), dp = Math.min(26, Math.min(w, h) / 2);
      for (var y = 0; y < ch; y++) for (var x = 0; x < cw; x++) {
        var px = (x + .5) / sc - w / 2, py = (y + .5) / sc - h / 2;
        var qx = Math.abs(px) - (w / 2 - r), qy = Math.abs(py) - (h / 2 - r);
        var ox = Math.max(qx, 0), oy = Math.max(qy, 0), len = Math.sqrt(ox * ox + oy * oy);
        var dist = -(len + Math.min(Math.max(qx, qy), 0) - r);
        var nx = 0, ny = 0;
        if (qx > 0 && qy > 0) { nx = qx / len * (px < 0 ? -1 : 1); ny = qy / len * (py < 0 ? -1 : 1); }
        else if (qx > qy) nx = px < 0 ? -1 : 1; else ny = py < 0 ? -1 : 1;
        var st = dist >= dp ? 0 : Math.pow(1 - Math.max(dist, 0) / dp, 2);
        var i = (y * cw + x) * 4;
        im.data[i] = 128 - nx * st * 127; im.data[i + 1] = 128 - ny * st * 127; im.data[i + 2] = 128; im.data[i + 3] = 255;
      }
      cx.putImageData(im, 0, 0);
      return cv.toDataURL('image/png');
    }

    function buildLens() {
      var defs = fxDefs(), root = host.docEl, n = 0;
      while (defs.firstChild) defs.removeChild(defs.firstChild);
      var ids = (fxPref === 'liquid' ? FX_TARGETS : []).concat(fabPref === 'liquid' ? ['fab-reset'] : []);
      var fabEl = $('fab-reset'); if (fabEl) fabEl.classList.remove('fab-lens');
      if (!ids.length || !lensOK) { root.classList.remove('fx-lens'); return; }
      ids.forEach(function (id) {
        var el = $(id); if (!el) return;
        var w = el.offsetWidth, h = el.offsetHeight;
        if (!w || !h) { el.style.removeProperty('--lens'); return; }
        var r = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
        r = Math.min(r, w / 2, h / 2);
        var f = document.createElementNS(NS, 'filter');
        f.setAttribute('id', 'lens-' + id); f.setAttribute('x', '0'); f.setAttribute('y', '0');
        f.setAttribute('width', w); f.setAttribute('height', h);
        f.setAttribute('filterUnits', 'userSpaceOnUse'); f.setAttribute('primitiveUnits', 'userSpaceOnUse');
        f.setAttribute('color-interpolation-filters', 'sRGB');
        var fi = document.createElementNS(NS, 'feImage');
        fi.setAttribute('x', '0'); fi.setAttribute('y', '0'); fi.setAttribute('width', w); fi.setAttribute('height', h);
        fi.setAttribute('preserveAspectRatio', 'none'); fi.setAttribute('result', 'map');
        var url = lensMap(w, h, r);
        fi.setAttributeNS('http://www.w3.org/1999/xlink', 'href', url); fi.setAttribute('href', url);
        var dm = document.createElementNS(NS, 'feDisplacementMap');
        dm.setAttribute('in', 'SourceGraphic'); dm.setAttribute('in2', 'map'); dm.setAttribute('scale', '30');
        dm.setAttribute('xChannelSelector', 'R'); dm.setAttribute('yChannelSelector', 'G');
        f.appendChild(fi); f.appendChild(dm); defs.appendChild(f);
        el.style.setProperty('--lens', 'url(#lens-' + id + ')');
        if (id === 'fab-reset') el.classList.add('fab-lens'); else n++;
      });
      root.classList.toggle('fx-lens', n > 0);
      lensCount = n;
    }
    function scheduleLens() { clearTimeout(lensTimer); lensTimer = setTimeout(buildLens, 60); }

    function applyFx(silent) {
      var d = host.docEl;
      if (fxPref === 'flat') d.removeAttribute('data-fx'); else d.setAttribute('data-fx', fxPref);
      if (ctrlPref === 'pill') d.setAttribute('data-ctrl', 'pill'); else d.removeAttribute('data-ctrl');
      if ((fxPref === 'liquid' || fabPref === 'liquid') && !lensRO && window.ResizeObserver) {
        lensRO = new ResizeObserver(scheduleLens);
        FX_TARGETS.concat(['fab-reset']).forEach(function (id) { var el = $(id); if (el) lensRO.observe(el); });
      }
      buildLens();
      if (!silent && fxPref === 'liquid') {
        if (lensOK) host.dlog('info', 'fx', 'fxLens', { n: lensCount }); else host.dlog('warn', 'fx', 'fxNoLens');
      }
    }
    function syncActive() { host.setActive(fxPref !== 'flat' || ctrlPref === 'pill' || btnPref === 'on' || visPref !== 'off' || fabPref === 'liquid' || weatherPref !== 'off'); }

    function setFx(v) {
      if (['flat', 'liquid', 'frost'].indexOf(v) < 0 || v === fxPref) return;
      fxPref = v; host.lsSet(K_FX, v); syncActive();
      host.dlog('action', 'fx', 'fxSet', { v: v });
      applyFx(); host.renderSettings();
    }
    function setCtrl(v) {
      var nv = v === 'pill' ? 'pill' : 'round'; if (nv === ctrlPref) return;
      ctrlPref = nv; host.lsSet(K_CTRL, ctrlPref); syncActive();
      host.dlog('action', 'fx', 'ctrlSet', { v: ctrlPref });
      applyFx(true); host.renderSettings();
      scheduleLens();
    }

    var BTN_SEL = '.ibtn,.top-avatar,.avatar-btn,.btn,.dev-btn,.fab,.social-links a';
    var reduceMo = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var items = [], btnRaf = 0, btnLast = 0, btnBound = false;

    function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
    function glowOf(el) {
      var g = null, k = el.children;
      for (var i = 0; i < k.length; i++) if (k[i].className === 'fxb-glow') { g = k[i]; break; }
      if (!g) { g = document.createElement('i'); g.className = 'fxb-glow'; g.setAttribute('aria-hidden', 'true'); el.appendChild(g); }
      return g;
    }
    function findItem(el) { for (var i = 0; i < items.length; i++) if (items[i].el === el) return items[i]; return null; }
    function dropItem(s) {
      var i = items.indexOf(s); if (i >= 0) items.splice(i, 1);
      s.el.classList.remove('fxb-on');
      if (s.mode === 'tf') s.el.style.removeProperty('transform');
      if (s.mode === 'prop') { s.el.style.removeProperty('scale'); s.el.style.removeProperty('translate'); s.el.style.removeProperty('transform-origin'); }
      if (s.g) { s.g.style.opacity = '0'; }
    }
    function btnStep(ts) {
      var dt = Math.min(0.032, (ts - btnLast) / 1000 || 0.016); btnLast = ts;
      for (var n = items.length - 1; n >= 0; n--) {
        var s = items[n], tx = 0, ty = 0, tsx = 1, tsy = 1, tli = 0;
        if (s.pressed) {
          var dx = s.px - s.cx, dy = s.py - s.cy;
          if (!reduceMo) {
            tx = clamp(dx * 0.12, -5, 5); ty = clamp(dy * 0.12, -4, 4);
            var ax = Math.min(Math.abs(dx) / s.w, 0.7), ay = Math.min(Math.abs(dy) / s.h, 0.7);
            tsx = s.bx * (1 + 0.14 * ax - 0.05 * ay); tsy = s.by * (1 + 0.14 * ay - 0.05 * ax);
          }
          tli = 1;
        }
        var k = s.pressed ? 420 : 240, c = s.pressed ? 30 : 13;
        s.vx += (k * (tx - s.x) - c * s.vx) * dt; s.x += s.vx * dt;
        s.vy += (k * (ty - s.y) - c * s.vy) * dt; s.y += s.vy * dt;
        s.vsx += (k * (tsx - s.sx) - c * s.vsx) * dt; s.sx += s.vsx * dt;
        s.vsy += (k * (tsy - s.sy) - c * s.vsy) * dt; s.sy += s.vsy * dt;
        s.li += (tli - s.li) * Math.min(1, dt * (s.pressed ? 16 : 6));
        if (s.pressed) {
          var f = Math.min(1, dt * 20);
          if (s.mode === 'tf') {
            s.lx += ((s.px - s.cx - s.x) / s.sx + s.w / 2 - s.lx) * f;
            s.ly += ((s.py - s.cy - s.y) / s.sy + s.h / 2 - s.ly) * f;
          } else {
            s.lx += (s.px - s.gl - s.lx) * f; s.ly += (s.py - s.gt - s.ly) * f;
          }
        }
        if (s.mode === 'tf') s.el.style.transform = 'translate3d(' + s.x.toFixed(2) + 'px,' + s.y.toFixed(2) + 'px,0) scale(' + s.sx.toFixed(4) + ',' + s.sy.toFixed(4) + ')';
        else if (s.mode === 'prop') {
          try { var mm = new DOMMatrixReadOnly(getComputedStyle(s.el).transform); s.el.style.transformOrigin = (mm.m41 + s.el.offsetWidth / 2).toFixed(1) + 'px ' + (mm.m42 + s.el.offsetHeight / 2).toFixed(1) + 'px'; } catch (_) {}
          s.el.style.translate = s.x.toFixed(2) + 'px ' + s.y.toFixed(2) + 'px'; s.el.style.scale = s.sx.toFixed(4) + ' ' + s.sy.toFixed(4);
        }
        s.g.style.opacity = s.li.toFixed(3);
        s.g.style.setProperty('--lx', s.lx.toFixed(1) + 'px'); s.g.style.setProperty('--ly', s.ly.toFixed(1) + 'px');
        if (!s.pressed && Math.abs(s.x) < 0.05 && Math.abs(s.y) < 0.05 && Math.abs(s.sx - 1) < 0.002 && Math.abs(s.sy - 1) < 0.002 &&
            Math.abs(s.vx) < 0.5 && Math.abs(s.vsx) < 0.02 && s.li < 0.01) dropItem(s);
      }
      btnRaf = items.length ? requestAnimationFrame(btnStep) : 0;
    }
    function btnKick() { if (!btnRaf) { btnLast = performance.now(); btnRaf = requestAnimationFrame(btnStep); } }
    function btnDown(e) {
      if (btnPref !== 'on' || (e.pointerType === 'mouse' && e.button !== 0)) return;
      var t0 = e.target; if (!t0 || !t0.closest) return;
      if (t0.closest('.more,.more-card')) return;
      var el = null, gp = null, mode = 'tf', seg = t0.closest('.seg');
      if (seg && seg.querySelector('.seg-thumb')) { el = seg.querySelector('.seg-thumb'); gp = seg; mode = 'prop'; }
      else { el = t0.closest(BTN_SEL); gp = el; if (el && el.classList.contains('fab')) mode = 'prop'; }
      if (!el || (mode !== 'tf' && !seg && (el.disabled || el.getAttribute('aria-disabled') === 'true')) || (mode === 'tf' && (el.disabled || el.getAttribute('aria-disabled') === 'true'))) return;
      var s = findItem(el), r = el.getBoundingClientRect(), gr = gp.getBoundingClientRect();
      if (!s) {
        s = { el: el, g: null, x: 0, y: 0, sx: 1, sy: 1, vx: 0, vy: 0, vsx: 0, vsy: 0, li: 0, lx: 0, ly: 0 };
        items.push(s);
      }
      s.mode = mode; s.g = glowOf(gp);
      s.w = el.offsetWidth || r.width; s.h = el.offsetHeight || r.height;
      s.cx = r.left + r.width / 2 - s.x; s.cy = r.top + r.height / 2 - s.y;
      s.gl = gr.left; s.gt = gr.top;
      if (el.classList.contains('seg-thumb')) { s.bx = 0.95; s.by = 0.88; }
      else if (el.classList.contains('fab')) { s.bx = 0.96; s.by = 0.94; }
      else if (el.classList.contains('btn') || el.classList.contains('dev-btn')) { s.bx = 0.98; s.by = 0.96; }
      else { s.bx = s.by = 0.93; }
      s.px = e.clientX; s.py = e.clientY; s.pid = e.pointerId; s.pressed = true;
      if (s.li < 0.02) { s.lx = e.clientX - gr.left; s.ly = e.clientY - gr.top; }
      s.g.style.setProperty('--lr', Math.max(40, Math.min(110, (mode === 'tf' ? s.w : gr.width * 0.5) * 0.55)).toFixed(0) + 'px');
      if (mode === 'tf') el.classList.add('fxb-on');
      btnKick();
    }
    function btnMove(e) {
      for (var i = 0; i < items.length; i++) if (items[i].pressed && items[i].pid === e.pointerId) { items[i].px = e.clientX; items[i].py = e.clientY; }
    }
    function btnUp(e) {
      for (var i = 0; i < items.length; i++) if (items[i].pressed && items[i].pid === e.pointerId) items[i].pressed = false;
      btnKick();
    }
    function btnReleaseAll() { for (var i = 0; i < items.length; i++) items[i].pressed = false; btnKick(); }
    function btnGuard(e) {
      if (btnPref !== 'on') return;
      var n = e.target; if (n && n.nodeType === 3) n = n.parentElement;
      if (n && n.closest && n.closest(BTN_SEL)) e.preventDefault();
    }
    function btnBind() {
      if (btnBound) return; btnBound = true;
      document.addEventListener('contextmenu', btnGuard, true);
      document.addEventListener('selectstart', btnGuard, true);
      document.addEventListener('dragstart', btnGuard, true);
      document.addEventListener('pointerdown', btnDown, true);
      document.addEventListener('pointermove', btnMove, true);
      document.addEventListener('pointerup', btnUp, true);
      document.addEventListener('pointercancel', btnUp, true);
      window.addEventListener('blur', btnReleaseAll);
    }
    function applyBtn() {
      if (btnPref === 'on') { host.docEl.setAttribute('data-btnfx', 'on'); btnBind(); }
      else {
        host.docEl.removeAttribute('data-btnfx');
        while (items.length) dropItem(items[0]);
      }
    }
    function applyVis() { if (visPref !== 'off') host.docEl.setAttribute('data-btnvis', visPref); else host.docEl.removeAttribute('data-btnvis'); }
    function setVis(v) {
      var nv = (v === 'glow' || v === 'aura') ? v : 'off'; if (nv === visPref) return;
      visPref = nv; host.lsSet(K_VIS, nv); syncActive();
      host.dlog('action', 'fx', 'btnVisSet', { v: nv });
      applyVis(); host.renderSettings();
    }
    function applyFab() { if (fabPref === 'liquid') host.docEl.setAttribute('data-fabvis', 'liquid'); else host.docEl.removeAttribute('data-fabvis'); }
    function setFab(v) {
      var nv = v === 'liquid' ? 'liquid' : 'off'; if (nv === fabPref) return;
      fabPref = nv; host.lsSet(K_FAB, nv); syncActive();
      host.dlog('action', 'fx', 'fabVisSet', { v: nv });
      applyFab(); applyFx(true); host.renderSettings();
    }
    function setBtn(v) {
      var nv = v === 'on' ? 'on' : 'off'; if (nv === btnPref) return;
      btnPref = nv; host.lsSet(K_BTN, nv); syncActive();
      host.dlog('action', 'fx', 'btnFxSet', { v: nv });
      applyBtn(); host.renderSettings();
    }


    var snowCount = 1, snowSpeed = 1;
    var snowCv = null, snowCtx = null, snowSpriteCv = null, snowSpriteLight = null, snowRaf = 0, snowLast = 0;
    var snowDpr = 1, snowW = 0, snowH = 0, snowT = 0, snowAcc = 0, snowBindOn = 0;
    var snowFl = [], SNOW_MAX = 700;
    var SNOW_CW = 3, SNOW_INSET = 12, SNOW_WIND = 6;
    var SNOW_SEL = '.zone,.hero,.cell,.more,.hrow,.profile-card,.more-card';
    var snowCards = [];
    var snowReduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    var pileCv = null, pileCtx = null, pileW = 0, pileH = 0, pileOn = 1;

    function snowMakeSprite(rgb, hi) {
      var S = 32, c = document.createElement('canvas');
      c.width = c.height = S;
      var x = c.getContext('2d'), r = S / 2;
      var g = x.createRadialGradient(r, r, 0, r, r, r);
      g.addColorStop(0, 'rgba(' + rgb + ',' + hi + ')');
      g.addColorStop(.4, 'rgba(' + rgb + ',' + (hi * .9).toFixed(2) + ')');
      g.addColorStop(1, 'rgba(' + rgb + ',0)');
      x.fillStyle = g;
      x.beginPath();
      x.arc(r, r, r, 0, Math.PI * 2);
      x.fill();
      return c;
    }

    function snowResize() {
      snowDpr = Math.min(2, window.devicePixelRatio || 1);
      snowW = window.innerWidth; snowH = window.innerHeight;
      pileW = snowW; pileH = snowH;
      if (snowCv) {
        snowCv.width = Math.round(snowW * snowDpr);
        snowCv.height = Math.round(snowH * snowDpr);
        snowCtx.setTransform(snowDpr, 0, 0, snowDpr, 0, 0);
      }
      if (pileCv) {
        pileCv.width = Math.round(pileW * snowDpr);
        pileCv.height = Math.round(pileH * snowDpr);
        pileCtx.setTransform(snowDpr, 0, 0, snowDpr, 0, 0);
      }
    }

    function snowMeasure() {
      var els = document.querySelectorAll(SNOW_SEL), keep = [];
      for (var i = 0; i < els.length; i++) {
        var e = els[i];
        if (e.closest && e.closest('.sheet,.mask,.toasts,.fab,.floating-top,.notice')) continue;
        var r = e.getBoundingClientRect();
        var c = e.__sc;
        if (!c) { c = { el: e, n: 0, h: null, d: null, max: 14 }; e.__sc = c; }
        if (r.width < 80 || r.height < 30 || r.bottom < -60 || r.top > snowH + 60) continue;
        var n = Math.max(2, Math.floor((r.width - SNOW_INSET * 2) / SNOW_CW));
        if (!c.h || n !== c.n) { c.n = n; c.h = new Float32Array(n); c.d = new Float32Array(n); }
        c.r = r;
        c.max = Math.min(12, r.height * .16);
        keep.push(c);
      }
      snowCards = keep;
    }

    function snowTap(c, i) { return Math.min(1, (Math.min(i, c.n - 1 - i) + 1) / 8); }

    function snowLand(c, i, amt) {
      var h = c.h, n = c.n;
      h[i] += amt;
      var lo = Math.max(0, i - 8), hi = Math.min(n - 2, i + 8);
      for (var it = 0; it < 3; it++) {
        for (var j = lo; j <= hi; j++) {
          var dd = h[j] - h[j + 1], a = Math.abs(dd);
          if (a > .8) { var m = (a - .8) * .4; if (dd > 0) { h[j] -= m; h[j + 1] += m; } else { h[j] += m; h[j + 1] -= m; } }
        }
      }
      for (var k = lo; k <= hi + 1 && k < n; k++) { var mx = c.max * snowTap(c, k); if (h[k] > mx) h[k] = mx; }
    }

    function snowSpawn(x, y, blow) {
      var z = blow ? .5 + Math.random() * .5 : Math.random(), r = 1.2 + z * 3.2;
      var vt = (32 + z * 68) * snowSpeed;
      snowFl.push({
        x: x == null ? Math.random() * (snowW + 40) - 20 : x,
        y: y == null ? -10 : y,
        r: r, vt: vt,
        vy: blow ? -(60 + Math.random() * 60) : vt,
        vx: blow ? (Math.random() - .5) * 110 : SNOW_WIND,
        ph: Math.random() * 6.28, a: .45 + z * .55, z: z, nl: blow ? .5 : 0, seen: 0
      });
    }

    function snowDrawPile(c, light) {
      var r = c.r, h = c.d, n = c.n, mx = 0, i;
      for (i = 0; i < n; i++) if (h[i] > mx) mx = h[i];
      if (mx < .15 || r.bottom < 0 || r.top > pileH) return;
      var x0 = r.left + SNOW_INSET, y0 = r.top, hh;
      pileCtx.beginPath();
      pileCtx.moveTo(x0, y0);
      for (i = 0; i < n; i++) { hh = h[i] < .1 ? 0 : h[i]; pileCtx.lineTo(x0 + i * SNOW_CW + SNOW_CW / 2, y0 - hh); }
      pileCtx.lineTo(x0 + n * SNOW_CW, y0);
      for (i = n - 1; i >= 0; i--) { hh = h[i] < .1 ? 0 : h[i]; pileCtx.lineTo(x0 + i * SNOW_CW + SNOW_CW / 2, y0 + Math.min(1.5, hh * 1.5)); }
      pileCtx.closePath();
      var gr = pileCtx.createLinearGradient(0, y0 - mx, 0, y0 + 1.5);
      gr.addColorStop(0, light ? '#f2f8ff' : '#ffffff');
      gr.addColorStop(1, light ? '#c9d8e9' : '#dbe7ff');
      pileCtx.fillStyle = gr;
      pileCtx.lineJoin = 'round';
      pileCtx.shadowColor = light ? 'rgba(118,148,188,.42)' : 'rgba(170,200,255,.35)';
      pileCtx.shadowBlur = light ? 4 : 3;
      pileCtx.fill();
      pileCtx.shadowBlur = 0;
    }

    function snowBlow(x, y) {
      if (!pileOn) return;
      for (var k = 0; k < snowCards.length; k++) {
        var c = snowCards[k], r = c.r;
        if (!r || !c.h) continue;
        if (x < r.left || x > r.right || y < r.top - 40 || y > r.top + 30) continue;
        var hit = false, ci = (x - r.left - SNOW_INSET) / SNOW_CW;
        for (var j = Math.max(0, Math.floor(ci - 12)); j <= Math.min(c.n - 1, Math.ceil(ci + 12)); j++) {
          if (c.h[j] > .5) { c.h[j] *= .6; hit = true; }
        }
        if (hit && snowFl.length < SNOW_MAX) {
          snowSpawn(x + (Math.random() - .5) * 30, r.top - 6, true);
          snowSpawn(x + (Math.random() - .5) * 30, r.top - 6, true);
        }
      }
    }

    function snowBind() {
      if (snowBindOn) return;
      snowBindOn = 1;
      document.addEventListener('pointermove', function (e) { snowBlow(e.clientX, e.clientY); }, { passive: true });
      document.addEventListener('pointerdown', function (e) { snowBlow(e.clientX, e.clientY); }, { passive: true });
    }

    function snowFrame(ts) {
      snowRaf = 0;
      var dt = snowLast ? Math.min(.05, (ts - snowLast) / 1000) : .016;
      snowLast = ts;
      snowT += dt;
      tiltS += (tiltT - tiltS) * Math.min(1, dt * 3);
      if (!snowCtx || !pileCtx) return;
      var light = document.documentElement.getAttribute('data-theme') === 'light';
      snowCtx.clearRect(0, 0, snowW, snowH);
      pileCtx.clearRect(0, 0, pileW, pileH);
      snowMeasure();
      snowAcc += 9 * snowCount * dt * (snowW / 400 > 1 ? snowW / 400 : 1);
      while (snowAcc >= 1) { snowAcc--; if (snowFl.length < SNOW_MAX) snowSpawn(); }
      var i, k, f, c, r, b, ci, landed;
      for (i = snowFl.length - 1; i >= 0; i--) {
        f = snowFl[i];
        f.vy += (f.vt - f.vy) * Math.min(1, dt * 2);
        f.vx += (SNOW_WIND + tiltS * 46 - f.vx) * Math.min(1, dt * 1.5);
        f.x += (f.vx + Math.sin(snowT * .9 + f.ph) * 10) * dt;
        f.y += f.vy * dt;
        f.nl -= dt;
        if (f.y > snowH + 10 || f.x < -30 || f.x > snowW + 30) { snowFl.splice(i, 1); continue; }
        if (f.nl > 0 || f.vy <= 0 || !pileOn) continue;
        b = f.y + f.r;
        landed = false;
        for (k = 0; k < snowCards.length; k++) {
          c = snowCards[k]; r = c.r;
          if (!c.h || (f.seen >> k & 1) || b < r.top - 30 || b > r.top + 10) continue;
          if (f.x <= r.left + SNOW_INSET || f.x >= r.right - SNOW_INSET) continue;
          ci = Math.min(c.n - 1, ((f.x - r.left - SNOW_INSET) / SNOW_CW) | 0);
          if (b >= r.top - c.h[ci]) {
            if (Math.random() < .5) { snowLand(c, ci, 1.2 + f.r * .45); landed = true; break; }
            f.seen |= 1 << k;
          }
        }
        if (landed) { snowFl.splice(i, 1); continue; }
      }
      for (k = 0; k < snowCards.length; k++) {
        c = snowCards[k];
        if (!c.h) continue;
        for (i = 0; i < c.n; i++) {
          var v = pileOn ? c.h[i] - .03 * dt : 0;
          c.h[i] = v > 0 ? v : 0;
          c.d[i] += (c.h[i] - c.d[i]) * Math.min(1, dt * 2.5);
        }
        snowDrawPile(c, light);
      }
      var sp = light ? snowSpriteLight : snowSpriteCv;
      for (i = 0; i < snowFl.length; i++) {
        var q = snowFl[i], s2 = q.r * 3;
        snowCtx.globalAlpha = q.a;
        snowCtx.drawImage(sp, q.x - s2 / 2, q.y - s2 / 2, s2, s2);
      }
      snowCtx.globalAlpha = 1;
      snowRaf = requestAnimationFrame(snowFrame);
    }

    function snowStart() {
      if (snowReduce) return;
      if (!snowCv) {
        snowCv = document.createElement('canvas');
        snowCv.id = 'snow-canvas';
        snowCv.setAttribute('aria-hidden', 'true');
        snowCtx = snowCv.getContext('2d');
        snowSpriteCv = snowMakeSprite('255,255,255', 1);
        snowSpriteLight = snowMakeSprite('150,176,212', .86);
        document.body.appendChild(snowCv);
      }
      if (!pileCv) {
        pileCv = document.createElement('canvas');
        pileCv.id = 'snow-pile';
        pileCv.setAttribute('aria-hidden', 'true');
        pileCtx = pileCv.getContext('2d');
        document.body.appendChild(pileCv);
      }
      snowResize();
      snowBind();
      if (!snowRaf) { snowLast = 0; snowRaf = requestAnimationFrame(snowFrame); }
    }

    function snowStop() {
      if (snowRaf) { cancelAnimationFrame(snowRaf); snowRaf = 0; }
      if (snowCtx) snowCtx.clearRect(0, 0, snowW, snowH);
      if (pileCtx) pileCtx.clearRect(0, 0, pileW, pileH);
      for (var i = 0; i < snowCards.length; i++) { snowCards[i].h.fill(0); snowCards[i].d.fill(0); }
      snowFl = [];
      snowAcc = 0;
      snowLast = 0;
    }

    function applyWeather() {
      var d = host.docEl;
      if (weatherPref === 'snow') {
        d.setAttribute('data-weather', 'snow');
        rainStop();
        snowStart();
      } else if (weatherPref === 'rain') {
        d.setAttribute('data-weather', 'rain');
        snowStop();
        rainStart();
      } else {
        d.removeAttribute('data-weather');
        snowStop();
        rainStop();
      }
    }

    var RAIN_RATE = 70, rainRate = 1, RAIN_SLOPE = -.13, RAIN_INSET = 14;
    var TILT_MAX = 25, tiltT = 0, tiltS = 0, oriOn = 0, rainSlope = RAIN_SLOPE;

    function oriListen(e) {
      var a = (screen.orientation && screen.orientation.angle) || window.orientation || 0, v;
      if (a === 90) v = e.beta; else if (a === 270 || a === -90) v = e.beta == null ? null : -e.beta; else v = e.gamma;
      if (v == null) return;
      tiltT = Math.max(-1, Math.min(1, v / TILT_MAX));
    }
    function oriStart() {
      if (oriOn || !window.DeviceOrientationEvent) return;
      oriOn = 1;
      addEventListener('deviceorientation', oriListen);
    }
    function oriAsk() {
      if (oriOn || !window.DeviceOrientationEvent) return;
      var D = window.DeviceOrientationEvent;
      if (D && typeof D.requestPermission === 'function') {
        D.requestPermission().then(function (s) { if (s === 'granted') oriStart(); }).catch(function () {});
      } else oriStart();
    }
    var rainCv = null, rainCtx = null, rainDv = null, rainDctx = null;
    var rainW = 0, rainH = 0, rainDpr = 1, rainRaf = 0, rainLast = 0, rainAcc = 0;
    var rainRs = [], rainParts = [], rainCards = [], rainBindOn = 0;

    function rainRnd(a, b) { return a + Math.random() * (b - a); }

    function rainResize() {
      rainDpr = Math.min(2, window.devicePixelRatio || 1);
      rainW = window.innerWidth; rainH = window.innerHeight;
      if (rainCv) {
        rainCv.width = Math.round(rainW * rainDpr); rainCv.height = Math.round(rainH * rainDpr);
        rainCtx.setTransform(rainDpr, 0, 0, rainDpr, 0, 0);
      }
      if (rainDv) {
        rainDv.width = Math.round(rainW * rainDpr); rainDv.height = Math.round(rainH * rainDpr);
        rainDctx.setTransform(rainDpr, 0, 0, rainDpr, 0, 0);
      }
    }

    function rainMeasure() {
      var els = document.querySelectorAll(SNOW_SEL), keep = [];
      for (var i = 0; i < els.length; i++) {
        var e = els[i];
        if (e.closest && e.closest('.sheet,.mask,.toasts,.fab,.floating-top,.notice')) continue;
        var r = e.getBoundingClientRect();
        if (r.width < 80 || r.height < 24 || r.bottom < -60 || r.top > rainH + 60) continue;
        var c = e.__rc;
        if (!c) { c = { drops: [], trails: [], wet: 0, acc: 0, r: null }; e.__rc = c; }
        c.r = r;
        keep.push(c);
      }
      rainCards = keep;
    }

    function rainSpawn() {
      var z = Math.random(), vy = (620 + z * 640) * rainRate;
      var dx = rainSlope * rainH;
      rainRs.push({
        x: rainRnd(-20 - Math.max(0, dx), rainW + 20 - Math.min(0, dx)),
        y: -40, vy: vy, vx: vy * rainSlope, z: z,
        a: .16 + z * .42, w: .7 + z * 1.1, seen: 0
      });
    }

    function rainSplash(x, y) {
      for (var i = 0; i < 4; i++) rainParts.push({ x: x, y: y, vx: rainRnd(-55, 55), vy: -rainRnd(60, 130), l: .4 });
    }

    function rainWipe(x, y) {
      for (var k = 0; k < rainCards.length; k++) {
        var c = rainCards[k], r = c.r;
        if (!r) continue;
        if (x < r.left || x > r.right || y < r.top || y > r.bottom) continue;
        var px = x - r.left, py = y - r.top;
        c.drops = c.drops.filter(function (d) { return Math.hypot(d.x - px, d.y - py) > d.r + 20; });
      }
    }

    function rainBind() {
      if (rainBindOn) return;
      rainBindOn = 1;
      document.addEventListener('pointermove', function (e) { rainWipe(e.clientX, e.clientY); }, { passive: true });
    }

    function rainDrawDrop(d, x, y, ctx, light) {
      var rr = d.r, sl = d.sl, ry = sl ? rr * 1.3 : rr;
      ctx.beginPath(); ctx.ellipse(x, y, rr, ry, 0, 0, 6.283);
      ctx.fillStyle = light ? 'rgba(120,150,185,.16)' : 'rgba(190,215,245,.10)'; ctx.fill();
      ctx.lineWidth = .8; ctx.strokeStyle = light ? 'rgba(90,120,160,.32)' : 'rgba(255,255,255,.26)'; ctx.stroke();
      ctx.beginPath(); ctx.ellipse(x, y + ry * .45, rr * .7, ry * .4, 0, 0, 6.283);
      ctx.fillStyle = light ? 'rgba(90,120,160,.14)' : 'rgba(8,18,32,.22)'; ctx.fill();
      ctx.beginPath(); ctx.arc(x - rr * .3, y - ry * .35, Math.max(.5, rr * .26), 0, 6.283);
      ctx.fillStyle = light ? 'rgba(255,255,255,.92)' : 'rgba(255,255,255,.8)'; ctx.fill();
    }

    function rainStart() {
      if (snowReduce) return;
      if (!rainCv) {
        rainCv = document.createElement('canvas');
        rainCv.id = 'rain-canvas';
        rainCv.setAttribute('aria-hidden', 'true');
        rainCtx = rainCv.getContext('2d');
        document.body.appendChild(rainCv);
      }
      if (!rainDv) {
        rainDv = document.createElement('canvas');
        rainDv.id = 'rain-drop';
        rainDv.setAttribute('aria-hidden', 'true');
        rainDctx = rainDv.getContext('2d');
        document.body.appendChild(rainDv);
      }
      rainResize();
      rainBind();
      if (!rainRaf) { rainLast = 0; rainRaf = requestAnimationFrame(rainFrame); }
    }

    function rainStop() {
      if (rainRaf) { cancelAnimationFrame(rainRaf); rainRaf = 0; }
      if (rainCtx && rainW) rainCtx.clearRect(0, 0, rainW, rainH);
      if (rainDctx && rainW) rainDctx.clearRect(0, 0, rainW, rainH);
      rainRs = []; rainParts = [];
      for (var i = 0; i < rainCards.length; i++) {
        rainCards[i].drops = []; rainCards[i].trails = []; rainCards[i].wet = 0; rainCards[i].acc = 0;
      }
      rainAcc = 0; rainLast = 0;
    }

    function rainFrame(ts) {
      rainRaf = 0;
      var dt = rainLast ? Math.min(.05, (ts - rainLast) / 1000) : .016;
      rainLast = ts;
      if (!rainCtx || !rainDctx) return;
      var light = document.documentElement.getAttribute('data-theme') === 'light';
      tiltS += (tiltT - tiltS) * Math.min(1, dt * 3);
      rainSlope = RAIN_SLOPE + tiltS * .35;
      rainCtx.clearRect(0, 0, rainW, rainH);
      rainDctx.clearRect(0, 0, rainW, rainH);
      rainMeasure();
      rainAcc += RAIN_RATE * rainRate * dt * (rainW / 400 > 1 ? rainW / 400 : 1);
      while (rainAcc >= 1) { rainAcc--; if (rainRs.length < 900) rainSpawn(); }
      var i, k, j;
      for (i = rainRs.length - 1; i >= 0; i--) {
        var f = rainRs[i];
        f.vx = f.vy * rainSlope;
        f.x += f.vx * dt; f.y += f.vy * dt;
        if (f.y > rainH + 40 || f.x < -90 || f.x > rainW + 90) { rainRs.splice(i, 1); continue; }
        var hit = false;
        for (k = 0; k < rainCards.length; k++) {
          var c0 = rainCards[k], r0 = c0.r;
          if ((f.seen >> k & 1) || f.y < r0.top - 3 || f.y > r0.top + 14) continue;
          if (f.x < r0.left + RAIN_INSET || f.x > r0.right - RAIN_INSET) continue;
          if (Math.random() < .28) { rainSplash(f.x, r0.top); c0.wet = Math.min(1, c0.wet + .04); hit = true; break; }
          f.seen |= 1 << k;
        }
        if (hit) { rainRs.splice(i, 1); continue; }
        rainCtx.strokeStyle = light ? 'rgba(96,124,160,' + f.a * .9 + ')' : 'rgba(205,225,255,' + f.a + ')';
        rainCtx.lineWidth = f.w; rainCtx.lineCap = 'round';
        rainCtx.beginPath();
        rainCtx.moveTo(f.x - f.vx * .03, f.y - f.vy * .03);
        rainCtx.lineTo(f.x, f.y);
        rainCtx.stroke();
      }
      for (i = rainParts.length - 1; i >= 0; i--) {
        var p = rainParts[i];
        p.vy += 520 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.l -= dt;
        if (p.l <= 0) { rainParts.splice(i, 1); continue; }
        rainCtx.beginPath(); rainCtx.arc(p.x, p.y, 1.1, 0, 6.283);
        rainCtx.fillStyle = light ? 'rgba(96,124,160,' + Math.min(1, p.l * 2.4) + ')' : 'rgba(215,232,255,' + Math.min(1, p.l * 2.4) + ')';
        rainCtx.fill();
      }
      for (k = 0; k < rainCards.length; k++) {
        var c = rainCards[k], r2 = c.r;
        if (!r2) continue;
        var vis = r2.bottom > 0 && r2.top < rainH;
        c.wet = Math.max(0, c.wet - dt * .08);
        c.acc += dt * RAIN_RATE * rainRate / 70 * (r2.width * r2.height / 60000);
        while (c.acc >= 1) {
          c.acc--;
          if (c.drops.length < 26) {
            var yy = rainRnd(14, r2.height - 14);
            c.drops.push({ x: rainRnd(14, r2.width - 14), y: yy, y0: yy, x0: 0, r: rainRnd(.8, 1.6), rc: rainRnd(2.4, 4), vy: 0, sl: false });
          }
        }
        var t, d;
        for (j = c.trails.length - 1; j >= 0; j--) {
          t = c.trails[j]; t.a -= dt * .05;
          if (t.a <= 0) { c.trails.splice(j, 1); continue; }
          if (vis) {
            rainDctx.strokeStyle = light ? 'rgba(96,124,160,' + t.a + ')' : 'rgba(200,222,250,' + t.a + ')';
            rainDctx.lineWidth = t.w; rainDctx.lineCap = 'round';
            rainDctx.beginPath();
            rainDctx.moveTo(r2.left + t.x0, r2.top + t.y0);
            rainDctx.lineTo(r2.left + t.x, r2.top + t.y1);
            rainDctx.stroke();
          }
        }
        for (j = c.drops.length - 1; j >= 0; j--) {
          d = c.drops[j];
          if (!d.sl) {
            d.r += dt * .13;
            if (d.r >= d.rc && Math.random() < dt * 1.5) { d.sl = true; d.y0 = d.y; d.x0 = d.x; d.vy = 10; }
          } else {
            d.vy = Math.min(230, d.vy + dt * (110 + d.r * 40));
            d.y += d.vy * dt; d.x += rainRnd(-1, 1) * 10 * dt; d.r -= dt * .14;
            if (d.y > r2.height - 6 || d.x < 5 || d.x > r2.width - 5) {
              c.trails.push({ x: d.x, x0: d.x0, y0: d.y0, y1: d.y, w: d.r * .7, a: .16 });
              c.drops.splice(j, 1); continue;
            }
            if (d.r < 1.7) {
              c.trails.push({ x: d.x, x0: d.x0, y0: d.y0, y1: d.y, w: d.r * .7 + .4, a: .16 });
              d.sl = false; d.r = 1.3; d.y0 = d.y; d.x0 = d.x;
            } else if (vis) {
              rainDctx.strokeStyle = light ? 'rgba(96,124,160,.2)' : 'rgba(200,222,250,.15)';
              rainDctx.lineWidth = d.r * .7; rainDctx.lineCap = 'round';
              rainDctx.beginPath();
              rainDctx.moveTo(r2.left + d.x0, r2.top + d.y0);
              rainDctx.lineTo(r2.left + d.x, r2.top + d.y);
              rainDctx.stroke();
            }
          }
          if (vis) rainDrawDrop(d, r2.left + d.x, r2.top + d.y, rainDctx, light);
        }
        if (vis && c.wet > .02) {
          var gr = rainDctx.createLinearGradient(r2.left + 24, 0, r2.right - 24, 0);
          gr.addColorStop(0, 'rgba(200,225,255,0)');
          gr.addColorStop(.5, light ? 'rgba(110,145,185,' + c.wet * .5 + ')' : 'rgba(215,235,255,' + c.wet * .6 + ')');
          gr.addColorStop(1, 'rgba(200,225,255,0)');
          rainDctx.strokeStyle = gr; rainDctx.lineWidth = 1.4;
          rainDctx.beginPath();
          rainDctx.moveTo(r2.left + 24, r2.top + .5);
          rainDctx.lineTo(r2.right - 24, r2.top + .5);
          rainDctx.stroke();
        }
      }
      rainRaf = requestAnimationFrame(rainFrame);
    }

    function setWeather(v, fromCfg) {
      var nv = (v === 'snow' || v === 'rain') ? v : 'off';
      if (!fromCfg) host.lsSet(K_PICK, host.lsGet(K_CFGV) || '1');
      if (nv === weatherPref) return;
      weatherPref = nv;
      host.lsSet(K_WEATHER, nv);
      syncActive();
      host.dlog('action', 'weather', 'weatherSet', { v: nv });
      applyWeather();
    oriAsk();
      host.renderSettings();
    }

    var K_CFGV = 'sky-height-exp-cfgv', K_CFGT = 'sky-height-exp-cfgt';
    var CFG_TOKENS = ['--primary', '--primary-container', '--surface', '--surface-container', '--radius-card'];
    function cfgTok(k, v) {
      if (CFG_TOKENS.indexOf(k) < 0) return false;
      if (typeof v !== 'string' || v.length > 48) return false;
      return /^#[0-9a-f]{3,8}$/i.test(v) || /^rgba?\(\s*[\d.,%\s]+\)$/i.test(v) || /^hsla?\(\s*[\d.,%/\s]+\)$/i.test(v) || /^\d+(\.\d+)?(px|rem|em|%)$/.test(v);
    }
    function cfgApply(c) {
      if (!c || typeof c !== 'object') return;
      var segs = c.segments || {}, p = c.params || {}, t = c.tokens || null;
      if (typeof p.snowCount === 'number') snowCount = Math.max(0.3, Math.min(2, p.snowCount));
      if (typeof p.snowSpeed === 'number') snowSpeed = Math.max(0.4, Math.min(2, p.snowSpeed));
      if (typeof p.pile === 'number') pileOn = Math.max(0, Math.min(1, p.pile));
      if (typeof p.rainRate === 'number') rainRate = Math.max(0.3, Math.min(2, p.rainRate));
      if (segs.weather === 'snow' || segs.weather === 'rain' || segs.weather === 'off') {
        var pv = String(c.version || ''), pp = expPushInfo();
        if (!pp || pp.v !== pv) {
          host.lsSet(K_PREV, weatherPref);
          var due = 0;
          if (typeof c.until === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(c.until)) {
            var dp = c.until.split('-');
            due = new Date(+dp[0], +dp[1] - 1, +dp[2], 0, 0, 0, 0).getTime();
          } else if (typeof c.duration === 'number' && c.duration > 0) {
            due = Date.now() + c.duration * 86400000;
          }
          host.lsSet(K_PUSH, JSON.stringify({ v: pv, t: Date.now(), d: 0, u: due }));
          host.lsSet(K_PICK, '');
        }
        setWeather(segs.weather, true);
      }
      if (segs.uiFx) setFx(String(segs.uiFx));
      if (segs.ctrlShape) setCtrl(String(segs.ctrlShape));
      if (segs.btnFx) setBtn(String(segs.btnFx));
      if (segs.btnVis) setVis(String(segs.btnVis));
      if (segs.fabVis) setFab(String(segs.fabVis));
      if (t) {
        var keep = {};
        Object.keys(t).forEach(function (k) { if (cfgTok(k, t[k])) { host.docEl.style.setProperty(k, t[k]); keep[k] = t[k]; } });
        host.lsSet(K_CFGT, JSON.stringify(keep));
      } else {
        CFG_TOKENS.forEach(function (k) { host.docEl.style.removeProperty(k); });
        host.lsSet(K_CFGT, '{}');
      }
      snowAcc = 0;
    }
    function cfgTokBoot() {
      CFG_TOKENS.forEach(function (k) { host.docEl.style.removeProperty(k); });
      var raw = host.lsGet(K_CFGT);
      if (!raw) return;
      try {
        var o = JSON.parse(raw) || {};
        Object.keys(o).forEach(function (k) { if (cfgTok(k, o[k])) host.docEl.style.setProperty(k, o[k]); });
      } catch (_) {}
    }
    function cfgBoot() {
      cfgTokBoot();
      var q = '';
      try {
        q = new URLSearchParams(location.search).get('expCfg') || '';
        if (!q) {
          var h = String(location.hash || '');
          if (h.indexOf('expCfg=') >= 0) q = decodeURIComponent(h.split('expCfg=')[1].split('&')[0]);
        }
      } catch (_) {}
      var src = q || M.cfgUrl;
      if (!src) return;
      var list = [src];
      if (!q && M.cfgRemote && M.cfgRemote !== src) list.push(M.cfgRemote);
      var idx = 0;
      function grab() {
        if (idx >= list.length) return;
        var cur = list[idx], url;
        try { url = new URL(cur, document.baseURI).href; } catch (_) { idx++; grab(); return; }
        var ctl = window.AbortController ? new AbortController() : null;
        var to = setTimeout(function () { if (ctl) ctl.abort(); }, 4000);
        fetch(url + (url.indexOf('?') < 0 ? '?' : '&') + 't=' + Date.now(), { cache: 'no-store', signal: ctl ? ctl.signal : undefined })
          .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
          .then(function (c) {
            clearTimeout(to);
            if (!c || typeof c !== 'object') throw new Error('bad');
            var v = String(c.version || '');
            if (v && v === (host.lsGet(K_CFGV) || '')) return;
            if (v) host.lsSet(K_CFGV, v);
            cfgApply(c);
          })
          .catch(function () { clearTimeout(to); idx++; grab(); });
      }
      grab();
    }

    M._setFx = setFx; M._setCtrl = setCtrl; M._setBtn = setBtn; M._setVis = setVis; M._setFab = setFab; M._setWeather = setWeather; M._askOri = oriAsk;
    M._get = function (k) { return k === 'uiFx' ? fxPref : k === 'ctrlShape' ? ctrlPref : k === 'btnFx' ? btnPref : k === 'btnVis' ? visPref : k === 'fabVis' ? fabPref : k === 'weather' ? weatherPref : null; };

    window.addEventListener('resize', function () {
      if (fxPref === 'liquid' || fabPref === 'liquid') scheduleLens();
      if (snowCv) snowResize();
      if (rainCv) rainResize();
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (fxPref === 'liquid' || fabPref === 'liquid') scheduleLens(); });

    applyFab(); applyFx(true);
    applyBtn(); applyVis();
    applyWeather();
    cfgBoot();
  },

  mount: function (host, el) {
    if (!el.getAttribute('data-exp-ui')) {
      el.setAttribute('data-exp-ui', '1');
      el.innerHTML =
        '<div class="sec" data-i="secWeather"></div>' +
        '<div class="seg" role="radiogroup" data-seg="weather">' +
          '<button type="button" role="radio" data-v="off"><span data-i="weatherOff"></span></button>' +
          '<button type="button" role="radio" data-v="snow"><span data-i="weatherSnow"></span></button>' +
          '<button type="button" role="radio" data-v="rain"><span data-i="weatherRain"></span></button>' +
        '</div>' +
        '<div class="sec" data-i="secUiFx"></div>' +
        '<div class="seg" role="radiogroup" data-seg="uiFx">' +
          '<button type="button" role="radio" data-v="flat"><span data-i="fxFlat"></span></button>' +
          '<button type="button" role="radio" data-v="liquid"><span data-i="fxLiquid"></span></button>' +
          '<button type="button" role="radio" data-v="frost"><span data-i="fxFrost"></span></button>' +
        '</div>' +
        '<div class="sec" data-i="secCtrl"></div>' +
        '<div class="seg" role="radiogroup" data-seg="ctrlShape">' +
          '<button type="button" role="radio" data-v="round"><span data-i="ctrlRound"></span></button>' +
          '<button type="button" role="radio" data-v="pill"><span data-i="ctrlPill"></span></button>' +
        '</div>' +
        '<div class="sec" data-i="secBtnFx"></div>' +
        '<div class="seg" role="radiogroup" data-seg="btnFx">' +
          '<button type="button" role="radio" data-v="off"><span data-i="btnFxOff"></span></button>' +
          '<button type="button" role="radio" data-v="on"><span data-i="btnFxOn"></span></button>' +
        '</div>' +
        '<div class="sec" data-i="secBtnVis"></div>' +
        '<div class="seg" role="radiogroup" data-seg="btnVis">' +
          '<button type="button" role="radio" data-v="off"><span data-i="btnVisOff"></span></button>' +
          '<button type="button" role="radio" data-v="glow"><span data-i="btnVisOn"></span></button>' +
          '<button type="button" role="radio" data-v="aura"><span data-i="btnVisAura"></span></button>' +
        '</div>' +
        '<div class="sec" data-i="secFabVis"></div>' +
        '<div class="seg" role="radiogroup" data-seg="fabVis">' +
          '<button type="button" role="radio" data-v="off"><span data-i="fabVisOff"></span></button>' +
          '<button type="button" role="radio" data-v="liquid"><span data-i="fabVisOn"></span></button>' +
        '</div>' +
        '<div class="exp-ver" id="exp-ver"></div>';
      el.querySelectorAll('.seg').forEach(function (s) { host.enhanceSeg(s); });
    }
    var ver = el.querySelector('#exp-ver');
    if (ver) ver.setAttribute('data-ver', this.version);
    host.translate();
    this._fillVer(host, el);
    host.renderSettings();
  },
  _fillVer: function (host, el) {
    var v = el.querySelector('#exp-ver');
    if (v) v.textContent = host.t('expModVer', { v: this.version });
  },
  onLang: function (host) {
    var el = host.$('exp-mount');
    if (el) this._fillVer(host, el);
  },

  onSeg: function (key, v) {
    if (key === 'weather') { if (this._askOri) this._askOri(); this._setWeather(v); }
    else if (key === 'uiFx') this._setFx(v);
    else if (key === 'ctrlShape') this._setCtrl(v);
    else if (key === 'btnFx') this._setBtn(v);
    else if (key === 'btnVis') this._setVis(v);
    else if (key === 'fabVis') this._setFab(v);
  },
  getSeg: function (key) { return this._get ? this._get(key) : null; }
});