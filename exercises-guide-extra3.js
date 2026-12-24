/* 74LS90 七、八、九进制计数器设计要点补充到速查面板 */
(function(){
  var G = window.__EX_GUIDE;
  if(!G || !G.de) return;
  var mods = G.de.mods;
  for(var i=0;i<mods.length;i++){
    if(mods[i].t.indexOf('④ 时序逻辑基础') >= 0){
      mods[i].k.push('74LS90 组成七/八/九进制计数器（8421 接法，反馈清零法，CP1=CP、CP2=QA）：七进制检测 0111，R=QC·QB·QA（3 输入与门）；八进制检测 1000，R=QD（QD 直接接 R0(1)、R0(2)）；九进制检测 1001，R=QD·QA（2 输入与门）。');
      mods[i].s.push('只要求组成并画连接图：写出 8421 接法、有效状态、反馈清零状态和清零条件，画出连接图即可；7→0111、8→1000、9→1001。');
      break;
    }
  }
})();
