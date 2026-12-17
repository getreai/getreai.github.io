const today = new Date();
const iso = d => d.toISOString().slice(0, 10);
const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return iso(d); };
const initial = {
  projects:[
    {id:'p1',name:'Studio website',color:'#7c6ee6'},
    {id:'p2',name:'Q1 planning',color:'#e17764'},
    {id:'p3',name:'Personal growth',color:'#369b86'}
  ],
  tasks:[
    {id:'t1',title:'Review homepage wireframes',project:'p1',due:iso(today),priority:'high',done:false},
    {id:'t2',title:'Write project brief for the new site',project:'p1',due:addDays(1),priority:'medium',done:false},
    {id:'t3',title:'Outline quarterly goals',project:'p2',due:addDays(2),priority:'high',done:false},
    {id:'t4',title:'Book a focused learning block',project:'p3',due:addDays(4),priority:'low',done:false},
    {id:'t5',title:'Organize reference inspiration',project:'p1',due:addDays(-1),priority:'medium',done:true}
  ]
};
let data = JSON.parse(localStorage.getItem('planly-data') || 'null') || initial;
let currentFilter = 'all';
const save = () => localStorage.setItem('planly-data', JSON.stringify(data));
const fmtDate = value => { const d = new Date(value + 'T12:00:00'); const diff = Math.round((d - new Date(today.getFullYear(),today.getMonth(),today.getDate()))/86400000); if(diff===0)return 'Due today'; if(diff===1)return 'Due tomorrow'; if(diff===-1)return 'Due yesterday'; return d.toLocaleDateString('en-US',{month:'short',day:'numeric'}); };
const project = id => data.projects.find(p=>p.id===id);
function taskHTML(t){ const p=project(t.project)||{name:'No project'}; return `<div class="task-row ${t.done?'done':''}"><input class="task-check" type="checkbox" ${t.done?'checked':''} data-task="${t.id}" aria-label="Complete ${t.title}"><div><div class="task-name">${escapeHTML(t.title)}</div><div class="task-meta">${escapeHTML(p.name)} · ${fmtDate(t.due)}</div></div><span class="priority ${t.priority}">${t.priority}</span></div>`; }
function escapeHTML(v){const el=document.createElement('span');el.textContent=v;return el.innerHTML}
function render(){
  const complete=data.tasks.filter(t=>t.done).length, pct=data.tasks.length?Math.round(complete/data.tasks.length*100):0;
  document.querySelector('#completedStat').innerHTML=`${complete} <em>/ ${data.tasks.length}</em>`; document.querySelector('#completionProgress').style.width=pct+'%';
  const week=data.tasks.filter(t=>!t.done && new Date(t.due+'T12:00')-today < 7*86400000 && new Date(t.due+'T12:00')>=new Date(today.getFullYear(),today.getMonth(),today.getDate())).length;
  document.querySelector('#weekStat').textContent=week; document.querySelector('#projectStat').textContent=data.projects.length;
  document.querySelector('#projectStatus').textContent=complete ? `${complete} task${complete===1?'':'s'} complete` : 'Everything is on track';
  const active=data.tasks.filter(t=>!t.done).sort((a,b)=>a.due.localeCompare(b.due));
  document.querySelector('#upNext').innerHTML=active.slice(0,4).map(taskHTML).join('') || '<p class="empty">A clear slate. Add your next task.</p>';
  const nav=document.querySelector('#projectNav');nav.innerHTML=data.projects.map(p=>`<button class="project-item" data-project-view="${p.id}"><i class="project-dot" style="background:${p.color}"></i>${escapeHTML(p.name)}</button>`).join('');
  const cards=data.projects.map(p=>{const ts=data.tasks.filter(t=>t.project===p.id),done=ts.filter(t=>t.done).length,pct=ts.length?done/ts.length*100:0;return `<article class="project-card" style="--project-color:${p.color}"><div class="project-title"><i class="project-dot" style="background:${p.color}"></i>${escapeHTML(p.name)}</div><div class="project-info"><span>${done}/${ts.length} tasks done</span><span>${Math.round(pct)}%</span></div><div class="project-progress"><i style="width:${pct}%"></i></div></article>`}).join('');
  document.querySelector('#projectCards').innerHTML=cards;document.querySelector('#allProjects').innerHTML=cards || '<p class="empty">Create a project to begin.</p>';
  let shown=[...data.tasks]; const start=new Date(today.getFullYear(),today.getMonth(),today.getDate());
  if(currentFilter==='today')shown=shown.filter(t=>t.due===iso(today)&&!t.done); if(currentFilter==='upcoming')shown=shown.filter(t=>!t.done&&new Date(t.due+'T12:00')>today);if(currentFilter==='done')shown=shown.filter(t=>t.done);
  document.querySelector('#allTasks').innerHTML=shown.sort((a,b)=>a.done-b.done||a.due.localeCompare(b.due)).map(taskHTML).join('')||'<p class="empty">Nothing here yet.</p>';
  const select=document.querySelector('#taskProject');select.innerHTML=data.projects.map(p=>`<option value="${p.id}">${escapeHTML(p.name)}</option>`).join('');
}
function switchView(view){document.querySelectorAll('.content').forEach(x=>x.classList.add('hidden'));document.querySelector(`#${view}View`).classList.remove('hidden');document.querySelectorAll('.nav-item').forEach(x=>x.classList.toggle('active',x.dataset.view===view));document.querySelector('#viewLabel').textContent=view==='overview'?'Overview':view==='tasks'?'My tasks':'Projects';window.scrollTo({top:0,behavior:'smooth'});}
document.addEventListener('click',e=>{
  const view=e.target.closest('[data-view]');if(view)switchView(view.dataset.view);
  const check=e.target.closest('[data-task]');if(check){const t=data.tasks.find(t=>t.id===check.dataset.task);t.done=check.checked;save();render();}
  const filter=e.target.closest('[data-filter]');if(filter){currentFilter=filter.dataset.filter;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===filter));render();}
  if(e.target.id==='openTaskModal'||e.target.id==='openTaskModal2')document.querySelector('#taskModal').showModal();
  if(e.target.id==='openProjectModal'||e.target.id==='addProjectIcon')document.querySelector('#projectModal').showModal();
  if(e.target.id==='randomFocus'){const lines=['Small steps compound into meaningful progress.','Clarity comes from doing, not waiting.','Give your best hour to what matters most.','A finished task makes room for fresh energy.'];e.target.previousElementSibling.textContent=lines[Math.floor(Math.random()*lines.length)];}
  const projectLink=e.target.closest('[data-project-view]');if(projectLink){switchView('projects');}
});
document.querySelector('#taskForm').addEventListener('submit',e=>{e.preventDefault();const title=document.querySelector('#taskTitle');if(!title.value.trim())return;data.tasks.unshift({id:crypto.randomUUID(),title:title.value.trim(),project:document.querySelector('#taskProject').value,due:document.querySelector('#taskDue').value||iso(today),priority:document.querySelector('#taskPriority').value,done:false});save();render();e.target.closest('dialog').close();e.target.reset();});
document.querySelector('#projectForm').addEventListener('submit',e=>{e.preventDefault();const name=document.querySelector('#projectName');if(!name.value.trim())return;data.projects.push({id:crypto.randomUUID(),name:name.value.trim(),color:document.querySelector('#projectColor').value});save();render();e.target.closest('dialog').close();e.target.reset();});
document.querySelector('#dateLabel').textContent=today.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});document.querySelector('#todayWeekday').textContent=today.toLocaleDateString('en-US',{weekday:'short'});document.querySelector('#todayDate').textContent=today.getDate();document.querySelector('#todayMonth').textContent=today.toLocaleDateString('en-US',{month:'short'});document.querySelector('#greeting').textContent=(today.getHours()<12?'GOOD MORNING':today.getHours()<18?'GOOD AFTERNOON':'GOOD EVENING')+', NGOC';render();
