/* 数电：图中真题（学习空间）补充到题库 */
(function(){
  var CIRCUIT_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 430" style="max-width:100%;height:auto;display:block;margin:0 auto"><rect width="900" height="430" fill="white"/><text x="35" y="158" font-family="Helvetica, Arial" font-size="22" font-weight="bold" fill="#111">A</text><text x="35" y="305" font-family="Helvetica, Arial" font-size="22" font-weight="bold" fill="#111">B</text><text x="735" y="238" font-family="Helvetica, Arial" font-size="22" font-weight="bold" fill="#111">F</text><text x="305" y="212" font-family="Helvetica, Arial" font-size="18" fill="#1d4ed8">X</text><g fill="none" stroke="#111" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><polyline points="60,150 120,150 120,200 170,200"/><polyline points="120,150 120,80 330,80 330,110 360,110"/><polyline points="60,300 120,300 120,245 170,245"/><polyline points="120,300 120,360 330,360 330,340 360,340"/><polyline points="260,222 300,222"/><polyline points="300,222 300,140 360,140"/><polyline points="300,222 300,320 360,320"/><polyline points="440,125 490,125"/><polyline points="490,125 520,125 520,215 550,215"/><polyline points="440,335 490,335"/><polyline points="490,335 520,335 520,245 550,245"/><polyline points="640,232 720,232"/><circle cx="260" cy="222" r="6"/><circle cx="440" cy="125" r="6"/><circle cx="440" cy="335" r="6"/><circle cx="640" cy="232" r="6"/></g><g fill="white" stroke="#111" stroke-width="2.6"><rect x="170" y="185" width="80" height="74" rx="4"/><rect x="360" y="88" width="80" height="74" rx="4"/><rect x="360" y="298" width="80" height="74" rx="4"/><rect x="560" y="195" width="80" height="74" rx="4"/></g><g font-family="Helvetica, Arial" font-size="30" fill="#111" text-anchor="middle"><text x="210" y="233">&amp;</text><text x="400" y="136">&amp;</text><text x="400" y="346">&amp;</text><text x="600" y="243">&amp;</text></g><g font-family="Helvetica, Arial" font-size="15" fill="#374151"><text x="200" y="280">G1</text><text x="390" y="183">G2</text><text x="390" y="393">G3</text><text x="590" y="290">G4</text></g></svg>';
  var Q = {
    choice: [
      { stem: '<p>若将一个异或门（设输入端为 A、B）当作反相器使用，则 A、B 端应（　　）连接。</p>', options: ['A. A 或 B 中有一个接高电平', 'B. A 或 B 中有一个接低电平', 'C. A 和 B 并联使用', 'D. 不能实现'], ans: '<p><b>答案：A.</b> A 或 B 中有一个接高电平。</p><p>异或门 F = A⊕B；当一端接高电平 1 时，A⊕1 = A̅，实现反相；一端接低电平 0 时 A⊕0 = A，不反相，所以应有一个输入端接高电平。</p>', k: '异或门：相异为 1、相同为 0；A⊕1 = A̅（反相），A⊕0 = A；同或：相同为 1。', t: '异或门当反相器：A 接输入，B 接高电平 1（或反过来），输出就是 A̅。' },
      { stem: '<p>以下表达式中符合逻辑运算法则的是（　　）。</p>', options: ['A. C·C = C²', 'B. 1+1 = 10', 'C. 0 &lt; 1', 'D. A+1 = 1'], ans: '<p><b>答案：D.</b> A+1 = 1。</p><p>逻辑代数只有 0、1 两个值，运算为与、或、非：逻辑加 1+1 = 1（不是二进制的 10）；A+1 = 1；逻辑变量没有大小关系，C·C = C（不是 C²）。</p>', k: '逻辑代数基本公式：A+1=1，A+0=A，A·1=A，A·0=0，A+A=A，A·A=A，A+A̅=1，A·A̅=0；1+1=1（逻辑加）。', t: '逻辑加 1+1=1；逻辑乘 C·C=C；0、1 只表示逻辑状态，没有大小含义。' },
      { stem: '<p>当逻辑函数有 n 个变量时，共有（　　）个变量取值组合？</p>', options: ['A. n', 'B. 2n', 'C. n²', 'D. 2ⁿ'], ans: '<p><b>答案：D.</b> 2ⁿ。</p><p>每个变量有 0、1 两种取值，n 个变量共有 2×2×…×2 = 2ⁿ 种取值组合。</p>', k: 'n 个逻辑变量共有 2ⁿ 组取值组合，对应真值表的 2ⁿ 行。', t: 'n 个变量 → 2ⁿ 组取值组合；1 个变量 2 行、2 个变量 4 行、3 个变量 8 行。' }
    ],
    multi: [
      { stem: '<p>求一个逻辑函数 F 的对偶式，可将 F 中的（　　）</p>', options: ['A. “·”换成“+”，“+”换成“·”', 'B. 原变量换成反变量，反变量换成原变量', 'C. 变量不变', 'D. 常数中“0”换成“1”，“1”换成“0”'], ans: '<p><b>答案：ACD.</b></p><p>对偶规则：将“·”换成“+”、“+”换成“·”，常数 0 换成 1、1 换成 0，变量保持不变。B 是求反演式（反函数）时的做法，不是求对偶式。</p>', k: '对偶规则：·↔+，0↔1，变量不变；反演规则：·↔+，0↔1，原变量↔反变量。', t: '对偶：换运算符、换 0/1、变量不动；反演：换运算符、换 0/1、变量也取反。' }
    ],
    fill: [
      { stem: '<p>函数 Y = AB + B̅D 的最小项表达式为 Y = ________。</p>', ans: '<p>Y = Σm(1, 3, 9, 11, 12, 13, 14, 15)</p><p>AB 覆盖 A=1、B=1 的最小项 m12、m13、m14、m15；B̅D 覆盖 B=0、D=1 的最小项 m1、m3、m9、m11；合并即得。</p>', k: '最小项表达式（标准与或式）：每个乘积项都包含全部变量（原变量或反变量），对应 Σm。', t: '把每个乘积项补全缺失变量：AB = AB(C+C̅)(D+D̅) → m12~m15；B̅D = B̅D(A+A̅)(C+C̅) → m1、m3、m9、m11。' },
      { stem: '<p>描述逻辑函数各个变量取值组合和函数值对应关系的表格叫 ________。</p>', ans: '<p>真值表。</p>', k: '真值表：把 n 个变量的 2ⁿ 组取值组合与对应的函数值列表的表格。', t: '“变量取值组合 ↔ 函数值”的表格 = 真值表。' },
      { stem: '<p>当变量 ABC 为 100 时，AB+BC = ________，(A+B)(A+C) = ________。</p>', ans: '<p>0；1。</p><p>A=1、B=0、C=0：AB+BC = 1·0 + 0·0 = 0；(A+B)(A+C) = (1+0)(1+0) = 1。</p>', k: '与：全 1 出 1、有 0 出 0；或：有 1 出 1、全 0 出 0；非：取反。', t: '代入法：把 A=1、B=0、C=0 逐项代入计算；注意 A+B=1、A+C=1。' },
      { stem: '<p>逻辑变量和逻辑函数只有 ________ 和 ________ 两种取值，而且它们只是表示两种不同的逻辑状态。</p>', ans: '<p>0；1。</p>', k: '逻辑代数的变量只取 0、1 两种值，表示两种逻辑状态（如低电平/高电平、假/真），没有数值大小之分。', t: '“只有 0 和 1 两种取值”。' },
      { stem: '<p>分析数字电路的主要工具是 ________，数字电路又称作 ________。</p>', ans: '<p>逻辑代数；逻辑电路。</p>', k: '逻辑代数是分析和设计逻辑电路（数字电路）的数学工具；数字电路又称逻辑电路。', t: '记忆：分析工具 = 逻辑代数；数字电路 = 逻辑电路。' },
      { stem: '<p>逻辑代数的三个重要规则是 ________、________、________。</p>', ans: '<p>代入规则、对偶规则、反演规则。</p>', k: '逻辑代数三个重要规则：代入规则（等式中变量用函数代替仍成立）、对偶规则（·↔+、0↔1、变量不变）、反演规则（求反函数）。', t: '三规则：代入、对偶、反演。' },
      { stem: '<p>逻辑函数 F = A(B+C)·1 的对偶函数是 ________。</p>', ans: '<p>A+BC+0。</p><p>对偶规则：把“·”换成“+”、“+”换成“·”，常数 1 换成 0、0 换成 1，变量保持不变。F = A·(B+C)·1 → A + (B·C) + 0 = A+BC+0。</p>', k: '对偶式：·↔+、0↔1、变量不变。', t: '先按运算顺序改写：A 单独项变 A，· 变 +，(B+C) 变 B·C，·1 变 +0。' }
    ],
    judge: [
      { stem: '<p>若两个函数具有相同的真值表，则两个逻辑函数必然相等。（　　）</p>', ans: '<p>正确（√）。</p><p>真值表唯一确定逻辑函数的取值，两个函数真值表相同则对所有变量取值结果都相同，因此逻辑函数相等。</p>', k: '真值表唯一确定逻辑函数；两个函数真值表相同则相等。', t: '“真值表相同 → 函数必然相等”。' },
      { stem: '<p>逻辑函数两次求反则还原，逻辑函数的对偶式再作对偶变换就还原为它本身。（　　）</p>', ans: '<p>正确（√）。</p><p>两次取反 (F̅)̅ = F；对偶式再求对偶（·↔+、0↔1 做两次）也回到原式。</p>', k: '两次求反还原；对偶再对偶还原。', t: '“两次求反还原、对偶再对偶还原”。' }
    ],
    simplify: [
      { stem: '<p>（用卡诺图化简，20 分）用卡诺图化简逻辑函数：<br>Y = (A̅+B+C+D)(A+B̅)(A+B+D)(B̅+C)(B̅+C̅+D̅)</p>', ans: '<p>把 5 个“和”因子分别令为 0，得到 Y=0 的格；其余填 1。Y 的最小项为：m1、m3、m9、m10、m11、m14，即 Y = Σm(1,3,9,10,11,14)。</p><p>圈组：m1、m3、m9、m11 圈成 4 格 → B̅D；m10、m14 圈成 2 格 → ACD̅。</p><p>最简与或式：<b>Y = B̅D + ACD̅</b>；最简或与式：Y = (A+D)(B̅+D̅)(C+D)。</p>', k: '卡诺图化简（或与式）：先找使各“和”因子为 0 的格填 0，其余填 1，再圈 1 得最简与或式；圈 0 可得最简或与式。', t: '先填 0 再圈 1；m1,m3,m9,m11→B̅D；m10,m14→ACD̅。' },
      { stem: '<p>（用卡诺图化简，40 分）试用卡诺图法将逻辑函数化为最简与-或式：</p><p>（1）F(A,B,C)=Σm(0,1,2,4,5,7)</p><p>（2）F(A,B,C,D)=Σm(4,5,6,7,8,9,10,11,12,13)</p><p>（3）F(A,B,C,D)=Σm(0,2,4,5,6,7,12)+Σd(8,10)</p><p>（4）F(A,B,C,D)=Σm(5,7,13,14)+Σd(3,9,10,11,15)</p>', ans: '<p>（1）F = A̅C̅ + AC + B̅。圈：m0,m2→A̅C̅；m5,m7→AC；m0,m1,m4,m5→B̅。</p><p>（2）F = A̅B + AB̅ + AC̅。圈：m4~m7→A̅B；m8~m11→AB̅；m8,m9,m12,m13→AC̅。</p><p>（3）F = A̅B + A̅D̅ + C̅D̅。圈：m4~m7→A̅B；m0,m2,m4,m6→A̅D̅；m0,m4,m8,m12→C̅D̅（其中 m8 为无关项，可当 1 用）。</p><p>（4）F = AC + BD。圈：m10,m11,m14,m15→AC（d10、d11、d15 当 1 用）；m5,m7,m13,m15→BD（d15 当 1 用）。</p>', k: '卡诺图含无关项 d：d 可当 0 或 1 使用，优先圈大圈（4 格、8 格），每个圈至少含一个新的 1；最简与或式。', t: '先按 Σm 填 1、按 Σd 填 d；圈 2ⁿ 个相邻格，尽量把 d 圈进来；圈越大消去变量越多。' },
      { stem: '<p>（用公式法化简，40 分）用公式法化简逻辑函数：</p><p>（1）F = AB + A̅C + B̅C + A̅B̅CD</p><p>（2）F = AB + A̅C + B̅C + C̅D + D̅</p><p>（3）F = A̅B̅ + AC + C̅D + B̅CD + BCE + B̅CE + B̅CDFG</p><p>（4）ABC̅ + BD + BC̅ + C̅D̅ + AC̅E + B̅E + CDE = DB + EAC̅ + D̅C̅ + B̅E</p>', ans: '<p>（1）A̅B̅CD 被 A̅C 吸收（A=0、C=1 已包含 B=0、D=1 的情况）；F = AB + A̅C + B̅C = AB + C(A̅+B̅) = AB + C·(AB)̅ = <b>AB + C</b>。</p><p>（2）D̅ + C̅D = D̅ + C̅；C̅ + A̅C = C̅ + A̅；C̅ + B̅C = C̅ + B̅；所以 F = AB + A̅ + B̅ + C̅ + D̅ = 1（因为 AB + A̅ + B̅ = 1）。<b>F = 1</b>。</p><p>（3）BCE + B̅CE = CE；B̅CD 及 B̅CDFG 被 A̅B̅ + AC 覆盖，所以 <b>F = A̅B̅ + AC + C̅D + CE</b>。</p><p>（4）证明：ABC̅ ⊆ BC̅，所以左边 = BC̅ + BD + C̅D̅ + AC̅E + B̅E + CDE。BC̅ = BCD + BC̅D̅ ⊆ BD + C̅D̅；CDE = BCDE + B̅CDE ⊆ BD + B̅E。故左边 ⊆ BD + C̅D̅ + AC̅E + B̅E；而右边的 BD、AC̅E、C̅D̅、B̅E 都已在左边中，所以两边相等：<b>左边 = DB + EAC̅ + D̅C̅ + B̅E</b>。</p>', k: '公式法化简常用：A+AB=A；A+A̅B=A+B；AB+AB̅=A；AB+A̅C+BC=AB+A̅C（冗余项）；展开、配项、吸收。', t: '先找可合并项、吸收项；第（1）题 AB + C(AB)̅ = AB + C；第（2）题 X+X̅Y=X+Y 逐步吸收得 1；第（4）题通过展开/吸收证明两边相等。' }
    ],
    proof: [
      { stem: '<p>（用公式法证明，10 分）用公式法证明：AB̅ + BC̅ + CA̅ = A̅B + B̅C + C̅A。</p>', ans: '<p>把两边都展开为最小项之和：</p><p>左边：AB̅ = AB̅(C+C̅) = AB̅C + AB̅C̅；BC̅ = BC̅(A+A̅) = ABC̅ + A̅BC̅；CA̅ = CA̅(B+B̅) = A̅BC + A̅B̅C。</p><p>左边 = AB̅C + AB̅C̅ + ABC̅ + A̅BC̅ + A̅BC + A̅B̅C。</p><p>右边：A̅B = A̅B(C+C̅) = A̅BC + A̅BC̅；B̅C = B̅C(A+A̅) = AB̅C + A̅B̅C；C̅A = C̅A(B+B̅) = ABC̅ + AB̅C̅。</p><p>右边 = 同样六个最小项，所以左边 = 右边，原式成立。</p>', k: '证明等式：两边展开为最小项之和（或利用对偶/反演/吸收公式互推）；AB̅+BC̅+CA̅ = A̅B+B̅C+C̅A 是常用恒等式。', t: '把每一项补全变量展开成最小项，两边最小项集合相同即可；也可对一边连续使用 A=AB+AB̅ 展开。' }
    ],
    short: [
      { stem: '<p>（简答题，10 分）逻辑代数与普通代数有何异同？</p>', ans: '<p>相同点：① 都用字母表示变量、用代数式表示运算关系；② 都满足交换律、结合律、分配律等基本运算规律；③ 都可通过代数变换化简表达式。</p><p>不同点：① 变量取值不同：普通代数变量可取任意实数，逻辑代数变量只取 0、1 两种值，只表示两种逻辑状态，没有大小、正负之分；② 运算不同：逻辑代数基本运算为与、或、非（还有异或、同或等），没有减法、除法、开方等；③ 运算规律不同：逻辑代数有 A+A=A、A·A=A、A+1=1、1+1=1、A+A̅=1、A·A̅=0 等，普通代数中不成立；④ 研究对象不同：普通代数研究数量关系，逻辑代数研究逻辑关系，是分析和设计数字电路的工具。</p>', k: '逻辑代数 vs 普通代数：变量取值（0/1 vs 实数）、运算种类（与或非等 vs 加减乘除）、运算规律（A+A=A、1+1=1、A+A̅=1 等）、研究目的（逻辑关系/数字电路 vs 数量关系）。', t: '按“相同 3 点（变量/运算律/化简）+ 不同 4 点（取值/运算/规律/目的）”分点作答。' }
    ],
    analysis: [
      { stem: '<p>（逻辑电路分析，10 分）写出如图所示逻辑电路的与-或表达式，并列出真值表。</p>' + CIRCUIT_SVG, ans: '<p>设 G1 输出为 X，则 X = (AB)̅。</p><p>G2 输出 (A·X)̅，G3 输出 (B·X)̅，G4 输出 F = ((A·X)̅ · (B·X)̅)̅ = A·X + B·X = X(A+B) = (AB)̅(A+B) = A̅B + AB̅。</p><p>所以与-或表达式：<b>F = A̅B + AB̅ = A⊕B</b>。</p><p>真值表：</p><pre>A B | F<br>0 0 | 0<br>0 1 | 1<br>1 0 | 1<br>1 1 | 0</pre>', k: '逻辑电路分析：逐级写中间表达式 → 用德摩根化简为与-或式 → 列真值表；本例 4 个二输入与非门实现异或 F=A⊕B。', t: '设 G1 输出 X=(AB)̅，G4 输出是对 G2、G3 输出的与非：F=((AX)̅·(BX)̅)̅=AX+BX；代入 X 得 A̅B+AB̅。' },
      { stem: '<p>（列真值表，10 分）列出逻辑函数 Y = (A·B̅)̅ + BC 的真值表。</p>', ans: '<p>化简：Y = (A·B̅)̅ + BC = A̅ + B + BC = A̅ + B。</p><p>真值表：</p><pre>A B C | Y<br>0 0 0 | 1<br>0 0 1 | 1<br>0 1 0 | 1<br>0 1 1 | 1<br>1 0 0 | 0<br>1 0 1 | 0<br>1 1 0 | 1<br>1 1 1 | 1</pre><p>即 Y = A̅ + B：当 A=1 且 B=0 时 Y=0，其余为 1。</p>', k: '列真值表：n 个变量按 000~111（2ⁿ 行）列出，逐行代入表达式求值；先化简可检查结果。', t: '先把 (A·B̅)̅ 用德摩根化为 A̅+B，再与 BC 吸收得 Y=A̅+B；列 8 行真值表。' }
    ]
  };
  var origParse = JSON.parse;
  JSON.parse = function(text, reviver){
    var data = origParse.call(JSON, text, reviver);
    if (data && data.courses && data.topics) {
      var de = data.courses.filter(function(c){ return c.id === 'de'; })[0];
      if (de) {
        function sec(id){ return de.sections.filter(function(s){ return s.id === id; })[0]; }
        function addQ(sectionId, q){
          var s = sec(sectionId); if(!s) return;
          var num = 0;
          for (var i=0;i<s.questions.length;i++) if (s.questions[i].num > num) num = s.questions[i].num;
          var tid = data.topics.length;
          data.topics.push({ k: q.k, t: q.t });
          s.questions.push({ num: num + 1, type: s.label, stem: q.stem, options: q.options || [], answer_html: q.ans, tid: tid });
        }
        if (!de.sections.some(function(s){ return s.id === 'multi'; })) {
          Q.choice.forEach(function(q){ addQ('choice', q); });
          Q.fill.forEach(function(q){ addQ('fill', q); });
          Q.judge.forEach(function(q){ addQ('judge', q); });
          Q.simplify.forEach(function(q){ addQ('simplify', q); });
          Q.analysis.forEach(function(q){ addQ('analysis', q); });
          function addSec(id, label, arr){
            var s = { id: id, label: label, questions: [] };
            arr.forEach(function(q){
              var tid = data.topics.length;
              data.topics.push({ k: q.k, t: q.t });
              s.questions.push({ num: s.questions.length + 1, type: label, stem: q.stem, options: q.options || [], answer_html: q.ans, tid: tid });
            });
            de.sections.push(s);
          }
          addSec('multi', '多项选择题', Q.multi);
          addSec('proof', '证明题', Q.proof);
          addSec('short', '简答题', Q.short);
          var order = ['choice','multi','fill','judge','simplify','proof','short','design','analysis'];
          de.sections.sort(function(a,b){ return order.indexOf(a.id) - order.indexOf(b.id); });
        }
      }
    }
    return data;
  };
})();
