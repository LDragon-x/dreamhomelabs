(() => {
  'use strict';
  const host = document.getElementById('lab-visits');
  if (!host || host.querySelector('.lv-panel')) return;

  const text = {
    en: {
      title:'Lab visits', refresh:'Refresh', loading:'Reading visit counts…',
      empty:'No visits have been recorded yet.', error:'Visit counts are unavailable. Please try again.',
      stale:'Refresh failed. The previous figures are still shown.', since:'Since',
      kinds:['Likely human','AI requests','Other bots','Unclassified'],
      recent:'Recent AI product names in requests', none:'No AI product names recorded yet.',
      partial:'Partial coverage. Counts include pages that run the counting script and requests for the separate API documentation. Readers that only fetch static pages may be missed.',
      edge:'Counts include requests for pages and selected public documents at the site’s entry point.',
      note:'Each request can count, including reloads by the same person. Categories are estimates and product names are self-reported. Neither proves identity.'
    },
    zh: {
      title:'实验室来访', refresh:'刷新', loading:'正在读取来访次数…',
      empty:'还没有记录到来访。', error:'暂时读不到来访数据，请稍后重试。',
      stale:'刷新失败，仍显示上一次的数据。', since:'统计始于',
      kinds:['疑似真人','AI 请求','其他爬虫','无法判断'],
      recent:'近期请求中自报的 AI 产品', none:'还没有记录到自报的 AI 产品名。',
      partial:'目前只覆盖运行了计数脚本的页面访问，以及对独立接口说明的请求。只读取静态网页的访问可能会漏记。',
      edge:'在网站入口统计页面和部分公开文档的请求。',
      note:'按请求次数统计，同一人刷新页面可能重复计数。分类是估算，产品名由来访方自报，均不能证明身份。'
    },
    de: {
      title:'Besuche im Labor', refresh:'Aktualisieren', loading:'Besuchszahlen werden geladen…',
      empty:'Noch keine Besuche erfasst.', error:'Zahlen nicht verfügbar. Bitte erneut versuchen.',
      stale:'Aktualisierung fehlgeschlagen. Angezeigt werden die bisherigen Zahlen.', since:'Seit',
      kinds:['Vermutlich menschlich','KI-Anfragen','Andere Bots','Unklar'],
      recent:'Zuletzt gemeldete KI-Produkte', none:'Noch keine KI-Produktnamen erfasst.',
      partial:'Die Statistik erfasst Seitenaufrufe mit ausgeführtem Zählskript und Anfragen an die separate API-Dokumentation. Reine Abrufe statischer Seiten können fehlen.',
      edge:'Am Eingang der Website werden Anfragen nach Seiten und ausgewählten öffentlichen Dokumenten erfasst.',
      note:'Gezählt werden Anfragen. Wer die Seite neu lädt, kann mehrfach zählen. Die Zuordnung ist eine Schätzung. Die Produktnamen stammen aus den Anfragen selbst und belegen keine Identität.'
    },
    ja: {
      title:'ラボへの訪問', refresh:'更新', loading:'訪問数を読み込んでいます…',
      empty:'まだ訪問の記録はありません。', error:'訪問数を読み込めません。もう一度お試しください。',
      stale:'更新できなかったため、前回の数値を表示しています。', since:'集計開始日',
      kinds:['人による訪問の推定','AI のリクエスト','その他のボット','判別不能'],
      recent:'直近のリクエストに記載された AI 製品名', none:'AI 製品名の記録はまだありません。',
      partial:'集計対象は計測スクリプトが動作したページと、独立した API 説明へのリクエストです。静的ページの読み取りだけでは記録されない場合があります。',
      edge:'サイトの入口でページと一部の公開資料へのリクエストを集計します。',
      note:'人数ではなくリクエスト数です。再読み込みで複数回数えることがあります。分類は推定で、製品名は自己申告です。どちらも本人確認には使えません。'
    }
  };
  const keys = ['human','ai','bot','unknown'];
  const validCount = n => Number.isSafeInteger(n) && n >= 0;
  const validDate = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s)
    && Number.isFinite(Date.parse(s)) && new Date(s).toISOString().slice(0,10) === s;
  function read(data) {
    const {since, counts, recentAI, coverage} = data;
    if (!(since === null || validDate(since)) || !['edge','partial'].includes(coverage)
        || !keys.every(key => validCount(counts?.[key])) || !Array.isArray(recentAI)) {
      throw new Error('Invalid statistics');
    }
    const total = keys.reduce((n,key) => n + counts[key], 0);
    if (!validCount(total)) throw new Error('Invalid total');
    const latest = recentAI.filter(item => validDate(item?.day) && validCount(item.hits) && item.hits > 0
      && typeof item.family === 'string' && /^[a-z][a-z0-9.-]{0,47}$/i.test(item.family))
      .sort((a,b) => b.day.localeCompare(a.day) || b.hits - a.hits).slice(0,6);
    return {since,counts,total,latest,coverage};
  }
  const el = (tag, cls, label) => {
    const node = document.createElement(tag);
    node.className = 'lv-' + cls;
    if (label !== undefined) node.textContent = label;
    return node;
  };
  const panel = el('details','panel'), summary = el('summary','head');
  const icon = el('span','icon');
  icon.setAttribute('aria-hidden','true');
  icon.innerHTML = '<svg viewBox="0 0 26 26" fill="none" width="24" height="24" stroke="currentColor" stroke-width="1.45" stroke-linecap="round"><path d="M3 21h20M5 16v-4M10 16V5M15 16V9M20 16V3"/></svg>';
  const title = el('span','title'), total = el('span','total');
  summary.append(icon,title,total);
  const content = el('div','body'), top = el('div','top');
  const state = el('div','state'), refresh = el('button','refresh');
  refresh.type='button';
  state.setAttribute('role','status');
  top.append(state,refresh);
  const grid = el('dl','grid'), recent = el('div','recent');
  const caption = el('div','caption'), entries = el('ul','entries'), description = el('p','description');
  recent.append(caption,entries);
  content.append(top,grid,recent,description);
  panel.append(summary,content);
  host.append(panel);

  let loading = false, failed = false, stats = null, attempted = false;
  function render() {
    const code = document.documentElement.lang.toLowerCase().split('-')[0];
    const lang = Object.hasOwn(text,code) ? code : 'en';
    const tr = text[lang];
    const fmt = new Intl.NumberFormat(lang);
    const date = new Intl.DateTimeFormat(lang,{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'});
    title.textContent = tr.title;
    refresh.textContent = tr.refresh;
    refresh.disabled = loading;
    state.textContent = loading ? tr.loading : failed ? (stats ? tr.stale : tr.error) :
      !stats ? '' : !stats.total ? tr.empty : stats.since ? tr.since+' '+date.format(new Date(stats.since)) : '';
    const hasData = Boolean(stats?.total);
    total.hidden = grid.hidden = recent.hidden = !hasData;
    description.hidden = !stats;
    if (!stats) return;
    description.textContent = tr[stats.coverage] + ' ' + tr.note;
    if (!hasData) return;
    total.textContent = fmt.format(stats.total);
    grid.replaceChildren(...keys.map((key,i) => {
      const cell = el('div','count');
      cell.append(el('dt','label',tr.kinds[i]),el('dd','value',fmt.format(stats.counts[key])));
      return cell;
    }));
    caption.textContent = stats.latest.length ? tr.recent : tr.none;
    entries.replaceChildren(...stats.latest.map(({family,day,hits}) => {
      const row = el('li','item');
      const time = el('time','date',date.format(new Date(day)));
      time.dateTime = day;
      row.append(el('bdi','product',family),time,el('span','hits','× '+fmt.format(hits)));
      return row;
    }));
  }
  async function load() {
    if (loading) return;
    loading = attempted = true;
    failed = false;
    render();
    const abort = new AbortController();
    const timeout = setTimeout(() => abort.abort(),10000);
    try {
      const endpoint = new URL(host.dataset.endpoint);
      if (endpoint.protocol !== 'https:' && !(endpoint.protocol === 'http:' &&
          ['localhost','127.0.0.1','[::1]'].includes(endpoint.hostname))) throw new Error('Invalid endpoint');
      const response = await fetch(endpoint.origin+'/v1/stats',{
        method:'GET', credentials:'omit', referrerPolicy:'no-referrer', cache:'no-store',
        redirect:'error', signal:abort.signal
      });
      if (!response.ok) throw new Error('Unavailable');
      stats = read(await response.json());
    } catch {
      failed = true;
    } finally {
      clearTimeout(timeout);
      loading = false;
      render();
    }
  }
  panel.addEventListener('toggle',() => { if (panel.open && !attempted) load(); });
  function revealStats() {
    if (location.hash !== '#lab-visits') return;
    panel.open = true;
    host.scrollIntoView({block:'center',behavior:'instant'});
  }
  window.addEventListener('hashchange', revealStats);
  revealStats();
  refresh.addEventListener('click', load);
  window.addEventListener('labSettings',render);
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  render();
})();
