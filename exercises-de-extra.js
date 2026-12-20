(function(){
  var EXTRA = {
  "q3": {
    "stem": "<p>（火灾报警系统，12 分）A 表示烟感应器是否超限（超限为 1），B 表示光感应器是否超限（超限为 1），C 表示温度是否异常（异常为 1）。两种及以上信号为 1 时确认火灾，输出 Y = 1；其余情况环境安全，Y = 0。要求：</p><p>（1）列出真值表；（4 分）（2）写出逻辑表达式，化简为最简与或式；（4 分）（3）将最简与或式转换为与非—与非表达式；（2 分）（4）用与非门画出逻辑图，可用非门获得反变量。（2 分）</p>",
    "answer": "<p>（1）真值表：</p><pre>A B C | Y<br>0 0 0 | 0<br>0 0 1 | 0<br>0 1 0 | 0<br>0 1 1 | 1<br>1 0 0 | 0<br>1 0 1 | 1<br>1 1 0 | 1<br>1 1 1 | 1</pre><p>（2）由真值表得 Y = Σm(3,5,6,7) = A̅BC + AB̅C + ABC̅ + ABC，化简为最简与或式：Y = AB + AC + BC。</p><p>（3）与非—与非表达式：把 AB、AC、BC 三个乘积项分别取反后再整体取反（手写时在三个与非项的乘积上方画一条长横线）。</p><p>（4）逻辑图：用 3 个二输入与非门分别得到 AB、AC、BC 各自取反后的结果，再送入 1 个三输入与非门，输出即为 Y。该电路不需要另外获得反变量。</p><figure data-defig=\"logic_fire\" style=\"margin:18px 0;text-align:center\"></figure>",
    "knowledge": "三变量多数表决：Y=AB+AC+BC=Σm(3,5,6,7)；与非—与非式 Y=(AB)̅·(AC)̅·(BC)̅ 整体取反；3 个二输入与非门+1 个三输入与非门。",
    "tip": "两种及以上为 1 即多数表决，列出 011、101、110、111 四个最小项；两两合并得 AB+AC+BC；每个乘积项取反后再整体取反。"
  },
  "q4": {
    "stem": "<p>（锅炉安全监测，12 分）A 表示温度是否超限（超限为 1），B 表示压力是否超限（超限为 1），C 表示水位是否过低（过低为 1）。任一信号为 1 即处于危险状态，输出 Y = 1；三个信号全为 0 时安全，Y = 0。要求：</p><p>（1）列出真值表；（4 分）（2）写出逻辑表达式，化简为最简与或式；（4 分）（3）将最简与或式转换为与非—与非表达式；（2 分）（4）用与非门画出逻辑图，可用非门获得反变量。（2 分）</p>",
    "answer": "<p>（1）真值表：</p><pre>A B C | Y<br>0 0 0 | 0<br>0 0 1 | 1<br>0 1 0 | 1<br>0 1 1 | 1<br>1 0 0 | 1<br>1 0 1 | 1<br>1 1 0 | 1<br>1 1 1 | 1</pre><p>（2）由真值表得 Y = Σm(1,2,3,4,5,6,7)，只有 ABC = 000 时 Y = 0，其余全为 1，故 Y = A + B + C。</p><p>（3）与非—与非表达式：Y = A̅B̅C̅ 的整体取反（手写时在 A̅B̅C̅ 上方画一条长横线），由德摩根定律得 Y = A + B + C。</p><p>（4）逻辑图：先用 3 个非门得到 A̅、B̅、C̅，再送入 1 个三输入与非门，输出即为 Y（也可用与非门接成反相器得到反变量）。</p><figure data-defig=\"logic_boiler\" style=\"margin:18px 0;text-align:center\"></figure>",
    "knowledge": "三变量或逻辑：任一信号为 1 就报警，Y=A+B+C=Σm(1,2,3,4,5,6,7)，只有 000 输出 0；与非—与非式 Y=(A̅B̅C̅) 整体取反；3 个非门+1 个三输入与非门。",
    "tip": "只有全 0 时安全，所以 Y=0 只有最小项 0，Y=A+B+C；化为与非式用德摩根：Y=(A̅·B̅·C̅) 整体取反，先取反变量再进三输入与非门。"
  }
};
  var FIG_B64 = 'H4sIAAAAAAAC/91Z32/bRBz/V05BoE51m/P9sj11lZJIE49IPCFVQlnqJAbXrlzTdCCkdqJTC+sqNGASiPGAhiYmpkkDUbHSB54R/0TrZn3qv8Dd2Y49mrYpa3yGh+R85/P3Pv74e5/zffxRxfU7TuvdthPYlauVmaXlDlhZcL2la3OVbhguXq1We73edA9P+0GniiCEVd5lrgKWHbtX91d4Nwgg0PkJQBnkJ3rOfNjlzaKJV7u20+mGvC7Pzs55M4HdCvO9Xs/3Suptx3V5rdd1QnuuUhWXhfZKCMR4VMa9' +
    'yY8I4geifarptbp+wJsWnPl51xYRfC+cajcXHFf0fMvxOtebXge83dDAm7a7bIdOq6mBWuA03bT3kvOhzfsiM23opahu+O58huo1/To2GeF301973F/bO/z04Yuffug/e95//t3x7sbBzt2jbx8c3X8UPXnQv/v0eHdzpipAnnITBhv1Js7DjU7g9vxgIe6XItd1DvsdcA3U6mAS1Br8r97g1b++X5jAGtWYZlzJ4MpHJeAinMLVUf4hWzT/8CyYG6rdbvPaUhj479uDoZP6VHo9mibi8Wa8IMOYpulQBp6G' +
    'l0WOOSo5byS3P7Pouzddx7PBou94oZgQugU1nVDA2RBldqnne/YoN4uyRhH5PR6Ytwf+B978y2dazcXsRJ4f3Rw8CKqf4MaWcS5EjG6NSkztHGKMhBhDNTFmwcTUU2JaTtBybdASeDDGvGNLAmJU5rEAYl58hiB5oydJx0TXZGiATailgxRE/HBxQKQwcUBWCcUBsXgO8FLtHEBGucQBWQkxlmJiMCyYmMY54oDMsYmDDC3FIR1EqThgVpg4EL2E4oDNeA7wUvEcsFQtkMOJIXpMDC/VEkNQycSBwLGJgwwt' +
    'xSEdRIE4GINdEDpjWxFvOV5NHQySe3UwzXKpA2Ncovm+gtMhygInwSlYjASLoR4LhjEWXhaIJT8fTZhbrOE45qOpi8WahwYmhVo6SHHz8ay9BWUwdySyNMnWEiCMX3CoBfNHRoLQKAPCWGUZgrkjkdFJZitGmOWdBVXk3UCdLX2wDpjGEG1eCptBeGFpJiP7YWcadFSH47AZ9RFWDmwQafPMHuxsHuz8ePDbnRd796L1h5nFuHE72ngc7d2PNp6CiVr9yv7q2kStIYt64wrof/1JtL11vHsnur11tLomL10V' +
    'kXY2/xFpf/VWxoLweGcrWuIN3/Ad1w5e1R0m+Cx3WJ79n7nDR1+s929tRk82o/VH/W8+P/zls/+OOyx8Yf5LrWGuExrWyAmDWGhKx/cySeE5oOkYAVkyEyDCSwr/7VqZX4cRMQeOGh3DKqwzCTWGTqHSNx9EWYzFKhpLti2imdPM1JhJpyUYgoZ8SohgmWAI0UtOsDjiGBKMB46hI6o8wSQWq2gsQxIMYUWGxKkJZsYKhvVYwTC8bAWLI44hwXjgGDpUr2ASi1U0liEJhiFTY+zkzQ6Ksi9U4zU7KMuZHaRk' +
    'ZgcRfjTfAnE6RKkiMYgxUB696O8kf66fQw1OqMGqqSFFi/K51LCEGqaamqK/rjUyavLrCUOZM0XG4kwxzN/8RWjADKilg6j0LJI3YkCMWEYSOSkBKvE6JVHhBBUuAyqxBktULEHFVKPKcspgKnIq+yaQ07rSuU7YKovrlNgVscfE16/91bW6/OeqNIqzJPpsPQPCVpjgl//xa1388YulPXX45c8Hv9+Ltr+KtreE8TBZn2wM8aI+/htGEi1JqSgAAA==';
  var FIG = null;
  function apply(){
    if (!FIG) return;
    var els = document.querySelectorAll('[data-defig]');
    for (var i=0; i<els.length; i++) {
      var el = els[i];
      if (el.getAttribute('data-loaded')) continue;
      var svg = FIG[el.getAttribute('data-defig')];
      if (!svg) continue;
      el.innerHTML = svg;
      var s = el.querySelector('svg');
      if (s) { s.removeAttribute('width'); s.removeAttribute('height'); s.style.width='100%'; s.style.height='auto'; s.style.display='block'; s.style.margin='0 auto'; }
      el.setAttribute('data-loaded','1');
    }
  }
  var origParse = JSON.parse;
  JSON.parse = function(text, reviver){
    var data = origParse.call(JSON, text, reviver);
    if (data && data.courses && data.topics) {
      var de = data.courses.filter(function(c){ return c.id === 'de'; })[0];
      if (!de) return data;
      var design = de.sections.filter(function(s){ return s.id === 'design'; })[0];
      if (!design) return data;
      if (!design.questions.some(function(q){ return q.num === 3; })) {
        design.questions.push({ num: 3, type: '设计题', stem: EXTRA.q3.stem, answer_html: EXTRA.q3.answer, options: [], tid: data.topics.length });
        data.topics.push({ k: EXTRA.q3.knowledge, t: EXTRA.q3.tip });
        design.questions.push({ num: 4, type: '设计题', stem: EXTRA.q4.stem, answer_html: EXTRA.q4.answer, options: [], tid: data.topics.length });
        data.topics.push({ k: EXTRA.q4.knowledge, t: EXTRA.q4.tip });
      }
    }
    return data;
  };
  try {
    var bin = Uint8Array.from(atob(FIG_B64), function(c){ return c.charCodeAt(0); });
    var ds = new DecompressionStream('gzip');
    new Response(new Blob([bin]).stream().pipeThrough(ds)).text().then(function(text){
      FIG = JSON.parse(text);
      apply();
      var mo = new MutationObserver(apply);
      mo.observe(document.body, {childList:true, subtree:true});
    }).catch(function(e){ console.error('DE extra figures failed', e); });
  } catch(e) { console.error('DE extra figures unavailable', e); }
})();
Object.assign(window.__EX_WHY = window.__EX_WHY || {}, {
  'de-design-3': "火灾报警是“两种及以上为 1”即三变量多数表决，Y=AB+AC+BC=Σm(3,5,6,7)；与非—与非式对 AB、AC、BC 三个乘积项分别取反后再整体取反，用 3 个二输入与非门和 1 个三输入与非门。",
  'de-design-4': "锅炉监测是“任一为 1 就报警”，只有 000 安全，所以 Y=A+B+C=Σm(1,2,3,4,5,6,7)；由德摩根 Y=(A̅·B̅·C̅) 整体取反，用 3 个非门和 1 个三输入与非门。"
});
