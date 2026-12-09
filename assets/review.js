/* 复习引擎共用核心：掌握度 + 间隔重复（手册和复习页共用一份 localStorage） */
(function (w) {
  var KEY = 'ky28_review_v1';
  var INT = [1, 2, 4, 7, 15, 30, 60];
  var NEWQ = 20;                       // 每天最多推 20 个没标过的考点
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ds(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function today() { return ds(new Date()); }
  function addDays(s, n) {
    var p = s.split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2]); d.setDate(d.getDate() + n); return ds(d);
  }
  function load() {
    try {
      var o = JSON.parse(localStorage.getItem(KEY) || '{}');
      if (!o.p) o.p = {}; if (!o.log) o.log = {};
      return o;
    } catch (e) { return { p: {}, log: {} }; }
  }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }

  var hook = null;
  function mark(k, st) {
    var o = load(), e = o.p[k] || { s: 0, i: -1, c: 0 };
    var i = (e.i == null ? -1 : e.i);
    if (st === 3) i = Math.min(i + 1, INT.length - 1);
    else if (st === 2) i = Math.max(0, i - 1);
    else i = -1;
    e.i = i;
    e.s = st; e.c = (e.c || 0) + 1; e.last = today();
    e.due = addDays(today(), INT[i < 0 ? 0 : i]);
    o.p[k] = e;
    var t = today(); o.log[t] = (o.log[t] || 0) + 1;
    save(o);
    if (hook) hook(k, e, o);
    return e;
  }
  function streak() {
    var o = load(), n = 0, d = new Date();
    if (!o.log[today()]) d.setDate(d.getDate() - 1);
    while (o.log[ds(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function toast(msg) {
    var el = document.querySelector('.rk-toast');
    if (!el) { el = document.createElement('div'); el.className = 'rk-toast'; document.body.appendChild(el); }
    el.textContent = msg; el.classList.add('on');
    clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove('on'); }, 1600);
  }
  var LBL = ['未标', '不会', '模糊', '会'];

  function paint(root) {
    (root || document).querySelectorAll('.mkmk').forEach(function (b) {
      var k = b.getAttribute('data-k'), o = load().p[k], s = o ? o.s : 0;
      b.className = 'mkmk s' + s;
      b.textContent = LBL[s];
      b.title = o && o.due ? (LBL[s] + ' · 下次 ' + o.due) : '标记掌握度：会 / 模糊 / 不会';
    });
  }
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('.mkmk') : null;
    if (!b) return;
    ev.preventDefault();
    var k = b.getAttribute('data-k'), o = load().p[k], cur = o ? o.s : 0;
    var next = cur === 0 ? 3 : (cur === 3 ? 2 : (cur === 2 ? 1 : 0));
    if (next === 0) {
      var st = load(); delete st.p[k]; save(st);
      toast('已清除标记');
    } else {
      var e = mark(k, next);
      toast(LBL[next] + ' · 下次复习 ' + e.due);
    }
    paint();
  });
  document.addEventListener('DOMContentLoaded', function () { paint(); });

  w.KY = {
    points: w.KY_POINTS || [], INT: INT, NEWQ: NEWQ,
    LBL: LBL, today: today, addDays: addDays,
    store: load, save: save, mark: mark, streak: streak, toast: toast,
    onMark: function (fn) { hook = fn; }, paint: paint
  };
})(window);
