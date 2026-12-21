async function loadData(){
  const b64 = window.__EX_B64 || '';
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const ds = new DecompressionStream('gzip');
  const text = await new Response(new Blob([bytes]).stream().pipeThrough(ds)).text();
  return JSON.parse(text);
}
loadData().then(data => {
  const TOPICS = data.topics || [];
  const DATA = data.courses || [];
  DATA.forEach(c => c.sections.forEach(s => s.questions.forEach(q => {
    const tp = TOPICS[q.tid] || {k:'',t:''};
    q.knowledge = tp.k; q.tip = tp.t;
    q.id = c.id + '-' + s.id + '-' + q.num;
    q.why = (window.__EX_WHY || {})[q.id] || '';
  })));
(function(){
  const state = { courseId: DATA[0].id, type: 'all', search: '', open: new Set(), guideOpen: true };
  const $ = (s, p=document) => p.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const strip = (html) => { const d = document.createElement('div'); d.innerHTML = html || ''; return d.textContent || ''; };
  DATA.forEach(c => c.sections.forEach(s => s.questions.forEach(q => {
    q._search = [strip(q.stem), (q.options||[]).join(' '), q.knowledge, q.tip, strip(q.answer_html), q.why || ''].join(' ').toLowerCase();
  })));
  const totalCount = DATA.reduce((n,c)=>n+c.sections.reduce((m,s)=>m+s.questions.length,0),0);
  $('#statTotal').textContent = totalCount + ' 题';

  function currentCourse(){ return DATA.find(c => c.id === state.courseId) || DATA[0]; }
  function allQuestions(course){ return course.sections.flatMap(s => s.questions.map(q => ({q, section: s}))); }

  function renderTabs(){
    $('#courseTabs').innerHTML = DATA.map(c => {
      const n = c.sections.reduce((m,s)=>m+s.questions.length,0);
      return `<button class="course-tab ${c.id===state.courseId?'active':''}" data-course="${c.id}" type="button">
        <span class="ico">${c.icon}</span><span>${esc(c.name)}</span><span class="cnt">${n} 题</span></button>`;
    }).join('');
    $('#courseTabs').querySelectorAll('.course-tab').forEach(b => b.addEventListener('click', () => {
      state.courseId = b.dataset.course; state.type = 'all'; state.search = '';
      $('#search').value = ''; document.body.dataset.course = state.courseId;
      document.documentElement.style.setProperty('--accent', currentCourse().color);
      renderAll();
      window.scrollTo({top:0, behavior:'smooth'});
    }));
  }

  function renderFilters(){
    const c = currentCourse();
    const all = allQuestions(c);
    const buttons = [`<button class="chip ${state.type==='all'?'active':''}" data-type="all" type="button">全部 <span>${all.length}</span></button>`];
    c.sections.forEach(s => {
      buttons.push(`<button class="chip ${state.type===s.id?'active':''}" data-type="${s.id}" type="button">${esc(s.label)} <span>${s.questions.length}</span></button>`);
    });
    $('#typeFilters').innerHTML = buttons.join('');
    $('#typeFilters').querySelectorAll('.chip').forEach(b => b.addEventListener('click', () => {
      state.type = b.dataset.type; renderQuestions(); renderFilters();
    }));
  }

  function renderGuide(){
    const c = currentCourse();
    const G = window.__EX_GUIDE || {};
    const g = G[c.id] || G.linux;
    const el = $('#courseGuide');
    if(!el) return;
    if(!g){ el.hidden = true; return; }
    el.hidden = false;
    el.innerHTML = `<div class="cg-head">
        <div>
          <div class="cg-title">${esc(g.title)}</div>
          <div class="cg-sub">${esc(g.sub)}</div>
        </div>
        <button class="btn small" id="cgToggle" type="button">${state.guideOpen ? '收起' : '展开'}</button>
      </div>
      <div class="cg-body" id="cgBody" ${state.guideOpen ? '' : 'hidden'}>
        ${g.mods.map(m => `<div class="cg-mod">
          <h4>${esc(m.t)}</h4>
          <div class="cg-k">知识点</div>
          <ul>${m.k.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
          <div class="cg-k">解题技巧</div>
          <ul class="cg-s">${m.s.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        </div>`).join('')}
      </div>`;
    const btn = $('#cgToggle');
    if(btn) btn.addEventListener('click', () => {
      state.guideOpen = !state.guideOpen;
      const body = $('#cgBody'); if(body) body.hidden = !state.guideOpen;
      btn.textContent = state.guideOpen ? '收起' : '展开';
    });
  }

  function filteredQuestions(){
    const c = currentCourse();
    let arr = allQuestions(c);
    if(state.type !== 'all') arr = arr.filter(x => x.section.id === state.type);
    const kw = state.search.trim().toLowerCase();
    if(kw) arr = arr.filter(x => x.q._search.includes(kw));
    return arr;
  }

  function cardHTML(q, section){
    const open = state.open.has(q.id);
    const opts = (q.options && q.options.length) ? `<div class="options">${q.options.map(o => `<div class="opt">${esc(o)}</div>`).join('')}</div>` : '';
    const why = q.why ? `<p style="margin-top:8px;padding-top:7px;border-top:1px dashed #d9d9e3"><b>解题思路：</b>${esc(q.why)}</p>` : '';
    return `<article class="q-card" data-id="${q.id}">
      <div class="q-head">
        <div class="q-tag"><span class="badge">${esc(section.label)}</span><span>第 ${q.num} 题</span></div>
        <button class="btn small btn-answer" data-id="${q.id}" type="button" aria-expanded="${open}">${open ? '收起答案' : '查看答案'}</button>
      </div>
      <div class="q-grid">
        <div class="q-main">
          <div class="stem">${q.stem}</div>
          ${opts}
          <div class="answer" id="ans-${q.id}" ${open ? '' : 'hidden'}>${q.answer_html}${why}</div>
        </div>
        <aside class="knowledge">
          <div class="k-label">知识点</div>
          <div class="k-text">${esc(q.knowledge)}</div>
          <div class="t-label">解题技巧</div>
          <div class="t-text">${esc(q.tip)}</div>
        </aside>
      </div>
    </article>`;
  }

  function updateToggleAllLabel(list){
    const btn = $('#toggleAll');
    const allOpen = list.length > 0 && list.every(x => state.open.has(x.q.id));
    btn.textContent = allOpen ? '收起全部答案' : '展开全部答案';
  }

  function renderQuestions(){
    const c = currentCourse();
    const list = filteredQuestions();
    document.body.dataset.course = c.id;
    document.documentElement.style.setProperty('--accent', c.color);
    $('#courseTitle').innerHTML = `<b>${esc(c.name)}</b> · ${esc(c.desc)}`;
    $('#resultCount').textContent = `显示 ${list.length} / ${allQuestions(c).length} 题`;
    $('#questions').innerHTML = list.map(x => cardHTML(x.q, x.section)).join('');
    $('#empty').hidden = list.length !== 0;
    updateToggleAllLabel(list);
    $('#questions').querySelectorAll('.btn-answer').forEach(btn => btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const ans = document.getElementById('ans-' + id);
      if(state.open.has(id)){ state.open.delete(id); ans.hidden = true; btn.textContent = '查看答案'; btn.setAttribute('aria-expanded','false'); }
      else { state.open.add(id); ans.hidden = false; btn.textContent = '收起答案'; btn.setAttribute('aria-expanded','true'); }
      updateToggleAllLabel(filteredQuestions());
    }));
  }

  function renderAll(){ renderTabs(); renderFilters(); renderGuide(); renderQuestions(); }

  $('#search').addEventListener('input', (e) => { state.search = e.target.value; renderQuestions(); });
  $('#toggleAll').addEventListener('click', () => {
    const list = filteredQuestions();
    const allOpen = list.length > 0 && list.every(x => state.open.has(x.q.id));
    if(allOpen) list.forEach(x => state.open.delete(x.q.id));
    else list.forEach(x => state.open.add(x.q.id));
    renderQuestions();
  });

  // init
  document.body.dataset.course = state.courseId;
  document.documentElement.style.setProperty('--accent', currentCourse().color);
  renderAll();
})();
}).catch(err => {
  const el = document.getElementById('questions');
  if (el) el.innerHTML = '<div class="empty">题库加载失败：' + String(err && err.message || err) + '</div>';
});
