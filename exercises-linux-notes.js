(function(){
  var S = window.__EX_LINUX_OV && window.__EX_LINUX_OV.short;
  if (!S) return;
  if (S[2]) S[2].answer_append += '<p>补充：创建多级目录用 mkdir -p；递归复制目录用 cp -r；对目录 x 权限表示进入目录（cd）。chmod 加减法：chmod a+rw,g+x a.txt；rw-r--r-- 对应 644，rw-r--r--- 对应 640。</p>';
  if (S[3]) S[3].answer_append += '<p>通配符示例：找 a 或 b 开头、.txt 结尾的文件用 [ab]*.txt；a? 表示 a 开头且后面仅一个字符的文件名。常用：useradd 用户名 创建用户；useradd -g 组名 用户名 创建用户并指定主组。</p>';
  S[5] = S[5] || {};
  S[5].answer_append = (S[5].answer_append || '') + '<p>Apache 三种虚拟主机：基于 IP 地址、基于域名、基于端口号；三种方式分别只依据一个要素（IP 地址、域名或端口号）区分。</p>';
})();
