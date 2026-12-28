/* 机器学习计算题第 1 题第（3）小问：ROC 与 AUC 简明答案（按题目给出，附简要来源说明） */
(function(){
  var STEP = '<p>（3）把 10 个样本按预测概率从高到低排好顺序，阈值逐个降低，每判对正类 TPR 加 1/4，每判错负类 FPR 加 1/6。样本顺序为：1(0.90,1)、2(0.82,1)、4(0.74,1)、6(0.68,0)、7(0.45,0)、8(0.36,0)、3(0.30,1)、9(0.25,0)、5(0.22,0)、10(0.12,0)。</p>' +
    '<p><b>ROC 各坐标点：</b>(0, 0) → (0, 0.25) → (0, 0.50) → (0, 0.75) → (1/6, 0.75) → (2/6, 0.75) → (3/6, 0.75) → (3/6, 1) → (4/6, 1) → (5/6, 1) → (1, 1)，其中横轴 FPR = FP/(FP+TN)，纵轴 TPR = TP/(TP+FN)。</p>' +
    '<p><b>AUC ≈ 0.875（约 0.88）。</b>用相邻点间的梯形面积相加：横向 3 段各宽 1/6、高 0.75（面积 0.125×3），另 3 段各宽 1/6、高 1（面积 1/6×3），合计 0.375+0.5=0.875。</p>';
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
