(function () {
  var app = document.getElementById('app');
  var bar = document.getElementById('bar');
  var tabbar = document.getElementById('tabbar');
  var KEY = 'xianting_notes';
  var HKEY = 'xianting_history';
  var FKEY = 'xianting_favs';
  var PKEY = 'xianting_park';
  var MAX = 5, HMAX = 50, PMAX = 3;

  // ---- Crisp SVG Icon Set (SF Symbols aesthetic, zero emoji) ----
  var SVG = {
    back: '<polyline points="15 18 9 12 15 6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    corner: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    heartFill: '<path fill="currentColor" d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    rain: '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M8 19v2m4-3v2m4-1v2"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    tray: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    volOn: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    volOff: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    play: '<polygon points="6 4 20 12 6 20 6 4"/>',
    pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
    palette: '<circle cx="13.5" cy="6.5" r="1.2" fill="currentColor"/><circle cx="17.5" cy="10.5" r="1.2" fill="currentColor"/><circle cx="8.5" cy="7.5" r="1.2" fill="currentColor"/><circle cx="6.5" cy="12.5" r="1.2" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.6-.7 1.6-1.6 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16c3.3 0 6-2.7 6-6 0-5-4.5-8.6-10-8.6z"/>',
    cards: '<rect x="3" y="5" width="13" height="16" rx="2.5"/><path d="M9 3h10a2.5 2.5 0 0 1 2.5 2.5V18"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    cup: '<path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/>'
  };
  function ico(name, extra) {
    return '<svg class="ico' + (extra ? ' ' + extra : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (SVG[name] || '') + '</svg>';
  }

  // ---- 本机存储与兼容映射 ----
  function resolveType(t) {
    if (CONTENT.practiceMeta[t]) return t;
    if (CONTENT.legacyAlias && CONTENT.legacyAlias[t]) return CONTENT.legacyAlias[t];
    return 'breathe';
  }
  function load(k, def) {
    try { var v = JSON.parse(localStorage.getItem(k)); return v !== null ? v : def; } catch (e) { return def; }
  }
  function save(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }
  function getNotes() { return load(KEY, []); }
  function getHistory() { return load(HKEY, []); }
  function getFavs() {
    var raw = load(FKEY, []);
    var seen = {}, out = [];
    raw.forEach(function (t) {
      var k = resolveType(t);
      if (!seen[k]) { seen[k] = true; out.push(k); }
    });
    return out;
  }
  function getPark() { return load(PKEY, []); }
  function isFav(type) { return getFavs().indexOf(resolveType(type)) !== -1; }
  function toggleFav(type) {
    var k = resolveType(type), f = getFavs(), idx = f.indexOf(k);
    if (idx === -1) f.unshift(k); else f.splice(idx, 1);
    save(FKEY, f);
  }
  function pickMatchingNote() {
    var notes = getNotes();
    if (!notes.length) return null;
    if (isNight()) {
      for (var i = 0; i < notes.length; i++) {
        if (notes[i].scene && notes[i].scene.indexOf('睡前') !== -1) return notes[i];
      }
    }
    return notes[0];
  }
  function addHistory(type, to) {
    var item = { id: Date.now(), ts: Date.now(), type: resolveType(type), to: to || 'end', feel: '' };
    var list = getHistory();
    list.unshift(item);
    save(HKEY, list.slice(0, HMAX));
    return item.id;
  }
  function updateHistoryFeel(id, feel) {
    if (!id) return;
    save(HKEY, getHistory().map(function (it) { if (it.id === id) it.feel = feel; return it; }));
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmtTime(ts) {
    var d = new Date(ts);
    var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
    var hr = d.getHours();
    var period = hr >= 22 || hr < 6 ? '深夜' : hr < 12 ? '上午' : hr < 18 ? '下午' : '晚上';
    return (d.getMonth() + 1) + '月' + d.getDate() + '日 ' + pad(hr) + ':' + pad(d.getMinutes()) + ' · ' + period;
  }

  // ---- 日/夜模式 ----
  var hr = new Date().getHours();
  if (hr >= 22 || hr < 6) document.body.classList.add('night');
  function isNight() { return document.body.classList.contains('night'); }
  function toggleNight() {
    document.body.classList.toggle('night');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', isNight() ? '#1C1917' : '#F3EDE1');
    render();
  }

  // ---- 纯本地 Web Audio 背景音（支持 1~60 分钟自由定时） ----
  var sound = { ctx: null, src: null, gain: null, active: '', timerMin: 0, endAt: 0, tid: null, tickId: null };
  function stopSound() {
    if (sound.tid) { clearTimeout(sound.tid); sound.tid = null; }
    if (sound.tickId) { clearInterval(sound.tickId); sound.tickId = null; }
    if (sound.src) { try { sound.src.stop(); } catch (e) {} sound.src = null; }
    sound.active = ''; sound.endAt = 0;
  }
  function fmtRem(ms) {
    var sec = Math.max(0, Math.ceil(ms / 1000));
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? '0' + m : m) + ':' + (s < 10 ? '0' + s : s);
  }
  function playSound(kind) {
    if (sound.active === kind) { stopSound(); render(); return; }
    stopSound();
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!sound.ctx) sound.ctx = new AC();
      if (sound.ctx.state === 'suspended') sound.ctx.resume();
      var ctx = sound.ctx;
      var len = ctx.sampleRate * 3;
      var buf = ctx.createBuffer(1, len, ctx.sampleRate);
      var data = buf.getChannelData(0);
      var last = 0;
      for (var i = 0; i < len; i++) {
        var w = Math.random() * 2 - 1;
        if (kind === 'hearth') { last = (last + 0.02 * w) / 1.02; data[i] = last * 3.2; }
        else if (kind === 'wind') { last = (last + 0.06 * w) / 1.06; data[i] = last * 1.9; }
        else { data[i] = w * 0.28; }
      }
      var src = ctx.createBufferSource();
      src.buffer = buf; src.loop = true;
      var flt = ctx.createBiquadFilter();
      flt.type = kind === 'rain' ? 'bandpass' : 'lowpass';
      flt.frequency.value = kind === 'rain' ? 1100 : kind === 'wind' ? 420 : 180;
      var gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(kind === 'rain' ? 0.14 : 0.22, ctx.currentTime + 1.0);
      src.connect(flt); flt.connect(gain); gain.connect(ctx.destination);
      src.start();
      sound.src = src; sound.gain = gain; sound.active = kind;
      scheduleTimer();
    } catch (e) { sound.active = ''; }
    render();
  }
  function scheduleTimer() {
    if (sound.tid) { clearTimeout(sound.tid); sound.tid = null; }
    if (sound.tickId) { clearInterval(sound.tickId); sound.tickId = null; }
    sound.endAt = 0;
    if (!sound.active || !sound.timerMin) return;
    sound.endAt = Date.now() + sound.timerMin * 60000;
    sound.tid = setTimeout(function () {
      if (sound.gain && sound.ctx) {
        try { sound.gain.gain.exponentialRampToValueAtTime(0.001, sound.ctx.currentTime + 2.0); } catch (e) {}
      }
      setTimeout(function () { stopSound(); if (route().name === 'sound') render(); }, 2100);
    }, sound.timerMin * 60000);
    sound.tickId = setInterval(function () {
      var el = document.getElementById('sound-rem');
      if (el && sound.endAt) el.textContent = '剩余 ' + fmtRem(sound.endAt - Date.now()) + ' 后渐弱关闭';
    }, 1000);
  }

  // ---- 温馨单机小游戏状态 ----
  var HUE_PALETTES = [
    { name: '日落暖橘', colors: ['#F5E4D3', '#EED1B7', '#E5BC98', '#DCA579', '#D28E5C', '#C47744', '#B06233', '#964E26'] },
    { name: '清晨雾蓝', colors: ['#E5EEF2', '#D1E1E8', '#BBD2DC', '#A3C1CF', '#8AAFC0', '#719BAF', '#5A859B', '#466E83'] },
    { name: '林间青苔', colors: ['#E7EFE5', '#D4E3D1', '#BFD5BB', '#A8C5A3', '#90B38A', '#799F73', '#63895E', '#4F724B'] }
  ];
  var hueG = null;
  function initHue(pIdx) {
    var idx = typeof pIdx === 'number' ? pIdx : (hueG ? (hueG.pIdx + 1) % HUE_PALETTES.length : 0);
    var base = HUE_PALETTES[idx].colors;
    var mid = [1, 2, 3, 4, 5, 6];
    for (var i = mid.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = mid[i]; mid[i] = mid[j]; mid[j] = tmp;
    }
    if (mid.every(function (v, k) { return v === k + 1; })) { var t = mid[0]; mid[0] = mid[1]; mid[1] = t; }
    hueG = { pIdx: idx, order: [0].concat(mid, [7]), sel: -1, solved: false };
  }

  var MATCH_ITEMS = [
    { key: 'sun', color: '#C98A42', tint: '#F6EFE0' },
    { key: 'moon', color: '#5A7890', tint: '#E7EEF2' },
    { key: 'rain', color: '#5C8596', tint: '#E8F0F3' },
    { key: 'leaf', color: '#5F8758', tint: '#E8F0E6' },
    { key: 'star', color: '#C47A52', tint: '#F5EAE4' },
    { key: 'cup', color: '#9C6B4E', tint: '#F2E9E1' }
  ];
  var matchG = null;
  function initMatch() {
    var deck = MATCH_ITEMS.concat(MATCH_ITEMS).map(function (it, i) {
      return { id: i, key: it.key, color: it.color, tint: it.tint, open: false, matched: false };
    });
    for (var i = deck.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = deck[i]; deck[i] = deck[j]; deck[j] = tmp;
    }
    matchG = { deck: deck, openIdx: [], lock: false, done: false };
  }

  // ---- 内存状态 ----
  var ps = null, fin = null, pe = null, gd = null, sessionCtx = null, catSay = '', parkInput = '', parkedDone = false, ctxOpen = false;
  var breathTid = null, cloudTid = null, holdTimer = null;
  var homeWhisper = CONTENT.whispers[Math.floor(Math.random() * CONTENT.whispers.length)];

  function stopStageTimers() {
    if (breathTid) { clearTimeout(breathTid); breathTid = null; }
    if (cloudTid) { clearInterval(cloudTid); cloudTid = null; }
    if (holdTimer) { clearInterval(holdTimer); holdTimer = null; }
  }
  function startCloudLoop(totalSec) {
    stopStageTimers();
    var rem = totalSec || 10;
    var el = document.getElementById('cloud-sec');
    var sub = document.getElementById('cloud-sub');
    var more = document.getElementById('cloud-more');
    if (el) el.textContent = rem + 's';
    if (sub) sub.textContent = '静静看着云飘过就好';
    if (more) more.style.display = 'none';
    cloudTid = setInterval(function () {
      rem--;
      var el2 = document.getElementById('cloud-sec');
      var sub2 = document.getElementById('cloud-sub');
      var more2 = document.getElementById('cloud-more');
      if (!el2) { stopStageTimers(); return; }
      if (rem > 0) {
        el2.textContent = rem + 's';
      } else {
        stopStageTimers();
        el2.textContent = '✓';
        if (sub2) sub2.textContent = '这 10 秒，让大脑安静歇了一会儿。';
        if (more2) more2.style.display = 'flex';
      }
    }, 1000);
  }
  function initMistCanvas() {
    var cv = document.getElementById('mist-canvas');
    if (!cv) return;
    var rect = cv.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.max(1, Math.floor(rect.width * dpr));
    cv.height = Math.max(1, Math.floor(rect.height * dpr));
    var ctx = cv.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.fillStyle = isNight() ? 'rgba(48, 42, 38, .96)' : 'rgba(232, 224, 212, .96)';
    ctx.fillRect(0, 0, rect.width, rect.height);
    ctx.fillStyle = isNight() ? 'rgba(210, 198, 184, .55)' : 'rgba(130, 115, 100, .65)';
    ctx.font = '500 14px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('用手指轻轻滑动，擦开雾气', rect.width / 2, rect.height / 2 + 5);
    var drawing = false, strokes = 0;
    function wipe(ev) {
      if (!drawing) return;
      var r = cv.getBoundingClientRect();
      var cx = (ev.touches ? ev.touches[0].clientX : ev.clientX) - r.left;
      var cy = (ev.touches ? ev.touches[0].clientY : ev.clientY) - r.top;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(cx, cy, 26, 0, Math.PI * 2);
      ctx.fill();
      strokes++;
      if (strokes > 26 && !cv.classList.contains('cleared')) {
        cv.classList.add('cleared');
        if (ps) ps.mistCleared = true;
        var mb = document.getElementById('mist-more');
        if (mb) mb.style.display = 'flex';
        var ms = document.getElementById('mist-skip');
        if (ms) ms.style.display = 'none';
      }
    }
    cv.addEventListener('pointerdown', function (e) { drawing = true; wipe(e); });
    cv.addEventListener('pointermove', wipe);
    window.addEventListener('pointerup', function () { drawing = false; }, { passive: true });
  }
  function bindHoldWarm() {
    var btn = document.getElementById('hold-btn');
    if (!btn) return;
    var prog = document.getElementById('hold-prog');
    var lbl = document.getElementById('hold-label');
    var tip = document.getElementById('hold-tip');
    var CIRC = 428;
    var count = (ps && ps.warmCount) || 0;
    var ms = count > 0 ? 4000 : 0;
    var resetTid = null;
    function updateTip() {
      if (!tip) return;
      tip.textContent = count > 0
        ? '已完成 ' + count + ' 次 · 想再缓一会儿，可以继续长按'
        : '按住圆圈，感受温度慢慢散开';
    }
    function updateUI() {
      var ratio = Math.min(1, ms / 4000);
      if (prog) prog.style.strokeDashoffset = String(CIRC * (1 - ratio));
    }
    updateUI();
    updateTip();
    function startHold(e) {
      e.preventDefault();
      if (resetTid) { clearTimeout(resetTid); resetTid = null; }
      if (ms >= 4000) {
        ms = 0;
        btn.classList.remove('done');
        if (prog) {
          prog.style.transition = 'none';
          prog.style.strokeDashoffset = String(CIRC);
          prog.getBoundingClientRect();
          prog.style.transition = '';
        }
      }
      btn.classList.add('holding');
      if (lbl) lbl.textContent = '继续按住…';
      if (holdTimer) clearInterval(holdTimer);
      holdTimer = setInterval(function () {
        ms += 50;
        updateUI();
        if (ms >= 4000) {
          clearInterval(holdTimer); holdTimer = null;
          count++;
          if (ps) { ps.warmCount = count; ps.warmDone = true; }
          btn.classList.remove('holding'); btn.classList.add('done');
          if (lbl) lbl.textContent = '手心暖起来了';
          updateTip();
          resetTid = setTimeout(function () {
            if (!btn.classList.contains('holding') && lbl) lbl.textContent = '再长按一次';
            resetTid = null;
          }, 1200);
        }
      }, 50);
    }
    function endHold() {
      if (holdTimer) { clearInterval(holdTimer); holdTimer = null; }
      btn.classList.remove('holding');
      if (ms < 4000 && lbl) lbl.textContent = count > 0 ? '再长按一次' : '长按 4 秒';
    }
    btn.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    btn.addEventListener('pointerdown', startHold);
    btn.addEventListener('pointerup', endHold);
    btn.addEventListener('pointerleave', endHold);
    btn.addEventListener('pointercancel', endHold);
    var autoBtn = document.getElementById('warm-auto-btn');
    if (autoBtn) {
      autoBtn.addEventListener('click', function () {
        if (holdTimer) return;
        startHold({ preventDefault: function () {} });
      });
    }
  }
  function bindRipplePond() {
    var pond = document.getElementById('ripple-pond');
    if (!pond) return;
    var lastTap = 0;
    function triggerRipple(clientX, clientY) {
      var now = Date.now();
      var hint = document.getElementById('ripple-hint');
      if (now - lastTap < 1200) {
        if (hint) hint.textContent = '先静听一两秒，听到下一个声音再点';
        return;
      }
      lastTap = now;
      var r = pond.getBoundingClientRect();
      var x = (typeof clientX === 'number') ? (clientX - r.left) : (r.width / 2);
      var y = (typeof clientY === 'number') ? (clientY - r.top) : (r.height / 2);
      var w = document.createElement('span');
      w.className = 'ripple-wave';
      w.style.left = x + 'px'; w.style.top = y + 'px';
      pond.appendChild(w);
      setTimeout(function () { if (w.parentNode) w.parentNode.removeChild(w); }, 1850);
      if (ps) {
        ps.ripples = (ps.ripples || 0) + 1;
        if (hint) {
          hint.textContent = ps.ripples >= 3
            ? '已听见 ' + ps.ripples + ' 种声音，可以继续，也可以再听一会儿'
            : '已听见 ' + ps.ripples + ' / 3 种声音 · 静听下一个声音再点';
        }
      }
    }
    pond.addEventListener('pointerdown', function (e) { triggerRipple(e.clientX, e.clientY); });
    pond.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); triggerRipple(); }
    });
  }
  function startBreathLoop() {
    stopStageTimers();
    var target = (ps && ps.bmin === 3) ? 9 : 3;
    var cycle = 0;
    function runPhase(phase) {
      var orb = document.getElementById('breath-orb');
      var sub = document.getElementById('breath-sub');
      if (!orb || !sub) return;
      orb.className = 'breath ' + phase;
      if (phase === 'inhale') {
        cycle++;
        orb.textContent = '轻轻吸气';
        sub.textContent = cycle <= target
          ? '第 ' + cycle + ' / ' + target + ' 次呼吸 · 吸气 4 秒'
          : '第 ' + cycle + ' 次呼吸（已完成 ' + target + ' 次，可随时继续）';
        breathTid = setTimeout(function () { runPhase('hold'); }, 4000);
      } else if (phase === 'hold') {
        orb.textContent = '停一下';
        sub.textContent = '轻轻停 1 秒';
        breathTid = setTimeout(function () { runPhase('exhale'); }, 1000);
      } else {
        orb.textContent = '慢慢呼出';
        sub.textContent = cycle >= target ? '已完成 ' + target + ' 次，可以继续，也可以再呼吸一会儿' : '慢慢呼出 5 秒，松开肩膀';
        breathTid = setTimeout(function () { runPhase('inhale'); }, 5000);
      }
    }
    breathTid = setTimeout(function () { runPhase('inhale'); }, 200);
  }

  function route() {
    var parts = (location.hash || '#/home').replace('#/', '').split('/');
    return { name: parts[0] || 'home', arg: parts[1], arg2: parts[2] };
  }

  function soundName(key) {
    for (var i = 0; i < CONTENT.sounds.length; i++) if (CONTENT.sounds[i].key === key) return CONTENT.sounds[i].name;
    return '背景音';
  }

  function head(canBack, showTheme) {
    var left = canBack ? '<button class="bar-back" data-act="back">' + ico('back') + '返回</button>' : '<span></span>';
    var audioPill = sound.active
      ? '<button class="audio-pill" data-act="stop-sound" aria-label="暂停背景音">' + ico('pause', 'ico-sm') + esc(soundName(sound.active)) + '</button>'
      : '';
    var themeBtn = showTheme ? '<button class="theme-btn" data-act="theme" aria-label="切换日夜">' + ico(isNight() ? 'sun' : 'moon', 'ico-sm') + '</button>' : '';
    var right = (audioPill || themeBtn) ? ('<div class="bar-right">' + audioPill + themeBtn + '</div>') : '';
    bar.innerHTML = (canBack || audioPill || showTheme) ? (left + right) : '';
  }

  function renderTabs(name) {
    var topTabs = ['home', 'explore', 'tools', 'history'];
    var show = topTabs.indexOf(name) !== -1;
    tabbar.classList.toggle('hidden', !show);
    document.body.classList.toggle('no-tabs', !show);
    if (!show) return;
    var items = [
      { id: 'home', icon: 'home', label: '此刻' },
      { id: 'explore', icon: 'grid', label: '方式' },
      { id: 'tools', icon: 'corner', label: '小角落' },
      { id: 'history', icon: 'clock', label: '足迹' }
    ];
    tabbar.innerHTML = '<div class="tabbar-inner">' + items.map(function (t) {
      return '<a class="tab-item' + (name === t.id ? ' on' : '') + '" href="#/' + t.id + '">' +
        ico(t.icon, 'ico-lg') + '<span>' + t.label + '</span></a>';
    }).join('') + '</div>';
  }

  function exCard(type, showFav, showState) {
    var k = resolveType(type), m = CONTENT.practiceMeta[k];
    if (!m) return '';
    var fav = isFav(k);
    var favHtml = showFav ? '<button type="button" class="fav-btn' + (fav ? ' on' : '') + '" data-act="fav" data-v="' + k + '" aria-label="' + (fav ? '取消收藏' : '收藏') + esc(m.name) + '" aria-pressed="' + (fav ? 'true' : 'false') + '">' + ico(fav ? 'heartFill' : 'heart', 'ico-sm') + '</button>' : '';
    var stateHtml = (showState && m.state) ? '<div class="state-kicker">' + esc(m.state) + '</div>' : '';
    return '<div class="card-shell' + (showFav ? ' has-fav' : '') + '">' +
      '<a class="card click ' + m.tint + '" href="#/practice/' + k + '">' +
      stateHtml +
      '<div class="card-head"><span class="name">' + esc(m.name) + '</span>' +
      '<div class="card-right"><span class="tag">' + esc(m.dur) + '</span></div></div>' +
      '<div class="desc">' + esc(m.desc) + '</div></a>' + favHtml + '</div>';
  }

  function noteBannerHtml(note) {
    if (!note) return '';
    return '<div class="note-banner">' +
      '<span class="note-banner-icon">' + ico('mail', 'ico-sm') + '</span>' +
      '<div><div class="note-banner-label">你留给自己的纸条 · ' + esc(note.scene) + '</div>' +
      '<div class="note-banner-text">' + esc(note.text) + '</div></div></div>';
  }

  // ---- 各视图 ----
  function vHome() {
    head(false, true);
    var night = isNight();
    var favs = getFavs();
    var picks = favs.length ? favs.slice(0, 2) : (night ? ['breathe', 'book'] : ['book', 'sense']);
    var secLabel = favs.length ? '我收藏的方式' : (night ? '适合今晚' : '也可以直接试试');
    var note = night ? pickMatchingNote() : null;
    return '<div class="orb-wrap">' +
      (catSay ? '<div class="orb-bubble">' + esc(catSay) + '</div>' : '') +
      '<button type="button" class="ambient-orb" data-act="pet" aria-label="轻触暖光"></button>' +
      '</div>' +
      '<div class="title center">' + esc(night ? CONTENT.home.nightTitle : CONTENT.home.dayTitle) + '</div>' +
      '<div class="sub center">' + esc(night ? CONTENT.home.nightSub : CONTENT.home.daySub) + '</div>' +
      noteBannerHtml(note) +
      '<a class="btn" href="#/quick">先缓 30 秒</a>' +
      '<a class="btn ghost" href="#/guided">我想慢慢说一说</a>' +
      '<div class="sec-title">' + secLabel + '</div>' +
      picks.map(function (t) { return exCard(t, false, false); }).join('') +
      '<div class="whisper">' + esc(homeWhisper) + '</div>';
  }

  function vQuick() {
    head(true, false);
    return '<div class="p-meta"><div><div class="p-name">先缓 30 秒 · 3 次轻柔呼吸</div></div></div>' +
      '<div class="title">先给自己 30 秒</div>' +
      '<div class="sub">跟着光圈慢慢呼吸 3 次，稳一点就可以放下手机。</div>' +
      '<div class="guide-stage">' +
        '<div class="breath-wrap">' +
          '<div class="breath" id="breath-orb">准备…</div>' +
          '<div class="breath-sub" id="breath-sub">吸气 4 秒 · 停 1 秒 · 呼出 5 秒</div>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="btn" data-act="quick-done">' + (isNight() ? '先去休息' : '回到眼前的事') + '</button>' +
      '<a class="btn ghost" href="#/practice/notice">还是在想，直接带我缓一缓</a>' +
      '<div class="row-links">' +
        '<a class="btn link" href="#/explore">我想选别的方式</a>' +
        '<a class="btn link" href="#/guided">慢慢说一说</a>' +
      '</div>';
  }

  function vExplore() {
    head(false, true);
    var list = CONTENT.exploreOrder || ['breathe', 'book', 'friend', 'label', 'step', 'sense'];
    return '<div class="title">按此刻的状态挑一个</div>' +
      '<div class="sub">找到最贴近你现在感受的那一张，点心形收藏到首页。</div>' +
      list.map(function (t) { return exCard(t, true, true); }).join('');
  }

  function vTools() {
    head(false, true);
    var ncount = getNotes().length;
    var pcount = getPark().length;
    return '<div class="title">小角落</div><div class="sub">平时状态还平静时，也可以来这里准备一下。</div>' +
      '<a class="card click tint-blue tool-featured" style="text-decoration:none;color:inherit" href="#/sound">' +
        '<div class="tool-badge badge-blue">' + ico('rain', 'ico-lg') + '</div>' +
        '<div class="tool-featured-body">' +
          '<div class="card-head"><span class="name">安静背景音</span><span class="tag">' + (sound.active ? '播放中' : '伴睡 / 放空') + '</span></div>' +
          '<div class="desc">细雨、晚风与暖炉，支持定时渐弱关闭</div>' +
        '</div></a>' +
      '<div class="grid2">' +
        '<a class="card click tint-amber" style="text-decoration:none;color:inherit" href="#/plan">' +
          '<div><div class="tool-badge badge-amber">' + ico('mail') + '</div><div class="name">下次又想起时</div></div>' +
          '<div class="desc">' + (ncount ? '已留 ' + ncount + ' 张纸条，下次会自动浮现' : '给下次的自己留张纸条') + '</div></a>' +
        '<a class="card click tint-sage" style="text-decoration:none;color:inherit" href="#/park">' +
          '<div><div class="tool-badge badge-sage">' + ico('tray') + '</div><div class="name">暂放一步</div></div>' +
          '<div class="desc">' + (pcount ? '暂放着 ' + pcount + ' 件事' : '先放着，到时再决定') + '</div></a>' +
      '</div>' +
      '<div class="sec-title">安静玩一会儿</div><div class="sec-sub">慢慢玩，轻轻占住注意力</div>' +
      '<div class="grid2">' +
        '<a class="card click tint-rose" style="text-decoration:none;color:inherit" href="#/game-hue">' +
          '<div><div class="tool-badge badge-rose">' + ico('palette') + '</div><div class="name">温柔色阶</div></div>' +
          '<div class="desc">把打乱的暖色块慢慢排顺</div></a>' +
        '<a class="card click tint-amber" style="text-decoration:none;color:inherit" href="#/game-match">' +
          '<div><div class="tool-badge badge-amber">' + ico('cards') + '</div><div class="name">暖窗翻牌</div></div>' +
          '<div class="desc">翻开六对安静的小图案</div></a>' +
      '</div>';
  }

  function vSound() {
    head(true, true);
    var presets = [0, 10, 20, 30, 60];
    var remText = (sound.active && sound.endAt)
      ? '剩余 ' + fmtRem(sound.endAt - Date.now()) + ' 后渐弱关闭'
      : (sound.timerMin ? '已设为 ' + sound.timerMin + ' 分钟后渐弱关闭' : '持续播放');
    return '<div class="orb-wrap"><div class="ambient-orb rest"></div></div>' +
      '<div class="title center">安静背景音</div>' +
      '<div class="sub center">选一种声音，陪你放空或休息。</div>' +
      CONTENT.sounds.map(function (s) {
        var on = sound.active === s.key;
        return '<button type="button" class="card click sound-card' + (on ? ' active' : '') + '" data-act="sound" data-v="' + s.key + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
          '<div class="card-head"><span class="name">' + esc(s.name) + '</span>' +
          '<span class="sound-status">' + ico(on ? 'pause' : 'play', 'ico-sm') + (on ? '播放中' : '播放') + '</span></div>' +
          '<div class="desc">' + esc(s.desc) + '</div></button>';
      }).join('') +
      '<div class="card timer-box">' +
        '<div class="card-head"><span class="name">定时渐弱关闭</span><span class="timer-val" id="sound-val">' + (sound.timerMin ? sound.timerMin + ' 分钟' : '不定时') + '</span></div>' +
        '<input class="slider" id="sound-slider" type="range" min="0" max="60" step="1" value="' + sound.timerMin + '" />' +
        '<div class="timer-row"><span id="sound-rem">' + remText + '</span><span>最长 60 分钟</span></div>' +
        '<div style="margin-top:6px">' +
        presets.map(function (m) {
          return '<button class="chip' + (sound.timerMin === m ? ' on' : '') + '" data-act="stimer" data-v="' + m + '">' + (m ? m + ' 分钟' : '不定时') + '</button>';
        }).join('') + '</div></div>';
  }

  function vGameHue() {
    head(true, true);
    if (!hueG) initHue(0);
    var pal = HUE_PALETTES[hueG.pIdx];
    return '<div class="title">温柔色阶</div>' +
      '<div class="sub">两端带小圆点的色块是固定的，点两个色块交换，排成顺滑的渐变。</div>' +
      '<div style="margin-top:8px">' +
      HUE_PALETTES.map(function (p, idx) {
        return '<button class="chip' + (hueG.pIdx === idx ? ' on' : '') + '" data-act="hue-pal" data-v="' + idx + '">' + esc(p.name) + '</button>';
      }).join('') + '</div>' +
      '<div class="hue-grid">' +
      hueG.order.map(function (cIdx, pos) {
        var fixed = pos === 0 || pos === 7;
        var sel = hueG.sel === pos;
        return '<div class="hue-tile' + (fixed ? ' fixed' : '') + (sel ? ' sel' : '') + '" style="background:' + pal.colors[cIdx] + '"' +
          (fixed ? '' : ' data-act="hue-tap" data-v="' + pos + '"') + '>' +
          (fixed ? '<span class="hue-pin"></span>' : '') + '</div>';
      }).join('') + '</div>' +
      (hueG.solved ? '<div class="game-banner">排顺了，看着很舒服。</div>' : '<div class="tip center">慢慢调就行。</div>') +
      '<button class="btn ghost" data-act="hue-reset">' + (hueG.solved ? '换一组颜色' : '重新打乱') + '</button>';
  }

  function vGameMatch() {
    head(true, true);
    if (!matchG) initMatch();
    var leftPairs = matchG.deck.filter(function (c) { return !c.matched; }).length / 2;
    return '<div class="title">暖窗翻牌</div>' +
      '<div class="sub">翻开两张相同的图案配成一对，慢慢翻。</div>' +
      '<div class="match-grid">' +
      matchG.deck.map(function (c, idx) {
        var cls = 'mcard' + (c.open ? ' open' : '') + (c.matched ? ' matched' : '');
        return '<div class="' + cls + '" data-act="match-tap" data-v="' + idx + '">' +
          '<div class="mface mface-back">' + ico('moon', 'ico-sm') + '</div>' +
          '<div class="mface mface-front" style="background:' + c.tint + ';color:' + c.color + '">' + ico(c.key, 'ico-lg') + '</div>' +
          '</div>';
      }).join('') + '</div>' +
      (matchG.done ? '<div class="game-banner">全部配齐了，歇一会儿吧。</div>' : '<div class="tip center">还剩 ' + leftPairs + ' 对小图案</div>') +
      '<button class="btn ghost" data-act="match-reset">' + (matchG.done ? '再玩一局' : '重新洗牌') + '</button>';
  }

  function vPark() {
    head(true, false);
    var list = getPark();
    var out = '<div class="title">暂放一步</div><div class="sub">想到也没关系，先把下一步放这里，到时再决定。</div>';
    if (!list.length) out += '<div class="card"><div class="desc">篮子是空的。最多放 3 条具体的下一步，例如「明天下午确认会议分工」。</div></div>';
    list.forEach(function (it) {
      out += '<div class="card"><div class="card-head"><span class="name">' + esc(it.text) + '</span>' +
        '<button class="btn link h-del" data-act="pdel" data-id="' + it.id + '" style="width:auto;margin:0">移出</button></div></div>';
    });
    if (list.length < PMAX) {
      out += '<input class="input" id="park-in" maxlength="40" placeholder="写一个简短的下一步" value="' + esc(parkInput) + '" />' +
        '<button class="btn" data-act="padd">先放进篮子</button>';
    } else {
      out += '<div class="tip">篮子已满 3 条，移出一条后再放新的。</div>';
    }
    return out;
  }

  function vGuided() {
    head(true, false);
    if (!gd) gd = { step: 0, scene: '', feelings: [], note: '' };
    var g = CONTENT.guided;
    var out = '<div class="p-meta"><div><div class="dots">' + [0, 1, 2].map(function (k) {
      return '<span class="dot' + (k <= gd.step ? ' on' : '') + '"></span>';
    }).join('') + '</div><div class="p-name">先缓一缓 · ' + (gd.step + 1) + '/3</div></div></div>';

    if (gd.step === 0) {
      var savedNote = pickMatchingNote();
      if (savedNote) out += noteBannerHtml(savedNote);
      out += '<div class="title">是什么画面又冒出来了？</div>' +
        '<div class="sub">可以详细写下当时的经过，或者只写最在意的一幕。</div>' +
        '<textarea class="input" id="gd-scene" rows="5" maxlength="500" placeholder="把脑海里盘旋的那件事说出来吧…">' + esc(gd.scene) + '</textarea>' +
        '<div class="feel-grid">' +
        g.scenePrompts.map(function (p) {
          return '<button class="chip" data-act="gd-prompt" data-v="' + esc(p) + '">' + esc(p) + '</button>';
        }).join('') + '</div>' +
        '<button class="btn" id="gd-next-btn" data-act="gd-next">' + (gd.scene.trim() ? '说出来了，继续' : '先跳过，去选感受') + '</button>' +
        '<a class="btn link" href="#/practice/breathe">我现在太累了，直接呼吸放松</a>';
    } else if (gd.step === 1) {
      out += '<div class="title">想到那一幕，你现在是什么感受？</div>' +
        '<div class="sub">可以多选几个词，帮自己把混在一起的情绪认出来。</div>' +
        '<div class="feel-grid">' +
        g.feelings.map(function (f) {
          var on = gd.feelings.indexOf(f) !== -1;
          return '<button class="chip' + (on ? ' on' : '') + '" data-act="gd-feel" data-v="' + esc(f) + '">' + esc(f) + '</button>';
        }).join('') + '</div>' +
        '<textarea class="input" id="gd-note" rows="2" maxlength="160" placeholder="最让你难受或放不下的，是哪一点？（可选）">' + esc(gd.note) + '</textarea>' +
        '<button class="btn" data-act="gd-next">帮我找对应的办法</button>' +
        '<button class="btn link" data-act="gd-prev">上一步</button>';
    } else {
      var summary = [];
      if (gd.scene.trim()) {
        var snippet = gd.scene.trim().length > 26 ? gd.scene.trim().slice(0, 26) + '…' : gd.scene.trim();
        summary.push('关于<strong>「' + esc(snippet) + '」</strong>');
      }
      if (gd.feelings.length) summary.push('你此刻带着<strong>【' + esc(gd.feelings.join('、')) + '】</strong>的感受');
      if (summary.length) out += '<div class="context-banner">' + summary.join('，') + '。</div>';
      out += '<div class="title">关于这件事，现在更接近哪种情况？</div>' +
        '<div class="sub">选一个最贴近的，直接带你进入对应的动作。</div>' +
        g.branches.map(function (b) {
          return '<button type="button" class="card click ' + b.tint + '" data-act="gd-branch" data-v="' + b.target + '">' +
            '<div class="name">' + esc(b.title) + '</div>' +
            '<div class="desc">' + esc(b.desc) + '</div></button>';
        }).join('') +
        '<button class="btn link" data-act="gd-prev">上一步</button>';
    }
    return out;
  }

  function vPractice(rawType) {
    head(true, false);
    var type = resolveType(rawType);
    var steps = CONTENT.practices[type] || CONTENT.practices.breathe;
    var meta = CONTENT.practiceMeta[type] || CONTENT.practiceMeta.breathe;
    if (!ps || ps.type !== type) {
      var startIdx = (type === 'book' && sessionCtx && sessionCtx.scene) ? 1 : 0;
      ps = {
        type: type, i: startIdx, floated: false, floatCount: 0, closed: false, pushed: false,
        pickedTag: '', thoughtText: (sessionCtx && sessionCtx.scene) ? sessionCtx.scene : '',
        huntDone: [], ctxCustom: '', ripples: 0, mistCleared: false, mistIdx: 0,
        warmDone: false, warmCount: 0,
        bookTitle: (sessionCtx && sessionCtx.scene) ? sessionCtx.scene : '',
        flipped: false, sortMap: {}, bmin: 1, val: '', stepText: ''
      };
    }
    var s = steps[ps.i];
    if (isNight() && s.night) s = Object.assign({}, s, s.night);

    var out = '<div class="p-meta">' +
      '<div><div class="dots">' + steps.map(function (_, k) {
        return '<span class="dot' + (k <= ps.i ? ' on' : '') + '"></span>';
      }).join('') + '</div><div class="p-name">' + esc(meta.name) + ' · ' + (ps.i + 1) + '/' + steps.length + '</div></div>' +
      '</div>' +
      '<div class="title">' + esc(s.title) + '</div>';

    if (sessionCtx && ps.i === (type === 'book' && sessionCtx.scene ? 1 : 0) && (sessionCtx.feelings.length || sessionCtx.scene)) {
      var parts = [];
      if (sessionCtx.feelings.length) parts.push('带着<strong>【' + esc(sessionCtx.feelings.join('、')) + '】</strong>的感受');
      if (sessionCtx.scene) parts.push('关于刚刚写下的那件事');
      var toggleHtml = sessionCtx.scene ? '<button class="ctx-toggle" data-act="ctx-toggle">' + (ctxOpen ? '收起原话' : '展开原话') + '</button>' : '';
      var fullHtml = (sessionCtx.scene && ctxOpen) ? '<div class="ctx-full">' + esc(sessionCtx.scene) + (sessionCtx.note ? '\n\n最放不下的：' + esc(sessionCtx.note) : '') + '</div>' : '';
      out += '<div class="context-banner">' + parts.join('，') + '，我们一步步来。' + toggleHtml + fullHtml + '</div>';
    }

    if (s.text) out += '<div class="sub">' + esc(s.text) + '</div>';

    out += '<div class="guide-stage">';

    if (s.kind === 'noticeCard') {
      out += '<div class="mantra-card">' +
        '<div class="mantra-quote">「' + esc(s.quote) + '」</div>' +
        (ps.pickedTag ? '<div class="mantra-hint">已认出：' + esc(ps.pickedTag) + '</div>' : '<div class="mantra-hint">在心里默念一遍就好，也可以给它点个名字</div>') +
        '</div>' +
        '<div class="feel-grid" style="justify-content:center;margin-top:16px">' +
        s.tags.map(function (t) {
          return '<button type="button" class="chip' + (ps.pickedTag === t ? ' on' : '') + '" data-act="picktag" data-v="' + esc(t) + '">' + esc(t) + '</button>';
        }).join('') + '</div>';
    }
    if (s.kind === 'relax') {
      out += s.parts.map(function (pt, idx) {
        var done = ps.huntDone.indexOf(idx) !== -1;
        return '<button type="button" class="hunt-item' + (done ? ' done' : '') + '" data-act="hunt" data-v="' + idx + '" aria-pressed="' + (done ? 'true' : 'false') + '">' +
          '<span class="hunt-check">' + ico('check', 'ico-sm') + '</span>' +
          '<div><div style="font-weight:500">' + esc(pt.label) + '</div><div class="tip" style="margin-top:2px">' + esc(pt.hint) + '</div></div></button>';
      }).join('') +
      '<div class="ctx-meter">' + (ps.huntDone.length ? '已完成 ' + ps.huntDone.length + ' / ' + s.parts.length + ' 项' : '') + '</div>';
    }
    if (s.kind === 'breathe') {
      var bmin = ps.bmin || 1;
      out += '<div class="breath-wrap">' +
        '<div class="breath" id="breath-orb">准备…</div>' +
        '<div class="breath-sub" id="breath-sub">跟着圆圈的节奏慢慢来</div>' +
        '</div>' +
        '<div class="center"><button class="chip' + (bmin === 1 ? ' on' : '') + '" data-act="bmin" data-v="1">3 次呼吸（约 1 分钟）</button>' +
        '<button class="chip' + (bmin === 3 ? ' on' : '') + '" data-act="bmin" data-v="3">9 次呼吸（约 3 分钟）</button></div>';
    }
    if (s.kind === 'holdWarm') {
      var wc = ps.warmCount || 0;
      out += '<div class="hold-stage">' +
        '<button class="hold-ring-btn' + (wc > 0 ? ' done' : '') + '" id="hold-btn" type="button">' +
          '<svg class="hold-svg" viewBox="0 0 152 152"><circle class="hold-track" cx="76" cy="76" r="68"/><circle class="hold-prog" id="hold-prog" cx="76" cy="76" r="68"/></svg>' +
          '<span class="hold-label" id="hold-label">' + (wc > 0 ? '再长按一次' : '长按 4 秒') + '</span>' +
        '</button>' +
        '<div class="tip center" id="hold-tip">' + (wc > 0 ? '已完成 ' + wc + ' 次 · 想再缓一会儿，可以继续长按' : '按住圆圈，感受温度慢慢散开') + '</div>' +
        '<button type="button" class="btn link" id="warm-auto-btn">用点击代替长按（自动亮起 4 秒）</button></div>';
    }
    if (s.kind === 'ripple') {
      var rc = ps.ripples || 0;
      out += '<button type="button" class="ripple-pond" id="ripple-pond">' +
        '<div class="ripple-hint" id="ripple-hint">' + (rc >= 3 ? '已点亮 ' + rc + ' 圈声音涟漪，可以继续了' : '听见一种声音，就在水面轻点一下（' + rc + '/3）') + '</div>' +
        '</button>';
    }
    if (s.kind === 'mist') {
      var list = (isNight() && s.nightReveals) ? s.nightReveals : (s.reveals || [s.reveal || '']);
      var revText = list[(ps.mistIdx || 0) % list.length];
      out += '<div class="mist-wrap">' +
        '<div class="mist-reveal">' + esc(revText) + '</div>' +
        '<canvas class="mist-canvas' + (ps.mistCleared ? ' cleared' : '') + '" id="mist-canvas"></canvas>' +
        '</div>' +
        '<button type="button" class="btn link" id="mist-skip" data-act="mist-reveal" style="display:' + (ps.mistCleared ? 'none' : 'block') + '">直接显示提示</button>' +
        '<button type="button" class="btn ghost" id="mist-more" data-act="mist-more" style="margin-top:12px;display:' + (ps.mistCleared ? 'flex' : 'none') + '">再擦一扇窗（换一条提示）</button>';
    }
    if (s.kind === 'bookTitle') {
      out += '<textarea class="input" id="pin" rows="2" maxlength="40" placeholder="' + esc(s.placeholder) + '">' + esc(ps.bookTitle) + '</textarea>' +
        '<div class="feel-grid">' +
        s.chips.map(function (c) { return '<button class="chip" data-act="book-chip" data-v="' + esc(c) + '">' + esc(c) + '</button>'; }).join('') +
        '</div>';
    }
    if (s.kind === 'book') {
      var rawTitle = ps.bookTitle || (sessionCtx && sessionCtx.scene) || s.pageText;
      var btxt = rawTitle.length > 36 ? rawTitle.slice(0, 36) + '…' : rawTitle;
      out += '<div class="book-stage">' +
        '<div class="book-3d' + (ps.closed ? ' closed' : '') + (ps.pushed ? ' pushed' : '') + '" id="book-3d">' +
          '<div class="book-right"><div class="book-right-text">' + esc(btxt) + '</div></div>' +
          '<div class="book-front">' +
            '<div class="book-page-in"><div class="book-page-label">过去的某一页</div><div class="book-lines"></div></div>' +
            '<div class="book-cover-out"><div class="book-cover-frame"></div>' + ico('moon') + '<div class="book-cover-title">先放一旁</div></div>' +
          '</div>' +
        '</div></div>' +
        '<div id="book-action">' +
        (ps.pushed ? '<div class="sub center">桌面空出来了。把视线离开屏幕 3 秒，看看真正的手边。</div>'
          : (ps.closed ? '<button class="btn ghost" data-act="pushbook">' + esc(s.pushBtn || '推到桌面一旁') + '</button>'
            : '<button class="btn ghost" data-act="closebook">' + esc(s.btn) + '</button>')) +
        '</div>';
    }
    if (s.kind === 'labelFloat') {
      var rawLtxt = ps.thoughtText ? ps.thoughtText.trim() : '';
      var ltxt = rawLtxt ? (rawLtxt.length > 26 ? rawLtxt.slice(0, 26) + '…' : rawLtxt) : '脑海里正在转的那个念头';
      out += '<div class="float-area"><div class="thought' + (ps.floated ? ' gone' : (ps.pickedTag ? ' labeled' : '')) + '" id="float-thought">' +
        (ps.pickedTag ? '<div class="label-stamp">我注意到：' + esc(ps.pickedTag) + '</div><br>' : '') +
        '<span id="float-thought-text">' + esc(ltxt) + '</span></div></div>' +
        (!ps.floated ? '<input class="input" id="label-in" maxlength="40" style="margin-top:6px" placeholder="写下此刻盘旋的一句话（可选）" value="' + esc(ps.thoughtText || '') + '" />' : '') +
        '<div class="feel-grid" style="justify-content:center">' +
        s.tags.map(function (t) {
          return '<button class="chip' + (ps.pickedTag === t ? ' on' : '') + '" data-act="picktag" data-v="' + esc(t) + '">' + esc(t) + '</button>';
        }).join('') + '</div>' +
        '<div id="float-action" style="margin-top:10px">' +
        (ps.floated
          ? '<div class="sub center">念头还在也没关系，你可以直接继续。</div>'
          : '<button type="button" class="btn ghost" data-act="float">' + esc(ps.pickedTag ? s.btn : '先点一个标签，再让它飘远') + '</button>') +
        '</div>';
    }
    if (s.kind === 'cloudPause') {
      out += '<div class="cloud-sky">' +
        '<div class="cloud-blob"></div>' +
        '<div class="cloud-sec" id="cloud-sec">' + (s.seconds || 10) + 's</div>' +
        '<div class="cloud-sub" id="cloud-sub">静静看着云飘过就好</div>' +
        '</div>' +
        '<button class="btn ghost" id="cloud-more" data-act="cloud-again" style="margin-top:12px;display:none">再静看 10 秒</button>';
    }
    if (s.kind === 'context') {
      var ctxCount = ps.huntDone.length + (ps.ctxCustom && ps.ctxCustom.trim() ? 1 : 0);
      out += s.factors.map(function (f, idx) {
        var done = ps.huntDone.indexOf(idx) !== -1;
        return '<button type="button" class="hunt-item' + (done ? ' done' : '') + '" data-act="hunt" data-v="' + idx + '" aria-pressed="' + (done ? 'true' : 'false') + '">' +
          '<span class="hunt-check">' + ico('check', 'ico-sm') + '</span><span>' + esc(f) + '</span></button>';
      }).join('') +
      '<input class="input" id="ctx-custom" maxlength="60" placeholder="或者自己写一条当时的限制（可选）" value="' + esc(ps.ctxCustom || '') + '" />' +
      '<div class="ctx-meter" id="ctx-meter">' + (ctxCount ? '当时的你，已经面对了 ' + ctxCount + ' 项客观限制。' : '') + '</div>';
    }
    if (s.kind === 'friendFlip') {
      var quote = ps.val.trim() || '当时的你已经尽力了。';
      out += '<div class="flip-stage"><div class="flip-card' + (ps.flipped ? ' flipped' : '') + '" id="flip-card">' +
        '<div class="flip-face flip-front">' +
          '<textarea class="input" id="pin" rows="2" maxlength="70" style="margin-top:0" placeholder="' + esc(s.placeholder) + '">' + esc(ps.val) + '</textarea>' +
          '<div class="feel-grid" style="margin-top:8px">' +
          s.chips.map(function (c) { return '<button class="chip" data-act="chip" data-v="' + esc(c) + '">' + esc(c) + '</button>'; }).join('') +
          '</div>' +
        '</div>' +
        '<div class="flip-face flip-back">' +
          '<div class="flip-tag">送给此刻的自己</div>' +
          '<div class="flip-quote">「' + esc(quote) + '」</div>' +
          '<div class="tip" style="margin-top:10px">在心里慢声念给自己听一遍</div>' +
        '</div>' +
      '</div></div>' +
      (!ps.flipped ? '<button class="btn ghost" style="margin-top:14px" data-act="do-flip">' + esc(s.btn) + '</button>' : '') +
      '<button class="btn link" id="unflip-btn" data-act="unflip" style="display:' + (ps.flipped ? 'block' : 'none') + '">翻回去改一句</button>';
    }
    if (s.kind === 'sort') {
      var sortedCount = Object.keys(ps.sortMap).length;
      out += s.items.map(function (item, idx) {
        var choice = ps.sortMap[idx] || '';
        return '<div class="sort-row"><div class="sort-text">' + esc(item) + '</div>' +
          '<div class="sort-btns">' +
            '<button class="sort-btn' + (choice === 'past' ? ' on-past' : '') + '" data-act="sort-pick" data-v="' + idx + ':past">交给过去</button>' +
            '<button class="sort-btn' + (choice === 'now' ? ' on-now' : '') + '" data-act="sort-pick" data-v="' + idx + ':now">现在能微调</button>' +
          '</div></div>';
      }).join('') +
      '<div class="ctx-meter">' + (sortedCount ? '已归类 ' + sortedCount + ' / ' + s.items.length + ' 项 · 把力气留给「现在能微调」的部分' : '') + '</div>';
    }
    if (s.kind === 'input') {
      out += '<textarea class="input" id="pin" rows="3" maxlength="80" placeholder="' + esc(s.placeholder) + '">' + esc(ps.val) + '</textarea><div>' +
        s.chips.map(function (c) { return '<button class="chip" data-act="chip" data-v="' + esc(c) + '">' + esc(c) + '</button>'; }).join('') +
        '</div>' +
        (ps.type === 'step' ? '<button class="park-btn" id="park-step-btn" data-act="park-step" style="display:' + (ps.val.trim() ? 'inline-flex' : 'none') + '">' + ico('tray', 'ico-sm') + (parkedDone ? '已存入「暂放一步」' : '顺手存进「暂放一步」') + '</button>' : '');
    }
    if (s.kind === 'exit') {
      if (ps.type === 'step' && ps.stepText) {
        out += '<div class="context-banner" style="margin-bottom:14px">你定好的一小步：<strong>「' + esc(ps.stepText) + '」</strong></div>';
      }
      out += s.options.map(function (o) {
        return '<button type="button" class="card click" data-act="exit" data-to="' + o.to + '"><div class="name">' + esc(isNight() && o.night ? o.night : o.label) + '</div></button>';
      }).join('');
    }

    out += '</div>';

    if (s.kind !== 'exit') {
      if (ps.type === 'step' && s.kind === 'input' && parkedDone) {
        out += '<button type="button" class="btn" data-act="exit" data-to="parked">存好了，先到这里</button>';
      } else {
        out += '<button type="button" class="btn" id="p-next-btn" data-act="next">' + esc(s.nextLabel || '下一步') + '</button>';
      }
    }
    out += '<div class="row-links">' +
      (ps.i > 0 ? '<button type="button" class="btn link" data-act="prev">上一步</button>' : '') +
      '<button type="button" class="btn link" data-act="end">先到这里</button>' +
      '</div>';
    return out;
  }

  function vFinish(to, ptype) {
    head(false, false);
    if (!fin) {
      var w = CONTENT.whispers[Math.floor(Math.random() * CONTENT.whispers.length)];
      fin = { answered: false, harder: false, feel: '', saved: false, hid: null, ptype: ptype, to: to, whisper: w };
    }
    var msg = (isNight() && CONTENT.finishNight[to]) || CONTENT.finishText[to] || CONTENT.finishText.end;
    var sleep = fin.answered && !fin.harder;
    var showSoundLink = (to === 'rest' || isNight());
    var saveBtn = '<button type="button" class="btn link" data-act="save-history">' + (fin.saved ? '已保存到足迹' : '把这次保存到足迹') + '</button>';
    var out = '<div class="orb-wrap"><div class="ambient-orb' + (sleep ? ' rest' : '') + '"></div></div>' +
      '<div class="title center">' + esc(msg) + '</div>' +
      '<div class="sub center">念头还在，也可以先去做你选的事。</div>';
    if (!fin.answered) {
      out += '<div class="card"><div class="name">现在更容易回到你想做的事了吗？</div><div>' +
        '<button type="button" class="chip" data-act="ans" data-v="easier">更容易</button>' +
        '<button type="button" class="chip" data-act="ans" data-v="same">差不多</button>' +
        '<button type="button" class="chip" data-act="ans" data-v="harder">更难</button></div></div>' +
        '<div class="row-links">' +
          '<button type="button" class="btn link" data-act="skip">跳过</button>' +
          saveBtn +
        '</div>';
    } else if (fin.harder) {
      out += '<div class="card"><div class="name">谢谢你告诉我。</div><div class="desc">先停下来，休息一下，或者找一个信任的人说说话。</div></div>' +
        '<a class="btn" href="#/sound">' + ico('rain', 'ico-sm') + '听一会儿细雨 / 晚风</a>' +
        '<a class="btn ghost" href="#/home">先回首页</a>' +
        '<div class="row-links">' + saveBtn + '</div>';
    } else {
      out += '<div class="whisper">' + esc(fin.whisper) + '</div>' +
        '<div class="tip center">光线暗下来了，你也放下手机吧。</div>' +
        (showSoundLink ? '<a class="btn" href="#/sound">' + ico('rain', 'ico-sm') + '听一会儿细雨 / 晚风</a>' : '') +
        '<a class="btn ghost" href="#/home">回首页</a>' +
        '<div class="row-links">' + saveBtn + '</div>';
    }
    return out;
  }

  function vHistory() {
    head(false, true);
    var list = getHistory();
    var out = '<div class="title">我的足迹</div><div class="sub">只记录你主动保存下来的使用足迹。</div>';
    if (!list.length) {
      out += '<div class="card"><div class="desc">还没有保存的足迹。在结束页点「把这次保存到足迹」，记录才会留在这里。</div></div>' +
        '<a class="btn" href="#/quick">先缓 30 秒</a>' +
        '<a class="btn link" href="#/about">关于与隐私</a>';
      return out;
    }
    function periodOf(ts) {
      var h = new Date(ts).getHours();
      return h >= 22 || h < 6 ? '深夜' : h < 12 ? '上午' : h < 18 ? '下午' : '晚上';
    }
    var summaryText = '';
    if (list.length === 1) {
      var one = list[0];
      var oneEx = CONTENT.exitLabel[one.to] || '先到这里';
      var oneFeel = one.feel && CONTENT.feelLabel[one.feel] ? '，反馈是「' + CONTENT.feelLabel[one.feel] + '」' : '';
      summaryText = periodOf(one.ts) + '使用过 1 次，你选择了「' + oneEx + '」' + oneFeel + '。';
    } else {
      var pCounts = {}, easierNames = [];
      list.forEach(function (it) {
        var pd = periodOf(it.ts);
        pCounts[pd] = (pCounts[pd] || 0) + 1;
        var k = resolveType(it.type);
        var nm = (CONTENT.practiceMeta[k] || CONTENT.practiceMeta.breathe).name;
        if (it.feel === 'easier' && easierNames.indexOf(nm) === -1) easierNames.push(nm);
      });
      var pList = Object.keys(pCounts).map(function (p) { return p + ' ' + pCounts[p] + ' 次'; }).join('、');
      summaryText = '共保存 ' + list.length + ' 条记录（打开时段：' + pList + '）。' +
        (easierNames.length ? '曾标记「更容易」的方式：' + easierNames.join('、') + '。' : '');
    }

    out += '<div class="card">' +
      '<div class="name">记录概览</div>' +
      '<div class="desc" style="margin-top:6px">' + esc(summaryText) + '</div></div>';

    list.forEach(function (it) {
      var k = resolveType(it.type);
      var m = CONTENT.practiceMeta[k] || CONTENT.practiceMeta.breathe;
      var ex = CONTENT.exitLabel[it.to] || '先到这里';
      var fl = it.feel && CONTENT.feelLabel[it.feel] ? '<span class="tag">' + esc(CONTENT.feelLabel[it.feel]) + '</span>' : '';
      out += '<div class="card h-item">' +
        '<div class="card-head"><span class="name"><i class="sdot" style="background:' + m.dot + '"></i>' + esc(m.name) + '</span>' + fl + '</div>' +
        '<div class="desc">' + esc(fmtTime(it.ts)) + ' · ' + esc(ex) + '</div>' +
        '<button class="btn link h-del" data-act="hdel" data-id="' + it.id + '">删除</button></div>';
    });
    out += '<a class="btn link" href="#/about">关于与隐私</a>';
    return out;
  }

  function vPlan() {
    head(true, false);
    var notes = getNotes();
    var out = '<div class="title">下次又想起时</div><div class="sub">趁现在还平静，给下次卡住的自己留张纸条。下次点「我想慢慢说一说」时会自动浮现。</div>';
    if (!notes.length) out += '<div class="card"><div class="desc">还没有纸条。写一张，留给下次的自己。</div></div>';
    notes.forEach(function (n) {
      out += '<div class="card"><div class="desc">' + esc(n.scene) + '</div><div class="name">' + esc(n.text) + '</div>' +
        '<button class="btn link h-del" data-act="del" data-id="' + n.id + '">删除</button></div>';
    });
    out += notes.length >= MAX ? '<div class="tip">纸条已满 5 张，删掉一张后可以再写。</div>'
      : '<a class="btn" href="#/plan-edit">写一张新纸条</a>';
    out += '<div class="tip">纸条存在这个浏览器里。</div>';
    return out;
  }

  function vPlanEdit() {
    head(true, false);
    if (!pe) pe = { scene: '', action: '', self: '', text: '' };
    function chips(list, cur, act) {
      return list.map(function (v) {
        return '<button class="chip' + (cur === v ? ' on' : '') + '" data-act="' + act + '" data-v="' + esc(v) + '">' + esc(v) + '</button>';
      }).join('');
    }
    return '<div class="title">写一张纸条</div><div class="tip">写场景和做法。</div>' +
      '<div class="sub" style="margin-top:18px">1. 什么时候容易这样？</div><div>' + chips(CONTENT.scenes, pe.scene, 'pscene') + '</div>' +
      '<input class="input" id="pe-scene" maxlength="20" placeholder="或者自己写一个场景" value="' + esc(pe.scene) + '" />' +
      '<div class="sub" style="margin-top:18px">2. 到时候，你愿意试试什么？</div><div>' + chips(CONTENT.actions, pe.action, 'pact') + '</div>' +
      '<input class="input" id="pe-action" maxlength="30" placeholder="或者自己写一个做法" value="' + esc(pe.action) + '" />' +
      '<div class="sub" style="margin-top:18px">3. 想对自己说一句吗？（可选）</div><div>' + chips(CONTENT.selfSentences, pe.self, 'pself') + '</div>' +
      '<div class="sub" style="margin-top:18px">纸条内容（可以再改）</div>' +
      '<textarea class="input" id="pe-text" rows="3" maxlength="100" placeholder="选好上面的内容后，这里会自动生成">' + esc(pe.text) + '</textarea>' +
      '<button class="btn" data-act="save">保存纸条</button>';
  }

  function vAbout() {
    head(true, false);
    function c(n, d) { return '<div class="card"><div class="name">' + n + '</div><div class="desc">' + d + '</div></div>'; }
    var fbBtn = CONTENT.feedbackUrl
      ? '<a class="btn" href="' + esc(CONTENT.feedbackUrl) + '" target="_blank" rel="noopener">提一点建议</a>'
      : '<button class="btn" data-act="feedback-tip">提一点建议</button>';
    return '<div class="title">关于「先停一下」</div>' +
      c('它是什么', '一款在反复回想时帮你短暂喘息、重新回到当下的轻量自助工具，参考了相关心理学方法。') +
      c('本地存储与隐私', '纸条、暂放事项、收藏和足迹保存在当前浏览器的本地存储（localStorage）中，不会上传到服务器；使用无痕模式、清除浏览器数据或更换设备时，记录会被清空。本地存储未做额外加密。') +
      '<div class="card"><div class="name">使用体验反馈</div><div class="desc">如果哪一步觉得顺手，或者哪里让你觉得别扭，欢迎告诉我。</div>' + fbBtn + '</div>' +
      '<button class="btn link" data-act="clear">清除我的所有本地数据</button>';
  }

  var lastKey = '';
  function render() {
    var r = route();
    var name = r.name === 'choose' ? 'explore' : r.name;
    var key = name + '/' + (r.arg || '') + '/' + (r.arg2 || '');
    if (key !== lastKey) {
      if (name !== 'practice') { ps = null; parkedDone = false; ctxOpen = false; }
      if (name !== 'finish') fin = null;
      if (name !== 'plan-edit') pe = null;
      if (name !== 'guided') gd = null;
      if (name !== 'guided' && name !== 'practice' && name !== 'finish') sessionCtx = null;
      if (name !== 'home') catSay = '';
      lastKey = key;
      window.scrollTo(0, 0);
    }
    renderTabs(name);
    var views = {
      home: vHome, quick: vQuick, explore: vExplore, tools: vTools, sound: vSound, park: vPark,
      'game-hue': vGameHue, 'game-match': vGameMatch,
      guided: vGuided,
      practice: function () { return vPractice(r.arg); },
      finish: function () { return vFinish(r.arg, r.arg2); },
      history: vHistory, plan: vPlan, 'plan-edit': vPlanEdit, about: vAbout
    };
    app.innerHTML = (views[name] || vHome)();
    stopStageTimers();
    if (name === 'quick') {
      ps = { bmin: 1 };
      startBreathLoop();
    } else if (name === 'practice' && ps) {
      var st = (CONTENT.practices[ps.type] || CONTENT.practices.breathe)[ps.i];
      if (st && isNight() && st.night) st = Object.assign({}, st, st.night);
      if (st && st.kind === 'breathe') startBreathLoop();
      if (st && st.kind === 'holdWarm') bindHoldWarm();
      if (st && st.kind === 'ripple') bindRipplePond();
      if (st && st.kind === 'mist' && !ps.mistCleared) setTimeout(initMistCanvas, 40);
      if (st && st.kind === 'cloudPause') startCloudLoop(st.seconds || 10);
    }
  }

  function rebuildText() {
    if (!pe.scene || !pe.action) return;
    var t = '如果' + pe.scene + '又开始反复想，我就' + pe.action + '。';
    if (pe.self) t += '提醒自己：' + pe.self + '。';
    pe.text = t;
  }

  // ---- 事件处理 ----
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var act = el.dataset.act, v = el.dataset.v;
    if (act === 'fav') { e.stopPropagation(); toggleFav(v); render(); return; }
    if (act === 'go-practice') { location.hash = '#/practice/' + resolveType(v); return; }
    if (act === 'back') { if (history.length > 1) history.back(); else location.hash = '#/home'; }
    else if (act === 'theme') { toggleNight(); }
    else if (act === 'stop-sound') { stopSound(); render(); }
    else if (act === 'ctx-toggle') { ctxOpen = !ctxOpen; render(); }
    else if (act === 'feedback-tip') { alert('公开前只需在 content.js 的 feedbackUrl 里填入你的腾讯问卷或飞书表单链接，这里就会直接跳转。'); }
    else if (act === 'pet') {
      var lines = CONTENT.home.catLines;
      catSay = lines[Math.floor(Math.random() * lines.length)];
      render();
    }
    else if (act === 'gd-prompt') { gd.scene = gd.scene ? (gd.scene + ' ' + v) : v; render(); }
    else if (act === 'gd-feel') {
      var fi = gd.feelings.indexOf(v);
      if (fi === -1) gd.feelings.push(v); else gd.feelings.splice(fi, 1);
      render();
    }
    else if (act === 'gd-next') {
      gd.step = Math.min(2, gd.step + 1); window.scrollTo(0, 0); render();
    }
    else if (act === 'gd-prev') { gd.step = Math.max(0, gd.step - 1); window.scrollTo(0, 0); render(); }
    else if (act === 'gd-branch') {
      sessionCtx = { scene: gd.scene.trim(), feelings: gd.feelings.slice(), note: gd.note.trim() };
      location.hash = '#/practice/' + v;
    }
    else if (act === 'park-step') {
      if (ps && ps.val.trim() && !parkedDone) {
        var pl = getPark();
        if (pl.length < PMAX) {
          pl.unshift({ id: Date.now(), text: ps.val.trim() });
          save(PKEY, pl);
          parkedDone = true;
          render();
        } else {
          alert('暂放篮已满 3 条，可以先去「小角落 → 暂放一步」移出一条。');
        }
      }
    }
    else if (act === 'quick-done') { location.replace('#/finish/' + (isNight() ? 'rest' : 'back') + '/quick'); }
    else if (act === 'mist-more') { ps.mistIdx = (ps.mistIdx || 0) + 1; ps.mistCleared = false; render(); }
    else if (act === 'mist-reveal') {
      if (ps) ps.mistCleared = true;
      var mcv = document.getElementById('mist-canvas');
      if (mcv) mcv.classList.add('cleared');
      var mskip = document.getElementById('mist-skip');
      if (mskip) mskip.style.display = 'none';
      var mmore = document.getElementById('mist-more');
      if (mmore) mmore.style.display = 'flex';
    }
    else if (act === 'cloud-again') { startCloudLoop(10); }
    else if (act === 'unflip') { ps.flipped = false; render(); }
    else if (act === 'next') {
      if (ps.type === 'step' && ps.val.trim()) ps.stepText = ps.val.trim();
      ps.i++; ps.floated = false; ps.closed = false; ps.pushed = false; ps.pickedTag = '';
      ps.huntDone = []; ps.ctxCustom = ''; ps.ripples = 0; ps.mistCleared = false;
      ps.warmDone = false; ps.warmCount = 0; ps.flipped = false; ps.val = ''; parkedDone = false;
      render();
    }
    else if (act === 'prev') {
      ps.i--; ps.floated = false; ps.closed = false; ps.pushed = false; ps.pickedTag = '';
      ps.huntDone = []; ps.ctxCustom = ''; ps.ripples = 0; ps.mistCleared = false;
      ps.warmDone = false; ps.warmCount = 0; ps.flipped = false; ps.val = ''; parkedDone = false;
      render();
    }
    else if (act === 'book-chip') { ps.bookTitle = v; render(); }
    else if (act === 'bmin') { ps.bmin = Number(v); render(); }
    else if (act === 'float-more') { ps.floated = false; ps.pickedTag = ''; ps.thoughtText = ''; render(); }
    else if (act === 'float') {
      if (ps.floated) return;
      if (!ps.pickedTag) {
        var fa0 = document.getElementById('float-action');
        if (fa0) fa0.querySelector('button').textContent = '先在上面选一个标签吧';
        return;
      }
      ps.floated = true;
      ps.floatCount = (ps.floatCount || 0) + 1;
      var ft = document.getElementById('float-thought');
      var fa = document.getElementById('float-action');
      var fnb = document.getElementById('p-next-btn');
      var lin = document.getElementById('label-in');
      if (lin) lin.style.display = 'none';
      if (ft) {
        ft.classList.remove('labeled');
        ft.classList.add('gone');
        if (fa) fa.innerHTML = '<div class="sub center" style="animation:fadeIn .6s ease">让它慢慢飘远…</div>';
        setTimeout(function () {
          if (fa) {
            fa.innerHTML = '<div class="sub center" style="animation:fadeIn .5s ease">念头还在也没关系，你可以直接继续。</div>';
          }
        }, 1600);
      } else { render(); }
    }
    else if (act === 'closebook') {
      if (ps.closed) return;
      ps.closed = true;
      var bk = document.getElementById('book-3d');
      var ba = document.getElementById('book-action');
      if (bk) {
        bk.classList.add('closed');
        if (ba) ba.innerHTML = '<div class="sub center" style="animation:fadeIn .5s ease">正在轻轻合上…</div>';
        setTimeout(function () {
          if (ba) ba.innerHTML = '<button class="btn ghost" data-act="pushbook" style="animation:fadeIn .4s ease">推到桌面一旁</button>';
        }, 1250);
      } else { render(); }
    }
    else if (act === 'pushbook') {
      if (ps.pushed) return;
      ps.pushed = true;
      var bk2 = document.getElementById('book-3d');
      var ba2 = document.getElementById('book-action');
      var nb2 = document.getElementById('p-next-btn');
      if (bk2) {
        bk2.classList.add('pushed');
        if (ba2) ba2.innerHTML = '<div class="sub center" style="animation:fadeIn .5s ease">桌面空出来了。把视线离开屏幕 3 秒，看看真正的手边。</div>';
        setTimeout(function () { if (nb2) nb2.style.display = 'flex'; }, 900);
      } else { render(); }
    }
    else if (act === 'do-flip') {
      ps.flipped = true;
      var fc = document.getElementById('flip-card');
      var fnb2 = document.getElementById('p-next-btn');
      if (fc) {
        var q = fc.querySelector('.flip-quote');
        if (q) q.textContent = '「' + (ps.val.trim() || '当时的你已经尽力了。') + '」';
        fc.classList.add('flipped');
        el.style.display = 'none';
        var ufb = document.getElementById('unflip-btn');
        if (ufb) ufb.style.display = 'block';
        setTimeout(function () { if (fnb2) fnb2.style.display = 'flex'; }, 1400);
      } else { render(); }
    }
    else if (act === 'sort-pick') {
      var sp = v.split(':');
      ps.sortMap[sp[0]] = sp[1];
      render();
    }
    else if (act === 'picktag') { ps.pickedTag = v; render(); }
    else if (act === 'hunt') {
      var idx = Number(v), pos = ps.huntDone.indexOf(idx);
      if (pos === -1) ps.huntDone.push(idx); else ps.huntDone.splice(pos, 1);
      render();
    }
    else if (act === 'chip') { ps.val = v; parkedDone = false; render(); }
    else if (act === 'exit') { location.replace('#/finish/' + el.dataset.to + '/' + (ps ? ps.type : 'breathe')); }
    else if (act === 'end') { location.replace('#/finish/end/' + (ps ? ps.type : 'breathe')); }
    else if (act === 'ans') {
      fin.answered = true; fin.feel = v; fin.harder = v === 'harder';
      if (fin.saved && fin.hid) updateHistoryFeel(fin.hid, v);
      render();
    }
    else if (act === 'save-history') {
      if (!fin || fin.saved) return;
      fin.hid = addHistory(fin.ptype, fin.to);
      if (fin.feel) updateHistoryFeel(fin.hid, fin.feel);
      fin.saved = true;
      render();
    }
    else if (act === 'skip') { fin.answered = true; render(); }
    else if (act === 'hdel') {
      save(HKEY, getHistory().filter(function (it) { return String(it.id) !== el.dataset.id; }));
      render();
    }
    else if (act === 'sound') { playSound(v); }
    else if (act === 'stimer') { sound.timerMin = Number(v); scheduleTimer(); render(); }
    else if (act === 'hue-pal') { initHue(Number(v)); render(); }
    else if (act === 'hue-reset') { initHue(hueG && hueG.solved ? (hueG.pIdx + 1) % HUE_PALETTES.length : (hueG ? hueG.pIdx : 0)); render(); }
    else if (act === 'hue-tap') {
      if (!hueG || hueG.solved) return;
      var pos = Number(v);
      if (hueG.sel === -1) { hueG.sel = pos; render(); }
      else if (hueG.sel === pos) { hueG.sel = -1; render(); }
      else {
        var tmp = hueG.order[hueG.sel];
        hueG.order[hueG.sel] = hueG.order[pos];
        hueG.order[pos] = tmp;
        hueG.sel = -1;
        hueG.solved = hueG.order.every(function (val, idx) { return val === idx; });
        render();
      }
    }
    else if (act === 'match-reset') { initMatch(); render(); }
    else if (act === 'match-tap') {
      if (!matchG || matchG.lock || matchG.done) return;
      var mi = Number(v), card = matchG.deck[mi];
      if (!card || card.open || card.matched) return;
      card.open = true;
      matchG.openIdx.push(mi);
      render();
      if (matchG.openIdx.length === 2) {
        var a = matchG.deck[matchG.openIdx[0]], b = matchG.deck[matchG.openIdx[1]];
        if (a.key === b.key) {
          a.matched = true; b.matched = true;
          matchG.openIdx = [];
          matchG.done = matchG.deck.every(function (c) { return c.matched; });
          setTimeout(render, 260);
        } else {
          matchG.lock = true;
          setTimeout(function () {
            a.open = false; b.open = false;
            matchG.openIdx = []; matchG.lock = false;
            if (route().name === 'game-match') render();
          }, 720);
        }
      }
    }
    else if (act === 'padd') {
      if (!parkInput.trim()) return;
      var list = getPark();
      if (list.length >= PMAX) return;
      list.unshift({ id: Date.now(), text: parkInput.trim() });
      save(PKEY, list); parkInput = ''; render();
    }
    else if (act === 'pdel') {
      save(PKEY, getPark().filter(function (it) { return String(it.id) !== el.dataset.id; }));
      render();
    }
    else if (act === 'del') {
      if (confirm('删除这张纸条？')) {
        save(KEY, getNotes().filter(function (n) { return String(n.id) !== el.dataset.id; }));
        render();
      }
    }
    else if (act === 'pscene') { pe.scene = v; rebuildText(); render(); }
    else if (act === 'pact') { pe.action = v; rebuildText(); render(); }
    else if (act === 'pself') { pe.self = pe.self === v ? '' : v; rebuildText(); render(); }
    else if (act === 'save') {
      if (!pe.scene || !pe.text.trim()) { alert('先选一个场景和做法'); return; }
      var notes = getNotes();
      if (notes.length >= MAX) { alert('纸条已满 5 张'); return; }
      notes.unshift({ id: Date.now(), scene: pe.scene, text: pe.text.trim() });
      save(KEY, notes); pe = null; history.back();
    }
    else if (act === 'clear') {
      if (confirm('清除所有数据？会删除纸条、暂放事项、收藏和使用足迹，无法恢复。')) {
        [KEY, HKEY, FKEY, PKEY].forEach(function (k) { try { localStorage.removeItem(k); } catch (err) {} });
        alert('已清除');
      }
    }
  });

  document.addEventListener('input', function (e) {
    var id = e.target.id;
    if (id === 'label-in' && ps) {
      ps.thoughtText = e.target.value;
      var lspan = document.getElementById('float-thought-text');
      var raw = ps.thoughtText.trim();
      if (lspan) lspan.textContent = raw ? (raw.length > 26 ? raw.slice(0, 26) + '…' : raw) : '脑海里正在转的那个念头';
      return;
    }
    if (id === 'ctx-custom' && ps) {
      ps.ctxCustom = e.target.value;
      var cm = document.getElementById('ctx-meter');
      var cnt = ps.huntDone.length + (ps.ctxCustom.trim() ? 1 : 0);
      if (cm) cm.textContent = cnt ? '当时的你，已经面对了 ' + cnt + ' 项客观限制。' : '';
      return;
    }
    if (id === 'pin' && ps) {
      if (ps.type === 'book' && ps.i === 0) { ps.bookTitle = e.target.value; return; }
      ps.val = e.target.value; parkedDone = false;
      var pb = document.getElementById('park-step-btn');
      if (pb) { pb.style.display = ps.val.trim() ? 'inline-flex' : 'none'; pb.innerHTML = ico('tray', 'ico-sm') + '顺手存进「暂放一步」'; }
    }
    else if (id === 'gd-scene' && gd) {
      gd.scene = e.target.value;
      var nb = document.getElementById('gd-next-btn');
      if (nb) nb.textContent = gd.scene.trim() ? '说出来了，继续' : '先跳过，去选感受';
    }
    else if (id === 'gd-note' && gd) { gd.note = e.target.value; }
    else if (id === 'sound-slider') {
      sound.timerMin = Number(e.target.value);
      scheduleTimer();
      var sv = document.getElementById('sound-val');
      if (sv) sv.textContent = sound.timerMin ? sound.timerMin + ' 分钟' : '不定时';
      var sr = document.getElementById('sound-rem');
      if (sr) sr.textContent = (sound.active && sound.endAt) ? '剩余 ' + fmtRem(sound.endAt - Date.now()) + ' 后渐弱关闭' : (sound.timerMin ? '已设为 ' + sound.timerMin + ' 分钟后渐弱关闭' : '持续播放');
    }
    else if (id === 'park-in') parkInput = e.target.value;
    else if (id === 'pe-scene') { pe.scene = e.target.value; rebuildText(); document.getElementById('pe-text').value = pe.text; }
    else if (id === 'pe-action') { pe.action = e.target.value; rebuildText(); document.getElementById('pe-text').value = pe.text; }
    else if (id === 'pe-text') pe.text = e.target.value;
  });

  window.addEventListener('hashchange', render);
  render();
})();
