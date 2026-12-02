const assert=require('node:assert/strict');let vis;global.looker={plugins:{visualizations:{add(v){vis=v}}}};require('./index.js');assert.equal(vis.id,'colmeia_kpi_card');for(const key of ['main_field','metric_1','metric_2','percent_mode_1','percent_field_2','responsive','palette','value_size'])assert.ok(vis.options[key],key);assert.equal(vis.options.max_rows.default,'2');console.log('Registro e contrato de opções: OK');
for(const key of ['layout_mode','footer_count','footer_1_field','footer_2_reference','footer_1_calculation','footer_1_favor','footer_visible','icon_position'])assert.ok(vis.options[key],key);
assert.equal(vis.options.layout_mode.default,'breakdown');
assert.equal(vis.options.footer_1_calculation.default,'direct');
console.log('Novos controles e defaults compatíveis: OK');
