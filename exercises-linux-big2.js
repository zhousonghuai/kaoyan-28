(function(){
  var C = window.__EX_ORIGINAL_COURSE;
  if (C) {
    var ss = C.sections.filter(function(s){ return s.id === 'short'; })[0];
    if (ss) ss.questions.forEach(function(q){
      if (q.num === 2) {
        q.stem = '<p>第二道大题（创建用户）：写出创建用户的命令 useradd 用户名、useradd -g 组名 用户名 和切换用户命令 su 用户名；并结合 70 页例题，写出创建用户组 Jk2403、创建用户 zhangsan 并指定其主组为 Jk2403、查看用户信息并切换用户的命令。</p>';
        q.answer_html = '<p>创建用户：useradd 用户名（只有 root 可执行；创建后用 passwd 用户名 设置密码）；useradd -g 组名 用户名：创建用户并指定主组，组必须已存在，也可用 GID；su 用户名：从当前用户切换到指定用户，环境设置不变；su - 用户名使用新用户的环境变量和权限，su 后不加用户名默认切换到 root。</p><p>70 页例题：groupadd Jk2403（创建用户组）；useradd -g Jk2403 zhangsan（创建用户 zhangsan 并指定主组 Jk2403）；id zhangsan（查看 UID、GID 和所属组信息）；su zhangsan 或 su - zhangsan（切换用户）。如需密码，可再执行 passwd zhangsan。</p>';
        q.tid = 'users';
      }
    });
  }
  var S = window.__EX_LINUX_OV && window.__EX_LINUX_OV.short;
  if (S && S[3]) {
    S[3].answer_append += '<p>70 页例题：groupadd Jk2403；useradd -g Jk2403 zhangsan；id zhangsan；su zhangsan 或 su - zhangsan 切换用户（如需密码可执行 passwd zhangsan）。</p>';
  }
})();
