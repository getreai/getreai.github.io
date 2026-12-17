export function nextDueDate(value, repeat) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value||'')) throw new Error('A due date is required for a repeating task.');
  const [year,month,day]=value.split('-').map(Number), d=new Date(Date.UTC(year,month-1,day));
  if(d.toISOString().slice(0,10)!==value)throw new Error('Invalid due date.');
  if(repeat==='daily'||repeat==='weekly')d.setUTCDate(d.getUTCDate()+(repeat==='daily'?1:7));
  else if(repeat==='monthly'){d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()+1);const last=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate();d.setUTCDate(Math.min(day,last));}
  else throw new Error('Invalid repeat interval.');
  return d.toISOString().slice(0,10);
}
export function validateDependency(tasks,taskId,dependencyId,projectId,allowDeleted=false){
  if(!dependencyId)return;
  const dependency=tasks.find(t=>t.id===dependencyId&&(allowDeleted||!t.deleted_at));if(!dependency||dependency.project_id!==projectId)throw new Error('Choose a task in the same project.');
  const visited=new Set([taskId]);let current=dependency;
  while(current){if(visited.has(current.id))throw new Error('This dependency would create a cycle.');visited.add(current.id);current=current.depends_on?tasks.find(t=>t.id===current.depends_on):null;}
}
