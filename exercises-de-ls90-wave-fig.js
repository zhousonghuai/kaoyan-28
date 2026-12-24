/* 74LS90 七/八/九进制计数器时序波形图（8421 / 5421），按参数在页面生成 SVG */
(function(){
  var CN = ['','一','二','三','四','五','六','七','八','九'];
  var S8421 = [[0,0,0,0],[0,0,0,1],[0,0,1,0],[0,0,1,1],[0,1,0,0],[0,1,0,1],[0,1,1,0],[0,1,1,1],[1,0,0,0],[1,0,0,1]];
  var S5421 = [[0,0,0,0],[0,0,0,1],[0,0,1,0],[0,0,1,1],[0,1,0,0],[1,0,0,0],[1,0,0,1],[1,0,1,0],[1,0,1,1],[1,1,0,0]];
  function drawWave(N, mode){
    var order = mode === '8421' ? ['QD','QC','QB','QA'] : ['QA','QD','QC','QB'];
    var states = mode === '8421' ? S8421 : S5421;
    var trans = states[N];
    var x0 = 170, x1 = 1050, nInt = N + 1, w = (x1 - x0) / nInt;
    var top = 110, rh = 76;
    var rows = ['CP'];
    for (var q = 0; q < order.length; q++) rows.push(order[q]);
    var H = top + rh * rows.length + 90;
    var svg = [];
    svg.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 ' + H + '" width="1120" height="' + H + '">');
    svg.push('<rect width="100%" height="100%" fill="white"/>');
    svg.push('<text x="560" y="40" text-anchor="middle" font-family="PingFang SC, Helvetica, Arial" font-size="26" font-weight="bold" fill="#1F3864">74LS90 ' + CN[N] + '进制计数器（' + mode + ' BCD）时序波形图</text>');
    svg.push('<text x="560" y="72" text-anchor="middle" font-family="PingFang SC, Helvetica, Arial" font-size="18" fill="#374151">有效状态 0～' + (N-1) + '，第 ' + N + ' 个 CP 后出现暂态 ' + trans.join('') + '，反馈归零回 0000</text>');
    svg.push('<rect x="' + (x0 + N*w).toFixed(1) + '" y="' + (top-10) + '" width="' + w.toFixed(1) + '" height="' + (rh*rows.length+10) + '" fill="#fee2e2" opacity="0.85"/>');
    svg.push('<text x="' + (x0 + (N+0.5)*w).toFixed(1) + '" y="' + (top-16) + '" text-anchor="middle" font-family="PingFang SC, Helvetica, Arial" font-size="15" fill="#b91c1c">暂态</text>');
    for (var i = 0; i <= nInt; i++) {
      var x = x0 + i*w;
      svg.push('<line x1="' + x.toFixed(1) + '" y1="' + (top-10) + '" x2="' + x.toFixed(1) + '" y2="' + (top+rh*rows.length-8) + '" stroke="#d1d5db" stroke-width="1" stroke-dasharray="4 4"/>');
    }
    for (var r = 0; r < rows.length; r++) {
      var name = rows[r];
      var yc = top + r*rh + 34, hi = yc - 20, lo = yc + 20;
      svg.push('<text x="140" y="' + (yc+6) + '" text-anchor="end" font-family="Helvetica, Arial" font-size="20" font-weight="bold" fill="#111">' + name + '</text>');
      if (name === 'CP') {
        for (var c = 0; c < N; c++) {
          var xa = x0 + c*w, xb = xa + w, m = xa + w*0.5;
          svg.push('<polyline points="' + xa.toFixed(1) + ',' + lo + ' ' + xa.toFixed(1) + ',' + hi + ' ' + m.toFixed(1) + ',' + hi + ' ' + m.toFixed(1) + ',' + lo + ' ' + xb.toFixed(1) + ',' + lo + ' ' + xb.toFixed(1) + ',' + hi + '" fill="none" stroke="#111" stroke-width="2.2"/>');
          svg.push('<text x="' + (x0 + (c+0.25)*w).toFixed(1) + '" y="' + (hi-6) + '" text-anchor="middle" font-family="Helvetica, Arial" font-size="13" fill="#374151">' + (c+1) + '</text>');
        }
        var xa2 = x0 + N*w, xb2 = xa2 + w;
        svg.push('<polyline points="' + xa2.toFixed(1) + ',' + lo + ' ' + xb2.toFixed(1) + ',' + lo + ' ' + xb2.toFixed(1) + ',' + hi + '" fill="none" stroke="#111" stroke-width="2.2"/>');
      } else {
        var idx = order.indexOf(name);
        var vals = [];
        for (var v = 0; v < N; v++) vals.push(states[v][idx]);
        vals.push(trans[idx]);
        var pts = [x0.toFixed(1) + ',' + (vals[0] ? hi : lo)];
        for (var s = 0; s < nInt; s++) {
          var xa3 = x0 + s*w, xb3 = xa3 + w;
          var y = vals[s] ? hi : lo;
          if (s > 0) pts.push(xa3.toFixed(1) + ',' + (vals[s-1] ? hi : lo));
          pts.push(xa3.toFixed(1) + ',' + y);
          pts.push(xb3.toFixed(1) + ',' + y);
        }
        svg.push('<polyline points="' + pts.join(' ') + '" fill="none" stroke="#1d4ed8" stroke-width="2.2" stroke-linejoin="round"/>');
      }
    }
    var yb = top + rh*rows.length + 12;
    for (var j = 0; j <= N; j++) {
      var lab, st;
      if (j < N) { lab = states[j].join(''); st = String(j); }
      else { lab = trans.join(''); st = N + '（暂态）'; }
      svg.push('<text x="' + (x0 + (j+0.5)*w).toFixed(1) + '" y="' + yb + '" text-anchor="middle" font-family="Helvetica, Arial" font-size="12" fill="#374151">' + lab + '</text>');
      svg.push('<text x="' + (x0 + (j+0.5)*w).toFixed(1) + '" y="' + (yb+18) + '" text-anchor="middle" font-family="Helvetica, Arial" font-size="11" fill="#6b7280">' + st + '</text>');
    }
    svg.push('<text x="560" y="' + (H-20) + '" text-anchor="middle" font-family="PingFang SC, Helvetica, Arial" font-size="16" fill="#374151">第 ' + N + ' 个 CP 后先到暂态 ' + trans.join('') + '，反馈归零信号使计数器立即回到 0000，暂态不保留。</text>');
    svg.push('</svg>');
    return svg.join('\n');
  }
  function apply(){
    var els = document.querySelectorAll('[data-defig$="_wave"]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.getAttribute('data-loaded')) continue;
      var key = el.getAttribute('data-defig');
      var m = /^ls90_(8421|5421)_(\d)_wave$/.exec(key);
      if (!m) continue;
      el.innerHTML = drawWave(parseInt(m[2], 10), m[1]);
      var s = el.querySelector('svg');
      if (s) { s.removeAttribute('width'); s.removeAttribute('height'); s.style.width='100%'; s.style.height='auto'; s.style.display='block'; s.style.margin='0 auto'; }
      el.setAttribute('data-loaded','1');
    }
  }
  try {
    apply();
    var mo = new MutationObserver(apply);
    mo.observe(document.body, { childList: true, subtree: true });
  } catch(e) { console.error('ls90 wave fig failed', e); }
})();
