/* Colmeia KPI Card v1.0 | Looker Visualization API 2.0 | no dependencies */
(function () {
  'use strict';

  const palettes = {
    colmeia: ['#059669', '#10b981', '#34d399'],
    ocean: ['#2563eb', '#0ea5e9', '#38bdf8'],
    purple: ['#7c3aed', '#a78bfa', '#c4b5fd'],
    sunset: ['#ea580c', '#f59e0b', '#fbbf24'],
    mono: ['#475569', '#64748b', '#94a3b8']
  };

  const opt = (type, label, section, def, extra = {}) => ({
    type,
    label,
    section,
    default: def,
    ...extra
  });

  const select = (label, section, def, values) =>
    opt('string', label, section, def, {
      display: 'select',
      values
    });

  const range = (label, section, def, min, max) =>
    opt('number', label, section, def, {
      display: 'range',
      min,
      max,
      step: 1
    });

  const color = (label, def) =>
    opt('array', label, 'Cores', def, {
      display: 'color'
    });

  const text = (label, section, def = '') =>
    opt('string', label, section, def);

  const flag = (label, section, def = true) =>
    opt('boolean', label, section, def);

  const icons = [
    { 'Sem ícone': 'none' },
    { 'Mensagem': 'message' },
    { 'Conversão': 'check' },
    { 'Tendência': 'trend' },
    { 'Raio': 'bolt' },
    { 'Envio': 'send' },
    { 'Usuário': 'user' },
    { 'Alvo': 'target' }
  ];

  const options = {
    layout_mode: select('Layout', 'Layout', 'breakdown', [
      { 'Indicador + detalhes': 'breakdown' },
      { 'Grid de métricas': 'grid' }
    ]),

    card_title: text('Título', 'Conteúdo'),
    card_subtitle: text('Subtítulo', 'Conteúdo'),
    header_icon: select('Ícone do título', 'Conteúdo', 'message', icons),
    show_icon: flag('Exibir ícones', 'Conteúdo'),
    show_description: flag('Exibir descrições', 'Conteúdo'),
    show_breakdown: flag('Exibir métricas secundárias', 'Conteúdo'),
    show_footer: flag('Exibir rodapé', 'Conteúdo', false),
    footer_text: text('Texto do rodapé', 'Conteúdo'),

    palette_name: select('Paleta', 'Cores', 'colmeia', [
      { 'Colmeia': 'colmeia' },
      { 'Ocean Blue': 'ocean' },
      { 'Purple Analytics': 'purple' },
      { 'Sunset': 'sunset' },
      { 'Monochrome': 'mono' },
      { 'Personalizada': 'custom' }
    ]),

    palette: opt(
      'array',
      'Paleta personalizada',
      'Cores',
      palettes.colmeia,
      { display: 'colors' }
    ),

    override_accent: flag(
      'Sobrescrever destaque da paleta',
      'Cores',
      false
    ),

    accent_color: color('Destaque', ['#059669']),
    background_color: color('Fundo', ['#ffffff']),
    value_color: color('Valor principal', ['#0f172a']),
    title_color: color('Título', ['#64748b']),
    label_color: color('Rótulos', ['#475569']),
    description_color: color('Descrições', ['#64748b']),
    border_color: color('Borda e divisores', ['#e5e7eb']),
    grid_color: color('Fundo das métricas', ['#f8fafc']),

    font_family: select(
      'Fonte',
      'Tipografia',
      'Arial',
      ['Arial', 'Inter', 'Roboto', 'Verdana', 'Georgia']
        .map(x => ({ [x]: x }))
    ),

    value_size: range('Valor principal (px)', 'Tipografia', 36, 16, 80),
    title_size: range('Título (px)', 'Tipografia', 11, 9, 28),
    secondary_size: range('Valores secundários (px)', 'Tipografia', 13, 9, 32),
    description_size: range('Descrição (px)', 'Tipografia', 11, 9, 22),

    font_weight: select('Peso dos valores', 'Tipografia', '700', [
      { 'Normal': '400' },
      { 'Medium': '500' },
      { 'Semibold': '600' },
      { 'Bold': '700' }
    ]),

    alignment: select('Alinhamento', 'Tipografia', 'left', [
      { 'Esquerda': 'left' },
      { 'Centro': 'center' },
      { 'Direita': 'right' }
    ]),

    uppercase_title: flag('Título em maiúsculas', 'Tipografia'),

    padding: range('Padding (px)', 'Layout', 20, 0, 48),
    gap: range('Espaçamento (px)', 'Layout', 12, 0, 32),
    border_radius: range('Arredondamento (px)', 'Layout', 16, 0, 40),
    show_dividers: flag('Exibir divisores', 'Layout'),
    show_shadow: flag('Exibir sombra', 'Layout', false),
    grid_columns: range('Colunas máximas do grid', 'Layout', 3, 1, 6),

    locale: select('Localidade', 'Formatação', 'pt-BR', [
      { 'Português (Brasil)': 'pt-BR' },
      { 'Inglês (EUA)': 'en-US' }
    ]),

    format: select('Formato padrão', 'Formatação', 'auto', [
      { 'LookML / automático': 'auto' },
      { 'Número': 'number' },
      { 'Percentual (fração 0–1)': 'fraction' },
      { 'Percentual (0–100)': 'percent' },
      { 'Moeda BRL': 'brl' },
      { 'Compacto': 'compact' }
    ]),

    decimals: range('Casas decimais', 'Formatação', 1, 0, 6),
    prefix: text('Prefixo global', 'Formatação'),
    suffix: text('Sufixo global', 'Formatação'),

    show_percentage: flag(
      'Exibir participação sobre principal',
      'Formatação',
      false
    ),

    percentage_decimals: range(
      'Decimais da participação',
      'Formatação',
      0,
      0,
      4
    ),

    main_field: select('Métrica principal', 'Métricas', '', [
      { 'Automática (primeira)': '' }
    ]),

    main_label: text('Rótulo principal (grid)', 'Métricas')
  };

  for (let i = 1; i <= 6; i++) {
    options['metric_' + i] = select(
      'Campo ' + i,
      'Métrica ' + i,
      '',
      [
        { 'Automático': '' },
        { 'Ocultar': '__hide__' }
      ]
    );

    options['label_' + i] = text('Rótulo', 'Métrica ' + i);
    options['description_' + i] = text('Descrição', 'Métrica ' + i);

    options['icon_' + i] = select(
      'Ícone',
      'Métrica ' + i,
      i === 1 ? 'user' : i === 2 ? 'send' : 'none',
      icons
    );

    options['format_' + i] = select(
      'Formato',
      'Métrica ' + i,
      'inherit',
      [
        { 'Herdar': 'inherit' },
        ...options.format.values
      ]
    );

    options['highlight_' + i] = flag(
      'Destacar valor',
      'Métrica ' + i,
      false
    );
  }

  const paths = {
    message: '<path d="M4 4h16v13H8l-4 4z"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    trend: '<path d="m3 17 6-6 4 4 8-9m-6 0h6v6"/>',
    bolt: '<path d="m13 2-9 12h7l-1 8 10-12h-7z"/>',
    send: '<path d="m3 3 18 9-18 9 4-9zM7 12h14"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'
  };

  const css = `
    .ck-root {
      box-sizing: border-box;
      width: 100%;
      height: 100%;
      overflow: auto;
      background: var(--bg);
      color: var(--value);
      font-family: var(--font), Arial, sans-serif;

      /* Remove a borda interna do card */
      border: 0;
      border-radius: 0;

      padding: var(--pad);
      box-shadow: var(--shadow);
      display: flex;
      flex-direction: column;
      gap: var(--gap);
      text-align: var(--align);
      container-type: inline-size;
    }

    .ck-root * {
      box-sizing: border-box;
      min-width: 0;
    }

    .ck-head {
      display: flex;
      align-items: center;
      gap: 10px;
      justify-content: var(--justify);
    }

    .ck-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex: 0 0 auto;
      color: var(--accent);
      background: color-mix(in srgb, var(--accent) 10%, transparent);
      border-radius: 8px;
      width: 32px;
      height: 32px;
    }

    .ck-icon svg {
      width: 18px;
      height: 18px;
    }

    .ck-title {
      color: var(--title);
      font-size: var(--ts);
      font-weight: 700;
      letter-spacing: .35px;
      overflow-wrap: anywhere;
    }

    .ck-sub,
    .ck-desc {
      color: var(--desc);
      font-size: var(--ds);
      line-height: 1.45;
      overflow-wrap: anywhere;
    }

    .ck-main {
      font-size: var(--vs);
      font-weight: var(--weight);
      line-height: 1.15;
      overflow-wrap: anywhere;
      font-variant-numeric: tabular-nums;
    }

    .ck-row {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      padding-top: var(--gap);
      border-top: var(--divider);
      justify-content: var(--justify);
    }

    .ck-row .ck-icon {
      width: 22px;
      height: 22px;
      background: none;
    }

    .ck-row .ck-icon svg {
      width: 15px;
      height: 15px;
    }

    .ck-label {
      font-size: var(--ss);
      color: var(--label);
      line-height: 1.45;
      overflow-wrap: anywhere;
    }

    .ck-num {
      font-weight: var(--weight);
      color: var(--value);
      font-variant-numeric: tabular-nums;
    }

    .ck-pct {
      font-size: var(--ds);
      padding: 2px 5px;
      border-radius: 5px;
      background: var(--grid);
      color: var(--label);
      white-space: nowrap;
    }

    .ck-grid {
      display: grid;
      grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
      gap: var(--gap);
    }

    .ck-cell {
      background: var(--grid);
      border-radius: calc(var(--radius) * .65);
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .ck-cell .ck-num {
      font-size: clamp(16px, 5cqi, var(--vs));
      overflow-wrap: anywhere;
    }

    .ck-footer {
      background: var(--grid);
      padding: 10px;
      border-radius: 8px;
      color: var(--desc);
      font-size: var(--ds);
      line-height: 1.5;
      overflow-wrap: anywhere;
    }

    .ck-empty {
      color: var(--desc);
      font-size: 14px;
    }

    @container (max-width: 350px) {
      .ck-grid {
        grid-template-columns: repeat(auto-fit, minmax(95px, 1fr));
      }
    }

    @media print {
      .ck-root {
        overflow: visible;
        box-shadow: none;
      }
    }
  `;

  const el = (tag, cls, txt) => {
    const n = document.createElement(tag);

    if (cls) n.className = cls;
    if (txt !== undefined) n.textContent = txt;

    return n;
  };

  const icon = (name, c) => {
    if (!paths[name]) return null;

    const n = el('span', 'ck-icon');
    n.setAttribute('aria-hidden', 'true');

    if (c) n.style.color = c;

    n.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      paths[name] +
      '</svg>';

    return n;
  };

  const append = (parent, ...nodes) => {
    nodes.filter(Boolean).forEach(n => parent.appendChild(n));
  };

  const safeColor = (v, f) => {
    v = Array.isArray(v) ? v[0] : v;

    return typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v)
      ? v
      : f;
  };

  const num = (v, min, max, f) => {
    const n = Number(v);

    return v == null || !Number.isFinite(n)
      ? f
      : Math.min(max, Math.max(min, n));
  };

  const raw = c => c?.value;

  const numeric = v =>
    v === null ||
    v === undefined ||
    v === '' ||
    typeof v === 'boolean'
      ? null
      : Number.isFinite(Number(v))
        ? Number(v)
        : null;

  const label = f => f.label_short || f.label || f.name;

  function format(cell, mode, cfg) {
    const v = raw(cell);

    if (v == null) return '—';

    const n = numeric(v);
    let s;

    if (mode === 'auto') {
      s = cell.rendered != null
        ? String(cell.rendered)
        : n === null
          ? String(v)
          : new Intl.NumberFormat(cfg.locale, {
              maximumFractionDigits: 6
            }).format(n);
    } else if (n === null) {
      s = String(v);
    } else {
      const d = cfg.decimals;

      const o = {
        minimumFractionDigits: d,
        maximumFractionDigits: d
      };

      if (mode === 'fraction' || mode === 'percent') {
        o.style = 'percent';
      }

      if (mode === 'brl') {
        o.style = 'currency';
        o.currency = 'BRL';
      }

      if (mode === 'compact') {
        o.notation = 'compact';
      }

      s = new Intl.NumberFormat(cfg.locale, o)
        .format(mode === 'percent' ? n / 100 : n);
    }

    return cfg.prefix + s + cfg.suffix;
  }

  function applyStyle(root, c) {
    const p =
      c.palette_name === 'custom' && Array.isArray(c.palette)
        ? c.palette
        : palettes[c.palette_name] || palettes.colmeia;

    const colors = p.map(x => safeColor(x, '#059669'));

    if (!colors.length) colors.push('#059669');

    const accent = c.override_accent
      ? safeColor(c.accent_color, colors[0])
      : colors[0];

    const col = (k, f) => safeColor(c[k], f);
    const px = (k, min, max, f) => num(c[k], min, max, f) + 'px';

    const align = ['left', 'center', 'right'].includes(c.alignment)
      ? c.alignment
      : 'left';

    const vars = {
      bg: col('background_color', '#ffffff'),
      value: col('value_color', '#0f172a'),
      title: col('title_color', '#64748b'),
      label: col('label_color', '#475569'),
      desc: col('description_color', '#64748b'),
      grid: col('grid_color', '#f8fafc'),
      accent,

      font: ['Arial', 'Inter', 'Roboto', 'Verdana', 'Georgia']
        .includes(c.font_family)
          ? c.font_family
          : 'Arial',

      weight: ['400', '500', '600', '700'].includes(c.font_weight)
        ? c.font_weight
        : '700',

      vs: px('value_size', 16, 80, 36),
      ts: px('title_size', 9, 28, 11),
      ss: px('secondary_size', 9, 32, 13),
      ds: px('description_size', 9, 22, 11),
      pad: px('padding', 0, 48, 20),
      gap: px('gap', 0, 32, 12),
      radius: px('border_radius', 0, 40, 16),

      divider: c.show_dividers
        ? '1px solid ' + col('border_color', '#e5e7eb')
        : 'none',

      shadow: c.show_shadow
        ? '0 2px 8px #00000012'
        : 'none',

      align,

      justify:
        align === 'center'
          ? 'center'
          : align === 'right'
            ? 'flex-end'
            : 'flex-start',

      cols: String(Math.round(num(c.grid_columns, 1, 6, 3)))
    };

    Object.entries(vars).forEach(([k, v]) => {
      root.style.setProperty('--' + k, v);
    });

    return [accent, ...colors.slice(1)];
  }

  looker.plugins.visualizations.add({
    id: 'colmeia_kpi_card',
    label: 'Colmeia | KPI Card',
    options,

    create(element) {
      element.replaceChildren();

      const style = el('style');
      style.textContent = css;

      const root = el('div', 'ck-root');

      append(element, style, root);
    },

    updateAsync(data, element, config, queryResponse, details, done) {
      try {
        this.clearErrors();

        const root = element.querySelector('.ck-root');
        root.replaceChildren();

        const c = {
          ...Object.fromEntries(
            Object.entries(options).map(([k, v]) => [k, v.default])
          ),
          ...config
        };

        c.locale = c.locale === 'en-US' ? 'en-US' : 'pt-BR';
        c.decimals = Math.round(num(c.decimals, 0, 6, 1));

        c.percentage_decimals = Math.round(
          num(c.percentage_decimals, 0, 4, 0)
        );

        const colors = applyStyle(root, c);

        const fields = queryResponse.fields || {};

        const metrics = (fields.measure_like || fields.measures || [])
          .filter(f => f && !f.is_hidden);

        const choices = metrics.map(f => ({
          [label(f) + ' (' + f.name + ')']: f.name
        }));

        const signature = JSON.stringify(choices);

        if (this._ckChoices !== signature) {
          this._ckChoices = signature;

          const dynamic = {
            ...options,

            main_field: {
              ...options.main_field,
              values: [
                { 'Automática (primeira)': '' },
                ...choices
              ]
            }
          };

          for (let i = 1; i <= 6; i++) {
            dynamic['metric_' + i] = {
              ...options['metric_' + i],
              values: [
                { 'Automático': '' },
                { 'Ocultar': '__hide__' },
                ...choices
              ]
            };
          }

          this.trigger('registerOptions', dynamic);
        }

        if (!metrics.length) {
          throw new Error('Selecione pelo menos uma measure.');
        }

        if (queryResponse.pivots?.length || fields.pivots?.length) {
          throw new Error('Remova os pivôs.');
        }

        if (!data.length) {
          append(root, el('div', 'ck-empty', 'Nenhum dado disponível.'));
          return;
        }

        if (data.length !== 1) {
          throw new Error(
            'Utilize uma única linha agregada, sem dimensões que gerem múltiplas linhas.'
          );
        }

        const row = data[0];

        const main =
          metrics.find(f => f.name === c.main_field) || metrics[0];

        const remaining = metrics.filter(f => f.name !== main.name);
        const used = new Set([main.name]);

        const reserved = new Set(
          Array.from(
            { length: 6 },
            (_, j) => c['metric_' + (j + 1)]
          ).filter(x => x && x !== '__hide__')
        );

        const items = [];

        for (let i = 1; i <= 6; i++) {
          const key = c['metric_' + i];

          if (key === '__hide__') continue;

          const field = key
            ? remaining.find(f => f.name === key)
            : remaining.find(
                f => !used.has(f.name) && !reserved.has(f.name)
              );

          if (!field || used.has(field.name)) continue;

          used.add(field.name);

          items.push({
            field,
            i,
            label: c['label_' + i] || label(field),
            desc: c['description_' + i],
            icon: c['icon_' + i],

            format: c['format_' + i] === 'inherit'
              ? c.format
              : c['format_' + i],

            highlight: c['highlight_' + i]
          });
        }

        const head = el('div', 'ck-head');
        const htext = el('div');
        const title = c.card_title || label(main);

        append(
          htext,
          el(
            'div',
            'ck-title',
            c.uppercase_title ? title.toUpperCase() : title
          ),
          c.card_subtitle
            ? el('div', 'ck-sub', c.card_subtitle)
            : null
        );

        append(
          head,
          c.show_icon ? icon(c.header_icon) : null,
          htext
        );

        append(root, head);

        const mainCell = row[main.name];
        const mainValue = format(mainCell, c.format, c);
        const denominator = numeric(raw(mainCell));

        const percentage = item => {
          const n = numeric(raw(row[item.field.name]));

          return (
            c.show_percentage &&
            n !== null &&
            denominator !== null &&
            denominator > 0 &&
            n >= 0
          )
            ? new Intl.NumberFormat(c.locale, {
                style: 'percent',
                maximumFractionDigits: c.percentage_decimals,
                minimumFractionDigits: c.percentage_decimals
              }).format(n / denominator)
            : null;
        };

        if (c.layout_mode === 'grid') {
          const grid = el('div', 'ck-grid');

          const gridItems = [
            {
              label: c.main_label || label(main),
              value: mainValue
            },

            ...(c.show_breakdown
              ? items.map(it => ({
                  ...it,
                  value: format(row[it.field.name], it.format, c),
                  pct: percentage(it)
                }))
              : [])
          ];

          grid.style.setProperty(
            '--cols',
            String(
              Math.min(
                gridItems.length,
                Math.round(num(c.grid_columns, 1, 6, 3))
              )
            )
          );

          gridItems.forEach((it, j) => {
            const cell = el('div', 'ck-cell');
            const value = el('div', 'ck-num', it.value);

            if (it.highlight) {
              value.style.color = colors[j % colors.length];
            }

            append(
              cell,
              c.show_icon && it.icon
                ? icon(it.icon, colors[j % colors.length])
                : null,
              value,
              el('div', 'ck-label', it.label),
              it.pct ? el('div', 'ck-pct', it.pct) : null,
              c.show_description && it.desc
                ? el('div', 'ck-desc', it.desc)
                : null
            );

            append(grid, cell);
          });

          append(root, grid);
        } else {
          append(root, el('div', 'ck-main', mainValue));

          if (c.show_breakdown) {
            items.forEach((it, j) => {
              const r = el('div', 'ck-row');
              const content = el('div');
              const l = el('div', 'ck-label', it.label + ': ');

              const v = el(
                'span',
                'ck-num',
                format(row[it.field.name], it.format, c)
              );

              if (it.highlight) {
                v.style.color = colors[j % colors.length];
              }

              append(l, v);

              const pct = percentage(it);

              if (pct) {
                l.appendChild(document.createTextNode(' '));
                append(l, el('span', 'ck-pct', pct));
              }

              append(
                content,
                l,
                c.show_description && it.desc
                  ? el('div', 'ck-desc', it.desc)
                  : null
              );

              append(
                r,
                c.show_icon
                  ? icon(it.icon, colors[j % colors.length])
                  : null,
                content
              );

              append(root, r);
            });
          }
        }

        if (c.show_footer && c.footer_text) {
          append(root, el('div', 'ck-footer', c.footer_text));
        }
      } catch (e) {
        this.addError({
          title: 'KPI Card',
          message: String(e.message || e)
        });
      } finally {
        done();
      }
    }
  });
})();
