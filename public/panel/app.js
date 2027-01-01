(() => {
  'use strict';
  const ENDPOINT = 'https://twrvcopmkogosjqkdehb.supabase.co/rest/v1/rpc/install_stats';
  const PUBLIC_KEY = "sb_publishable_hkisJAL1KyZ9Ojzm996-xg_sgfq9WVE";
  const TZ = 'America/Montevideo';
  const $ = id => document.getElementById(id);
  const icons = {
  "instagram": "<svg class=\"line-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><circle cx=\"17.5\" cy=\"6.5\" r=\".7\" fill=\"currentColor\" stroke=\"none\"/></svg>",
  "igdm": "<svg class=\"line-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M22 2 11 13\"/><path d=\"M22 2 15 22l-4-9-9-4 20-7Z\"/></svg>",
  "whatsapp": "<svg class=\"line-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.4-4.7a8.5 8.5 0 1 1 16.1-4.1Z\"/><path d=\"M8.4 7.8c-.8.4-.8 1.7-.2 2.9a9 9 0 0 0 5 4.9c1.4.4 2.7-.3 3-1.2l-.1-.7-2.1-1-1 1a6 6 0 0 1-3-3l1-1-1-2.1-.6-.1Z\" stroke-width=\"1.4\"/></svg>",
  "facebook": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M14 22v-9h3.1l.5-3.6H14V7.1c0-1 .3-1.7 1.8-1.7H18V2.2a24 24 0 0 0-3.1-.2C11.8 2 10 3.9 10 6.8v2.6H7V13h3v9h4Z\"/></svg>",
  "tiktok": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M16.2 2h-3.4v13.6a2.8 2.8 0 1 1-2.4-2.8V9.3a6.3 6.3 0 1 0 5.9 6.3V8.5a8.5 8.5 0 0 0 5.2 1.7V6.8c-3.2-.1-5.2-2-5.3-4.8Z\"/></svg>",
  "web": "<svg class=\"line-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><ellipse cx=\"12\" cy=\"12\" rx=\"4\" ry=\"9\"/><path d=\"M3 12h18M4.5 7.5h15M4.5 16.5h15\"/></svg>",
  "direct": "<svg class=\"line-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M10 13a5 5 0 0 0 7.1 0l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7\"/><path d=\"M14 11a5 5 0 0 0-7.1 0l-3 3A5 5 0 0 0 11 21.1l1.7-1.7\"/></svg>",
  "other": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><circle cx=\"5\" cy=\"12\" r=\"1.7\"/><circle cx=\"12\" cy=\"12\" r=\"1.7\"/><circle cx=\"19\" cy=\"12\" r=\"1.7\"/></svg>",
  "android": "<svg class=\"line-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M7 3.5 5.5 2m11.5 1.5L18.5 2M5 10a7 7 0 0 1 14 0v9H5z\"/><path d=\"M2 11v6m20-6v6M9 19v3m6-3v3\"/><circle cx=\"9\" cy=\"9\" r=\".6\" fill=\"currentColor\"/><circle cx=\"15\" cy=\"9\" r=\".6\" fill=\"currentColor\"/></svg>",
  "ios": "<svg class=\"line-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"3\"/><path d=\"M10 5h4M11 18.5h2\"/></svg>",
  "desktop": "<svg class=\"line-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"2.5\" y=\"3.5\" width=\"19\" height=\"13\" rx=\"2\"/><path d=\"M8 21h8m-4-4.5V21\"/></svg>",
  "unknown": "<svg class=\"line-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9.5 9a2.5 2.5 0 0 1 5 .3c0 1.7-2.5 2-2.5 3.7M12 16.5h.01\"/></svg>"
};
  const networks = [
    ['instagram','Instagram'], ['igdm','IG mensajes'], ['whatsapp','WhatsApp'],
    ['facebook','Facebook'], ['tiktok','TikTok'], ['web','Web'],
    ['direct','Directo'], ['other','Otros']
  ];
  const mapping = {
    ig:'instagram', instagram:'instagram', 'ig-dm':'igdm',
    wa:'whatsapp', whatsapp:'whatsapp', fb:'facebook', facebook:'facebook',
    tiktok:'tiktok', web:'web', 'tumarcaapp.com':'web', directo:'direct'
  };

  let period = '30';
  let data = null;
  let sequence = 0;
  let controller = null;
  let lastUpdated = null;
  let selectedDay = null;
  let resizeTimer;

  const number = new Intl.NumberFormat('es-UY');
  const fmt = n => number.format(n);
  const compact = n => n >= 10000 ? new Intl.NumberFormat('es-UY', {notation:'compact', maximumFractionDigits:1}).format(n) : fmt(n);
  const dayFormat = new Intl.DateTimeFormat('en-CA', {timeZone:TZ, year:'numeric', month:'2-digit', day:'2-digit'});
  function today() {
    const p = Object.fromEntries(dayFormat.formatToParts(new Date()).map(x => [x.type,x.value]));
    return p.year + '-' + p.month + '-' + p.day;
  }
  function shift(day, n) {
    const d = new Date(day + 'T00:00:00Z');
    d.setUTCDate(d.getUTCDate() + n);
    return d.toISOString().slice(0,10);
  }
  function diff(a,b) {
    return Math.round((Date.parse(b+'T00:00:00Z') - Date.parse(a+'T00:00:00Z')) / 86400000);
  }
  function shortDate(day, year=false) {
    const [y,m,d] = day.split('-');
    return Number(d)+'/'+Number(m)+(year ? '/'+y.slice(2) : '');
  }
  function longDate(day) {
    return new Intl.DateTimeFormat('es-UY', {timeZone:'UTC', weekday:'short', day:'numeric', month:'short', year:'numeric'}).format(new Date(day+'T00:00:00Z'));
  }
  function network(origin) {
    const key = String(origin || 'directo').trim().toLowerCase();
    return Object.prototype.hasOwnProperty.call(mapping,key) ? mapping[key] : 'other';
  }
  const zero = () => ({visits:0, installs:0, signups:0});
  function add(target,row) {
    for (const k of ['visits','installs','signups']) target[k] += Number(row[k]) || 0;
  }
  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  const SVG = 'http://www.w3.org/2000/svg';
  function svg(tag, attrs={}, text) {
    const node = document.createElementNS(SVG,tag);
    for (const [k,v] of Object.entries(attrs)) node.setAttribute(k,String(v));
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function iconBox(name) {
    const box = el('span','icon-box');
    box.innerHTML = icons[name] || icons.other;
    box.setAttribute('aria-hidden','true');
    return box;
  }
  const plural = (n, one, many) => fmt(n)+' '+(n === 1 ? one : many);

  async function fetchStats(selectedPeriod, signal) {
    const end = today();
    const from = selectedPeriod === 'all' ? null : shift(end, -(Number(selectedPeriod)-1));
    const to = selectedPeriod === 'all' ? null : end;
    const rows = [];
    let offset = 0;
    while (true) {
      const url = new URL(ENDPOINT);
      url.searchParams.set('limit','1000');
      url.searchParams.set('offset',String(offset));
      url.searchParams.set('order','day.asc,origin.asc,platform.asc');
      const res = await fetch(url, {
        method:'POST',
        headers:{'Content-Type':'application/json', apikey:PUBLIC_KEY, Prefer:'count=exact'},
        body:JSON.stringify({p_from:from,p_to:to,p_app:'salon'}),
        cache:'no-store',
        credentials:'omit',
        signal
      });
      if (!res.ok) throw new Error('HTTP '+res.status);
      const page = await res.json();
      if (!Array.isArray(page)) throw new Error('Respuesta inválida');
      rows.push(...page);
      offset += page.length;
      const range = res.headers.get('content-range');
      const total = range && range.includes('/') ? range.split('/')[1] : '*';
      if (total !== '*' && Number.isFinite(Number(total))) {
        if (offset >= Number(total)) break;
        if (!page.length) throw new Error('Datos incompletos');
      } else {
        if (!page.length) break;
      }
    }
    return {rows,period:selectedPeriod,from,end};
  }

  function setLoading(on) {
    $('dashboard').setAttribute('aria-busy',String(on));
    document.body.classList.toggle('loading',on);
    $('refresh').disabled = on;
  }

  async function load() {
    const id = ++sequence;
    if (controller) controller.abort();
    controller = new AbortController();
    const current = controller;
    const requested = period;
    const timeout = setTimeout(() => current.abort(),20000);
    setLoading(true);
    $('error').hidden = true;
    if (!data || data.period !== requested) {
      lastUpdated = null;
      selectedDay = null;
      render({rows:[],period:requested,from:requested === 'all' ? null : shift(today(),-(Number(requested)-1)),end:today()}, true);
    }
    $('updated').textContent = 'Actualizando…';
    try {
      const result = await fetchStats(requested,current.signal);
      if (id !== sequence) return;
      data = result;
      lastUpdated = new Date();
      render(data);
      showUpdated();
    } catch (err) {
      if (id !== sequence) return;
      const offline = !navigator.onLine;
      $('error').hidden = false;
      if (data && data.period === requested) {
        $('error').textContent = (offline ? 'Estás sin conexión. ' : 'No pudimos actualizar los datos. ') + 'Seguís viendo los últimos datos cargados. Probá de nuevo.';
        showUpdated();
      } else {
        data = null;
        render({rows:[],period:requested,from:requested === 'all' ? null : shift(today(),-(Number(requested)-1)),end:today()},true);
        $('error').textContent = (offline ? 'Estás sin conexión. ' : 'No pudimos cargar los datos. ') + 'Revisá tu conexión y tocá Actualizar.';
        $('updated').textContent = 'Sin actualizar';
      }
    } finally {
      clearTimeout(timeout);
      if (id === sequence) setLoading(false);
    }
  }

  function showUpdated() {
    if (!lastUpdated) return;
    const time = new Intl.DateTimeFormat('es-UY',{timeZone:TZ,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(lastUpdated);
    $('updated').textContent = 'Actualizado a las '+time+' (UTC−3)';
    $('updated').title = lastUpdated.toLocaleString('es-UY',{timeZone:TZ});
  }

  function render(state, unavailable=false) {
    const totals = zero();
    const byNetwork = Object.fromEntries(networks.map(([k]) => [k,zero()]));
    const byDay = new Map();
    const byDevice = {android:zero(),ios:zero(),desktop:zero(),unknown:zero()};
    const present = new Set();

    for (const row of state.rows) {
      const day = String(row.day).slice(0,10);
      const n = network(row.origin);
      const p = ['android','ios','desktop'].includes(row.platform) ? row.platform : 'unknown';
      present.add(n);
      add(totals,row);
      add(byNetwork[n],row);
      add(byDevice[p],row);
      byDay.set(day,(byDay.get(day)||0)+(Number(row.installs)||0));
    }
    $('total-installs').textContent = unavailable ? '—' : fmt(totals.installs);
    $('total-visits').textContent = unavailable ? '—' : fmt(totals.visits);
    $('total-signups').textContent = unavailable ? '—' : fmt(totals.signups);
    $('empty').hidden = unavailable || state.rows.length > 0;
    $('empty').textContent = state.period === 'all'
      ? 'Todavía no hay datos. Cuando empiecen a entrar visitas, las vas a ver acá.'
      : 'Todavía no hay datos en este período. Probá con otro o volvé más tarde.';

    const days = [...byDay.keys()].sort();
    let end = state.end;
    if (days.length && days[days.length-1] > end) end = days[days.length-1];
    const start = state.from || days[0] || shift(end,-29);
    $('range').textContent = state.period === 'all'
      ? (days.length ? 'Todo · desde el '+shortDate(start,true) : 'Todo el período')
      : 'Últimos '+state.period+' días · '+shortDate(start)+' al '+shortDate(end);

    renderSources(byNetwork,present,unavailable);
    renderDaily(byDay,start,end,unavailable);
    renderDevices(byDevice,totals,unavailable);
  }

  function renderSources(values,present,unavailable) {
    const visible = networks.filter(([k]) => (k !== 'igdm' && k !== 'other') || present.has(k));
    const max = Math.max(1,...visible.map(([k]) => values[k].installs));
    const root = $('sources');
    root.replaceChildren();
    root.style.setProperty('--cols',String(visible.length));
    root.classList.toggle('many',visible.length > 7);
    root.classList.toggle('fit',visible.length <= 7);
    for (const [key,name] of visible) {
      const v = values[key];
      const col = el('div','source');
      col.setAttribute('role','group');
      col.setAttribute('aria-label',name+': '+(unavailable ? 'sin datos disponibles' : plural(v.installs,'instalación','instalaciones')));
      col.title = name+': '+plural(v.installs,'instalación','instalaciones')+' · '+plural(v.visits,'visita','visitas')+' · '+plural(v.signups,'cuenta creada','cuentas creadas');
      const plot = el('div','plot');
      const count = el('span','count',unavailable ? '—' : compact(v.installs));
      const bar = el('div','bar'+(v.installs ? '' : ' zero'));
      bar.style.height = (v.installs ? Math.max(3,v.installs/max*146) : 2)+'px';
      plot.append(count,bar);
      const label = el('div','source-label');
      const nameEl = el('span','source-name');
      if (key === 'igdm') {
        nameEl.textContent = 'IG msjs.';
        nameEl.title = 'Mensajes de Instagram';
      } else nameEl.textContent = name;
      label.append(iconBox(key),nameEl);
      col.append(plot,label);
      root.append(col);
    }
    const notes = [];
    if (present.has('igdm')) notes.push('IG msjs. muestra por separado las instalaciones que vienen de mensajes de Instagram.');
    if (visible.length > 7) notes.push('Deslizá hacia el costado si no ves todas las redes.');
    $('sources-note').textContent = notes.join(' ');
    $('sources-note').hidden = !notes.length;
  }

  function renderDaily(values,start,end,unavailable) {
    const root = $('daily');
    const previousScroll = root.scrollLeft;
    const days = [];
    const length = Math.max(1,diff(start,end)+1);
    for (let i=0;i<length;i++) days.push(shift(start,i));
    const available = Math.max(240,root.clientWidth);
    const width = length > 90 ? Math.max(available, length*9+32) : available;
    const height = 194;
    const max = Math.max(0,...days.map(d => values.get(d)||0));
    const raw = Math.max(1,max)/4;
    const power = Math.pow(10,Math.floor(Math.log10(raw)));
    const fraction = raw/power;
    const step = Math.max(1,(fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 5 ? 5 : 10)*power);
    const top = Math.max(step,Math.ceil(max/step)*step);
    const left = Math.max(25,compact(top).length*7+10);
    const right = 4, upper = 22, bottom = 29;
    const chartW = width-left-right;
    const chartH = height-upper-bottom;
    const slot = chartW/length;
    const barW = Math.max(2,Math.min(36,slot*.66));
    const chart = svg('svg',{viewBox:'0 0 '+width+' '+height,role:'group','aria-label':'Instalaciones por día de todas las redes'});
    if (width > available) chart.style.width = width+'px';
    const defs = svg('defs');
    const gradient = svg('linearGradient',{id:'daily-gradient',x1:0,y1:0,x2:0,y2:1});
    gradient.append(svg('stop',{offset:'0%','stop-color':'#A78BFA'}),svg('stop',{offset:'100%','stop-color':'#7C3AED'}));
    defs.append(gradient);
    chart.append(defs);

    for (let t=0;t<=top;t+=step) {
      const y = upper+chartH-(t/top)*chartH;
      chart.append(svg('line',{x1:left,x2:width-right,y1:y,y2:y,stroke:'#342c49','stroke-width':1,'stroke-dasharray':t ? '3 4' : 'none'}));
      chart.append(svg('text',{x:left-7,y:y+4,'text-anchor':'end',fill:'#a39db5','font-size':10},compact(t)));
    }

    const tickCount = Math.min(length,Math.max(2,Math.floor(chartW/65)));
    const ticks = new Set();
    for (let i=0;i<tickCount;i++) ticks.add(tickCount === 1 ? 0 : Math.round(i*(length-1)/(tickCount-1)));
    const crossYear = start.slice(0,4) !== end.slice(0,4);
    const detail = $('daily-detail');
    detail.textContent = 'Tocá una columna para ver el detalle del día.';

    days.forEach((day,i) => {
      const value = values.get(day)||0;
      const x = left+i*slot;
      const h = value/top*chartH;
      const g = svg('g',{class:'day-group','data-day':day,role:'img',tabindex:0});
      const label = longDate(day)+': '+(unavailable ? 'sin datos disponibles' : plural(value,'instalación','instalaciones'));
      g.setAttribute('aria-label',label);
      g.append(svg('title',{},label));
      g.append(svg('rect',{class:'day-hit',x,y:upper-15,width:slot,height:chartH+15}));
      g.append(svg('rect',{class:'day-bar',x:x+(slot-barW)/2,y:upper+chartH-(value ? Math.max(2,h):1),width:barW,height:value ? Math.max(2,h):1,rx:Math.min(3,barW/2),fill:value?'url(#daily-gradient)':'#3c3354'}));
      if (length <= 7 && !unavailable) {
        g.append(svg('text',{x:x+slot/2,y:upper+chartH-h-6,'text-anchor':'middle',fill:'#F5F6FA','font-size':11,'font-weight':600,'pointer-events':'none'},compact(value)));
      }
      const select = () => {
        selectedDay = day;
        chart.querySelectorAll('.selected').forEach(n => n.classList.remove('selected'));
        g.classList.add('selected');
        detail.textContent = label;
      };
      g.addEventListener('click',select);
      g.addEventListener('focus',select);
      g.addEventListener('keydown',e => {if(e.key==='Enter'||e.key===' '){e.preventDefault();select();}});
      if (selectedDay === day) {
        g.classList.add('selected');
        detail.textContent = label;
      }
      chart.append(g);
      if (ticks.has(i)) {
        const anchor = length > 1 && i === 0 ? 'start' : length > 1 && i === length-1 ? 'end' : 'middle';
        const tx = anchor === 'start' ? x : anchor === 'end' ? width-right : x+slot/2;
        chart.append(svg('text',{x:tx,y:height-7,'text-anchor':anchor,fill:'#a39db5','font-size':10},shortDate(day,crossYear)));
      }
    });
    root.replaceChildren(chart);
    if (width > available) root.scrollLeft = previousScroll || root.scrollWidth;
  }

  function renderDevices(values,totals,unavailable) {
    const root = $('devices');
    root.replaceChildren();
    const list = [['android','Android'],['ios','iPhone'],['desktop','Computadora']];
    const u = values.unknown;
    if (u.visits || u.installs || u.signups) list.push(['unknown','Desconocido']);
    for (const [key,name] of list) {
      const v = values[key];
      const pct = totals.installs ? Math.round(v.installs/totals.installs*100) : 0;
      const row = el('div','device');
      const main = el('div','device-main');
      const top = el('div','device-top');
      const value = el('span','device-value',unavailable ? '—' : fmt(v.installs));
      value.append(el('small','', (v.installs===1?'instalación':'instalaciones')+' · '+pct+'%'));
      top.append(el('span','device-name',name),value);
      const track = el('div','track');
      const fill = el('div','fill');
      fill.style.width = (totals.installs ? v.installs/totals.installs*100 : 0)+'%';
      track.append(fill);
      main.append(top,track);
      const details = el('div','device-detail',unavailable ? '—' : plural(v.visits,'visita','visitas')+' · '+plural(v.signups,'cuenta creada','cuentas creadas'));
      const icon = iconBox(key);
      row.append(icon,main,details);
      root.append(row);
    }
  }

  document.querySelectorAll('[data-period]').forEach(button => {
    button.addEventListener('click',() => {
      if (period === button.dataset.period) return;
      period = button.dataset.period;
      document.querySelectorAll('[data-period]').forEach(b => b.setAttribute('aria-pressed',String(b===button)));
      load();
    });
  });
  $('refresh').addEventListener('click',load);
  window.addEventListener('online',load);
  document.addEventListener('visibilitychange',() => {
    if (document.visibilityState === 'visible' && (!lastUpdated || Date.now()-lastUpdated.getTime()>60000) && !$('refresh').disabled) load();
  });
  let lastWidth = window.innerWidth;
  window.addEventListener('resize',() => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      if (data && data.period === period) render(data);
    },150);
  });

  const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (standalone) $('install-help').hidden = true;
  if (/iPhone|iPad|iPod/.test(navigator.userAgent)) {
    $('install-text').textContent = 'Para instalarlo en tu iPhone, abrí esta página en Safari, tocá Compartir y elegí Agregar a inicio.';
  }
  let installEvent = null;
  window.addEventListener('beforeinstallprompt',e => {
    e.preventDefault();
    installEvent = e;
    $('install').hidden = false;
  });
  $('install').addEventListener('click',async () => {
    if (!installEvent) return;
    const event = installEvent;
    installEvent = null;
    $('install').hidden = true;
    await event.prompt();
  });
  window.addEventListener('appinstalled',() => {$('install-help').hidden = true;});

  if ('serviceWorker' in navigator) {
    window.addEventListener('load',() => {
      navigator.serviceWorker.register('./sw.js',{scope:'/panel/'}).catch(() => {});
    });
  }
  load();
})();
