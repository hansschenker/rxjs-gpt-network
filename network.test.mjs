import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
const network = JSON.parse(readFileSync(new URL('./network.json', import.meta.url), 'utf8'));
const { repositories: repos, layers, dimensions, relationships: refs, conceptualDependencies: deps, conceptualFoundations: cf } = network;
const names = new Set(repos.map(r => r.name));
const dimNames = dimensions.map(d => d.name);
const layerIds = new Set(layers.map(l => l.id));
const checks = [
 ['75 curated repositories', () => assert.equal(repos.length,75)],
 ['41 Knowledge Web members', () => assert.equal(repos.filter(r=>r.knowledgeWeb).length,41)],
 ['unique repository identities', () => assert.equal(names.size,repos.length)],
 ['canonical repository URLs', () => assert.ok(repos.every(r=>r.url==='https://github.com/hansschenker/'+r.name))],
 ['nonempty responsibilities', () => assert.ok(repos.every(r=>r.role.trim()))],
 ['one valid home per repository', () => assert.ok(repos.every(r=>layerIds.has(r.layer)))],
 ['44 traced references', () => assert.equal(refs.length,44)],
 ['reference endpoints exist and differ', () => assert.ok(refs.every(e=>names.has(e.from)&&names.has(e.to)&&e.from!==e.to))],
 ['unique evidence-bearing references', () => assert.equal(new Set(refs.map(e=>e.from+'>'+e.to)).size,refs.length)],
 ['readme evidence includes SHA and line', () => assert.ok(refs.every(e=>/^([a-f0-9]{40})$/.test(e.evidence.blob)&&Number.isInteger(e.evidence.line)&&e.evidence.line>0&&e.evidence.url.startsWith('https://github.com/hansschenker/'+e.from+'/blob/')))],
 ['relationship kind not a code dependency', () => assert.ok(refs.every(e=>e.kind==='documented-reference')&&deps.every(e=>e.kind==='proposed-knowledge-prerequisite'))],
 ['valid proposed knowledge dependencies', () => assert.ok(deps.every(e=>names.has(e.dependent)&&names.has(e.prerequisite)&&e.dependent!==e.prerequisite))],
 ['prerequisites are acyclic', () => {const visit=(name,seen)=>{assert.ok(!seen.includes(name),'cycle: '+[...seen,name]);deps.filter(e=>e.dependent===name).forEach(e=>visit(e.prerequisite,[...seen,name]));};repos.forEach(r=>visit(r.name,[]));}],
 ['browser snapshot matches registry', () => {const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');const snapshot=html.split('<script type="application/json" id="network-data">')[1].split('</script>')[0];assert.deepEqual(JSON.parse(snapshot),network);}]
];
for (const [label, verify] of checks) test(label, verify);
for (const l of layers) test('layer '+l.id+' is nonempty',()=>assert.ok(repos.some(r=>r.layer===l.id)));
for (const d of ['Description','Composition','Activation','Execution','Termination']) test('dimension '+d+' exists and is used',()=>{assert.ok(dimNames.includes(d));assert.ok(repos.some(r=>r.dimensions.includes(d)));assert.ok(repos.every(r=>r.dimensions.every(x=>dimNames.includes(x))));});
for (const id of ['CF-02','CF-06','CF-07','CF-08','CF-09','CF-10','CF-11','CF-15']) test(id+' canonical reference',()=>assert.equal(cf.find(c=>c.id===id)?.url,'https://github.com/hansschenker/rxjs-cf/blob/main/docs/'+id+'.md'));
