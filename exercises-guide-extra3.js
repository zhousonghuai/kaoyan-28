/* 74LS90 七、八、九进制计数器设计要点补充到速查面板 */
(function(){
  var G = window.__EX_GUIDE;
  if(!G || !G.de) return;
  var mods = G.de.mods;
  for(var i=0;i<mods.length;i++){
    if(mods[i].t.indexOf('④ 时序逻辑基础') >= 0){
      mods[i].k.push('74LS90 反馈清零法设计七/八/九进制（8421 接法 CP1=CP、CP2=QA）：七进制检测 0111，R=QC·QB·QA；八进制检测 1000，R=QD（QD 直接接 R0(1)、R0(2)）；九进制检测 1001，R=QD·QA；5421 七进制检测 1010，R=QA·QC。');
      mods[i].s.push('要 N 进制就检测第 N 个状态：7→0111、8→1000、9→1001；该状态只是暂态，异步清零后不保留。');
      break;
    }
  }
})();
