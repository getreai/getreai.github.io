// A separate, browser-only preview store. Never mixes with account data.
const key = 'reai-workspace-preview-v1';
const read = () => { const value = JSON.parse(localStorage.getItem(key) || '{"projects":[],"tasks":[],"research":[],"notes":[]}'); if (!Array.isArray(value.projects) || !Array.isArray(value.tasks) || (value.research!==undefined && !Array.isArray(value.research)) || (value.notes!==undefined && !Array.isArray(value.notes))) throw new Error('Preview data is invalid.'); value.research ||= [];value.notes ||= [];return value; };
const run = fn => { try { return Promise.resolve(fn()); } catch { return Promise.resolve({error:{message:'Could not access preview storage. Check your browser storage settings.'}}); } };
export function exportPreview() { return {format:'reai-preview',version:1,exportedAt:new Date().toISOString(),data:read()}; }
export function importPreview(backup) {
  if (!backup || backup.format!=='reai-preview' || backup.version!==1 || !backup.data || !Array.isArray(backup.data.projects) || !Array.isArray(backup.data.tasks)) throw new Error('This is not a supported ReAI backup.');
  const {projects,tasks}=backup.data, research=backup.data.research ?? [], notes=backup.data.notes ?? [];
  if(!Array.isArray(research)||!Array.isArray(notes)) throw new Error('Invalid research or notes in backup.');
  const ids=new Set(), validId=id=>typeof id==='string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
  for(const collection of [projects,tasks,research,notes])for(const item of collection){if(item?.labels!==undefined&&(!Array.isArray(item.labels)||item.labels.length>15||item.labels.some(label=>typeof label!=='string'||!label.trim()||label.length>40)))throw new Error('Invalid labels in backup.');}
  for (const p of projects) { if (!p || !validId(p.id) || ids.has(p.id) || typeof p.name!=='string' || !p.name.trim() || (p.description!==undefined && typeof p.description!=='string') || !['active','archived'].includes(p.status)) throw new Error('Invalid project in backup.'); ids.add(p.id); }
  const taskIds=new Set();
  for (const t of tasks) { if (!t || !validId(t.id) || taskIds.has(t.id) || typeof t.title!=='string' || !t.title.trim() || !['todo','in_progress','done'].includes(t.status) || !['low','medium','high'].includes(t.priority) || (t.project_id && !ids.has(t.project_id)) || (t.due_date!=null && (typeof t.due_date!=='string' || !/^\d{4}-\d{2}-\d{2}$/.test(t.due_date))) || (t.subtasks!==undefined && (!Array.isArray(t.subtasks) || t.subtasks.some(s=>!s || !validId(s.id) || typeof s.title!=='string' || !s.title.trim() || typeof s.done!=='boolean')))) throw new Error('Invalid task in backup.');taskIds.add(t.id); }
  const researchIds=new Set();
  for(const item of research){if(!item||!validId(item.id)||researchIds.has(item.id)||!ids.has(item.project_id)||!['question','note','link','reference','journal'].includes(item.type)||typeof item.title!=='string'||!item.title.trim()||typeof item.body!=='string'||typeof item.url!=='string'||(item.entry_date!=null&&(typeof item.entry_date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(item.entry_date)))||(item.task_id && (!taskIds.has(item.task_id)||!tasks.some(t=>t.id===item.task_id&&t.project_id===item.project_id)))||(item.url && !safeUrl(item.url)))throw new Error('Invalid research item in backup.');researchIds.add(item.id);}
  const noteIds=new Set();for(const note of notes){if(!note||!validId(note.id)||noteIds.has(note.id)||typeof note.title!=='string'||typeof note.body!=='string'||(!note.title.trim()&&!note.body.trim()&&!(note.checklist?.length))||!['white','yellow','green','blue','pink'].includes(note.color)||typeof note.pinned!=='boolean'||typeof note.archived!=='boolean'||(note.project_id&&!ids.has(note.project_id))||!Array.isArray(note.checklist)||note.checklist.some(i=>!i||!validId(i.id)||typeof i.text!=='string'||!i.text.trim()||typeof i.done!=='boolean'))throw new Error('Invalid note in backup.');noteIds.add(note.id);}
  localStorage.setItem(key,JSON.stringify({projects,tasks,research,notes}));
}
export function safeUrl(value){try{return ['http:','https:'].includes(new URL(value).protocol);}catch{return false;}}
export function createDemoClient() {
  return {
    from(table) {
      if (!['projects','tasks','research','notes'].includes(table)) throw new Error('Unknown table');
      return {
        select() { return { order(column, options) { return run(() => {const rows=read()[table].slice();rows.sort((a,b)=>String(a[column]||'').localeCompare(String(b[column]||''))*(options?.ascending===false?-1:1));return {data:rows,error:null};}); } }; },
        insert(values) { return run(() => { const data=read();data[table].push({id:crypto.randomUUID(),created_at:new Date().toISOString(),...(table==='projects'?{status:'active'}:table==='tasks'?{status:'todo',completed_at:null}:{}),...values});localStorage.setItem(key,JSON.stringify(data));return {error:null}; }); },
        update(values) { return { eq(column,id) { return run(() => {const data=read();const item=data[table].find(row=>row[column]===id);if (!item) return {error:{message:'Item no longer exists.'}};Object.assign(item,values);if(table==='tasks' && 'project_id' in values) data.research.forEach(r=>{if(r.task_id===item.id && r.project_id!==item.project_id)r.task_id=null;});localStorage.setItem(key,JSON.stringify(data));return {error:null};}); } }; },
        delete() { return { eq(column,id) { return run(() => {const data=read();data[table]=data[table].filter(row=>row[column]!==id);if(table==='tasks')data.research.forEach(r=>{if(r.task_id===id)r.task_id=null;});localStorage.setItem(key,JSON.stringify(data));return {error:null};}); } }; }
      };
    }
  };
}
