/* 机器学习计算题第 1 题第（3）小问：ROC 与 AUC 简明答案（按题目给出，附简要来源说明）+ ROC 曲线图 */
(function(){
  var ROC_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 480" role="img" aria-label="ROC 曲线与 AUC" style="max-width:420px;width:100%;height:auto;display:block;margin:10px auto 0">' +
    '<rect width="520" height="480" fill="white"/>' +
    '<g stroke="#e6e6ee" stroke-width="1">' +
    [90,146.7,203.3,260,316.7,373.3,430].map(function(x){return '<line x1="'+x+'" y1="90" x2="'+x+'" y2="430"/>';}).join('') +
    [90,175,260,345].map(function(y){return '<line x1="90" y1="'+y+'" x2="430" y2="'+y+'"/>';}).join('') +
    '</g>' +
    '<line x1="90" y1="430" x2="90" y2="72" stroke="#333" stroke-width="2"/>' +
    '<line x1="90" y1="430" x2="452" y2="430" stroke="#333" stroke-width="2"/>' +
    '<text x="66" y="86" font-size="14" text-anchor="middle" fill="#333">1</text>' +
    '<text x="66" y="180" font-size="14" text-anchor="middle" fill="#333">0.75</text>' +
    '<text x="66" y="350" font-size="14" text-anchor="middle" fill="#333">0.25</text>' +
    '<text x="66" y="435" font-size="14" text-anchor="middle" fill="#333">0</text>' +
    '<text x="90" y="450" font-size="13" text-anchor="middle" fill="#333">0</text>' +
    '<text x="146.7" y="450" font-size="13" text-anchor="middle" fill="#333">1/6</text>' +
    '<text x="203.3" y="450" font-size="13" text-anchor="middle" fill="#333">2/6</text>' +
    '<text x="260" y="450" font-size="13" text-anchor="middle" fill="#333">3/6</text>' +
    '<text x="316.7" y="450" font-size="13" text-anchor="middle" fill="#333">4/6</text>' +
    '<text x="373.3" y="450" font-size="13" text-anchor="middle" fill="#333">5/6</text>' +
    '<text x="430" y="450" font-size="13" text-anchor="middle" fill="#333">1</text>' +
    '<line x1="90" y1="430" x2="430" y2="90" stroke="#9aa0b0" stroke-width="1.4" stroke-dasharray="6 5"/>' +
    '<polygon points="90,430 90,345 90,260 90,175 146.7,175 203.3,175 260,175 260,90 316.7,90 373.3,90 430,90 430,430" fill="#3b6fd4" fill-opacity="0.12" stroke="none"/>' +
    '<polyline points="90,430 90,345 90,260 90,175 146.7,175 203.3,175 260,175 260,90 316.7,90 373.3,90 430,90" fill="none" stroke="#1f5fd6" stroke-width="2.6"/>' +
    '<g fill="#1f5fd6">' +
    [[90,430],[90,345],[90,260],[90,175],[146.7,175],[203.3,175],[260,175],[260,90],[316.7,90],[373.3,90],[430,90]].map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3.4"/>';}).join('') +
    '</g>' +
    '<text x="70" y="60" font-size="13" text-anchor="middle" fill="#333">(0,1)</text>' +
    '<text x="466" y="86" font-size="13" fill="#333">(1,1)</text>' +
    '<text x="449" y="450" font-size="13" fill="#333">(1,0)</text>' +
    '<text x="286" y="122" font-size="13" fill="#1f5fd6">ROC 曲线</text>' +
    '<text x="352" y="300" font-size="13" fill="#7a8094">随机猜测</text>' +
    '<text x="252" y="470" font-size="13" text-anchor="middle" fill="#333">FPR = FP/(FP+TN)</text>' +
    '<text x="26" y="260" font-size="13" text-anchor="middle" fill="#333" transform="rotate(-90 26 260)">TPR = TP/(TP+FN)</text>' +
    '<text x="180" y="385" font-size="13" fill="#1f5fd6">AUC ≈ 0.875</text>' +
    '</svg>';
  var STEP = '<p>（3）把 10 个样本按预测概率从高到低排好顺序，阈值逐个降低，每判对正类 TPR 加 1/4，每判错负类 FPR 加 1/6。样本顺序为：1(0.90,1)、2(0.82,1)、4(0.74,1)、6(0.68,0)、7(0.45,0)、8(0.36,0)、3(0.30,1)、9(0.25,0)、5(0.22,0)、10(0.12,0)。</p>' +
    '<p><b>ROC 各坐标点：</b>(0, 0) → (0, 0.25) → (0, 0.50) → (0, 0.75) → (1/6, 0.75) → (2/6, 0.75) → (3/6, 0.75) → (3/6, 1) → (4/6, 1) → (5/6, 1) → (1, 1)，其中横轴 FPR = FP/(FP+TN)，纵轴 TPR = TP/(TP+FN)。</p>' +
    '<p><b>AUC ≈ 0.875（约 0.88）。</b>用相邻点间的梯形面积相加：横向 3 段各宽 1/6、高 0.75（面积 0.125×3），另 3 段各宽 1/6、高 1（面积 1/6×3），合计 0.375+0.5=0.875。</p>' +
    ROC_SVG;
  var origParse = JSON.parse;
  JSON.parse = function(text, reviver){
    var data = origParse.call(JSON, text, reviver);
    if (data && data.courses && data.topics) {
      var ml = data.courses.filter(function(c){ return c.id === 'ml'; })[0];
      if (ml) {
        var calc = ml.sections.filter(function(s){ return s.id === 'calc'; })[0];
        if (calc && calc.questions && calc.questions[0]) {
          var q = calc.questions[0];
          var html = q.answer_html || '';
          var idx = html.indexOf('（3）');
          if (idx >= 0) q.answer_html = html.slice(0, idx) + STEP;
        }
      }
    }
    return data;
  };
})();
