(function(){
  var DATA = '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';
  var FIGMAP = {"de-simplify-2": "<figure data-defig=\"kmap\" style=\"margin:18px 0;text-align:center\"></figure>", "de-design-1": "<figure data-defig=\"ls90_8421_7\" style=\"margin:18px 0;text-align:center\"></figure><figure data-defig=\"ls90_5421_7\" style=\"margin:18px 0;text-align:center\"></figure><figure data-defig=\"ls90_8421_9\" style=\"margin:18px 0;text-align:center\"></figure>", "de-design-2": "<figure data-defig=\"logic_majority\" style=\"margin:18px 0;text-align:center\"></figure><figure data-defig=\"logic_odd\" style=\"margin:18px 0;text-align:center\"></figure><figure data-defig=\"logic_equal\" style=\"margin:18px 0;text-align:center\"></figure>", "de-analysis-1": "<figure data-defig=\"state_mod4\" style=\"margin:18px 0;text-align:center\"></figure>"};
  var FIGDATA = null;
  function apply(){
    if (!FIGDATA) return;
    var els = document.querySelectorAll('[data-defig]');
    for (var i=0; i<els.length; i++) {
      var el = els[i];
      if (el.getAttribute('data-loaded')) continue;
      var svg = FIGDATA[el.getAttribute('data-defig')];
      if (!svg) continue;
      el.innerHTML = svg;
      var s = el.querySelector('svg');
      if (s) {
        s.removeAttribute('width');
        s.removeAttribute('height');
        s.style.width = '100%';
        s.style.height = 'auto';
        s.style.display = 'block';
        s.style.margin = '0 auto';
      }
      el.setAttribute('data-loaded','1');
    }
  }
  var origParse = JSON.parse;
  JSON.parse = function(text, reviver){
    var data = origParse.call(JSON, text, reviver);
    if (data && data.courses) {
      data.courses.forEach(function(c){
        if (c.id !== 'de') return;
        c.sections.forEach(function(s){
          s.questions.forEach(function(q){
            var id = 'de-' + s.id + '-' + q.num;
            if (FIGMAP[id]) q.answer_html = (q.answer_html || '') + FIGMAP[id];
          });
        });
      });
    }
    return data;
  };
  function decode(){
    var bin = Uint8Array.from(atob(DATA), function(c){ return c.charCodeAt(0); });
    var ds = new DecompressionStream('gzip');
    return new Response(new Blob([bin]).stream().pipeThrough(ds)).text();
  }
  try {
    decode().then(function(text){
      FIGDATA = JSON.parse(text);
      apply();
      var mo = new MutationObserver(apply);
      mo.observe(document.body, {childList:true, subtree:true});
    }).catch(function(e){ console.error('DE figures failed', e); });
  } catch(e) {
    console.error('DE figures unavailable', e);
  }
})();
