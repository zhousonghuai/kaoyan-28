/* 数电：学习空间新截图题目替换/补进题库
 * 新题：多选“逻辑变量 1/0 表示”“常用的 BCD 码”；判断“十六进制↔八进制过渡”“BCD 转换过渡”“8 的奇校验”；分析“4 个与非门电路”
 */
(function(){
  var Q = {
    multi: [
      { stem: '<p>逻辑变量的取值 1 和 0 可以表示：（　　）</p>', options: ['A. 开关的闭合、断开', 'B. 电位的高、低', 'C. 真与假', 'D. 电流的有、无'], ans: '<p><b>答案：ABCD</b>（少选得部分分）。</p><p>逻辑变量只有 0、1 两种取值，它们表示两种相反的逻辑状态：开关闭合/断开、电位高/低、真/假、电流有/无等都可以用 1、0 表示。所以四个选项都正确。</p>', k: '逻辑变量只有 0 和 1 两种取值，表示两种不同的逻辑状态（真/假、高/低电平、闭合/断开、有/无电流等），没有数值大小含义。', t: '逻辑变量 1/0 = 两种相反状态；开关通断、电位高低、真假、电流有无都是常见对应方式 → 四项全选。' },
      { stem: '<p>常用的 BCD 码有（　　）。</p>', options: ['A. 奇偶校验码', 'B. 格雷码', 'C. 8421 码', 'D. 余三码'], ans: '<p><b>答案：CD</b>（少选得部分分）。</p><p>BCD 码（二-十进制码）是用 4 位二进制码表示 1 位十进制数的编码。常用的 BCD 码有 8421 BCD 码、余 3 码（以及 2421 码、5421 码等）；奇偶校验码和格雷码不属于 BCD 码，故选 CD。</p>', k: 'BCD 码（二-十进制码）用 4 位二进制码表示 1 位十进制数，常用的有 8421 BCD 码、余 3 码、2421 码、5421 码等；奇偶校验码用于检错、格雷码用于相邻码只变 1 位，它们都不是 BCD 码。', t: '看是不是“4 位二进制表示 1 位十进制数”：8421、余 3 是 BCD；奇偶校验码（检错）和格雷码（相邻码 1 位之差）不是 → 选 CD。' }
    ],
    judge: [
      { stem: '<p>十六进制数与八进制数之间的转换一般以十进制数作为过渡。（　　）</p>', ans: '<p><b>答案：错误（×）。</b></p><p>十六进制与八进制之间的转换一般借助二进制数作为过渡（1 位十六进制 = 4 位二进制、1 位八进制 = 3 位二进制），而不是十进制数。</p>', k: '十六进制 ↔ 八进制转换一般通过二进制过渡：1 位十六进制 = 4 位二进制，1 位八进制 = 3 位二进制；十进制只用于十进制与其他进制之间的转换。', t: '记“都先变二进制”：十六进制→二进制（4 位一组）→八进制（3 位一组）；不是用十进制过渡 → 错。' },
      { stem: '<p>BCD 码之间及 BCD 码与任意进制数之间的转换一般以十进制数作为过渡。（　　）</p>', ans: '<p><b>答案：正确（√）。</b></p><p>BCD 码与十进制数一一对应：任意进制数先转成十进制，再逐位写成 BCD 码；BCD 码也是先转成十进制后再转成其他进制。所以以十进制数作过渡是对的。</p>', k: 'BCD 码与十进制数一一对应；BCD 码之间（如 8421、余 3 码、2421 码）以及 BCD 码与其他进制数之间转换，一般先转为十进制数作为过渡。', t: 'BCD 是“二-十进制码”，天然对应十进制；转换都先化十进制 → 对。' },
      { stem: '<p>当 8421 BCD 码的奇校验码在传送十进制数 (8)<sub>10</sub>，其校验位上出现了 1 时，表明在传送过程中出现了错误。（　　）</p>', ans: '<p><b>答案：正确（√）。</b></p><p>8 的 8421 BCD 码是 1000（1 个 1，奇数）；奇校验码要求 1 的总数为奇数，所以校验位应为 0。接收时如果校验位出现 1，说明 1 的个数变偶数，校验出错，表明传送过程中出现了错误。</p>', k: '奇偶校验：奇校验使校验码中“1”的个数为奇数，偶校验使“1”的个数为偶数。8 的 8421 BCD 码 1000 已有 1 个 1（奇数），奇校验位应为 0，接收时出现 1 即表示出错。', t: '先数 8421 BCD 中 1 的个数：8 = 1000 有 1 个 1（奇数）→ 奇校验位填 0；接收为 1 说明错 → 正确。' }
    ]
  };
  var SVG_CIRCUIT = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 430" style="max-width:100%;height:auto;display:block;margin:0 auto">' +
    '<rect width="900" height="430" fill="white"/>' +
    '<text x="35" y="158" font-family="Helvetica, Arial" font-size="22" font-weight="bold" fill="#111">A</text>' +
    '<text x="35" y="305" font-family="Helvetica, Arial" font-size="22" font-weight="bold" fill="#111">B</text>' +
    '<text x="735" y="238" font-family="Helvetica, Arial" font-size="22" font-weight="bold" fill="#111">F</text>' +
    '<text x="305" y="212" font-family="Helvetica, Arial" font-size="18" fill="#1d4ed8">X</text>' +
    '<g fill="none" stroke="#111" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">' +
    '<polyline points="60,150 120,150 120,200 170,200"/>' +
    '<polyline points="120,150 120,80 330,80 330,110 360,110"/>' +
    '<polyline points="60,300 120,300 120,245 170,245"/>' +
    '<polyline points="120,300 120,360 330,360 330,340 360,340"/>' +
    '<polyline points="260,222 300,222"/>' +
    '<polyline points="300,222 300,140 360,140"/>' +
    '<polyline points="300,222 300,320 360,320"/>' +
    '<polyline points="440,125 490,125"/>' +
    '<polyline points="490,125 520,125 520,215 550,215"/>' +
    '<polyline points="440,335 490,335"/>' +
    '<polyline points="490,335 520,335 520,245 550,245"/>' +
    '<polyline points="640,232 720,232"/>' +
    '<circle cx="260" cy="222" r="6"/>' +
    '<circle cx="440" cy="125" r="6"/>' +
    '<circle cx="440" cy="335" r="6"/>' +
    '<circle cx="640" cy="232" r="6"/>' +
    '</g>' +
    '<g fill="white" stroke="#111" stroke-width="2.6">' +
    '<rect x="170" y="185" width="80" height="74" rx="4"/>' +
    '<rect x="360" y="88" width="80" height="74" rx="4"/>' +
    '<rect x="360" y="298" width="80" height="74" rx="4"/>' +
    '<rect x="560" y="195" width="80" height="74" rx="4"/>' +
    '</g>' +
    '<g font-family="Helvetica, Arial" font-size="30" fill="#111" text-anchor="middle">' +
    '<text x="210" y="233">&amp;</text><text x="400" y="136">&amp;</text><text x="400" y="346">&amp;</text><text x="600" y="243">&amp;</text>' +
    '</g>' +
    '<g font-family="Helvetica, Arial" font-size="15" fill="#374151">' +
    '<text x="200" y="280">G1</text><text x="390" y="183">G2</text><text x="390" y="393">G3</text><text x="590" y="290">G4</text>' +
    '</g></svg>';
  var REPLACE_ANALYSIS = {
    stem: '<p>（主观题 10 分）写出如图所示逻辑电路的与-或表达式，并列出真值表。</p><p>' + SVG_CIRCUIT + '</p>',
    ans: '<p>解：设 G1 输出 X。G1 的输入是 A、B，所以 X = (AB)̅。</p>' +
      '<p>G2 输入为 A 和 X，输出 (A·X)̅；G3 输入为 B 和 X，输出 (B·X)̅；</p>' +
      '<p>G4 输入为 G2、G3 的输出，故 F = ((A·X)̅ · (B·X)̅)̅ = A·X + B·X = X(A+B)。</p>' +
      '<p>代入 X = (AB)̅ = A̅ + B̅：F = (A̅+B̅)(A+B) = AB̅ + A̅B。</p>' +
      '<p>所以与-或表达式：<b>F = A̅B + AB̅ = A⊕B</b>。</p>' +
      '<p>真值表：</p><pre>A B | F<br>0 0 | 0<br>0 1 | 1<br>1 0 | 1<br>1 1 | 0</pre>' +
      '<p>逻辑功能：F = A⊕B，为两输入异或电路。</p>',
    k: '逻辑电路分析：逐级写中间表达式 → 用德摩根化简为与-或式 → 列出真值表 → 说明功能；本例 4 个二输入与非门实现异或 F=A⊕B。',
    t: '设 G1 输出 X=(AB)̅，注意 G2 的一个输入是 A、另一个是 X，G3 同理；G4 再对 G2、G3 输出与非得 F=A·X+B·X=X(A+B)=AB̅+A̅B；真值表 4 行。'
  };
  var origParse = JSON.parse;
  JSON.parse = function(text, reviver){
    var data = origParse.call(JSON, text, reviver);
    if (data && data.courses && data.topics) {
      var de = data.courses.filter(function(c){ return c.id === 'de'; })[0];
      if (!de) return data;
      function sec(id){ return de.sections.filter(function(s){ return s.id === id; })[0]; }
      function pushQ(sid, item){
        var s = sec(sid); if(!s) return;
        if (s.questions.some(function(q){ return q.stem === item.stem; })) return;
        var tid = data.topics.length;
        data.topics.push({ k: item.k, t: item.t });
        s.questions.push({ num: s.questions.length + 1, type: s.label, stem: item.stem, options: item.options || [], answer_html: item.ans, tid: tid });
      }
      Q.multi.forEach(function(item){ pushQ('multi', item); });
      Q.judge.forEach(function(item){ pushQ('judge', item); });
      var an = sec('analysis');
      if (an) {
        for (var i = 0; i < an.questions.length; i++) {
          if (an.questions[i].stem.indexOf('写出如图所示逻辑电路的与-或表达式') >= 0) {
            var tid = data.topics.length; data.topics.push({ k: REPLACE_ANALYSIS.k, t: REPLACE_ANALYSIS.t });
            an.questions[i].stem = REPLACE_ANALYSIS.stem;
            an.questions[i].answer_html = REPLACE_ANALYSIS.ans;
            an.questions[i].tid = tid;
            break;
          }
        }
      }
    }
    return data;
  };
})();
