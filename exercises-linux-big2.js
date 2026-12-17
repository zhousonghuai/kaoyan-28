(function(){
  var C = window.__EX_ORIGINAL_COURSE;
  var codeStem = '<p>补全命令（创建用户与切换用户）：</p><pre># 创建普通用户 alice<br>useradd ________<br># 创建用户组 Jk2403<br>groupadd ________<br># 创建用户 zhangsan，并指定其主组为 Jk2403<br>useradd ________ Jk2403 zhangsan<br># 查看用户 zhangsan 的信息<br>id ________<br># 切换到 zhangsan 用户（使用新用户环境变量）<br>su ________ zhangsan</pre>';
  var codeAns = '<p>依次填：alice、Jk2403、-g、zhangsan、-</p><pre># 创建普通用户 alice<br>useradd alice<br># 创建用户组 Jk2403<br>groupadd Jk2403<br># 创建用户 zhangsan，并指定其主组为 Jk2403<br>useradd -g Jk2403 zhangsan<br># 查看用户 zhangsan 的信息<br>id zhangsan<br># 切换到 zhangsan 用户（使用新用户环境变量）<br>su - zhangsan</pre><p>说明：su zhangsan 也可以切换用户，su - zhangsan 使用新用户环境变量；如需设置密码，可执行 passwd zhangsan。</p>';
  if (C) {
    var sh = C.sections.filter(function(s){ return s.id === 'short'; })[0];
    if (sh) sh.questions.forEach(function(q){
      if (q.num === 2) {
        q.stem = '<p>说明 /dev/sdb3 的含义；简述主分区、扩展分区、逻辑分区的关系，以及 LVM 中 PV、VG、LV 的关系。</p>';
        q.answer_html = '<p>/dev/sdb3：第二块 SCSI/SATA 硬盘的第 3 个分区；sd 表示 SCSI/SATA 类硬盘，hd 表示 IDE 硬盘。</p><p>主分区最多 4 个，扩展分区占一个主分区位置，逻辑分区建在扩展分区上，编号从 5 开始。</p><p>LVM：PV 是物理卷，建立在硬盘分区上；VG 是卷组，建立在 PV 上；LV 是逻辑卷，建立在 VG 上。</p>';
        q.tid = 'disk';
      }
    });
    var cd = C.sections.filter(function(s){ return s.id === 'code'; })[0];
    if (cd && cd.questions.length === 2) {
      var old2 = cd.questions[1];
      var s158 = old2.stem, a158 = old2.answer_html;
      var new1 = { num: 1, type: '补代码', stem: s158, answer_html: a158, tid: 'test' };
      old2.num = 2;
      old2.type = '补代码';
      old2.stem = codeStem;
      old2.answer_html = codeAns;
      old2.tid = 'users';
      cd.questions = [new1, old2];
    }
  }
  var OV = window.__EX_LINUX_OV = window.__EX_LINUX_OV || {};
  OV.code = OV.code || {};
  OV.code[2] = {
    stem: codeStem,
    answer_html: codeAns,
    knowledge: '用户管理：groupadd 创建用户组；useradd 创建用户；-g 指定主组；passwd 设置密码；id 查看 UID、GID 和所属组；su 用户名切换用户，su - 使用新用户环境；只有 root 可创建用户。',
    tip: '创建用户前先建组；顺序 groupadd → useradd -g → id → su -；注意 su 与 su - 的区别。'
  };
  var W = window.__EX_WHY = window.__EX_WHY || {};
  W['linux-code-2'] = '第2题：useradd 创建用户，groupadd 建组，-g 指定主组；id 查看用户；su - zhangsan 切换并使用新环境；su zhangsan 也可切换。创建用户前组要先存在。';
  W['linux-original-code-1'] = '第1题（158页例题）：-eq 等于10，-gt/-le 判断区间，-a 连接两个条件；else 处理其余情况，注意 then/fi 配对。';
  W['linux-original-code-2'] = '第2题：useradd 创建用户，groupadd 建组，-g 指定主组；id 查看用户；su - zhangsan 切换并使用新环境；su zhangsan 也可切换。创建用户前组要先存在。';
})();
