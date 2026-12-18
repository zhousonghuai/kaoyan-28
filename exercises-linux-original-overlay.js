(function(){
  var C = window.__EX_ORIGINAL_COURSE;
  if (!C) return;
  var refs = {
    kernel: ['choice', 1],
    version: ['choice', 2],
    disk: ['fill', 4],
    lvm: ['fill', 4],
    files: ['fill', 5],
    shellops: ['fill', 8],
    test: ['choice', 7],
    vi: ['choice', 6],
    network: ['choice', 10],
    users: ['fill', 9],
    install: ['fill', 3],
    glob: ['fill', 7],
    perm: ['judge', 5],
    sched: ['choice', 9],
    pkg: ['judge', 7],
    code1: ['code', 1]
  };
  var orig = JSON.parse;
  JSON.parse = function(text, reviver){
    var data = orig.call(JSON, text, reviver);
    if (data && data.courses && data.topics && C) {
      var base = data.courses.filter(function(x){ return x.id === 'linux'; })[0];
      var tm = {};
      if (base) {
        Object.keys(refs).forEach(function(k){
          var r = refs[k];
          var sec = base.sections.filter(function(s){ return s.id === r[0]; })[0];
          if (sec) {
            var q = sec.questions.filter(function(q){ return q.num === r[1]; })[0];
            if (q) tm[k] = q.tid;
          }
        });
      }
      C.sections.forEach(function(s){
        s.questions.forEach(function(q){
          if (typeof q.tid === 'string' && tm[q.tid] !== undefined) q.tid = tm[q.tid];
        });
      });
      data.courses.splice(1, 0, C);
    }
    return data;
  };
})();
Object.assign(window.__EX_WHY = window.__EX_WHY || {}, {
  'linux-original-choice-1': '内核是系统核心，负责进程调度、内存管理、设备驱动、文件系统、网络接口等；系统调用、Shell、函数库都不是内核。',
  'linux-original-choice-2': '次版本号为偶数表示稳定/发行版，6 是偶数，所以是稳定版；奇数才是测试/开发版。',
  'linux-original-choice-3': 'sd 表示 SCSI/SATA 类硬盘，b 表示第二块盘，3 表示第 3 个分区。',
  'linux-original-choice-4': 'MBR 分区表最多只能有 4 个主分区（扩展分区也占一个主分区位置）。',
  'linux-original-choice-5': 'LVM 层级：PV 物理卷 → VG 卷组 → LV 逻辑卷；建立在 VG 之上的是 LV。',
  'linux-original-choice-6': '复制目录必须递归，cp -r 递归复制目录及全部内容；mv 是移动/改名，mkdir 是创建目录。',
  'linux-original-choice-7': '管道 | 把前一个命令的输出作为后一个命令的输入；> 覆盖重定向、>> 追加、& 后台。',
  'linux-original-choice-8': '$? 返回 0 表示条件为真/命令成功，返回 1 表示假/失败；条件为真所以是 0。',
  'linux-original-choice-9': 'vi 命令模式下按 i（a、A、i、I、o、O 均可）进入插入模式；: 进底行模式，Esc 回命令模式。',
  'linux-original-choice-10': 'FTP 控制连接端口是 21，主动模式数据端口是 20；22 是 SSH，23 是 Telnet。',
  'linux-original-fill-1': '用户 ID 缩写 UID，组 ID 缩写 GID。',
  'linux-original-fill-2': '光盘镜像常用 ISO 文件，扩展名 .iso。',
  'linux-original-fill-3': '逻辑分区编号从 5 开始（n-4）。',
  'linux-original-fill-4': '通配符 [] 匹配括号内任一字符，* 匹配任意多个字符；a 或 b 开头、.txt 结尾写作 [ab]*.txt。',
  'linux-original-fill-5': '>> 追加重定向，> 覆盖重定向，< 输入重定向（<< 是多行输入）。',
  'linux-original-fill-6': 'wc 统计行数、单词数、字符数。',
  'linux-original-fill-7': 'chmod 676：所有者 6=rw-、同组 7=rwx、其他 6=rw-，所以同组权限是 rwx。',
  'linux-original-fill-8': 'cron 五个时间字段依次是分、时、日、月、周。',
  'linux-original-fill-9': 'Apache 支持基于 IP 地址、域名、端口号三种虚拟主机。',
  'linux-original-fill-10': 'Samba 中 smbd 负责处理文件和打印共享请求。',
  'linux-original-judge-1': '次版本号为奇数表示测试/开发版，偶数表示稳定版，说法错误。',
  'linux-original-judge-2': '一块磁盘最多 4 个主分区，说法正确。',
  'linux-original-judge-3': 'cp 不加 -r 不能复制目录及内容，需 -r 或 -a，说法错误。',
  'linux-original-judge-4': 'mv 既可改名也可移动文件，说法正确。',
  'linux-original-judge-5': '目录 w 权限允许在目录中创建、删除文件，说法正确。',
  'linux-original-judge-6': 'chmod a+rw 给所有用户增加读写权限，说法正确。',
  'linux-original-judge-7': 'rpm 不自动解决依赖，yum 才自动下载并解决依赖，说法错误。',
  'linux-original-judge-8': '插入模式按 Esc 返回命令模式，说法正确。',
  'linux-original-judge-9': '$? 返回 0 表示真/成功，不是假，说法错误。',
  'linux-original-judge-10': 'FTP 有主动和被动两种模式，说法错误。',
  'linux-original-code-1': '成绩及格判断：大于等于 60 用 -ge，否则走 else 分支，注意 if/then/else/fi 配对。',
  'linux-original-code-2': '按 158 页例题：等于 10 用 -eq；大于 10 且小于等于 20 用 -gt 和 -le，并用 -a 连接；20～30 同理。'
});
