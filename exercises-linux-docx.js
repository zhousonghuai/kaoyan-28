/* 操作系统：对照《操作系统.docx》补齐填空题（gdb、nmbd、/etc/group、2>&1、UID=0/GID=1000、P+E≤4、sdb8、mv） */
(function(){
  var Q = [
    { stem: '<p>在 Linux 中，gdb 的主要功能是：监视程序中________的值、设置程序________、________执行代码。</p>', ans: '<p>变量；断点；逐行</p>', k: 'gdb 是 Linux 下的程序调试工具，主要功能：监视程序中变量的值、设置程序断点、逐行执行代码。', t: 'gdb 三功能记“看变量、设断点、逐行走”。' },
    { stem: '<p>Linux 系统中，root 用户的 UID 为________；普通用户的 GID 默认一般为________；保存用户组信息的文件是________。</p>', ans: '<p>0；1000；/etc/group</p>', k: 'UID 是用户标识，root 的 UID 为 0；GID 是组标识，普通用户 GID 默认一般为 1000；/etc/group 保存用户组信息（/etc/passwd 保存用户信息，/etc/shadow 保存口令）。', t: 'root UID=0、普通 GID 默认 1000；用户组信息在 /etc/group 里。' },
    { stem: '<p>输出重定向中，把标准错误输出合并到标准输出用________；错误输出重定向用________，错误追加用________。</p>', ans: '<p>2&gt;&amp;1；2&gt;；2&gt;&gt;</p>', k: '重定向：> 覆盖、>> 追加、< 输入、<< 多行输入；2> 错误输出重定向、2>> 错误追加；2>&1 把标准错误合并到标准输出。', t: '标准输出是 1、错误输出是 2；2>&1 = 错误并到标准输出；2> 只重定向错误。' },
    { stem: '<p>磁盘分区中，主分区数 P 与扩展分区数 E 满足________；第 2 块 SCSI 硬盘的第 4 个逻辑分区写作________。</p>', ans: '<p>P + E ≤ 4（一块硬盘最多 4 个主分区，扩展分区占 1 个主分区位置）；/dev/sdb8</p>', k: 'MBR 分区表：主分区 + 扩展分区数量满足 P + E ≤ 4；逻辑分区编号从 5 开始，= 编号 − 4；sd 为 SCSI/SATA 硬盘，hd 为 IDE 硬盘。', t: 'P+E≤4；逻辑分区编号从 5 开始（编号−4），/dev/sdb8 是第 2 块 SCSI 盘第 4 个逻辑分区（8−4=4）。' },
    { stem: '<p>在 Samba 中负责 NetBIOS 名字解析和浏览服务的进程是________；负责文件和打印共享请求的是________。</p>', ans: '<p>nmbd；smbd</p>', k: 'Samba 服务：smbd 为客户机提供文件和打印共享请求；nmbd 负责 NetBIOS 名字解析和浏览服务。', t: 'smbd = share（文件打印共享），nmbd = name（NetBIOS 名字解析）。' },
    { stem: '<p>mv 命令的格式为 mv 源 目标，其中：文件 → 文件 是________，文件 → 目录 是________，目录 → 目录 是________。</p>', ans: '<p>改名；移动；改名</p>', k: 'mv 源 目标：源和目标是文件 → 改名；源是文件、目标是目录 → 移动到该目录；源和目标是目录 → 目录改名。', t: 'mv 不删除源内容，只是改名或移动；文件到目录是移动，其余同名是改名。' }
  ];
  var origParse = JSON.parse;
  JSON.parse = function(text, reviver){
    var data = origParse.call(JSON, text, reviver);
    if (data && data.courses && data.topics) {
      var c = data.courses.filter(function(x){ return x.id === 'linux'; })[0];
      if (c) {
        var sec = c.sections.filter(function(s){ return s.id === 'fill'; })[0];
        if (sec && !sec.questions.some(function(q){ return q.num > 10; })) {
          Q.forEach(function(item){
            var tid = data.topics.length;
            data.topics.push({ k: item.k, t: item.t });
            sec.questions.push({ num: sec.questions.length + 1, type: '填空题', stem: item.stem, options: [], answer_html: item.ans, tid: tid });
          });
        }
      }
    }
    return data;
  };
})();
