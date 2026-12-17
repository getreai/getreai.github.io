// A separate, browser-only preview store. Never mixes with account data.
const key = 'reai-workspace-preview-v1';
const read = () => { const value = JSON.parse(localStorage.getItem(key) || '{"projects":[],"tasks":[]}'); if (!Array.isArray(value.projects) || !Array.isArray(value.tasks)) throw new Error('Preview data is invalid.'); return value; };
const run = fn => { try { return Promise.resolve(fn()); } catch { return Promise.resolve({error:{message:'Could not access preview storage. Check your browser storage settings.'}}); } };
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
