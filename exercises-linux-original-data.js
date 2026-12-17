window.__EX_ORIGINAL_COURSE = {
  id: 'linux-original',
  name: '操作系统（原版自测）',
  short: '原版自测',
  icon: '🐧',
  color: '#2563eb',
  desc: 'Linux 期末复习自测题（原版）· 10 选择 · 10 填空 · 10 判断 · 5 简答 · 2 补代码',
  sections: [
    { id: 'choice', label: '单项选择题', questions: [
      { num: 1, type: '单项选择题', stem: '<p>Linux 中负责进程调度和内存管理的是（　　）</p>', options: ['A. 文件系统', 'B. Shell', 'C. 内核', 'D. 用户应用程序'], answer_html: '<p><b>答案：C.</b> 内核</p>', tid: 'kernel' },
      { num: 2, type: '单项选择题', stem: '<p>若 Linux 内核版本号为 2.6.32，其次版本号 6 表示的版本类型是（　　）</p>', options: ['A. 测试版', 'B. 稳定版', 'C. 光盘版', 'D. 64 位版'], answer_html: '<p><b>答案：B.</b> 稳定版</p>', tid: 'version' },
      { num: 3, type: '单项选择题', stem: '<p>/dev/sdb3 表示（　　）</p>', options: ['A. 第二块 SCSI/SATA 硬盘的第 3 个分区', 'B. 第三块 SCSI/SATA 硬盘的第 2 个分区', 'C. 第一块 IDE 硬盘的第 3 个分区', 'D. 第二块 IDE 硬盘的第 3 个分区'], answer_html: '<p><b>答案：A.</b> 第二块 SCSI/SATA 硬盘的第 3 个分区</p>', tid: 'disk' },
      { num: 4, type: '单项选择题', stem: '<p>使用传统分区方式时，一块磁盘最多能有多少个主分区（　　）</p>', options: ['A. 2', 'B. 4', 'C. 8', 'D. 16'], answer_html: '<p><b>答案：B.</b> 4</p>', tid: 'disk' },
      { num: 5, type: '单项选择题', stem: '<p>LVM 中建立在卷组 VG 之上的是（　　）</p>', options: ['A. PV', 'B. VG', 'C. LV', 'D. 主分区'], answer_html: '<p><b>答案：C.</b> LV</p>', tid: 'lvm' },
      { num: 6, type: '单项选择题', stem: '<p>要复制目录及其全部内容，应使用（　　）</p>', options: ['A. cp 源 目标', 'B. cp -r 源 目标', 'C. mv 源 目标', 'D. mkdir 源 目标'], answer_html: '<p><b>答案：B.</b> cp -r 源 目标</p>', tid: 'files' },
      { num: 7, type: '单项选择题', stem: '<p>把前一个命令的输出作为后一个命令的输入，应使用（　　）</p>', options: ['A. &gt;', 'B. &gt;&gt;', 'C. |', 'D. &amp;'], answer_html: '<p><b>答案：C.</b> |</p>', tid: 'shellops' },
      { num: 8, type: '单项选择题', stem: '<p>执行 [ $num -eq 10 ] 且条件为真时，$? 的值是（　　）</p>', options: ['A. 0', 'B. 1', 'C. 10', 'D. -1'], answer_html: '<p><b>答案：A.</b> 0</p>', tid: 'test' },
      { num: 9, type: '单项选择题', stem: '<p>在 vi 的命令模式下，按哪个键可以进入插入模式（　　）</p>', options: ['A. :', 'B. i', 'C. Esc', 'D. wq'], answer_html: '<p><b>答案：B.</b> i</p>', tid: 'vi' },
      { num: 10, type: '单项选择题', stem: '<p>FTP 默认的控制连接端口是（　　）</p>', options: ['A. 20', 'B. 21', 'C. 22', 'D. 23'], answer_html: '<p><b>答案：B.</b> 21</p>', tid: 'network' }
    ] },
    { id: 'fill', label: '填空题', questions: [
      { num: 1, type: '填空题', stem: '<p>用户 ID 的缩写是________，组 ID 的缩写是________。</p>', answer_html: '<p>UID、GID</p>', tid: 'users' },
      { num: 2, type: '填空题', stem: '<p>光盘安装常用的镜像文件扩展名是________。</p>', answer_html: '<p>.iso</p>', tid: 'install' },
      { num: 3, type: '填空题', stem: '<p>逻辑分区的编号从________开始。</p>', answer_html: '<p>5</p>', tid: 'disk' },
      { num: 4, type: '填空题', stem: '<p>查找 a 或 b 开头、.txt 结尾的文件，通配符写法是________。</p>', answer_html: '<p>[ab]*.txt</p>', tid: 'glob' },
      { num: 5, type: '填空题', stem: '<p>输出追加重定向用________，覆盖输出重定向用________，输入重定向用________。</p>', answer_html: '<p>&gt;&gt;、&gt;、&lt;（笔记中写的是 &lt;&lt;，它是多行输入重定向）</p>', tid: 'shellops' },
      { num: 6, type: '填空题', stem: '<p>统计文件的行数、单词数、字符数的命令是________。</p>', answer_html: '<p>wc</p>', tid: 'shellops' },
      { num: 7, type: '填空题', stem: '<p>chmod 676 a.txt 中，同组用户的权限是________。</p>', answer_html: '<p>rwx</p>', tid: 'perm' },
      { num: 8, type: '填空题', stem: '<p>cron 的五个时间字段顺序是：________、________、________、________、________。</p>', answer_html: '<p>分、时、日、月、周</p>', tid: 'sched' },
      { num: 9, type: '填空题', stem: '<p>Apache 支持三种虚拟主机：基于________、基于________、基于________。</p>', answer_html: '<p>IP 地址、域名、端口号</p>', tid: 'network' },
      { num: 10, type: '填空题', stem: '<p>在 Samba 中负责处理打印共享请求的进程是________。</p>', answer_html: '<p>smbd</p>', tid: 'network' }
    ] },
    { id: 'judge', label: '判断题', questions: [
      { num: 1, type: '判断题', stem: '<p>Linux 内核次版本号为奇数表示稳定版。（　　）</p>', answer_html: '<p>×（奇数对应测试版或开发版，偶数对应稳定版）</p>', tid: 'version' },
      { num: 2, type: '判断题', stem: '<p>一块磁盘最多可以有 4 个主分区。（　　）</p>', answer_html: '<p>√</p>', tid: 'disk' },
      { num: 3, type: '判断题', stem: '<p>cp 不加 -r 也能直接复制整个目录。（　　）</p>', answer_html: '<p>×（复制目录要加 -r）</p>', tid: 'files' },
      { num: 4, type: '判断题', stem: '<p>mv 既可以改名，也可以移动文件。（　　）</p>', answer_html: '<p>√</p>', tid: 'files' },
      { num: 5, type: '判断题', stem: '<p>对目录有 w 权限，就可以在该目录中创建、删除文件。（　　）</p>', answer_html: '<p>√</p>', tid: 'perm' },
      { num: 6, type: '判断题', stem: '<p>chmod a+rw a.txt 表示给所有用户增加读写权限。（　　）</p>', answer_html: '<p>√</p>', tid: 'perm' },
      { num: 7, type: '判断题', stem: '<p>rpm 安装软件时会自动解决依赖关系。（　　）</p>', answer_html: '<p>×（yum 会自动解决依赖）</p>', tid: 'pkg' },
      { num: 8, type: '判断题', stem: '<p>在 vi 插入模式下按 Esc 键会回到命令模式。（　　）</p>', answer_html: '<p>√</p>', tid: 'vi' },
      { num: 9, type: '判断题', stem: '<p>$? 返回 0 表示测试结果为假。（　　）</p>', answer_html: '<p>×（0 表示真或成功）</p>', tid: 'test' },
      { num: 10, type: '判断题', stem: '<p>FTP 只有主动模式，没有被动模式。（　　）</p>', answer_html: '<p>×（有主动和被动两种）</p>', tid: 'network' }
    ] },
    { id: 'short', label: '简答题', questions: [
      { num: 1, type: '简答题', stem: '<p>写出 vi/vim 的三种模式及切换方式，并写出用 vim 编辑 first.sh、保存退出、加执行权限并运行它的步骤。</p>', answer_html: '<p>三种模式：命令模式、插入模式、底行模式。</p><p>· 命令模式 → 插入模式：按 a、A、i、I、o、O</p><p>· 插入模式 → 命令模式：按 Esc</p><p>· 命令模式 → 底行模式：按 :</p><p>· 底行模式 → 命令模式：自动返回</p><p>操作：vim first.sh → 编辑 → Esc → : → wq → chmod +x first.sh → /bin/bash first.sh 或 ./first.sh</p>', tid: 'vi' },
      { num: 2, type: '简答题', stem: '<p>说明 /dev/sdb3 的含义；简述主分区、扩展分区、逻辑分区的关系，以及 LVM 中 PV、VG、LV 的关系。</p>', answer_html: '<p>/dev/sdb3：第二块 SCSI/SATA 硬盘的第 3 个分区；sd 表示 SCSI/SATA 类硬盘，hd 表示 IDE 硬盘。</p><p>主分区最多 4 个，扩展分区占一个主分区位置，逻辑分区建在扩展分区上，编号从 5 开始。</p><p>LVM：PV 是物理卷，建立在硬盘分区上；VG 是卷组，建立在 PV 上；LV 是逻辑卷，建立在 VG 上。</p>', tid: 'disk' },
      { num: 3, type: '简答题', stem: '<p>说明文件权限 r、w、x 对文件和目录分别是什么含义；u、g、o、a 各表示什么；并用符号法和数字法把 a.txt 改为“所有者 rw-、同组 rwx、其他 rw-”。</p>', answer_html: '<p>对文件：r 为读文件内容，w 为写文件内容，x 为执行文件。</p><p>对目录：r 为列出目录内容，w 为在目录中创建、删除文件，x 为进入目录。</p><p>u 表示所有者，g 表示同组用户，o 表示其他用户，a 表示所有用户。</p><p>符号法：chmod u=rw,g=rwx,o=rw a.txt</p><p>数字法：chmod 676 a.txt</p>', tid: 'perm' },
      { num: 4, type: '简答题', stem: '<p>比较 at、batch、cron 的区别，并写出 cron 五个时间字段的顺序。</p>', answer_html: '<p>at 按指定时间执行一次；batch 在系统空闲时执行；cron 按指定日期时间周期或重复执行。</p><p>cron 五个字段：分、时、日、月、周。</p>', tid: 'sched' },
      { num: 5, type: '简答题', stem: '<p>写出 FTP 的两种模式及端口、smbd 的作用、Apache 三种虚拟主机；并写出 ifconfig 配置 IP 的常用格式。</p>', answer_html: '<p>FTP 有主动和被动两种模式，C/S 架构、TCP 服务，控制端口 21，主动模式数据端口 20。</p><p>smbd 是 Samba 服务进程，处理文件和打印共享请求。</p><p>Apache 三种虚拟主机：基于 IP 地址、基于域名、基于端口号。</p><p>ifconfig 格式：ifconfig 网络接口 IP地址 netmask 子网掩码 [up|down]；up 启用、down 禁用；</p><p>lo 为本地环回接口 127.0.0.1；virbr0 为虚拟桥接接口。</p>', tid: 'network' }
    ] },
    { id: 'code', label: '补代码', questions: [
      { num: 1, type: '补代码', stem: '<p>补全脚本，实现输入成绩并判断是否及格：</p><pre>#!/bin/bash<br>read -p &quot;请输入成绩:&quot; score<br>if [ $score ____ 60 ]<br>then<br>    echo &quot;及格&quot;<br>____<br>    echo &quot;不及格&quot;<br>fi<br>exit 0</pre>', answer_html: '<p>依次填：-ge、else</p><pre>#!/bin/bash<br>read -p &quot;请输入成绩:&quot; score<br>if [ $score -ge 60 ]<br>then<br>    echo &quot;及格&quot;<br>else<br>    echo &quot;不及格&quot;<br>fi<br>exit 0</pre>', tid: 'test' },
      { num: 2, type: '补代码', stem: '<p>补全脚本（对应 158 页例题）：</p><pre>#!/bin/bash<br>read -p &quot;please input a number:&quot; -t 10 num<br>if [ $num ____ 10 ]<br>then<br>    echo &#x27;the number is 10!&#x27;<br>elif [ $num ____ 10 ____ $num ____ 20 ]<br>then<br>    echo &#x27;10 &lt; the number &lt;=20!&#x27;<br>elif [ $num -gt 20 ____ $num -le 30 ]<br>then<br>    echo &#x27;20 &lt; the number &lt;=30!&#x27;<br>else<br>    echo &#x27;30 &lt; the number!&#x27;<br>fi<br>exit 0</pre>', answer_html: '<p>依次填：-eq、-gt、-a、-le、-a</p><pre>#!/bin/bash<br>read -p &quot;please input a number:&quot; -t 10 num<br>if [ $num -eq 10 ]<br>then<br>    echo &#x27;the number is 10!&#x27;<br>elif [ $num -gt 10 -a $num -le 20 ]<br>then<br>    echo &#x27;10 &lt; the number &lt;=20!&#x27;<br>elif [ $num -gt 20 -a $num -le 30 ]<br>then<br>    echo &#x27;20 &lt; the number &lt;=30!&#x27;<br>else<br>    echo &#x27;30 &lt; the number!&#x27;<br>fi<br>exit 0</pre>', tid: 'test' }
    ] }
  ]
};
