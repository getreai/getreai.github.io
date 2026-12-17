// A separate, browser-only preview store. Never mixes with account data.
const key = 'reai-workspace-preview-v1';
const read = () => { const value = JSON.parse(localStorage.getItem(key) || '{"projects":[],"tasks":[]}'); if (!Array.isArray(value.projects) || !Array.isArray(value.tasks)) throw new Error('Preview data is invalid.'); return value; };
const run = fn => { try { return Promise.resolve(fn()); } catch { return Promise.resolve({error:{message:'Could not access preview storage. Check your browser storage settings.'}}); } };
export function exportPreview() { return {format:'reai-preview',version:1,exportedAt:new Date().toISOString(),data:read()}; }
export function importPreview(backup) {
  if (!backup || backup.format!=='reai-preview' || backup.version!==1 || !backup.data || !Array.isArray(backup.data.projects) || !Array.isArray(backup.data.tasks)) throw new Error('This is not a supported ReAI backup.');
  const {projects,tasks}=backup.data;
  const ids=new Set(), validId=id=>typeof id==='string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
  for (const p of projects) { if (!p || !validId(p.id) || ids.has(p.id) || typeof p.name!=='string' || !p.name.trim() || (p.description!==undefined && typeof p.description!=='string') || !['active','archived'].includes(p.status)) throw new Error('Invalid project in backup.'); ids.add(p.id); }
  const taskIds=new Set();
  for (const t of tasks) { if (!t || !validId(t.id) || taskIds.has(t.id) || typeof t.title!=='string' || !t.title.trim() || !['todo','in_progress','done'].includes(t.status) || !['low','medium','high'].includes(t.priority) || (t.project_id && !ids.has(t.project_id)) || (t.due_date!=null && (typeof t.due_date!=='string' || !/^\d{4}-\d{2}-\d{2}$/.test(t.due_date))) || (t.subtasks!==undefined && (!Array.isArray(t.subtasks) || t.subtasks.some(s=>!s || !validId(s.id) || typeof s.title!=='string' || !s.title.trim() || typeof s.done!=='boolean')))) throw new Error('Invalid task in backup.');taskIds.add(t.id); }
  localStorage.setItem(key,JSON.stringify({projects,tasks}));
}
export function createDemoClient() {
  return {
    from(table) {
      if (!['projects','tasks'].includes(table)) throw new Error('Unknown table');
      return {
        select() { return { order(column, options) { return run(() => {const rows=read()[table].slice();rows.sort((a,b)=>String(a[column]||'').localeCompare(String(b[column]||''))*(options?.ascending===false?-1:1));return {data:rows,error:null};}); } }; },
        insert(values) { return run(() => { const data=read();data[table].push({id:crypto.randomUUID(),created_at:new Date().toISOString(),...(table==='projects'?{status:'active'}:{status:'todo',completed_at:null}),...values});localStorage.setItem(key,JSON.stringify(data));return {error:null}; }); },
        update(values) { return { eq(column,id) { return run(() => {const data=read();const item=data[table].find(row=>row[column]===id);if (!item) return {error:{message:'Item no longer exists.'}};Object.assign(item,values);localStorage.setItem(key,JSON.stringify(data));return {error:null};}); } }; },
        delete() { return { eq(column,id) { return run(() => {const data=read();data[table]=data[table].filter(row=>row[column]!==id);localStorage.setItem(key,JSON.stringify(data));return {error:null};}); } }; }
      };
    }
  };
}
