Object.assign(window.__EX_LINUX_OV = window.__EX_LINUX_OV || {}, {
  judge: {
    1: { stem: '<p>ps 命令可以给出当前系统进程信息的快照，top 命令用于实时跟踪进程，二者分别相当于“静态查看”和“动态监控”。（　　）</p>', answer_html: '<p>√</p>', knowledge: 'ps 给出进程信息快照（静态），top 实时跟踪（动态）；ps 常用 -a/-e/-f/-l/-r/-u/-x/-o，top 交互 k/s/m/t/r/Q。', tip: 'ps=一次性快照，top=动态刷新。' },
    2: { stem: '<p>kill 命令按 PID 终止进程；killall 可以按进程名终止进程，killall -u test 可以终止 test 用户的所有进程。（　　）</p>', answer_html: '<p>√</p>', knowledge: 'kill [-9] PID 按 PID 终止进程；killall 按程序名终止所有同名进程，killall -u test 终止 test 用户所有进程。', tip: 'kill 看 PID，killall 看程序名；-u 指定用户。' },
    3: { stem: '<p>Linux 进程优先级的范围是 -20～19，数值越小优先级越高，-20 最高、19 最低，默认优先级为 0。（　　）</p>', answer_html: '<p>√</p>', knowledge: '进程优先级 -20～19，数值越小优先级越高，-20 最高、19 最低，默认 0；-20～-1 仅 root 可设置；nice 启动时设置，renice 改运行中进程。', tip: '数值越小优先级越高；默认 0；-20～-1 只有 root。' },
    4: { stem: '<p>gzip 既可以直接压缩目录，也可以直接压缩目录内的所有文件。（　　）</p>', answer_html: '<p>×（gzip 只能压缩文件，不能压缩目录）</p>', knowledge: 'gzip 只能压缩文件，不能直接压缩目录；指定目录时只压缩目录内所有文件。zip -r 可递归压缩目录。', tip: 'gzip 不压目录；zip -r 才递归压目录。' },
    5: { stem: '<p>mount 把设备挂载到指定目录，umount 卸载设备；卸载时既可以使用设备名，也可以使用挂载目录名。（　　）</p>', answer_html: '<p>√</p>', knowledge: 'mount 把设备挂载到指定目录，umount 卸载；挂载点默认 /mnt 或 /media，必须存在；umount 可用设备名或挂载目录名。', tip: 'mount 是挂载、umount 是卸载；卸载可用设备名或目录名。' },
    6: { stem: '<p>chmod 用于改变文件或目录的所有者和所属组，chown 用于改变访问权限。（　　）</p>', answer_html: '<p>×（chmod 改访问权限，chown 改所有者和所属组）</p>', knowledge: 'chmod 改文件/目录访问权限；chown [-R] 用户名[:组名] 文件或目录 改所有者和所属组。', tip: 'chmod 改权限，chown 改所有者和组。' },
    7: { stem: '<p>用 &amp;&amp; 连接的命令序列，只有当左边命令成功时才执行右边命令；用 || 连接时，只有当左边命令失败时才执行右边命令；命令后加 &amp; 表示在后台执行。（　　）</p>', answer_html: '<p>√</p>', knowledge: '&&：左边成功才执行右边；||：左边失败才执行右边；&：后台执行；;：顺序执行。', tip: '&& 与 || 别反；& 后台、; 顺序。' },
    8: { stem: '<p>字符串测试中，-z 表示字符串不为空，-n 表示字符串为空；= 和 != 用于比较两个字符串。（　　）</p>', answer_html: '<p>×（-z 表示字符串为空，-n 表示字符串非空）</p>', knowledge: '字符串测试：=、!=、-z（为空）、-n（非空），结果由 $? 返回；文件状态测试格式 [ 关系运算符 文件名 ]。', tip: '-z=zero 为空，-n=non-zero 非空。' },
    9: { stem: '<p>LVM 中创建物理卷、创建卷组并激活卷组的命令依次是 pvcreate、vgcreate、vgchange -a y。（　　）</p>', answer_html: '<p>√</p>', knowledge: 'LVM 创建/激活：fdisk 分区类型 8e → pvcreate 创建物理卷 → vgcreate 创建卷组 → vgchange -a y 激活；PV→VG→LV。', tip: '命令顺序 pvcreate→vgcreate→vgchange -a y。' },
    10: { stem: '<p>at 和 batch 调度的命令都只能执行一次；cron 调度的输出会以邮件形式发送给 crontab 的所有者。（　　）</p>', answer_html: '<p>√</p>', knowledge: 'at、batch 只执行一次，cron 周期重复执行；cron 输出邮件给 crontab 所有者；crontab 五字段分时日月周。', tip: 'at/batch 一次，cron 周期；cron 五字段“分时日月周”。' }
  }
});
Object.assign(window.__EX_WHY = window.__EX_WHY || {}, {
  'linux-judge-1': 'ps 是一次性快照（静态），top 持续刷新（动态）。',
  'linux-judge-2': 'kill 按 PID，killall 按进程名，-u 指定用户。',
  'linux-judge-3': '优先级范围 -20～19，数值越小越高，默认 0。',
  'linux-judge-4': 'gzip 只能压缩文件，不能压缩目录。',
  'linux-judge-5': 'mount 设备到目录，umount 可用设备名或挂载目录名。',
  'linux-judge-6': 'chmod 改权限，chown 改所有者和所属组。',
  'linux-judge-7': '&& 左成功才执行右，|| 左失败才执行右，& 后台执行。',
  'linux-judge-8': '-z 为空，-n 为非空。',
  'linux-judge-9': 'LVM 创建/激活顺序：pvcreate、vgcreate、vgchange -a y。',
  'linux-judge-10': 'at/batch 只执行一次，cron 周期执行；cron 输出邮件给 crontab 所有者。'
});
