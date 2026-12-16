(function(){
  var OV = window.__EX_LINUX_OV || {};
  var origParse = JSON.parse;
  JSON.parse = function(text, reviver){
    var data = origParse.call(JSON, text, reviver);
    if (data && data.courses && data.topics) {
      var c = data.courses.filter(function(x){ return x.id === 'linux'; })[0];
      if (c) {
        c.sections.forEach(function(s){
          var list = OV[s.id]; if (!list) return;
          s.questions.forEach(function(q){
            var o = list[q.num]; if (!o) return;
            if (o.stem !== undefined) q.stem = o.stem;
            if (o.options !== undefined) q.options = o.options;
            if (o.answer_html !== undefined) q.answer_html = o.answer_html;
            if (o.answer_append) q.answer_html = (q.answer_html || '') + o.answer_append;
            if (o.knowledge !== undefined || o.tip !== undefined) {
              data.topics.push({k: o.knowledge || '', t: o.tip || ''});
              q.tid = data.topics.length - 1;
            }
          });
        });
      }
    }
    return data;
  };
})();
