/* 真题页/知识点页共用的按需公式渲染：只编译进入视口的公式，避免上千个公式卡住手机 */
(function () {
  var queue = [];
  var io = null;

  function isSkip(node) {
    var p = node.parentNode;
    while (p && p.nodeType === 1) {
      var t = p.tagName;
      if (t === 'SCRIPT' || t === 'STYLE' || t === 'PRE' || t === 'CODE' || t === 'TEXTAREA') return true;
      if (p.classList && (p.classList.contains('katex') || p.classList.contains('no-math'))) return true;
      p = p.parentNode;
    }
    return false;
  }

  function renderNode(el) {
    if (el.dataset.mathDone === '1') return;
    el.dataset.mathDone = '1';
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    var nodes = [], n;
    while ((n = walker.nextNode())) {
      if (n.nodeValue.indexOf('$') !== -1 && !isSkip(n)) nodes.push(n);
    }
    nodes.forEach(function (text) {
      var s = text.nodeValue;
      var re = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g, m, out = '', last = 0, changed = false;
      while ((m = re.exec(s))) {
        var tex = m[1] || m[2];
        var display = !!m[1];
        if (!tex.trim()) continue;
        try {
          var html = window.katex.renderToString(tex, {
            displayMode: display, throwOnError: false, errorColor: '#b91c1c',
            strict: false, trust: false, maxSize: 30
          });
          out += s.slice(last, m.index) + html;
          last = m.index + m[0].length;
          changed = true;
        } catch (e) { /* 保留原文 */ }
      }
      if (changed) {
        out += s.slice(last);
        var span = document.createElement('span');
        span.className = 'math-wrap';
        span.innerHTML = out;
        text.parentNode.replaceChild(span, text);
      }
    });
  }

  function flush() {
    var batch = queue.splice(0, 6);
    batch.forEach(renderNode);
    if (queue.length) setTimeout(flush, 60);
  }

  function watch() {
    if (!window.katex) return;
    var targets = document.querySelectorAll('.q, .q-body, .opts, .solbody, .mzt-block, .zt-block');
    if (!('IntersectionObserver' in window)) {
      queue = Array.prototype.slice.call(targets); flush(); return;
    }
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          io.unobserve(e.target);
          queue.push(e.target);
          if (queue.length === 1) setTimeout(flush, 30);
        }
      });
    }, { rootMargin: '400px 0px' });
    Array.prototype.forEach.call(targets, function (t) { io.observe(t); });

    // 展开 <details> 时立刻编译内部公式
    document.addEventListener('toggle', function (ev) {
      var d = ev.target;
      if (d && d.tagName === 'DETAILS' && d.open) {
        var inner = d.querySelectorAll('.q, .q-body, .opts, .solbody, .mzt-block, .zt-block');
        Array.prototype.forEach.call(inner, function (t) {
          if (t.dataset.mathDone !== '1') { queue.push(t); }
        });
        if (queue.length) setTimeout(flush, 20);
      }
    }, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch);
  else watch();
})();
