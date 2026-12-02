/* KPI Summary Card v1.2.1 | Looker Visualization API 2.0 | no dependencies */
(function () {
  'use strict';
  const palettes = { emerald:['#059669','#10b981','#34d399'], ocean:['#2563eb','#0ea5e9','#38bdf8'], purple:['#7c3aed','#a78bfa','#c4b5fd'], sunset:['#ea580c','#f59e0b','#fbbf24'], mono:['#475569','#64748b','#94a3b8'] };
  const opt = (type,label,section,def,extra={}) => ({type,label,section,default:def,...extra});
  const select=(label,section,def,values)=>opt('string',label,section,def,{display:'select',values});
  const range=(label,section,def,min,max)=>opt('number',label,section,def,{display:'range',min,max,step:1});
  const color=(label,def)=>opt('array',label,'Cores',def,{display:'color'});
  const text=(label,section,def='')=>opt('string',label,section,def);
  const flag=(label,section,def=true)=>opt('boolean',label,section,def);
  const icons=[{'Sem ícone':'none'},{'Mensagem':'message'},{'Conversão':'check'},{'Tendência':'trend'},{'Raio':'bolt'},{'Envio':'send'},{'Usuário':'user'},{'Alvo':'target'}];
  const options={
    card_title:text('Título','Cabeçalho'),card_subtitle:text('Subtítulo','Cabeçalho'),header_icon:select('Ícone do título','Cabeçalho','message',icons),show_icon:flag('Exibir ícones','Cabeçalho'),show_description:flag('Exibir descrições','Cabeçalho'),show_breakdown:flag('Exibir métricas secundárias','Cabeçalho'),show_footer:flag('Exibir rodapé','Cabeçalho',false),footer_text:text('Texto do rodapé','Cabeçalho'),
    palette_name:select('Paleta','Cores','emerald',[{'Emerald':'emerald'},{'Ocean Blue':'ocean'},{'Purple Analytics':'purple'},{'Sunset':'sunset'},{'Monochrome':'mono'},{'Personalizada':'custom'}]),
    palette:opt('array','Paleta personalizada','Cores',palettes.emerald,{display:'colors'}),override_accent:flag('Sobrescrever destaque da paleta','Cores',false),accent_color:color('Destaque',['#059669']),background_color:color('Fundo',['#ffffff']),value_color:color('Valor principal',['#0f172a']),title_color:color('Título',['#94a3b8']),label_color:color('Rótulos',['#475569']),description_color:color('Descrições',['#64748b']),border_color:color('Borda e divisores',['#e5e7eb']),grid_color:color('Fundo dos selos e rodapé',['#f8fafc']),
    font_family:select('Fonte','Tipografia','Arial',['Arial','Inter','Roboto','Verdana','Georgia'].map(x=>({[x]:x}))),value_size:range('Valor principal (px)','Tipografia',36,16,80),title_size:range('Título (px)','Tipografia',11,9,28),secondary_size:range('Valores secundários (px)','Tipografia',13,9,32),description_size:range('Descrição (px)','Tipografia',11,9,22),font_weight:select('Peso dos valores','Tipografia','700',[{'Normal':'400'},{'Medium':'500'},{'Semibold':'600'},{'Bold':'700'}]),alignment:select('Alinhamento','Tipografia','left',[{'Esquerda':'left'},{'Centro':'center'},{'Direita':'right'}]),uppercase_title:flag('Título em maiúsculas','Tipografia'),
    padding:range('Padding (px)','Layout',20,0,48),gap:range('Espaçamento (px)','Layout',12,0,32),border_radius:range('Arredondamento (px)','Layout',16,0,40),show_border:flag('Exibir borda','Layout'),show_dividers:flag('Exibir divisores','Layout'),show_shadow:flag('Exibir sombra','Layout',false),
    locale:select('Localidade','Formatação','pt-BR',[{'Português (Brasil)':'pt-BR'},{'Inglês (EUA)':'en-US'}]),format:select('Formato padrão','Formatação','auto',[{'LookML / automático':'auto'},{'Número':'number'},{'Percentual (fração 0–1)':'fraction'},{'Percentual (0–100)':'percent'},{'Moeda BRL':'brl'},{'Compacto':'compact'}]),decimals:range('Casas decimais','Formatação',1,0,6),prefix:text('Prefixo global','Formatação'),suffix:text('Sufixo global','Formatação'),show_percentage:flag('Exibir participação sobre principal','Formatação',false),percentage_decimals:range('Decimais da participação','Formatação',0,0,4),
    main_field:select('Métrica principal','Dados','',[{'Automática (primeira)':''}]),show_header:flag('Exibir cabeçalho','Cabeçalho'),responsive:flag('Ajustar espaçamentos ao tile','Layout'),max_rows:select('Quantidade de detalhes','Dados','2',[{'Nenhum':'0'},{'Um':'1'},{'Dois':'2'}])
  };
  for(let i=1;i<=2;i++){
    options['metric_'+i]=select('Métrica secundária '+i,'Dados','',[{'Automático':''},{'Ocultar':'__hide__'}]);
    options['label_'+i]=text('Rótulo','Métrica '+i);
    options['description_'+i]=text('Descrição','Métrica '+i);
    options['icon_'+i]=select('Ícone','Métrica '+i,i===1?'user':i===2?'send':'none',icons);
    options['format_'+i]=select('Formato','Métrica '+i,'inherit',[{'Herdar':'inherit'},...options.format.values]);
    options['percent_mode_'+i]=select('Participação '+i,'Dados','inherit',[{'Herdar configuração global':'inherit'},{'Ocultar':'none'},{'Dividir pelo principal':'main'},{'Dividir por outra métrica':'ratio'},{'Métrica percentual (0–1)':'fraction'},{'Métrica percentual (0–100)':'percent'}]);
    options['percent_field_'+i]=select('Campo da participação '+i,'Dados','',[{'Nenhum':''}]);
    options['row_color_'+i]=color('Cor do ícone '+i,[i===1?'#a89ab9':'#db7896']);
    options['highlight_'+i]=flag('Destacar valor','Métrica '+i,false);
  }
  Object.assign(options, {
    layout_mode:select('Modo de exibição','Layout','breakdown',[{'Detalhamento':'breakdown'},{'Indicador único':'summary'},{'Métrica no rodapé':'footer_metric'}]),
    icon_position:select('Posição do ícone','Cabeçalho','auto',[{'Automática':'auto'},{'Esquerda':'left'},{'Direita':'right'}]),
    footer_count:select('Quantidade de métricas','Rodapé','1',[{'Uma':'1'},{'Duas':'2'}]),
    footer_size:range('Fonte do rodapé (px)','Rodapé',11,9,24),
    footer_align:select('Alinhamento','Rodapé','left',[{'Esquerda':'left'},{'Centro':'center'},{'Direita':'right'}]),
    footer_direction:select('Organização','Rodapé','row',[{'Horizontal':'row'},{'Vertical':'column'}]),
    footer_visible:flag('Exibir métricas no rodapé','Rodapé'),
    footer_positive:color('Positivo (texto)',['#047857']),footer_positive_bg:color('Positivo (fundo)',['#ecfdf5']),
    footer_negative:color('Negativo (texto)',['#b45338']),footer_negative_bg:color('Negativo (fundo)',['#fff1e9']),
    footer_neutral:color('Neutro (texto)',['#64748b']),footer_neutral_bg:color('Neutro (fundo)',['#f1f5f9'])
  });
  for(let i=1;i<=2;i++){
    const sec='Rodapé '+i, k='footer_'+i+'_';
    options[k+'field']=select('Métrica',sec,'',[{'Principal':''}]);
    options[k+'reference']=select('Referência',sec,'',[{'Nenhuma':''}]);
    options[k+'calculation']=select('Cálculo',sec,'direct',[{'Valor direto':'direct'},{'Variação percentual':'relative'},{'Variação absoluta':'absolute'},{'Pontos percentuais (fração 0–1)':'pp'},{'Pontos percentuais (0–100)':'pp100'}]);
    options[k+'format']=select('Formato direto / absoluto',sec,'auto',options.format.values);
    options[k+'context']=text('Texto complementar',sec,i===1?'vs. período anterior':'');
    options[k+'status']=select('Estado',sec,'auto',[{'Automático':'auto'},{'Positivo':'positive'},{'Negativo':'negative'},{'Neutro':'neutral'}]);
    options[k+'favor']=select('Direção favorável',sec,'higher',[{'Crescimento':'higher'},{'Redução':'lower'}]);
    options[k+'badge']=flag('Exibir selo',sec);options[k+'arrow']=flag('Exibir seta',sec);options[k+'sign']=flag('Exibir sinal positivo',sec);
    options[k+'decimals']=range('Casas decimais',sec,1,0,6);
  }
  Object.assign(options,{
    row_mode:select('Quando houver várias linhas','Métricas','strict',[{'Exigir uma linha':'strict'},{'Total do Looker':'total'},{'Primeira linha':'first'},{'Última linha':'last'},{'Soma (apenas métricas aditivas)':'sum'},{'Média simples':'avg'},{'Máximo':'max'},{'Mínimo':'min'}]),
    density:select('Densidade visual','Geral','custom',[{'Personalizada (original)':'custom'},{'Compacta':'compact'},{'Confortável':'comfortable'},{'Expandida':'expanded'}]),
    vertical_align:select('Distribuição vertical','Geral','auto',[{'Original':'auto'},{'Superior':'top'},{'Centralizada':'center'},{'Distribuída':'distributed'}]),
    advanced:flag('Exibir configurações avançadas','Geral',false)
  });
  // Keep section membership and order stable across all registerOptions calls.
  const groups = {Geral:[],Dados:[],Aparência:[],Cores:[]};
  const put=(sec,keys)=>keys.forEach(k=>{if(options[k]&&!Object.values(groups).some(a=>a.includes(k)))groups[sec].push(k);});
  put('Geral',['layout_mode','card_title','card_subtitle','header_icon','icon_position','show_icon','show_header','density','vertical_align','advanced','show_footer','footer_text']);
  put('Dados',['main_field','format','decimals','row_mode','show_breakdown','max_rows','show_description','show_percentage','percentage_decimals']);
  for(let i=1;i<=2;i++)put('Dados',['metric_','label_','description_','format_','icon_','highlight_','percent_mode_','percent_field_'].map(k=>k+i));
  put('Dados',['footer_visible','footer_count','footer_align','footer_direction','footer_size']);
  for(let i=1;i<=2;i++)put('Dados',['field','calculation','reference','context','format','decimals','status','favor','badge','arrow','sign'].map(k=>'footer_'+i+'_'+k));
  put('Aparência',['value_size','title_size','secondary_size','description_size','font_family','font_weight','alignment','uppercase_title','padding','gap','border_radius','show_border','show_dividers','show_shadow','responsive','locale','prefix','suffix']);
  put('Cores',Object.keys(options).filter(k=>options[k].section==='Cores'||k.startsWith('row_color_')));
  put('Aparência',Object.keys(options));
  for(const [sec,keys] of Object.entries(groups))keys.forEach((k,i)=>{options[k].section=sec;options[k].order=i;});
  for(let i=1;i<=2;i++){
    for(const k of ['metric_','label_','description_','format_','icon_','highlight_','percent_mode_','percent_field_'])options[k+i].label='Detalhe '+i+' — '+options[k+i].label.replace(/ \d$/,'');
    for(const k of ['field','calculation','reference','context','format','decimals','status','favor','badge','arrow','sign'])options['footer_'+i+'_'+k].label='Rodapé '+i+' — '+options['footer_'+i+'_'+k].label;
  }
  options.layout_mode.label='Modelo do card';options.main_field.label='Indicador principal';
  function editorOptions(c,choices){
    const out={};for(const [k,o] of Object.entries(options))out[k]={...o,hidden:false};
    const hide=(k,v)=>{out[k].hidden=Boolean(v);};
    const values=(k,v)=>{out[k].values=v;};
    values('main_field',[{'Automático (primeiro)':''},...choices]);
    const breakdown=c.layout_mode==='breakdown',footer=c.layout_mode==='footer_metric';
    for(const k of ['show_breakdown','max_rows','show_description','show_percentage','percentage_decimals'])hide(k,!breakdown);
    hide('show_footer',footer);hide('footer_text',footer||!c.show_footer);
    for(let i=1;i<=2;i++){
      const inactive=!breakdown||!c.show_breakdown||i>Number(c.max_rows);
      for(const k of ['metric_','label_','description_','format_','icon_','highlight_','percent_mode_','percent_field_'])hide(k+i,inactive);
      hide('row_color_'+i,inactive||!c.advanced);
      hide('percent_field_'+i,inactive||!['ratio','fraction','percent'].includes(c['percent_mode_'+i]));
      values('metric_'+i,[{'Automático':''},{'Ocultar':'__hide__'},...choices]);values('percent_field_'+i,[{'Nenhum':''},...choices]);
      const k='footer_'+i+'_',off=!footer||!c.footer_visible||i>Number(c.footer_count);
      for(const x of ['field','calculation','reference','context','format','decimals','status','favor','badge','arrow','sign'])hide(k+x,off);
      hide(k+'reference',off||c[k+'calculation']==='direct');hide(k+'favor',off||c[k+'status']!=='auto');
      values(k+'field',[{'Indicador principal':''},...choices]);values(k+'reference',[{'Nenhuma':''},...choices]);
    }
    for(const k of ['footer_visible','footer_count','footer_align','footer_direction','footer_size'])hide(k,!footer);
    for(const k of groups.Aparência)if(!['value_size','title_size'].includes(k))hide(k,!c.advanced);
    for(const k of ['footer_positive','footer_positive_bg','footer_negative','footer_negative_bg','footer_neutral','footer_neutral_bg'])hide(k,!footer||!c.advanced);
    hide('palette',c.palette_name!=='custom');
    return out;
  }
  function resolveRow(data,qr,metrics,mode){
    if(mode==='total'){
      const t=qr.totals_data; const row={};
      if(!t)throw new Error('Ative Total no Explore e execute novamente a consulta.');
      for(const f of metrics){const cell=t[f.name];const value=cell&&Object.prototype.hasOwnProperty.call(cell,'value')?cell:cell?.['$$$_row_total_$$$']||cell?.['$$_row_total_$$'];if(value)row[f.name]=value;}
      if(!Object.keys(row).length)throw new Error('O Looker não retornou totais compatíveis para estas métricas.');return row;
    }
    if(data.length===1||mode==='first')return data[0];if(mode==='last')return data[data.length-1];
    if(mode==='strict')throw new Error('Várias linhas: remova dimensões ou selecione Total do Looker em Dados.');
    if(!['sum','avg','min','max'].includes(mode))throw new Error('Modo de agregação inválido.');
    const row={};for(const f of metrics){const v=data.map(r=>numeric(raw(r[f.name]))).filter(x=>x!==null);let n=null;if(v.length){const sum=v.reduce((a,b)=>a+b,0);n=mode==='sum'?sum:mode==='avg'?sum/v.length:mode==='min'?Math.min(...v):Math.max(...v);}row[f.name]={value:n};}return row;
  }
  function footerResult(cell,reference,mode){const a=numeric(raw(cell)),b=numeric(raw(reference));if(mode==='direct')return a;if(a===null||b===null)return null;if(mode==='relative')return b===0?null:(a/b-1);if(mode==='absolute'||mode==='pp100')return a-b;if(mode==='pp')return (a-b)*100;return null;}
  function renderFooter(root,row,main,c){if(!c.footer_visible)return;const f=el('div','ck-metric-footer');f.style.flexDirection=c.footer_direction==='column'?'column':'row';f.style.justifyContent=c.footer_align==='center'?'center':c.footer_align==='right'?'flex-end':'flex-start';f.style.alignItems=c.footer_direction==='column'?(c.footer_align==='center'?'center':c.footer_align==='right'?'flex-end':'flex-start'):'center';f.style.fontSize=num(c.footer_size,9,24,11)+'px';
    for(let i=1;i<=Math.min(2,Number(c.footer_count)||1);i++){
      const k='footer_'+i+'_',get=x=>c[k+x],cell=row[get('field')||main.name],mode=get('calculation'),v=footerResult(cell,row[get('reference')],mode),decimals=Math.round(num(get('decimals'),0,6,1));
      let value='—';const fc={...c,decimals,prefix:'',suffix:''};
      if(mode==='direct')value=format(cell,get('format'),fc);else if(v!==null&&Number.isFinite(v)){value=mode==='relative'?format({value:v},'fraction',fc):mode==='pp'||mode==='pp100'?format({value:v},'number',fc)+' p.p.':format({value:v},get('format'),fc);}
      if(v!==null&&v>0&&get('sign')&&!value.startsWith('+'))value='+'+value;
      const state=v===null||!Number.isFinite(v)?'neutral':get('status')==='auto'?(mode==='direct'||v===0?'neutral':(get('favor')==='lower'?v<0:v>0)?'positive':'negative'):get('status');
      const item=el('div','ck-footer-item'),badge=el('span','ck-footer-badge',(get('arrow')&&v!==null&&Number.isFinite(v)?(v>0?'↗ ':v<0?'↘ ':'– '):'')+value);badge.style.color=safeColor(c['footer_'+state], '#64748b');if(get('badge'))badge.style.backgroundColor=safeColor(c['footer_'+state+'_bg'],'#f1f5f9');else badge.style.padding='0';append(item,badge,get('context')?el('span','ck-footer-context',get('context')):null);append(f,item);
    }append(root,f);
  }
  const paths={message:'<path d="M4 4h16v13H8l-4 4z"/>',check:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',trend:'<path d="m3 17 6-6 4 4 8-9m-6 0h6v6"/>',bolt:'<path d="m13 2-9 12h7l-1 8 10-12h-7z"/>',send:'<path d="m3 3 18 9-18 9 4-9zM7 12h14"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'};
  const css=`.ck-root[data-vertical="top"]{justify-content:flex-start}.ck-root[data-vertical="center"]{justify-content:safe center}.ck-root[data-vertical="distributed"]{justify-content:space-between}.ck-root[data-vertical="top"] .ck-metric-footer,.ck-root[data-vertical="center"] .ck-metric-footer{margin-top:0}.ck-root[data-density="compact"] .ck-title{letter-spacing:0}.ck-root[data-density="compact"] .ck-icon{width:26px;height:26px}.ck-root[data-density="expanded"] .ck-main{font-size:var(--vs)}.ck-root.ck-modern{justify-content:space-between;gap:min(var(--gap),12px)}.ck-modern .ck-head{justify-content:space-between}.ck-modern .ck-title{font-weight:500;letter-spacing:0}.ck-modern .ck-icon{width:28px;height:28px}.ck-modern .ck-icon svg{width:16px;height:16px}.ck-metric-footer{display:flex;flex-wrap:wrap;gap:6px 12px;margin-top:auto;line-height:1.3}.ck-footer-item{display:flex;align-items:center;flex-wrap:wrap;gap:6px}.ck-footer-badge{display:inline-block;border-radius:4px;padding:3px 6px;white-space:nowrap;font-weight:500}.ck-footer-context{color:var(--desc);overflow-wrap:anywhere}.ck-modern .ck-main{flex-shrink:0}.ck-modern.ck-compact{gap:6px}.ck-modern.ck-compact .ck-main{font-size:min(var(--vs),32px)}.ck-root{box-sizing:border-box;width:100%;height:100%;overflow:auto;background:var(--bg);color:var(--value);font-family:var(--font),Arial,sans-serif;border:var(--border);border-radius:var(--radius);padding:var(--pad);box-shadow:var(--shadow);display:flex;flex-direction:column;gap:var(--gap);text-align:var(--align);container-type:inline-size}.ck-root.ck-compact{padding:min(var(--pad),12px);gap:min(var(--gap),7px)}.ck-compact .ck-row{padding-top:min(var(--gap),6px)}.ck-compact .ck-main{font-size:min(var(--vs),30px)}.ck-root *{box-sizing:border-box;min-width:0}.ck-head{display:flex;align-items:center;gap:10px;justify-content:var(--justify)}.ck-icon{display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;color:var(--accent);background:color-mix(in srgb,var(--accent) 10%,transparent);border-radius:8px;width:32px;height:32px}.ck-icon svg{width:18px;height:18px}.ck-title{color:var(--title);font-size:var(--ts);font-weight:700;letter-spacing:.35px;overflow-wrap:anywhere}.ck-sub,.ck-desc{color:var(--desc);font-size:var(--ds);line-height:1.45;overflow-wrap:anywhere}.ck-main{font-size:var(--vs);font-weight:var(--weight);line-height:1.15;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}.ck-row{display:flex;align-items:flex-start;gap:8px;padding-top:var(--gap);border-top:var(--divider);justify-content:var(--justify)}.ck-row .ck-icon{width:22px;height:22px;background:none}.ck-row .ck-icon svg{width:15px;height:15px}.ck-label{font-size:var(--ss);color:var(--label);line-height:1.45;overflow-wrap:anywhere}.ck-num{font-weight:var(--weight);color:var(--value);font-variant-numeric:tabular-nums}.ck-pct{font-size:var(--ds);padding:2px 5px;border-radius:5px;background:var(--grid);color:var(--label);white-space:nowrap}.ck-footer{background:var(--grid);padding:10px;border-radius:8px;color:var(--desc);font-size:var(--ds);line-height:1.5;overflow-wrap:anywhere}.ck-empty{color:var(--desc);font-size:14px}@media print{.ck-root{overflow:visible;box-shadow:none}}`;
  const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;};
  const icon=(name,c)=>{if(!paths[name])return null;const n=el('span','ck-icon');n.setAttribute('aria-hidden','true');if(c)n.style.color=c;n.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>';return n;};
  const append=(parent,...nodes)=>nodes.filter(Boolean).forEach(n=>parent.appendChild(n));
  const safeColor=(v,f)=>{v=Array.isArray(v)?v[0]:v;return typeof v==='string' && /^#[0-9a-f]{6}$/i.test(v)?v:f;};
  const num=(v,min,max,f)=>{const n=Number(v);return v==null||!Number.isFinite(n)?f:Math.min(max,Math.max(min,n));};
  const raw=c=>c?.value;
  const numeric=v=>v===null||v===undefined||v===''||typeof v==='boolean'?null:Number.isFinite(Number(v))?Number(v):null;
  const label=f=>f.label_short||f.label||f.name;
  function format(cell,mode,cfg){const v=raw(cell);if(v==null)return '—';const n=numeric(v);let s;if(mode==='auto'){s=cell.rendered!=null?String(cell.rendered):n===null?String(v):new Intl.NumberFormat(cfg.locale,{maximumFractionDigits:6}).format(n);}else if(n===null){s=String(v);}else{const d=cfg.decimals;const o={minimumFractionDigits:d,maximumFractionDigits:d};if(mode==='fraction'||mode==='percent')o.style='percent';if(mode==='brl'){o.style='currency';o.currency='BRL';}if(mode==='compact')o.notation='compact';s=new Intl.NumberFormat(cfg.locale,o).format(mode==='percent'?n/100:n);}return cfg.prefix+s+cfg.suffix;}
  function applyStyle(root,c){const p=c.palette_name==='custom'&&Array.isArray(c.palette)?c.palette:palettes[c.palette_name]||palettes.emerald;const colors=p.map(x=>safeColor(x,'#059669'));if(!colors.length)colors.push('#059669');const accent=c.override_accent?safeColor(c.accent_color,colors[0]):colors[0];const col=(k,f)=>safeColor(c[k],f);const px=(k,min,max,f)=>num(c[k],min,max,f)+'px';const align=['left','center','right'].includes(c.alignment)?c.alignment:'left';const vars={bg:col('background_color','#ffffff'),value:col('value_color','#0f172a'),title:col('title_color','#94a3b8'),label:col('label_color','#475569'),desc:col('description_color','#64748b'),grid:col('grid_color','#f8fafc'),accent,font:['Arial','Inter','Roboto','Verdana','Georgia'].includes(c.font_family)?c.font_family:'Arial',weight:['400','500','600','700'].includes(c.font_weight)?c.font_weight:'700',vs:px('value_size',16,80,36),ts:px('title_size',9,28,11),ss:px('secondary_size',9,32,13),ds:px('description_size',9,22,11),pad:px('padding',0,48,20),gap:px('gap',0,32,12),radius:px('border_radius',0,40,16),border:c.show_border?'1px solid '+col('border_color','#e5e7eb'):'none',divider:c.show_dividers?'1px solid '+col('border_color','#e5e7eb'):'none',shadow:c.show_shadow?'0 2px 8px #00000012':'none',align,justify:align==='center'?'center':align==='right'?'flex-end':'flex-start',cols:String(Math.round(num(c.grid_columns,1,6,3)))};Object.entries(vars).forEach(([k,v])=>root.style.setProperty('--'+k,v));return [accent,...colors.slice(1)];}
  looker.plugins.visualizations.add({id:'colmeia_kpi_card',label:'KPI Summary Card',options,
    create(element){element.replaceChildren();const style=el('style');style.textContent=css;const root=el('div','ck-root');append(element,style,root);if(this._ckObserver)this._ckObserver.disconnect();if(typeof ResizeObserver!=='undefined'){this._ckObserver=new ResizeObserver(()=>root.classList.toggle('ck-compact',root.dataset.responsive==='true'&&element.clientHeight>0&&element.clientHeight<235));this._ckObserver.observe(element);}},
    updateAsync(data,element,config,queryResponse,details,done){try{this.clearErrors();const root=element.querySelector('.ck-root');root.replaceChildren();const c={...Object.fromEntries(Object.entries(options).map(([k,v])=>[k,v.default])),...config};c.locale=c.locale==='en-US'?'en-US':'pt-BR';c.decimals=Math.round(num(c.decimals,0,6,1));c.percentage_decimals=Math.round(num(c.percentage_decimals,0,4,0));if(c.density!=='custom'){const d={compact:[10,6,28],comfortable:[16,10,36],expanded:[24,16,46]}[c.density];if(d){c.padding=d[0];c.gap=d[1];c.value_size=d[2];}}const colors=applyStyle(root,c);root.dataset.vertical=c.vertical_align;root.dataset.density=c.density;root.classList.toggle('ck-modern',c.layout_mode!=='breakdown');
      const fields=queryResponse.fields||{};const metrics=(fields.measure_like||fields.measures||[]).filter(f=>f&&!f.is_hidden);const counts=metrics.reduce((a,f)=>(a[label(f)]=(a[label(f)]||0)+1,a),Object.create(null));const choices=metrics.map(f=>({[counts[label(f)]>1?label(f)+' ('+f.name+')':label(f)]:f.name}));const dynamic=editorOptions(c,choices);const signature=JSON.stringify(dynamic);if(root.dataset.optionsSignature!==signature){root.dataset.optionsSignature=signature;if(typeof this.trigger==='function')this.trigger('registerOptions',dynamic);}
      if(!metrics.length)throw new Error('Selecione pelo menos uma measure.');if(queryResponse.pivots?.length||fields.pivots?.length)throw new Error('Remova os pivôs.');if(!data.length){append(root,el('div','ck-empty','Nenhum dado disponível.'));return;}const row=resolveRow(data,queryResponse,metrics,c.row_mode);const main=metrics.find(f=>f.name===c.main_field)||metrics[0];const remaining=metrics.filter(f=>f.name!==main.name);const used=new Set([main.name]);const reserved=new Set(Array.from({length:2},(_,j)=>c['metric_'+(j+1)]).filter(x=>x&&x!=='__hide__'));for(let i=1;i<=2;i++)if(['ratio','fraction','percent'].includes(c['percent_mode_'+i])&&c['percent_field_'+i])reserved.add(c['percent_field_'+i]);const items=[];for(let i=1;i<=Math.min(2,Math.max(0,Number(c.max_rows)));i++){const key=c['metric_'+i];if(key==='__hide__')continue;const field=key?remaining.find(f=>f.name===key):remaining.find(f=>!used.has(f.name)&&!reserved.has(f.name));if(!field||used.has(field.name))continue;used.add(field.name);items.push({field,i,label:c['label_'+i]||label(field),desc:c['description_'+i],icon:c['icon_'+i],format:c['format_'+i]==='inherit'?c.format:c['format_'+i],highlight:c['highlight_'+i]});}
      const head=el('div','ck-head');const htext=el('div');const title=c.card_title||label(main);append(htext,el('div','ck-title',c.uppercase_title&&c.layout_mode==='breakdown'?title.toUpperCase():title),c.card_subtitle?el('div','ck-sub',c.card_subtitle):null);const headerIcon=c.show_icon?icon(c.header_icon):null;const right=c.icon_position==='right'||(c.icon_position==='auto'&&c.layout_mode!=='breakdown');if(right)append(head,htext,headerIcon);else append(head,headerIcon,htext);if(c.show_header)append(root,head);root.dataset.responsive=String(c.responsive);root.classList.toggle('ck-compact',c.responsive&&element.clientHeight>0&&element.clientHeight<235);
      const mainCell=row[main.name];const mainValue=format(mainCell,c.format,c);const denominator=numeric(raw(mainCell));const percentage=item=>{let mode=c['percent_mode_'+item.i];if(mode==='inherit')mode=c.show_percentage?'main':'none';if(mode==='none')return null;const n=numeric(raw(row[item.field.name]));const field=c['percent_field_'+item.i];const other=numeric(raw(row[field]));let result=null;if(mode==='main'&&n!==null&&denominator!==null&&denominator!==0)result=n/denominator;if(mode==='ratio'&&n!==null&&other!==null&&other!==0)result=n/other;if(mode==='fraction'&&other!==null)result=other;if(mode==='percent'&&other!==null)result=other/100;return result===null||!Number.isFinite(result)?null:new Intl.NumberFormat(c.locale,{style:'percent',maximumFractionDigits:c.percentage_decimals,minimumFractionDigits:c.percentage_decimals}).format(result);};
      append(root,el('div','ck-main',mainValue));if(c.layout_mode==='breakdown'&&c.show_breakdown)items.forEach((it,j)=>{const r=el('div','ck-row');const content=el('div');const l=el('div','ck-label',it.label+': ');const v=el('span','ck-num',format(row[it.field.name],it.format,c));if(it.highlight)v.style.color=colors[j%colors.length];append(l,v);const pct=percentage(it);if(pct){l.appendChild(document.createTextNode(' '));append(l,el('span','ck-pct',pct));}append(content,l,c.show_description&&it.desc?el('div','ck-desc',it.desc):null);append(r,c.show_icon?icon(it.icon,safeColor(c['row_color_'+it.i],colors[j%colors.length])):null,content);append(root,r);});
      if(c.layout_mode==='footer_metric')renderFooter(root,row,main,c);else if(c.show_footer&&c.footer_text)append(root,el('div','ck-footer',c.footer_text));
    }catch(e){this.addError({title:'KPI Card',message:String(e.message||e)});}finally{done();}}
  });
})();
