/* 操作系统：补上《操作系统.docx》第十五节「综合命令示例：创建用户 student」（补代码第 3 题，格式与第 1、2 题一致） */
(function(){
  var NEW_STEM = '<p>补全命令（综合命令示例：创建用户 student 的要求如下）：</p>' +
    '<pre># UID = 600，GID = 600，家目录 = /home/student，登录 Shell = /bin/bash<br>' +
    '# 注释 = "normal user"，所属主组 = student，附加组 = testg，过期时间 = 2018 年 1 月 1 日<br>' +
    'groupadd -g 600 ________<br>' +
    'groupadd -g 700 ________<br>' +
    'useradd ________ 600 -g 600 -G 700 -c "normal user" -s /bin/bash -d /home/student -m -e 01/01/2018 ________</pre>';
  var NEW_ANS = '<p>依次填：student、testg、-u、student</p><p>完整命令：</p><pre>groupadd -g 600 student<br>groupadd -g 700 testg<br>useradd -u 600 -g 600 -G 700 -c "normal user" -s /bin/bash -d /home/student -m -e 01/01/2018 student</pre>' +
    '<p>各选项含义：-u 600 指定 UID；-g 600 指定所属主组（GID）；-G 700 指定附加组 testg；-c "normal user" 注释信息；-s /bin/bash 登录 Shell；-d /home/student 指定家目录；-m 若家目录不存在则创建；-e 01/01/2018 设置账号过期时间（MM/DD/YYYY）；最后的 student 是用户名。</p>' +
    '<p>注意：-g 是主组、-G 是附加组别写反；先建组 groupadd 再 useradd；用 id student 查看结果。</p>';
  var NEW_KNOW = '综合命令示例（创建用户）：groupadd -g GID 组名 创建指定 GID 的用户组；useradd -u UID -g 主组GID -G 附加组GID -c 注释 -s 登录Shell -d 家目录 -m -e 过期时间 用户名；-g 是主组、-G 是附加组；-m 自动创建家目录；-e 为账号过期时间。';
  var NEW_TIP = '按“先建两个组 → useradd 一行写全选项 → 最后写用户名”的顺序填；-u/-g/-G/-c/-s/-d/-m/-e 分别是 UID/主组/附加组/注释/Shell/家目录/建家目录/过期时间。';
  var origParse = JSON.parse;
  JSON.parse = function(text, reviver){
    var data = origParse.call(JSON, text, reviver);
    if (data && data.courses && data.topics) {
      var c = data.courses.filter(function(x){ return x.id === 'linux'; })[0];
      if (c) {
        var cd = c.sections.filter(function(s){ return s.id === 'code'; })[0];
        if (cd && cd.questions && cd.questions.length >= 2) {
          var exist = null;
          for (var i = 0; i < cd.questions.length; i++) {
            if (cd.questions[i].stem.indexOf('创建用户 student') >= 0) { exist = cd.questions[i]; break; }
          }
          if (exist) {
            exist.stem = NEW_STEM;
            exist.answer_html = NEW_ANS;
          } else {
            var tid = data.topics.length;
            data.topics.push({ k: NEW_KNOW, t: NEW_TIP });
            cd.questions.push({ num: 3, type: '补代码', stem: NEW_STEM, options: [], answer_html: NEW_ANS, tid: tid });
          }
        }
      }
    }
    return data;
  };
  var W = window.__EX_WHY = window.__EX_WHY || {};
  W['linux-code-3'] = '按《操作系统.docx》第十五节：先 groupadd -g 600 student、groupadd -g 700 testg 建组；再 useradd -u 600 -g 600 -G 700 -c "normal user" -s /bin/bash -d /home/student -m -e 01/01/2018 student；注意 -g 主组、-G 附加组，-m 建家目录，-e 过期日期。';
})();
