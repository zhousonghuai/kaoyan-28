/* 补充 74LS90 七、八、九进制计数器设计题（设计题第 3、4、5 题） */
(function(){
  var Q = {
    seven: {
      stem: '<p>（用 74LS90 组成七进制计数器，12 分）用 74LS90 组成七进制计数器（反馈清零法，8421 接法，也可用 5421 接法），画出连接图。</p>',
      answer_html: '<p>用 74LS90 组成七进制计数器（8421 接法、反馈清零法）：</p><p>8421 接法：CP1 接 CP，CP2 接 QA，输出高低位为 QD QC QB QA。</p><p>有效状态为 0000～0110（0～6）；计数到 0110 后，再输入一个 CP 先出现暂态 0111（7），此时 QC=QB=QA=1。</p><p>连接：将 QC、QB、QA 接 3 输入与门，与门输出同时接清零端 R0(1)、R0(2)；R9(1)、R9(2) 接地。计数到 0111 暂态时，R0(1)、R0(2) 同时为高电平，计数器立即被异步清零回 0000，0111 不保留，有效循环为 0～6 共 7 个状态。</p><figure data-defig="ls90_8421_7" style="margin:18px 0;text-align:center"></figure><p>若采用 5421 接法：CP2 接 CP、CP1 接 QD，输出高低位为 QA QD QC QB；有效状态为 0000～0100、1000、1001（0～6）；第一个无效状态为 1010（QA=1、QC=1），清零条件为 R = QA·QC，用 2 输入与门接 R0(1)、R0(2)。</p><figure data-defig="ls90_5421_7" style="margin:18px 0;text-align:center"></figure>',
      knowledge: '74LS90 七进制：8421 接法 CP1=CP、CP2=QA，有效 0000～0110，检测 0111，R=QC·QB·QA（3 输入与门）；5421 接法 CP2=CP、CP1=QD，有效 0000～0100、1000、1001，检测 1010，R=QA·QC（2 输入与门）。',
      tip: '要 N 进制就检测第 N 个状态；8421 七进制检测 0111（QC·QB·QA），5421 七进制检测 1010（QA·QC）。'
    },
    eight: {
      stem: '<p>（用 74LS90 组成八进制计数器，12 分）用 74LS90 组成八进制计数器（反馈清零法，8421 接法，也可用 5421 接法），画出连接图。</p>',
      answer_html: '<p>用 74LS90 组成八进制计数器（8421 接法、反馈清零法）：</p><p>8421 接法：CP1 接 CP，CP2 接 QA，输出高低位为 QD QC QB QA。</p><p>有效状态为 0000～0111（0～7）；计数到 0111 后，再输入一个 CP 先出现暂态 1000（8），此时 QD=1、QA=QB=QC=0。</p><p>连接：QD 直接接清零端 R0(1)、R0(2)，R9(1)、R9(2) 接地。计数到 1000 暂态时，QD=1 使 R0(1)、R0(2) 同时为高电平，计数器立即被异步清零回 0000，1000 不保留，有效循环为 0～7 共 8 个状态。</p><figure data-defig="ls90_8421_8" style="margin:18px 0;text-align:center"></figure><p>若采用 5421 接法：CP2 接 CP、CP1 接 QD，输出高低位为 QA QD QC QB；有效状态为 0000～0100、1000、1001、1010（0～7）；第一个无效状态为 1011（QA=1、QC=1、QB=1），清零条件为 R = QA·QC·QB，用 3 输入与门接 R0(1)、R0(2)。</p><figure data-defig="ls90_5421_8" style="margin:18px 0;text-align:center"></figure>',
      knowledge: '74LS90 八进制：8421 接法 CP1=CP、CP2=QA，有效 0000～0111，检测 1000，R=QD（QD 直接接 R0(1)、R0(2)）；5421 接法 CP2=CP、CP1=QD，有效 0000～0100、1000、1001、1010，检测 1011，R=QA·QC·QB（3 输入与门）。',
      tip: '8421 八进制检测 1000（QD，直接接清零端）；5421 八进制检测 1011（QA·QC·QB，3 输入与门）。'
    },
    nine: {
      stem: '<p>（用 74LS90 组成九进制计数器，12 分）用 74LS90 组成九进制计数器（反馈清零法，8421 接法，也可用 5421 接法），画出连接图。</p>',
      answer_html: '<p>用 74LS90 组成九进制计数器（8421 接法、反馈清零法）：</p><p>8421 接法：CP1 接 CP，CP2 接 QA，输出高低位为 QD QC QB QA。</p><p>有效状态为 0000～1000（0～8）；计数到 1000 后，再输入一个 CP 先出现暂态 1001（9），此时 QD=1、QA=1、QB=QC=0。</p><p>连接：QD、QA 接 2 输入与门，与门输出同时接清零端 R0(1)、R0(2)；R9(1)、R9(2) 接地。计数到 1001 暂态时，QD·QA=1，R0(1)、R0(2) 同时为高电平，计数器立即被异步清零回 0000，1001 不保留，有效循环为 0～8 共 9 个状态。</p><figure data-defig="ls90_8421_9" style="margin:18px 0;text-align:center"></figure><p>若采用 5421 接法：CP2 接 CP、CP1 接 QD，输出高低位为 QA QD QC QB；有效状态为 0000～0100、1000、1001、1010、1011（0～8）；第一个无效状态为 1100（QA=1、QD=1），清零条件为 R = QA·QD，用 2 输入与门接 R0(1)、R0(2)。</p><figure data-defig="ls90_5421_9" style="margin:18px 0;text-align:center"></figure>',
      knowledge: '74LS90 九进制：8421 接法 CP1=CP、CP2=QA，有效 0000～1000，检测 1001，R=QD·QA（2 输入与门）；5421 接法 CP2=CP、CP1=QD，有效 0000～0100、1000、1001、1010、1011，检测 1100，R=QA·QD（2 输入与门）。',
      tip: '8421 九进制检测 1001（QD·QA）；5421 九进制检测 1100（QA·QD），都用 2 输入与门。'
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
