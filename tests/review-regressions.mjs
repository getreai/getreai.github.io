import assert from 'node:assert/strict';
import { createDemoClient, exportPreview, importPreview } from '../web/demo-store.js';
import { searchWorkspace } from '../web/workspace-tools.js';
import { toBibtex } from '../web/citations.js';

let stored;
globalThis.localStorage = { getItem: () => stored || null, setItem: (_key, value) => { stored = value; } };
const db = createDemoClient();
await db.from('notes').insert({title:'', body:'', color:'white', pinned:false, archived:false, project_id:null, checklist:[]});
const emptyNoteBackup = exportPreview();
importPreview(emptyNoteBackup);
assert.equal(exportPreview().data.notes[0].title, '');

// UTF-8 exports can be larger than the browser's UTF-16 storage representation.
for (let i = 0; i < 100; i++) {
  await db.from('notes').insert({title:`Note ${i}`, body:'研'.repeat(20000), color:'white', pinned:false, archived:false, project_id:null, checklist:[]});
}
const largeBackup = JSON.stringify(exportPreview(), null, 2);
assert.ok(Buffer.byteLength(largeBackup, 'utf8') > 5 * 1024 * 1024);
importPreview(JSON.parse(largeBackup));
assert.equal(exportPreview().data.notes.length, 101);

const paper = {id:'paper', title:'A study', authors:'Ada Lovelace', journal:'Journal of Computing', year:'1843', doi:'10.1234/unique', labels:['Methods']};
for (const query of ['Lovelace', 'Computing', '1843', '10.1234/unique']) {
  assert.deepEqual(searchWorkspace({papers:[paper]}, query).map(result => result.kind), ['papers']);
}
assert.equal(searchWorkspace({papers:[paper]}, '', 'methods').length, 1);
assert.equal(searchWorkspace({papers:[paper]}, '', 'other').length, 0);

const citation = toBibtex([{title:'A & B: 50% {safe} #1 _ $ ^ ~ \\ path', authors:'Ada; Bob', journal:'Research', year:'2020', doi:'10.1234/test'}]);
for (const escaped of ['\\&', '\\%', '\\{safe\\}', '\\#', '\\_', '\\$', '\\textasciicircum{}', '\\textasciitilde{}', '\\textbackslash{}']) assert.ok(citation.includes(escaped), escaped);
assert.match(citation, /author = \{Ada and Bob\}/);
console.log('Backup, reading-list search, and BibTeX regression checks passed.');
