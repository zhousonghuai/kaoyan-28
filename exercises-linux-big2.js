(function(){
  var C = window.__EX_ORIGINAL_COURSE;
  var codeStem1 = '<p>补全下面的操作与脚本（对应 158 页例题，文件名为 first.sh）：</p><pre># 用 vim 创建/编辑文件<br>vim ________<br># 在 vim 中输入以下脚本：<br>#!/bin/bash<br>read -p "please input a number:" -t 10 num<br>if [ $num ____ 10 ]<br>then<br>    echo \'the number is 10!\'<br>elif [ $num ____ 10 ____ $num ____ 20 ]<br>then<br>    echo \'10 &lt; the number &lt;=20!\'<br>elif [ $num -gt 20 ____ $num -le 30 ]<br>then<br>    echo \'20 &lt; the number &lt;=30!\'<br>else<br>    echo \'30 &lt; the number!\'<br>fi<br>exit 0<br># 编辑完成后按 Esc，输入 ________ 后回车保存退出<br># 给脚本加执行权限<br>chmod ________ first.sh<br># 运行脚本<br>________ first.sh</pre>';
  var codeAns1 = '<p>依次填：first.sh、-eq、-gt、-a、-le、-a、:wq、+x、/bin/bash</p><p>完整操作与脚本：</p><pre># 用 vim 创建/编辑文件<br>vim first.sh<br># 在 vim 中输入以下脚本：<br>#!/bin/bash<br>read -p "please input a number:" -t 10 num<br>if [ $num -eq 10 ]<br>then<br>    echo \'the number is 10!\'<br>elif [ $num -gt 10 -a $num -le 20 ]<br>then<br>    echo \'10 &lt; the number &lt;=20!\'<br>elif [ $num -gt 20 -a $num -le 30 ]<br>then<br>    echo \'20 &lt; the number &lt;=30!\'<br>else<br>    echo \'30 &lt; the number!\'<br>fi<br>exit 0<br># 编辑完成后按 Esc，输入 :wq 后回车保存退出<br># 给脚本加执行权限<br>chmod +x first.sh<br># 运行脚本<br>/bin/bash first.sh</pre><p>说明：数值比较运算符为 -eq（等于）、-ne（不等于）、-lt（小于）、-gt（大于）、-ge（大于等于）、-le（小于等于）；-a 表示逻辑与。chmod +x first.sh 后也可用 ./first.sh 运行。</p>';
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
      var new1 = { num: 1, type: '补代码', stem: codeStem1, answer_html: codeAns1, tid: 'code1' };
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
  OV.code[1] = {
    stem: codeStem1,
    answer_html: codeAns1,
    knowledge: 'vim first.sh 创建/编辑脚本；按 Esc 回命令模式，输入 :wq 保存退出；chmod +x first.sh 加执行权限；/bin/bash first.sh 或 ./first.sh 运行；数值比较 -eq/-ne/-lt/-gt/-ge/-le；-a 为逻辑与。',
    tip: '先 vim first.sh 写脚本；写完后 Esc → : → wq；再 chmod +x first.sh；最后 /bin/bash first.sh 运行；if 的数值比较运算符两侧要留空格，两个条件用 -a 连接。'
  };
  OV.code[2] = {
    stem: codeStem,
    answer_html: codeAns,
    knowledge: '用户管理：groupadd 创建用户组；useradd 创建用户；-g 指定主组；passwd 设置密码；id 查看 UID、GID 和所属组；su 用户名切换用户，su - 使用新用户环境；只有 root 可创建用户。',
    tip: '创建用户前先建组；顺序 groupadd → useradd -g → id → su -；注意 su 与 su - 的区别。'
  };
  var W = window.__EX_WHY = window.__EX_WHY || {};
  W['linux-code-2'] = '第2题：useradd 创建用户，groupadd 建组，-g 指定主组；id 查看用户；su - zhangsan 切换并使用新环境；su zhangsan 也可切换。创建用户前组要先存在。';
  W['linux-code-1'] = '第1题（158页例题）：完整流程为 vim first.sh → 写脚本 → Esc :wq → chmod +x first.sh → /bin/bash first.sh；脚本里依次用 -eq、-gt、-a、-le、-a 完成数值比较和区间判断。';
  W['linux-original-code-1'] = '第1题（158页例题）：完整流程为 vim first.sh → 写脚本 → Esc :wq → chmod +x first.sh → /bin/bash first.sh；脚本里依次用 -eq、-gt、-a、-le、-a 完成数值比较和区间判断。';
  W['linux-original-code-2'] = '第2题：useradd 创建用户，groupadd 建组，-g 指定主组；id 查看用户；su - zhangsan 切换并使用新环境；su zhangsan 也可切换。创建用户前组要先存在。';
})();
