(() => {
  const list=[
    ['Research Sponsors','科研经费赞助','Forschungsförderung','研究資金の支援'],
    ['Compute Partners','GPU 与算力支持','Rechenkapazität','GPU・計算資源の提供'],
    ['Technology Supporters','技术支持','Technische Unterstützung','技術支援'],
    ['Academic Collaborators','学术合作','Wissenschaftliche Kooperationen','学術連携']
  ];
  const details=[
    ['Research grants and direct funding for experiments.','用于研究项目和实验的经费支持。','Zuschüsse und direkte Finanzierung von Experimenten.','研究費や実験に対する資金援助。'],
    ['GPU time, computing clusters and storage for experiments.','实验所需的 GPU 机时、计算集群和存储资源。','GPU-Zeit, Rechencluster und Speicher für Experimente.','実験用の GPU、計算基盤、ストレージ。'],
    ['Access to APIs, models and developer tools.','API、模型与开发工具支持。','Zugang zu APIs, Modellen und Entwicklungswerkzeugen.','API、モデル、開発ツールの提供。'],
    ['Joint studies, independent replication and academic exchange.','与高校和研究团队共同设计实验、独立复现与交流。','Gemeinsame Studien, unabhängige Replikation und Austausch.','大学や研究機関との共同研究、追試、学術交流。']
  ];
  const icons=[
    'M5 14 24 5l19 9-19 9zM10 22v14m9-10v10m10-10v10m9-14v14M5 41h38',
    'M10 10h28v28H10zM17 17h14v14H17zM17 4v6m7-6v6m7-6v6M17 38v6m7-6v6m7-6v6M4 17h6m-6 7h6m-6 7h6m28-14h6m-6 7h6m-6 7h6',
    'm14 13-11 11 11 11m20-22 11 11-11 11M29 7 19 41',
    'M24 14Q14 6 4 10v26q10-4 20 4 10-8 20-4V10Q34 6 24 14v26M11 18l6 2m14 0 6-2'
  ];
  const support=document.querySelector('#support-content');
  const places=document.querySelector('#explore-places');
  function refresh(){
    const lang=document.documentElement.lang.split('-')[0];
    const {t,copy,link,directory,menu}=labSpace(lang);
    const intro=t('Research support & infrastructure','科研支持与基础设施','Forschungsförderung & Infrastruktur','研究支援と基盤');
    const title=t('Supporters & Partners','支持者与合作伙伴','Förderer und Partner','支援者とパートナー');
    const policy=t('We list an organization here only after receiving support and permission to acknowledge it publicly.',
      '仅在实际获得支持并征得公开许可后，我们才会在这里列出机构名称。','Wir nennen Organisationen erst nach erhaltener Unterstützung und mit ihrer Zustimmung.','実際に支援を受け、公表の許可を得た団体のみ掲載します。');
    const icon=i=>'<svg viewBox="0 0 48 48" width="42" height="42" stroke="currentColor" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[i]+'"/></svg>';
    support.innerHTML='<div class="eyebrow">'+intro+'</div><h2>'+title+'</h2><p>'+policy+'</p><div class="support-types">'+list.map((names,i)=>
      '<details><summary>'+icon(i)+'<span>'+t(...names)+'</span><b aria-hidden="true">+</b></summary><p>'+t(...details[i])+'</p><a class="link" href="#contact">'+copy.reach+' ↗</a></details>').join('')+'</div>';
    for(const partner of window.publicPartners||[]){
      if(partner.received!==true||partner.publicationApproved!==true||!partner.name||
        !/^assets\/[\w.-]+\.(svg|png|webp)$/.test(partner.logo)||!partner.support?.[lang]||
        !Number.isInteger(partner.category)||!list[partner.category])continue;
      const group=support.querySelectorAll('details')[partner.category];
      const button=document.createElement('button'),img=new Image();
      button.type='button';button.className='partner-mark';
      img.src=partner.logo;img.alt=partner.name;button.append(img);
      const detail=document.createElement('p');
      detail.textContent=partner.support[lang];detail.hidden=true;
      button.setAttribute('aria-expanded','false');
      button.onclick=()=>{detail.hidden=!detail.hidden;button.setAttribute('aria-expanded',String(!detail.hidden))};
      group.open=true;group.append(button,detail);
    }
    places.innerHTML='<h2>'+directory+'</h2><div class="space-list">'+menu+'</div>';
    const ids=['xiao','zhizhi','fish'];
    document.querySelectorAll('.people article h3').forEach((h,i)=>{
      const a=document.createElement('a');a.className='member-link';a.href=link(ids[i]);
      a.textContent=h.textContent;h.replaceChildren(a);
    });
    document.querySelector('#recent').href=link('wsdm2027');
    document.querySelector('.funding-trigger').setAttribute('aria-label','Dream Home Labs');
    const guest=document.querySelector('#resident');
    guest.title=t('A note from a resident','听听居民的悄悄话','Eine Nachricht aus dem Haus','住人のひとこと');
    guest.setAttribute('aria-label',guest.title);
    const nav=document.querySelector('#space-nav');
    nav.textContent=t('Explore','逛逛','Entdecken','探索');
    document.querySelector('#origin').content.querySelector('#little-boy').textContent=t("This was once a little boy's dream.",'这里曾经是一个小男孩的梦想。','Das war einmal der Traum eines kleinen Jungen.','ここは、かつて一人の少年が夢見た場所です。');
  }
  window.addEventListener('labSettings',refresh);
  refresh();
})();
