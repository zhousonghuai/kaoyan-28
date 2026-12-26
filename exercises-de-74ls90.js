/* 补充 74LS90 七、八、九进制计数器设计题（设计题第 3、4、5 题） */
(function(){
  var Q = {
    seven: {
      stem: '<p>（用 74LS90 组成七进制计数器，12 分）用 74LS90 组成 8421 七进制计数器（反馈归零法），画出状态转换表、电路连接图和时序波形图；也可用 5421 接法。</p>',
      answer_html: '<p>用 74LS90 组成七进制计数器（8421 接法，反馈归零法）：</p><p>解：七进制计数器有 7 个独立状态，可由十进制计数器采用反馈归零法跳过 3 个无效状态得到。</p><p>8421 接法：CP1 接 CP，CP2 接 QA，输出高低位为 QD QC QB QA。十进制计数器状态转换表：</p><pre>QD QC QB QA   状态<br>0  0  0  0    0<br>0  0  0  1    1<br>0  0  1  0    2<br>0  0  1  1    3<br>0  1  0  0    4<br>0  1  0  1    5<br>0  1  1  0    6<br>(0  1  1  1)  (7 暂态)</pre><p>第 7 个 CP 脉冲后，按计数要求应回到 0000（向高位产生进位），但按 74LS90 状态转换规律，状态由 0110 进位到 0111；因此在电路上采用反馈归零法，使电路强迫归零。反馈归零信号由 0111 引出，即 R0 = Q2·Q1·Q0（Q2=QC、Q1=QB、Q0=QA），用 3 输入与门实现；当第 7 个 CP 作用时，状态由 0110 → (0111) → 0000。</p><p>连接：将 QC、QB、QA 接 3 输入与门，与门输出同时接清零端 R0(1)、R0(2)；R9(1)、R9(2) 接地；CP1 接 CP，CP2 接 QA。</p><figure data-defig="ls90_8421_7" style="margin:18px 0;text-align:center"></figure><figure data-defig="ls90_8421_7_wave" style="margin:18px 0;text-align:center"></figure><p>若采用 5421 接法：CP2 接 CP、CP1 接 QD，输出高低位为 QA QD QC QB（权 5-4-2-1）；有效状态为 0000～0100、1000、1001（0～6）；第一个无效状态为 1010（QA=1、QC=1），清零条件为 R = QA·QC，用 2 输入与门接 R0(1)、R0(2)。</p><p>5421 接法状态转换表（输出高低位 QA QD QC QB）：</p><pre>QA QD QC QB   状态<br>0  0  0  0    0<br>0  0  0  1    1<br>0  0  1  0    2<br>0  0  1  1    3<br>0  1  0  0    4<br>1  0  0  0    5<br>1  0  0  1    6<br>(1  0  1  0)  (7 暂态)</pre><figure data-defig="ls90_5421_7" style="margin:18px 0;text-align:center"></figure><figure data-defig="ls90_5421_7_wave" style="margin:18px 0;text-align:center"></figure>',
      knowledge: '74LS90 七进制（8421）：CP1=CP、CP2=QA，输出 QD QC QB QA；状态表 0000～0110，检测 0111，R0=Q2·Q1·Q0=QC·QB·QA（3 输入与门）；状态 0110→(0111)→0000。5421：CP2=CP、CP1=QD，输出 QA QD QC QB，有效 0000～0100、1000、1001，检测 1010，R=QA·QC（2 输入与门）。',
      tip: '按答题卡格式写：① 七进制有 7 个独立状态，用反馈归零法跳过 3 个无效状态；② 列 QD QC QB QA 状态表；③ 由 0111 引出 R0=Q2Q1Q0；④ 画连接图 + 波形图。'
    },
    eight: {
      stem: '<p>（用 74LS90 组成八进制计数器，12 分）用 74LS90 组成 8421 八进制计数器（反馈归零法），画出状态转换表、电路连接图和时序波形图；也可用 5421 接法。</p>',
      answer_html: '<p>用 74LS90 组成八进制计数器（8421 接法，反馈归零法）：</p><p>解：八进制计数器有 8 个独立状态，可由十进制计数器采用反馈归零法跳过 2 个无效状态得到。</p><p>8421 接法：CP1 接 CP，CP2 接 QA，输出高低位为 QD QC QB QA。十进制计数器状态转换表：</p><pre>QD QC QB QA   状态<br>0  0  0  0    0<br>0  0  0  1    1<br>0  0  1  0    2<br>0  0  1  1    3<br>0  1  0  0    4<br>0  1  0  1    5<br>0  1  1  0    6<br>0  1  1  1    7<br>(1  0  0  0)  (8 暂态)</pre><p>第 8 个 CP 脉冲后，按计数要求应回到 0000，但按 74LS90 状态转换规律，状态由 0111 进位到 1000；因此在电路上采用反馈归零法，使电路强迫归零。反馈归零信号由 1000 引出，即 R0 = Q3 = QD（Q3=QD），用 QD 直接接 R0(1)、R0(2) 即可；当第 8 个 CP 作用时，状态由 0111 → (1000) → 0000。</p><p>连接：QD 直接接清零端 R0(1)、R0(2)；R9(1)、R9(2) 接地；CP1 接 CP，CP2 接 QA。</p><figure data-defig="ls90_8421_8" style="margin:18px 0;text-align:center"></figure><figure data-defig="ls90_8421_8_wave" style="margin:18px 0;text-align:center"></figure><p>若采用 5421 接法：CP2 接 CP、CP1 接 QD，输出高低位为 QA QD QC QB；有效状态为 0000～0100、1000、1001、1010（0～7）；第一个无效状态为 1011（QA=1、QC=1、QB=1），清零条件为 R = QA·QC·QB，用 3 输入与门接 R0(1)、R0(2)。</p><p>5421 接法状态转换表（输出高低位 QA QD QC QB）：</p><pre>QA QD QC QB   状态<br>0  0  0  0    0<br>0  0  0  1    1<br>0  0  1  0    2<br>0  0  1  1    3<br>0  1  0  0    4<br>1  0  0  0    5<br>1  0  0  1    6<br>1  0  1  0    7<br>(1  0  1  1)  (8 暂态)</pre><figure data-defig="ls90_5421_8" style="margin:18px 0;text-align:center"></figure><figure data-defig="ls90_5421_8_wave" style="margin:18px 0;text-align:center"></figure>',
      knowledge: '74LS90 八进制（8421）：CP1=CP、CP2=QA，输出 QD QC QB QA；状态表 0000～0111，检测 1000，R0=Q3=QD（QD 直接接 R0(1)、R0(2)）；状态 0111→(1000)→0000。5421：CP2=CP、CP1=QD，输出 QA QD QC QB，有效 0000～0100、1000、1001、1010，检测 1011，R=QA·QC·QB（3 输入与门）。',
      tip: '八进制 = 跳过 2 个无效状态；由 1000 引出 R0=Q3=QD，直接接两个清零端即可；别忘了画波形图。'
    },
    nine: {
      stem: '<p>（用 74LS90 组成九进制计数器，12 分）用 74LS90 组成 8421 九进制计数器（反馈归零法），画出状态转换表、电路连接图和时序波形图；也可用 5421 接法。</p>',
      answer_html: '<p>用 74LS90 组成九进制计数器（8421 接法，反馈归零法）：</p><p>解：九进制计数器有 9 个独立状态，可由十进制计数器采用反馈归零法跳过 1 个无效状态得到。</p><p>8421 接法：CP1 接 CP，CP2 接 QA，输出高低位为 QD QC QB QA。十进制计数器状态转换表：</p><pre>QD QC QB QA   状态<br>0  0  0  0    0<br>0  0  0  1    1<br>0  0  1  0    2<br>0  0  1  1    3<br>0  1  0  0    4<br>0  1  0  1    5<br>0  1  1  0    6<br>0  1  1  1    7<br>1  0  0  0    8<br>(1  0  0  1)  (9 暂态)</pre><p>第 9 个 CP 脉冲后，按计数要求应回到 0000，但按 74LS90 状态转换规律，状态由 1000 进位到 1001；因此在电路上采用反馈归零法，使电路强迫归零。反馈归零信号由 1001 引出，即 R0 = Q3·Q0 = QD·QA，用 2 输入与门实现；当第 9 个 CP 作用时，状态由 1000 → (1001) → 0000。</p><p>连接：QD、QA 接 2 输入与门，与门输出同时接清零端 R0(1)、R0(2)；R9(1)、R9(2) 接地；CP1 接 CP，CP2 接 QA。</p><figure data-defig="ls90_8421_9" style="margin:18px 0;text-align:center"></figure><figure data-defig="ls90_8421_9_wave" style="margin:18px 0;text-align:center"></figure><p>若采用 5421 接法：CP2 接 CP、CP1 接 QD，输出高低位为 QA QD QC QB；有效状态为 0000～0100、1000、1001、1010、1011（0～8）；第一个无效状态为 1100（QA=1、QD=1），清零条件为 R = QA·QD，用 2 输入与门接 R0(1)、R0(2)。</p><p>5421 接法状态转换表（输出高低位 QA QD QC QB）：</p><pre>QA QD QC QB   状态<br>0  0  0  0    0<br>0  0  0  1    1<br>0  0  1  0    2<br>0  0  1  1    3<br>0  1  0  0    4<br>1  0  0  0    5<br>1  0  0  1    6<br>1  0  1  0    7<br>1  0  1  1    8<br>(1  1  0  0)  (9 暂态)</pre><figure data-defig="ls90_5421_9" style="margin:18px 0;text-align:center"></figure><figure data-defig="ls90_5421_9_wave" style="margin:18px 0;text-align:center"></figure>',
      knowledge: '74LS90 九进制（8421）：CP1=CP、CP2=QA，输出 QD QC QB QA；状态表 0000～1000，检测 1001，R0=Q3·Q0=QD·QA（2 输入与门）；状态 1000→(1001)→0000。5421：CP2=CP、CP1=QD，输出 QA QD QC QB，有效 0000～0100、1000、1001、1010、1011，检测 1100，R=QA·QD（2 输入与门）。',
      tip: '九进制 = 跳过 1 个无效状态；由 1001 引出 R0=Q3·Q0=QD·QA；画连接图和波形图。'
    }
  };
  var origParse = JSON.parse;
  JSON.parse = function(text, reviver){
    var data = origParse.call(JSON, text, reviver);
    if (data && data.courses && data.topics) {
      var de = data.courses.filter(function(c){ return c.id === 'de'; })[0];
      if (de) {
        var sec = de.sections.filter(function(s){ return s.id === 'design'; })[0];
        if (sec && !sec.questions.some(function(q){ return q.num === 3; })) {
          var items = [Q.seven, Q.eight, Q.nine];
          items.forEach(function(item, i){
            var tid = data.topics.length;
            data.topics.push({ k: item.knowledge, t: item.tip });
            sec.questions.push({ num: 3 + i, type: '设计题', stem: item.stem, options: [], answer_html: item.answer_html, tid: tid });
          });
        }
      }
    }
    return data;
  };
})();
