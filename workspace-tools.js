export const collections = ['projects','tasks','notes','research','papers'];
export function parseLabels(text) {
  const seen=new Set(), result=[];
  for(const raw of text.split(',')){const label=raw.trim().replace(/\s+/g,' ');if(!label)continue;if(label.length>40)throw new Error('Each label must be 40 characters or fewer.');const key=label.toLocaleLowerCase();if(!seen.has(key)){seen.add(key);result.push(label);}}
  if(result.length>15)throw new Error('Use at most 15 labels per item.');return result;
}
export function searchWorkspace(data,query,label='') {
  const q=query.trim().toLocaleLowerCase(),wanted=label.toLocaleLowerCase();
  if(!q&&!wanted)return [];
  return collections.flatMap(kind=>(data[kind]||[]).filter(item=>{const labels=Array.isArray(item.labels)?item.labels:[];if(wanted&&!labels.some(x=>x.toLocaleLowerCase()===wanted))return false;const text=[item.name,item.title,item.description,item.body,item.url,item.type,item.authors,item.journal,item.year,item.doi,...labels,...(item.checklist||[]).map(x=>x.text),...(item.subtasks||[]).map(x=>x.title)].filter(x=>typeof x==='string').join(' ').toLocaleLowerCase();return !q||text.includes(q);}).map(item=>({kind,item})));
}
export function taskFromNote(note,itemId=null) {
  const item=itemId?note.checklist.find(x=>x.id===itemId):null;if(itemId&&!item)throw new Error('Checklist item no longer exists.');
  const title=(item?.text||note.title||note.body.split('\n').find(line=>line.trim())||'').trim();if(!title)throw new Error('There is no text to convert.');
  return {title:title.slice(0,240),description:note.body||'',project_id:note.project_id||null,due_date:null,priority:'medium',source_note_id:note.id,source_note_title:note.title||'Untitled note',...(item?{source_checklist_item_id:item.id}:{}),labels:[...(note.labels||[])]};
}
