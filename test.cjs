const assert=require('node:assert/strict');let vis;global.looker={plugins:{visualizations:{add(v){vis=v}}}};require('./index.js');assert.equal(vis.id,'colmeia_kpi_card');for(const key of ['main_field','metric_1','metric_2','percent_mode_1','percent_field_2','responsive','palette','value_size'])assert.ok(vis.options[key],key);assert.equal(vis.options.max_rows.default,'2');console.log('Registro e contrato de opções: OK');
for(const key of ['layout_mode','footer_count','footer_1_field','footer_2_reference','footer_1_calculation','footer_1_favor','footer_visible','icon_position'])assert.ok(vis.options[key],key);
assert.equal(vis.options.layout_mode.default,'breakdown');
assert.equal(vis.options.footer_1_calculation.default,'direct');
console.log('Novos controles e defaults compatíveis: OK');
const vm=require('node:vm'),fs=require('node:fs');const ctx={looker:global.looker};vm.runInNewContext(fs.readFileSync('index.js','utf8').replace(/\}\)\(\);\s*$/, 'globalThis.helpers={editorOptions,resolveRow,footerResult,options,positionFor};})();'),ctx);const {editorOptions,resolveRow,footerResult,options}=ctx.helpers;const defaults=Object.fromEntries(Object.entries(options).map(([k,v])=>[k,v.default]));const choices=[{'Conversas':'m.a'},{'Interações':'m.b'}];const rows=[{'m.a':{value:10},'m.b':{value:20}},{'m.a':{value:5},'m.b':{value:30}}], fields=[{name:'m.a'},{name:'m.b'}];
assert.equal(editorOptions({...defaults,layout_mode:'summary'},choices).footer_1_field.hidden,true);
assert.equal(editorOptions({...defaults,layout_mode:'footer_metric'},choices).metric_1.hidden,true);
assert.equal(editorOptions({...defaults,layout_mode:'footer_metric'},choices).footer_2_field.hidden,true);
assert.equal(editorOptions({...defaults,layout_mode:'footer_metric',footer_count:'2'},choices).footer_2_field.hidden,false);
assert.equal(editorOptions({...defaults,layout_mode:'footer_metric',footer_1_calculation:'relative'},choices).footer_1_reference.hidden,false);
assert.equal(editorOptions({...defaults,advanced:true},choices).padding.hidden,false);
assert.equal(editorOptions(defaults,choices).padding.hidden,true);
assert.throws(()=>resolveRow(rows,{},fields,'strict'),/Várias linhas/);
assert.throws(()=>resolveRow(rows,{},fields,'total'),/Ative Total/);
assert.equal(resolveRow(rows,{totals_data:{'m.a':{value:12},'m.b':{value:50}}},fields,'total')['m.a'].value,12);
for(const [mode,expected] of Object.entries({first:10,last:5,sum:15,avg:7.5,min:5,max:10}))assert.equal(resolveRow(rows,{},fields,mode)['m.a'].value,expected);
assert.equal(resolveRow([{'m.a':{value:null}},{'m.a':{value:null}}],{},fields,'sum')['m.a'].value,null);
assert.equal(footerResult({value:10},{value:0},'relative'),null);
console.log('Editor contextual, agregações e proteção de denominadores: OK (18 verificações)');

for(const mode of ['summary','breakdown','footer_metric']){const o=editorOptions({...defaults,layout_mode:mode},choices);for(const k of Object.keys(options)){assert.equal(o[k].section,options[k].section);assert.equal(o[k].order,options[k].order);}assert.equal(o.layout_mode.hidden,false);assert.equal(o.main_field.hidden,false);assert.equal(new Set(Object.values(o).map(x=>x.section)).size,5);}console.log('Seções estáveis e controles essenciais: OK');

for(const mode of ["breakdown","footer_metric"]){const o=editorOptions({...defaults,layout_mode:mode},choices);assert.equal(o.value_size.section,"Tipografia");assert.equal(o.secondary_position.hidden,mode!=="breakdown");assert.equal(o.footer_position.hidden,mode!=="footer_metric");}
for(const pos of ["top","bottom","left","right"]){assert.equal(ctx.helpers.positionFor({metric_1_position:"inherit",secondary_position:pos},"metric_1_position","secondary_position"),pos);assert.equal(ctx.helpers.positionFor({metric_1_position:pos,secondary_position:"bottom"},"metric_1_position","secondary_position"),pos);}
console.log("Tipografia e posicionamento independente: OK");
