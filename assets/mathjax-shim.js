/* 用站内 KaTeX 顶替 MathJax：给 1000 题刷题页提供 MathJax.typesetPromise 接口 */
(function () {
  function isSkip(node) {
    var p = node.parentNode;
    while (p && p.nodeType === 1) {
      var t = p.tagName;
      if (t === 'SCRIPT' || t === 'STYLE' || t === 'PRE' || t === 'TEXTAREA' || t === 'CODE') return true;
      if (p.classList && (p.classList.contains('katex') || p.classList.contains('no-math'))) return true;
      p = p.parentNode;
    }
    return false;
  }

  function renderIn(root) {
    if (!root || root.dataset && root.dataset.mjxDone === '1') return;
    if (root.dataset) root.dataset.mjxDone = '1';
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var nodes = [], n;
    while ((n = walker.nextNode())) {
      if (n.nodeValue.indexOf('$') !== -1 && !isSkip(n)) nodes.push(n);
    }
    nodes.forEach(function (text) {
      var s = text.nodeValue, re = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g, m, out = '', last = 0, changed = false;
      while ((m = re.exec(s))) {
        var tex = m[1] || m[2];
        if (!tex.trim()) continue;
        try {
          out += s.slice(last, m.index) + window.katex.renderToString(tex, {
            displayMode: !!m[1], throwOnError: false, strict: false, errorColor: '#b23a2e'
          });
          last = m.index + m[0].length;
          changed = true;
        } catch (e) { }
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

  window.MathJax = {
    startup: { typeset: true },
    tex: { inlineMath: [['$', '$'], ['\\(', '\\)']], displayMath: [['$$', '$$'], ['\\[', '\\]']] },
    typesetPromise: function (els) {
      return new Promise(function (resolve) {
        try {
          if (els && els.length) {
            Array.prototype.forEach.call(els, renderIn);
          } else {
            renderIn(document.body);
          }
        } catch (e) { }
        resolve();
      });
    },
    typeset: function () { this.typesetPromise(); }
  };
})();
