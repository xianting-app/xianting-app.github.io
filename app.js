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
    check: '<polyline points="20 6 9 17 4 12"/>',
    play: '<polygon points="6 4 20 12 6 20 6 4"/>',
    pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>'
  };
  function ico(name, extra) {
    return '<svg class="ico' + (extra ? ' ' + extra : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (SVG[name] || '') + '</svg>';
  }

  // ---- 本机存储与兼容映射 ----
  function resolveType(t) {
    if (CONTENT.practiceMeta[t]) return t;
    if (CONTENT.legacyAlias && CONTENT.legacyAlias[t]) return CONTENT.legacyAlias[t];
    return 'notice';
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
  function addHistory(type, to, pre, post, feel) {
    var item = {
      id: Date.now(), ts: Date.now(), type: resolveType(type),
      to: to || 'end', feel: feel || '',
      pre: typeof pre === 'number' ? pre : null,
      post: typeof post === 'number' ? post : null
    };
    var list = getHistory();
    list.unshift(item);
    save(HKEY, list.slice(0, HMAX));
    return item.id;
  }
  function updateHistoryRecord(id, patch) {
    if (!id) return;
    save(HKEY, getHistory().map(function (it) {
      if (it.id === id) return Object.assign({}, it, patch);
      return it;
    }));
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
  function playSound(key) {
    if (sound.active === key) { stopSound(); render(); return; }
    stopSound();
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { alert('当前浏览器不支持内置背景音'); return; }
    if (!sound.ctx) sound.ctx = new AC();
    if (sound.ctx.state === 'suspended') sound.ctx.resume();
    var ctx = sound.ctx;
    var len = ctx.sampleRate * 4;
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var out = buf.getChannelData(0);
    var last = 0;
    for (var i = 0; i < len; i++) {
      var w = Math.random() * 2 - 1;
      if (key === 'rain') { out[i] = (last + 0.14 * w) / 1.14; last = out[i]; out[i] *= 1.6; }
      else if (key === 'wind') { out[i] = (last + 0.045 * w) / 1.045; last = out[i]; out[i] *= 2.4; }
      else { out[i] = (last + 0.02 * w) / 1.02; last = out[i]; out[i] *= 3.2; }
    }
    var src = ctx.createBufferSource();
    src.buffer = buf; src.loop = true;
    var filter = ctx.createBiquadFilter();
    filter.type = key === 'rain' ? 'bandpass' : 'lowpass';
    filter.frequency.value = key === 'rain' ? 1100 : (key === 'wind' ? 460 : 240);
    var gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 1.2);
    src.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
    src.start();
    sound.src = src; sound.gain = gain; sound.active = key;
    scheduleTimer();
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
        sound.gain.gain.linearRampToValueAtTime(0.0001, sound.ctx.currentTime + 2.5);
        setTimeout(function () { stopSound(); render(); }, 2600);
      } else { stopSound(); render(); }
    }, sound.timerMin * 60000);
    sound.tickId = setInterval(function () {
      var el = document.getElementById('sound-rem');
      if (el && sound.endAt) el.textContent = '剩余 ' + fmtRem(sound.endAt - Date.now()) + ' 后渐弱关闭';
    }, 1000);
  }

  // ---- 内存状态 ----
  var ps = null, fin = null, pe = null, gd = null, lastPreScore = null;
  var catSay = '', parkInput = '', parkedDone = false;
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
        if (sub2) sub2.textContent = '十秒到了。';
        if (more2) more2.style.display = 'flex';
      }
    }, 1000);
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
        ? '已完成 ' + count + ' 次 · 想再停一会儿，可以继续按住'
        : '按住圆圈 4 秒，或轻点下方按钮';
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
          if (lbl) lbl.textContent = '光圈亮了';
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
  function bindRipplePond(target) {
    var pond = document.getElementById('ripple-pond');
    if (!pond) return;
    var need = target || 2;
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
          hint.textContent = ps.ripples >= need
            ? '已听见 ' + ps.ripples + ' 种声音，可以留意下面的身体接触了'
            : '已听见 ' + ps.ripples + ' / ' + need + ' 种声音 · 静听下一个声音再点';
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
          : '第 ' + cycle + ' 次呼吸（已完成 ' + target + ' 次，可随时停下）';
        breathTid = setTimeout(function () { runPhase('hold'); }, 4000);
      } else if (phase === 'hold') {
        orb.textContent = '停一下';
        sub.textContent = '轻轻停 1 秒';
        breathTid = setTimeout(function () { runPhase('exhale'); }, 1000);
      } else {
        orb.textContent = '慢慢呼出';
        sub.textContent = cycle >= target ? '已完成 ' + target + ' 次，可以停下，也可以再呼吸一会儿' : '慢慢呼出 5 秒，松开肩膀';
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
    var left = canBack ? '<button type="button" class="bar-back" data-act="back">' + ico('back') + '返回</button>' : '<span></span>';
    var audioPill = sound.active
      ? '<button type="button" class="audio-pill" data-act="stop-sound" aria-label="暂停背景音">' + ico('pause', 'ico-sm') + esc(soundName(sound.active)) + '</button>'
      : '';
    var themeBtn = showTheme ? '<button type="button" class="theme-btn" data-act="theme" aria-label="切换日夜">' + ico(isNight() ? 'sun' : 'moon', 'ico-sm') + '</button>' : '';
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

  function scaleRowHtml(act, curVal) {
    var nums = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    return '<div class="scale-row">' + nums.map(function (n) {
      return '<button type="button" class="scale-btn' + (curVal === n ? ' on' : '') + '" data-act="' + act + '" data-v="' + n + '" aria-pressed="' + (curVal === n ? 'true' : 'false') + '">' + n + '</button>';
    }).join('') + '</div>' +
    '<div class="scale-ends"><span>0 完全不难</span><span>10 非常难</span></div>';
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

  // ---- 各视图 ----
  function vHome() {
    head(false, true);
    var night = isNight();
    return '<div class="orb-wrap">' +
      (catSay ? '<div class="orb-bubble">' + esc(catSay) + '</div>' : '') +
      '<button type="button" class="ambient-orb" data-act="pet" aria-label="轻触暖光"></button>' +
      '</div>' +
      '<div class="title center">' + esc(night ? CONTENT.home.nightTitle : CONTENT.home.dayTitle) + '</div>' +
      '<div class="sub center">' + esc(night ? CONTENT.home.nightSub : CONTENT.home.daySub) + '</div>' +
      '<a class="btn" href="#/practice/notice">带我缓一下</a>' +
      '<a class="btn ghost" href="#/quick">跟着呼吸 30 秒</a>' +
      '<div class="row-links"><a class="btn link" href="#/guided">我想慢慢说一说</a></div>' +
      '<div class="whisper">' + esc(homeWhisper) + '</div>';
  }

  function vQuick() {
    head(true, false);
    return '<div class="p-meta"><div><div class="p-name">跟着呼吸 30 秒 · 3 次轻柔呼吸</div></div></div>' +
      '<div class="title">跟着呼吸 30 秒</div>' +
      '<div class="sub">跟着光圈慢慢呼吸 3 次，想停时，随时可以停。</div>' +
      '<div class="guide-stage">' +
        '<div class="breath-wrap">' +
          '<div class="breath" id="breath-orb">准备…</div>' +
          '<div class="breath-sub" id="breath-sub">吸气 4 秒 · 停 1 秒 · 呼出 5 秒</div>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="btn" data-act="quick-done">' + (isNight() ? '先去休息' : '回到眼前的事') + '</button>' +
      '<a class="btn ghost" href="#/practice/notice">还是在想，带我缓一下</a>' +
      '<div class="row-links">' +
        '<a class="btn link" href="#/explore">我想选别的方式</a>' +
        '<a class="btn link" href="#/guided">慢慢说一说</a>' +
      '</div>';
  }

  function vExplore() {
    head(false, true);
    var out = '<div class="title">按此刻的状态挑一个</div>' +
      '<div class="sub">围绕「认出反刍 → 减少卷入 → 回到生活」组织，优先推荐前两种核心方式。</div>';
    CONTENT.exploreGroups.forEach(function (g) {
      out += '<div class="sec-title">' + esc(g.title) + '</div>' +
        '<div class="sec-sub">' + esc(g.sub) + '</div>' +
        g.items.map(function (t) { return exCard(t, true, true); }).join('');
    });
    return out;
  }

  function vTools() {
    head(false, true);
    var ncount = getNotes().length;
    var pcount = getPark().length;
    return '<div class="title">小角落</div><div class="sub">平时还平静时，可以提前准备应对方案，或听一会儿安静的背景音。</div>' +
      '<a class="card click tint-amber tool-featured" style="text-decoration:none;color:inherit" href="#/plan">' +
        '<div class="tool-badge badge-amber">' + ico('mail', 'ico-lg') + '</div>' +
        '<div class="tool-featured-body">' +
          '<div class="card-head"><span class="name">下次又想起时</span><span class="tag">' + (ncount ? '已留 ' + ncount + ' 张' : '预警与替代计划') + '</span></div>' +
          '<div class="desc">提前认出容易反刍的触发信号，配上一个具体替代做法</div>' +
        '</div></a>' +
      '<div class="grid2">' +
        '<a class="card click tint-sage" style="text-decoration:none;color:inherit" href="#/park">' +
          '<div><div class="tool-badge badge-sage">' + ico('tray') + '</div><div class="name">暂放一步</div></div>' +
          '<div class="desc">' + (pcount ? '暂放了 ' + pcount + ' 个下一步' : '先放着，需要时自己回来看') + '</div></a>' +
        '<a class="card click tint-blue" style="text-decoration:none;color:inherit" href="#/sound">' +
          '<div><div class="tool-badge badge-blue">' + ico('rain') + '</div><div class="name">安静背景音</div></div>' +
          '<div class="desc">' + (sound.active ? '正在播放 · 点此调整定时' : '细雨、晚风与暖炉，支持定时关闭') + '</div></a>' +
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
          return '<button type="button" class="chip' + (sound.timerMin === m ? ' on' : '') + '" data-act="stimer" data-v="' + m + '">' + (m ? m + ' 分钟' : '不定时') + '</button>';
        }).join('') + '</div></div>';
  }

  function vPark() {
    head(true, false);
    var list = getPark();
    var out = '<div class="title">暂放一步</div><div class="sub">想到也没关系，先把下一步放这里，需要时自己回来看。</div>';
    if (!list.length) out += '<div class="card"><div class="desc">篮子是空的。最多放 3 条具体的下一步，例如「明天下午确认会议分工」。</div></div>';
    list.forEach(function (it) {
      out += '<div class="card"><div class="card-head"><span class="name">' + esc(it.text) + '</span>' +
        '<button type="button" class="btn link h-del" data-act="pdel" data-id="' + it.id + '" style="width:auto;margin:0">移出</button></div></div>';
    });
    if (list.length < PMAX) {
      out += '<input class="input" id="park-in" maxlength="40" placeholder="写一个简短的下一步" value="' + esc(parkInput) + '" />' +
        '<button type="button" class="btn" data-act="padd">先放进篮子</button>';
    } else {
      out += '<div class="tip">篮子已满 3 条，移出一条后再放新的。</div>';
    }
    out += '<div class="tip">这里不会发提醒，也不会自动清空，随时可以移出。</div>';
    return out;
  }

  function vGuided() {
    head(true, false);
    if (!gd) gd = { step: 0, scene: '', feelings: [] };
    var g = CONTENT.guided;
    var out = '<div class="p-meta"><div><div class="dots">' + [0, 1, 2].map(function (k) {
      return '<span class="dot' + (k <= gd.step ? ' on' : '') + '"></span>';
    }).join('') + '</div><div class="p-name">慢慢说一说 · ' + (gd.step + 1) + '/3</div></div></div>';

    if (gd.step === 0) {
      out += '<div class="title">想留个词或一句话吗？</div>' +
        '<div class="sub">如果想写，可以只留一个词或一句话。不写也可以。</div>' +
        '<textarea class="input" id="gd-scene" rows="3" maxlength="200" placeholder="留一个词或一句话（可选）">' + esc(gd.scene) + '</textarea>' +
        '<div class="feel-grid">' +
        g.scenePrompts.map(function (p) {
          return '<button type="button" class="chip" data-act="gd-prompt" data-v="' + esc(p) + '">' + esc(p) + '</button>';
        }).join('') + '</div>' +
        '<button type="button" class="btn" id="gd-next-btn" data-act="gd-next">' + (gd.scene.trim() ? '继续' : '跳过，去选感受') + '</button>' +
        '<a class="btn link" href="#/practice/notice">先不写，直接带我缓一下</a>';
    } else if (gd.step === 1) {
      out += '<div class="title">你现在更接近哪种感受？</div>' +
        '<div class="sub">可以选几个词，也可以直接跳过。</div>' +
        '<div class="feel-grid">' +
        g.feelings.map(function (f) {
          var on = gd.feelings.indexOf(f) !== -1;
          return '<button type="button" class="chip' + (on ? ' on' : '') + '" data-act="gd-feel" data-v="' + esc(f) + '">' + esc(f) + '</button>';
        }).join('') + '</div>' +
        '<button type="button" class="btn" data-act="gd-next">看看适合此刻的方式</button>' +
        '<button type="button" class="btn link" data-act="gd-prev">上一步</button>';
    } else {
      if (gd.feelings.length) {
        out += '<div class="context-banner">你选的感受：<strong>【' + esc(gd.feelings.join('、')) + '】</strong></div>';
      }
      out += '<div class="title">现在更接近哪种情况？</div>' +
        '<div class="sub">选一个最贴近的，直接开始。</div>' +
        g.branches.map(function (b) {
          return '<button type="button" class="card click ' + b.tint + '" data-act="gd-branch" data-v="' + b.target + '">' +
            '<div class="name">' + esc(b.title) + '</div>' +
            '<div class="desc">' + esc(b.desc) + '</div></button>';
        }).join('') +
        '<button type="button" class="btn link" data-act="gd-prev">上一步</button>';
    }
    return out;
  }

  function vPractice(rawType) {
    head(true, false);
    var type = resolveType(rawType);
    var steps = CONTENT.practices[type] || CONTENT.practices.notice;
    var meta = CONTENT.practiceMeta[type] || CONTENT.practiceMeta.notice;
    if (!ps || ps.type !== type) {
      ps = {
        type: type, i: 0, preScore: null,
        floated: false, closed: false, pushed: false,
        pickedTag: '', thoughtText: '',
        huntDone: [], ctxCustom: '', ripples: 0,
        warmDone: false, warmCount: 0,
        bookTitle: '', bmin: 1, val: '', stepText: ''
      };
    }
    var s = steps[ps.i];
    if (isNight() && s.night) s = Object.assign({}, s, s.night);

    // 可跳过的前测页（0-10 分）
    if (s.kind === 'preCheck') {
      return '<div class="p-meta"><div><div class="p-name">' + esc(meta.name) + ' · 开始前</div></div></div>' +
        '<div class="title">此刻，你有多难停止反复想这件事？</div>' +
        '<div class="sub">点一个数字即可直接开始，用来在结束时对比前后变化；也可以直接跳过。</div>' +
        '<div class="guide-stage">' +
          '<div class="card">' + scaleRowHtml('pre-pick', ps.preScore) + '</div>' +
        '</div>' +
        '<button type="button" class="btn ghost" data-act="pre-skip">跳过，直接开始</button>';
    }

    var realSteps = steps.filter(function (st) { return st.kind !== 'preCheck'; });
    var realIdx = Math.max(0, ps.i - (steps[0].kind === 'preCheck' ? 1 : 0));
    var out = '<div class="p-meta">' +
      '<div><div class="dots">' + realSteps.map(function (_, k) {
        return '<span class="dot' + (k <= realIdx ? ' on' : '') + '"></span>';
      }).join('') + '</div><div class="p-name">' + esc(s.stage || meta.name) + ' · ' + (realIdx + 1) + '/' + realSteps.length + '</div></div>' +
      '</div>' +
      '<div class="title">' + esc(s.title) + '</div>';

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
      (!s.noCount ? '<div class="ctx-meter">' + (ps.huntDone.length ? '已完成 ' + ps.huntDone.length + ' / ' + s.parts.length + ' 项' : '') + '</div>' : '');
    }
    if (s.kind === 'breathe') {
      var bmin = ps.bmin || 1;
      out += '<div class="breath-wrap">' +
        '<div class="breath" id="breath-orb">准备…</div>' +
        '<div class="breath-sub" id="breath-sub">跟着圆圈的节奏慢慢来</div>' +
        '</div>' +
        '<div class="center"><button type="button" class="chip' + (bmin === 1 ? ' on' : '') + '" data-act="bmin" data-v="1">3 次呼吸（约 30 秒）</button>' +
        '<button type="button" class="chip' + (bmin === 3 ? ' on' : '') + '" data-act="bmin" data-v="3">9 次呼吸（约 90 秒）</button></div>';
    }
    if (s.kind === 'holdWarm') {
      var wc = ps.warmCount || 0;
      out += '<div class="hold-stage">' +
        '<button class="hold-ring-btn' + (wc > 0 ? ' done' : '') + '" id="hold-btn" type="button">' +
          '<svg class="hold-svg" viewBox="0 0 152 152"><circle class="hold-track" cx="76" cy="76" r="68"/><circle class="hold-prog" id="hold-prog" cx="76" cy="76" r="68"/></svg>' +
          '<span class="hold-label" id="hold-label">' + (wc > 0 ? '再长按一次' : '长按 4 秒') + '</span>' +
        '</button>' +
        '<div class="tip center" id="hold-tip">' + (wc > 0 ? '已完成 ' + wc + ' 次 · 想再停一会儿，可以继续按住' : '按住圆圈 4 秒，或轻点下方按钮') + '</div>' +
        '<button type="button" class="btn link" id="warm-auto-btn">用点击代替长按（自动亮起 4 秒）</button></div>';
    }
    if (s.kind === 'senseQuick') {
      var rc = ps.ripples || 0;
      var cList = isNight() && s.nightContacts ? s.nightContacts : s.contacts;
      out += '<button type="button" class="ripple-pond" id="ripple-pond" style="height:146px">' +
        '<div class="ripple-hint" id="ripple-hint">' + (rc >= 2 ? '已听见 ' + rc + ' 种声音，可以留意下面的身体接触了' : '听见周围一种声音，就在水面轻点一下（' + rc + '/2）') + '</div>' +
        '</button>' +
        '<div class="sec-title" style="margin-top:16px">再留意 1 处身体接触</div>' +
        cList.map(function (ct, idx) {
          var done = ps.huntDone.indexOf(idx) !== -1;
          return '<button type="button" class="hunt-item' + (done ? ' done' : '') + '" data-act="hunt" data-v="' + idx + '" aria-pressed="' + (done ? 'true' : 'false') + '">' +
            '<span class="hunt-check">' + ico('check', 'ico-sm') + '</span><span>' + esc(ct.label) + '</span></button>';
        }).join('');
    }
    if (s.kind === 'book') {
      var rawTitle = ps.bookTitle.trim() || s.pageText;
      var btxt = rawTitle.length > 36 ? rawTitle.slice(0, 36) + '…' : rawTitle;
      out += '<div class="book-stage">' +
        '<div class="book-3d' + (ps.closed ? ' closed' : '') + (ps.pushed ? ' pushed' : '') + '" id="book-3d">' +
          '<div class="book-right"><div class="book-right-text" id="book-page-text">' + esc(btxt) + '</div></div>' +
          '<div class="book-front">' +
            '<div class="book-page-in"><div class="book-page-label">过去的某一页</div><div class="book-lines"></div></div>' +
            '<div class="book-cover-out"><div class="book-cover-frame"></div>' + ico('moon') + '<div class="book-cover-title">先放一旁</div></div>' +
          '</div>' +
        '</div></div>' +
        (!ps.closed ? '<input class="input" id="book-in" maxlength="36" style="margin-top:6px" placeholder="' + esc(s.placeholder || '给这页换个标题（可选）') + '" value="' + esc(ps.bookTitle) + '" />' : '') +
        '<div id="book-action" style="margin-top:8px">' +
        (ps.pushed ? '<div class="sub center">桌面空出来了。把视线离开屏幕 3 秒，看看真正的手边。</div>'
          : (ps.closed ? '<button type="button" class="btn ghost" data-act="pushbook">' + esc(s.pushBtn || '推到桌面一旁') + '</button>'
            : '<button type="button" class="btn ghost" data-act="closebook">' + esc(s.btn) + '</button>')) +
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
          return '<button type="button" class="chip' + (ps.pickedTag === t ? ' on' : '') + '" data-act="picktag" data-v="' + esc(t) + '">' + esc(t) + '</button>';
        }).join('') + '</div>' +
        '<div id="float-action" style="margin-top:10px">' +
        (ps.floated
          ? '<div class="sub center">念头还在也没关系，你可以不继续回应它。</div>'
          : '<button type="button" class="btn ghost" data-act="float">' + esc(ps.pickedTag ? s.btn : '先点一个标签，再让它飘远') + '</button>') +
        '</div>';
    }
    if (s.kind === 'cloudPause') {
      out += '<div class="cloud-sky">' +
        '<div class="cloud-blob"></div>' +
        '<div class="cloud-sec" id="cloud-sec">' + (s.seconds || 10) + 's</div>' +
        '<div class="cloud-sub" id="cloud-sub">静静看着云飘过就好</div>' +
        '</div>' +
        '<button type="button" class="btn ghost" id="cloud-more" data-act="cloud-again" style="margin-top:12px;display:none">再静看 10 秒</button>';
    }
    if (s.kind === 'context') {
      out += s.factors.map(function (f, idx) {
        var done = ps.huntDone.indexOf(idx) !== -1;
        return '<button type="button" class="hunt-item' + (done ? ' done' : '') + '" data-act="hunt" data-v="' + idx + '" aria-pressed="' + (done ? 'true' : 'false') + '">' +
          '<span class="hunt-check">' + ico('check', 'ico-sm') + '</span><span>' + esc(f) + '</span></button>';
      }).join('') +
      '<input class="input" id="ctx-custom" maxlength="60" placeholder="或者补充一句你此刻愿意承认的事实（可选）" value="' + esc(ps.ctxCustom || '') + '" />';
    }
    if (s.kind === 'selfKind') {
      out += s.choices.map(function (c) {
        var on = ps.val === c;
        return '<button type="button" class="hunt-item' + (on ? ' done' : '') + '" data-act="chip" data-v="' + esc(c) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
          '<span class="hunt-check">' + ico('check', 'ico-sm') + '</span><span>' + esc(c) + '</span></button>';
      }).join('') +
      '<textarea class="input" id="pin" rows="2" maxlength="80" placeholder="' + esc(s.placeholder) + '">' + esc(ps.val) + '</textarea>';
    }
    if (s.kind === 'stepAsk') {
      out += '<button type="button" class="card click tint-amber" data-act="next"><div class="name">有，现在有一件具体的小事能做</div><div class="desc">写下 5 分钟内能做的一个具体动作</div></button>' +
        '<button type="button" class="card click" data-act="step-skip"><div class="name">现在没有需要解决的事情</div><div class="desc">停止分析，直接回到眼前的生活</div></button>' +
        '<button type="button" class="card click" data-act="step-skip"><div class="name">现在还不确定</div><div class="desc">先不急着判断，直接选接下来的去处</div></button>';
    }
    if (s.kind === 'input') {
      out += '<textarea class="input" id="pin" rows="3" maxlength="80" placeholder="' + esc(s.placeholder) + '">' + esc(ps.val) + '</textarea><div>' +
        s.chips.map(function (c) { return '<button type="button" class="chip" data-act="chip" data-v="' + esc(c) + '">' + esc(c) + '</button>'; }).join('') +
        '</div>' +
        (ps.type === 'step' ? '<button type="button" class="park-btn" id="park-step-btn" data-act="park-step" style="display:' + (ps.val.trim() ? 'inline-flex' : 'none') + '">' + ico('tray', 'ico-sm') + (parkedDone ? '已存入「暂放一步」' : '顺手存进「暂放一步」') + '</button>' : '');
    }
    if (s.kind === 'exit') {
      if (ps.type === 'step' && ps.stepText) {
        out += '<div class="context-banner" style="margin-bottom:14px">你定好的一小步：<strong>「' + esc(ps.stepText) + '」</strong></div>';
      }
      out += s.options.map(function (o) {
        var lbl = (isNight() && o.night) ? o.night : ((!isNight() && o.day) ? o.day : o.label);
        return '<button type="button" class="card click" data-act="exit" data-to="' + o.to + '"><div class="name">' + esc(lbl) + '</div></button>';
      }).join('');
    }

    out += '</div>';

    if (s.kind !== 'exit' && s.kind !== 'stepAsk') {
      if (ps.type === 'step' && s.kind === 'input' && parkedDone) {
        out += '<button type="button" class="btn" data-act="exit" data-to="parked">存好了，先到这里</button>';
      } else {
        out += '<button type="button" class="btn" id="p-next-btn" data-act="next">' + esc(s.nextLabel || '下一步') + '</button>';
      }
    }
    out += '<div class="row-links">' +
      (realIdx > 0 ? '<button type="button" class="btn link" data-act="prev">上一步</button>' : '') +
      '<button type="button" class="btn link" data-act="end">先到这里</button>' +
      '</div>';
    return out;
  }

  function vFinish(to, ptype) {
    head(false, false);
    if (!fin) {
      var w = CONTENT.whispers[Math.floor(Math.random() * CONTENT.whispers.length)];
      fin = {
        answered: false, harder: false, feel: '',
        pre: lastPreScore, post: null,
        saved: false, hid: null, ptype: ptype, to: to, whisper: w
      };
      lastPreScore = null;
    }
    var msg = (isNight() && CONTENT.finishNight[to]) || CONTENT.finishText[to] || CONTENT.finishText.end;
    var sleep = fin.answered && !fin.harder;
    var showSoundLink = (to === 'rest' || to === 'sleep' || isNight());
    var saveBtn = '<button type="button" class="btn link" data-act="save-history">' + (fin.saved ? '已保存到足迹' : '把这次保存到足迹') + '</button>';
    var saveNote = '<div class="tip center" style="margin-top:4px">只保存本次方式、使用时段、所选去处和反馈（如有），不会保存你写下的内容。</div>';
    var deltaHtml = (typeof fin.pre === 'number' && typeof fin.post === 'number')
      ? '<div class="tip center" style="margin-top:8px">反复想的难度：' + fin.pre + ' → ' + fin.post + '</div>' : '';

    var out = '<div class="orb-wrap"><div class="ambient-orb' + (sleep ? ' rest' : '') + '"></div></div>' +
      '<div class="title center">' + esc(msg) + '</div>' +
      '<div class="sub center">念头还在，也可以先去做你选的事。</div>';
    if (!fin.answered) {
      out += '<div class="card">' +
        '<div class="name">现在，有多难停止反复想这件事？（可选）</div>' +
        scaleRowHtml('post-pick', fin.post) +
        '<div class="name" style="margin-top:16px">现在更容易回到你想做的事了吗？</div><div>' +
        '<button type="button" class="chip" data-act="ans" data-v="easier">更容易</button>' +
        '<button type="button" class="chip" data-act="ans" data-v="same">差不多</button>' +
        '<button type="button" class="chip" data-act="ans" data-v="harder">更难</button></div></div>' +
        '<div class="row-links">' +
          '<button type="button" class="btn link" data-act="skip">跳过</button>' +
          saveBtn +
        '</div>' + saveNote;
    } else if (fin.harder) {
      out += '<div class="card"><div class="name">谢谢你告诉我。</div><div class="desc">先停下来，休息一下，或者找一个信任的人说说话。</div>' + deltaHtml + '</div>' +
        '<a class="btn" href="#/sound">' + ico('rain', 'ico-sm') + '听一会儿细雨 / 晚风</a>' +
        '<a class="btn ghost" href="#/home">先回首页</a>' +
        '<div class="row-links">' + saveBtn + '</div>' + saveNote;
    } else {
      out += deltaHtml +
        '<div class="whisper">' + esc(fin.whisper) + '</div>' +
        '<div class="tip center">你可以放下手机了。</div>' +
        (showSoundLink ? '<a class="btn" href="#/sound">' + ico('rain', 'ico-sm') + '听一会儿细雨 / 晚风</a>' : '') +
        '<a class="btn ghost" href="#/home">回首页</a>' +
        '<div class="row-links">' + saveBtn + '</div>' + saveNote;
    }
    return out;
  }

  function vHistory() {
    head(false, true);
    var list = getHistory();
    var out = '<div class="title">我的足迹</div><div class="sub">只记录你主动保存下来的使用足迹。</div>';
    if (!list.length) {
      out += '<div class="card"><div class="desc">还没有保存的足迹。在结束页点「把这次保存到足迹」，记录才会留在这里。</div></div>' +
        '<a class="btn" href="#/practice/notice">带我缓一下</a>' +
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
      var oneScore = (typeof one.pre === 'number' && typeof one.post === 'number') ? '（难度 ' + one.pre + ' → ' + one.post + '）' : '';
      summaryText = periodOf(one.ts) + '使用过 1 次，你选择了「' + oneEx + '」' + oneFeel + oneScore + '。';
    } else {
      var pCounts = {}, easierNames = [];
      list.forEach(function (it) {
        var pd = periodOf(it.ts);
        pCounts[pd] = (pCounts[pd] || 0) + 1;
        var k = resolveType(it.type);
        var nm = (CONTENT.practiceMeta[k] || CONTENT.practiceMeta.notice).name;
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
      var m = CONTENT.practiceMeta[k] || CONTENT.practiceMeta.notice;
      var ex = CONTENT.exitLabel[it.to] || '先到这里';
      var fl = it.feel && CONTENT.feelLabel[it.feel] ? '<span class="tag">' + esc(CONTENT.feelLabel[it.feel]) + '</span>' : '';
      var sc = (typeof it.pre === 'number' && typeof it.post === 'number') ? ' · 难度 ' + it.pre + ' → ' + it.post : '';
      out += '<div class="card h-item">' +
        '<div class="card-head"><span class="name"><i class="sdot" style="background:' + m.dot + '"></i>' + esc(m.name) + '</span>' + fl + '</div>' +
        '<div class="desc">' + esc(fmtTime(it.ts)) + ' · ' + esc(ex) + esc(sc) + '</div>' +
        '<button type="button" class="btn link h-del" data-act="hdel" data-id="' + it.id + '">删除</button></div>';
    });
    out += '<a class="btn link" href="#/about">关于与隐私</a>';
    return out;
  }

  function vPlan() {
    head(true, false);
    var notes = getNotes();
    var out = '<div class="title">下次又想起时</div><div class="sub">趁现在还平静，识别容易反复想的触发信号，提前配一个具体替代做法。需要时来这里打开看看。</div>';
    if (!notes.length) out += '<div class="card"><div class="desc">还没有纸条。写一张，留给下次的自己。</div></div>';
    notes.forEach(function (n) {
      out += '<div class="card"><div class="desc">' + esc(n.scene) + '</div><div class="name">' + esc(n.text) + '</div>' +
        '<button type="button" class="btn link h-del" data-act="del" data-id="' + n.id + '">删除</button></div>';
    });
    out += notes.length >= MAX ? '<div class="tip">纸条已满 5 张，删掉一张后可以再写。</div>'
      : '<a class="btn" href="#/plan-edit">写一张新纸条</a>';
    out += '<div class="tip">纸条存在当前浏览器里，不会发提醒。</div>';
    return out;
  }

  function vPlanEdit() {
    head(true, false);
    if (!pe) pe = { scene: '', action: '', self: '', text: '' };
    function chips(list, cur, act) {
      return list.map(function (v) {
        return '<button type="button" class="chip' + (cur === v ? ' on' : '') + '" data-act="' + act + '" data-v="' + esc(v) + '">' + esc(v) + '</button>';
      }).join('');
    }
    return '<div class="title">写一张纸条</div><div class="tip">把常见触发信号和替代做法配在一起。</div>' +
      '<div class="sub" style="margin-top:18px">1. 什么时候容易开始反复想？</div><div>' + chips(CONTENT.scenes, pe.scene, 'pscene') + '</div>' +
      '<input class="input" id="pe-scene" maxlength="20" placeholder="或者自己写一个触发信号" value="' + esc(pe.scene) + '" />' +
      '<div class="sub" style="margin-top:18px">2. 到时候，你愿意试试什么替代做法？</div><div>' + chips(CONTENT.actions, pe.action, 'pact') + '</div>' +
      '<input class="input" id="pe-action" maxlength="30" placeholder="或者自己写一个做法" value="' + esc(pe.action) + '" />' +
      '<div class="sub" style="margin-top:18px">3. 想对自己说一句吗？（可选）</div><div>' + chips(CONTENT.selfSentences, pe.self, 'pself') + '</div>' +
      '<div class="sub" style="margin-top:18px">纸条内容（可以再改）</div>' +
      '<textarea class="input" id="pe-text" rows="3" maxlength="100" placeholder="选好上面的内容后，这里会自动生成">' + esc(pe.text) + '</textarea>' +
      '<button type="button" class="btn" data-act="save">保存纸条</button>';
  }

  function vAbout() {
    head(true, false);
    function c(n, d) { return '<div class="card"><div class="name">' + n + '</div><div class="desc">' + d + '</div></div>'; }
    var fbBtn = CONTENT.feedbackUrl
      ? '<a class="btn" href="' + esc(CONTENT.feedbackUrl) + '" target="_blank" rel="noopener">提一点建议</a>'
      : '<button type="button" class="btn" data-act="feedback-tip">提一点建议</button>';
    return '<div class="title">关于「先停一下」</div>' +
      c('它是什么', '一款在反复回想时帮你短暂喘息、重新回到当下的轻量自助工具，参考了反刍聚焦认知行为（RFCBT）、正念去中心化与元认知注意转移等方法。') +
      c('本地存储与隐私', '记录保存在当前浏览器，不会同步到其他设备。清除这个浏览器的网站数据会删除记录。本地存储未做额外加密。') +
      '<div class="card"><div class="name">使用体验反馈</div><div class="desc">如果哪一步觉得顺手，或者哪里让你觉得别扭，欢迎告诉我。点击后会打开外部表单页面，由你自行决定是否提交内容。</div>' + fbBtn + '</div>' +
      '<button type="button" class="btn link" data-act="clear">清除我的所有本地数据</button>';
  }

  var lastKey = '';
  function render() {
    var r = route();
    var name = r.name === 'choose' ? 'explore' : r.name;
    var key = name + '/' + (r.arg || '') + '/' + (r.arg2 || '');
    if (key !== lastKey) {
      if (name !== 'practice') { ps = null; parkedDone = false; }
      if (name !== 'finish') fin = null;
      if (name !== 'plan-edit') pe = null;
      if (name !== 'guided') gd = null;
      if (name !== 'home') catSay = '';
      lastKey = key;
      window.scrollTo(0, 0);
    }
    renderTabs(name);
    var views = {
      home: vHome, quick: vQuick, explore: vExplore, tools: vTools, sound: vSound, park: vPark,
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
      var st = (CONTENT.practices[ps.type] || CONTENT.practices.notice)[ps.i];
      if (st && isNight() && st.night) st = Object.assign({}, st, st.night);
      if (st && st.kind === 'breathe') startBreathLoop();
      if (st && st.kind === 'holdWarm') bindHoldWarm();
      if (st && st.kind === 'senseQuick') bindRipplePond(2);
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
    if (act === 'back') { if (history.length > 1) history.back(); else location.hash = '#/home'; }
    else if (act === 'theme') { toggleNight(); }
    else if (act === 'stop-sound') { stopSound(); render(); }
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
    else if (act === 'gd-next') { gd.step = Math.min(2, gd.step + 1); window.scrollTo(0, 0); render(); }
    else if (act === 'gd-prev') { gd.step = Math.max(0, gd.step - 1); window.scrollTo(0, 0); render(); }
    else if (act === 'gd-branch') { location.hash = '#/practice/' + v; }
    else if (act === 'pre-pick') { ps.preScore = Number(v); ps.i++; render(); }
    else if (act === 'pre-skip') { ps.preScore = null; ps.i++; render(); }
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
    else if (act === 'quick-done') { lastPreScore = null; location.replace('#/finish/' + (isNight() ? 'rest' : 'back') + '/quick'); }
    else if (act === 'cloud-again') { startCloudLoop(10); }
    else if (act === 'step-skip') {
      var stList = CONTENT.practices[ps.type] || [];
      ps.i = Math.max(0, stList.length - 1);
      render();
    }
    else if (act === 'next') {
      if (ps.type === 'step' && ps.val.trim()) ps.stepText = ps.val.trim();
      ps.i++; ps.floated = false; ps.closed = false; ps.pushed = false; ps.pickedTag = '';
      ps.huntDone = []; ps.ctxCustom = ''; ps.ripples = 0;
      ps.warmDone = false; ps.warmCount = 0; ps.val = ''; parkedDone = false;
      render();
    }
    else if (act === 'prev') {
      ps.i--; ps.floated = false; ps.closed = false; ps.pushed = false; ps.pickedTag = '';
      ps.huntDone = []; ps.ctxCustom = ''; ps.ripples = 0;
      ps.warmDone = false; ps.warmCount = 0; ps.val = ''; parkedDone = false;
      render();
    }
    else if (act === 'bmin') { ps.bmin = Number(v); render(); }
    else if (act === 'float') {
      if (ps.floated) return;
      if (!ps.pickedTag) {
        var fa0 = document.getElementById('float-action');
        if (fa0) fa0.querySelector('button').textContent = '先在上面选一个标签吧';
        return;
      }
      ps.floated = true;
      var ft = document.getElementById('float-thought');
      var fa = document.getElementById('float-action');
      var lin = document.getElementById('label-in');
      if (lin) lin.style.display = 'none';
      if (ft) {
        ft.classList.remove('labeled');
        ft.classList.add('gone');
        if (fa) fa.innerHTML = '<div class="sub center" style="animation:fadeIn .6s ease">让它慢慢飘远…</div>';
        setTimeout(function () {
          if (fa) fa.innerHTML = '<div class="sub center" style="animation:fadeIn .5s ease">念头还在也没关系，你可以不继续回应它。</div>';
        }, 1600);
      } else { render(); }
    }
    else if (act === 'closebook') {
      if (ps.closed) return;
      ps.closed = true;
      var bk = document.getElementById('book-3d');
      var ba = document.getElementById('book-action');
      if (bk) {
        var bin = document.getElementById('book-in');
        if (bin) bin.style.display = 'none';
        bk.classList.add('closed');
        if (ba) ba.innerHTML = '<div class="sub center" style="animation:fadeIn .5s ease">正在轻轻合上…</div>';
        setTimeout(function () {
          if (ba) ba.innerHTML = '<button type="button" class="btn ghost" data-act="pushbook" style="animation:fadeIn .4s ease">推到桌面一旁</button>';
        }, 1250);
      } else { render(); }
    }
    else if (act === 'pushbook') {
      if (ps.pushed) return;
      ps.pushed = true;
      var bk2 = document.getElementById('book-3d');
      var ba2 = document.getElementById('book-action');
      if (bk2) {
        bk2.classList.add('pushed');
        if (ba2) ba2.innerHTML = '<div class="sub center" style="animation:fadeIn .5s ease">桌面空出来了。把视线离开屏幕 3 秒，看看真正的手边。</div>';
      } else { render(); }
    }
    else if (act === 'picktag') { ps.pickedTag = v; render(); }
    else if (act === 'hunt') {
      var idx = Number(v), pos = ps.huntDone.indexOf(idx);
      if (pos === -1) ps.huntDone.push(idx); else ps.huntDone.splice(pos, 1);
      render();
    }
    else if (act === 'chip') { ps.val = v; parkedDone = false; render(); }
    else if (act === 'exit') {
      lastPreScore = ps ? ps.preScore : null;
      location.replace('#/finish/' + el.dataset.to + '/' + (ps ? ps.type : 'notice'));
    }
    else if (act === 'end') {
      lastPreScore = ps ? ps.preScore : null;
      location.replace('#/finish/end/' + (ps ? ps.type : 'notice'));
    }
    else if (act === 'post-pick') {
      fin.post = Number(v);
      if (fin.saved && fin.hid) updateHistoryRecord(fin.hid, { post: fin.post });
      render();
    }
    else if (act === 'ans') {
      fin.answered = true; fin.feel = v; fin.harder = v === 'harder';
      if (fin.saved && fin.hid) updateHistoryRecord(fin.hid, { feel: v, post: fin.post });
      render();
    }
    else if (act === 'save-history') {
      if (!fin || fin.saved) return;
      fin.hid = addHistory(fin.ptype, fin.to, fin.pre, fin.post, fin.feel);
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
      if (!pe.scene || !pe.text.trim()) { alert('先选一个触发信号和做法'); return; }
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
    if (id === 'book-in' && ps) {
      ps.bookTitle = e.target.value;
      var bt = document.getElementById('book-page-text');
      var rawB = ps.bookTitle.trim() || '反复想的那件事';
      if (bt) bt.textContent = rawB.length > 36 ? rawB.slice(0, 36) + '…' : rawB;
      return;
    }
    if (id === 'label-in' && ps) {
      ps.thoughtText = e.target.value;
      var lspan = document.getElementById('float-thought-text');
      var raw = ps.thoughtText.trim();
      if (lspan) lspan.textContent = raw ? (raw.length > 26 ? raw.slice(0, 26) + '…' : raw) : '脑海里正在转的那个念头';
      return;
    }
    if (id === 'ctx-custom' && ps) { ps.ctxCustom = e.target.value; return; }
    if (id === 'pin' && ps) {
      ps.val = e.target.value; parkedDone = false;
      var pb = document.getElementById('park-step-btn');
      if (pb) { pb.style.display = ps.val.trim() ? 'inline-flex' : 'none'; pb.innerHTML = ico('tray', 'ico-sm') + '顺手存进「暂放一步」'; }
    }
    else if (id === 'gd-scene' && gd) {
      gd.scene = e.target.value;
      var nb = document.getElementById('gd-next-btn');
      if (nb) nb.textContent = gd.scene.trim() ? '继续' : '跳过，去选感受';
    }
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
