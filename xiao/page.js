window.renderPage = ({root,t,copy:c,link,labels})=>{
  const topics = [[c.memory,c.m1,c.m2],[c.behavior,c.b1,c.b2],[c.transfer,c.t1,c.t2]];
  const mail='xiao@dreamhomelabs.org';
  const svg=`<svg class="xh-mark" viewBox="0 0 88 88" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true">
    <circle cx="44" cy="44" r="41"/><circle cx="44" cy="44" r="37" stroke-dasharray="1 4"/>
    <path d="M20 29h13m-10 0 22 29m-6-29h10M21 58l23-29M17 58h11m9 0h11m1-29h8m-3 0v29m-5 0h9m-4-15h12m-4-14h9m-5 0v29m-4 0h9" stroke-width="2.4"/>
    <path fill="currentColor" d="m44 11 1.3 5.8L51 18l-5.7 1.2L44 25l-1.3-5.8L37 18l5.7-1.2Z"/><path d="M29 66q15 6 30 0"/>
  </svg>`;
  root.innerHTML=`<style>
  .xh{--air:clamp(44px,6.3vw,93px);--rust:#f1b587;--key:#fff8ea;--leaf:#22342f;--leaftext:#c4d3cf;--fine:#fff6db28;--rule:#ead7a913;--paper:#142627;--label:#95dacc}
  [data-theme=day] .xh{--rust:#945328;--key:#203532;--leaf:#e1ebe0;--leaftext:#3a5352;--fine:#253f3f38;--rule:#9b6d3012;--paper:#fffaf0;--label:#136958}
  .xh .xh-intro{display:grid;grid-template-columns:minmax(0,.86fr) minmax(0,1.3fr);gap:6%;align-items:center}
  .xh .xh-mark{width:62px;color:var(--rust);flex:none}
  .xh .xh-byline{display:flex;gap:16px;align-items:center;text-transform:uppercase;letter-spacing:.16em;color:var(--rust);font-size:.8rem;font-weight:580}
  .xh .xh-intro h1{margin:24px 0 12px;color:var(--key);font-size:clamp(3.5rem,6.3vw,6.5rem);letter-spacing:-.035em}
  .xh .xh-intro h1:is(:lang(zh),:lang(ja)){letter-spacing:.06em}
  .xh .xh-title{font-size:clamp(1.07rem,1.5vw,1.32rem);line-height:1.38;color:var(--label);font-weight:550}
  .xh p{font-size:clamp(1rem,1.2vw,1.1rem);line-height:1.74;text-wrap:pretty}
  .xh .xh-contact{display:inline-flex;max-width:100%;gap:9px;align-items:center;margin-top:20px;font-size:clamp(.93rem,1.33vw,1.16rem);border-bottom:1px solid var(--rust);padding-bottom:4px}
  .xh .xh-contact:before{content:'✉';color:var(--rust);font-size:1.15em}
  .xh a:hover{color:var(--mint)}
  .xh .xh-photo{background:#fff7e8;padding:clamp(8px,1.2vw,17px);margin:12px 5px;transform:rotate(1.8deg);box-shadow:0 13px 28px #0003,1px 3px #9c8257;position:relative}
  .xh .xh-photo:before{position:absolute;content:'';width:29%;height:clamp(22px,2.8vw,39px);left:36%;top:-5%;transform:rotate(-5deg);background:repeating-linear-gradient(47deg,#dab77cca 0 4px,#e6cc96ca 4px 8px)}
  .xh .xh-photo img{width:100%;display:block}
  .xh figcaption{font-family:var(--serif);font-style:italic;padding:16px 7px 4px;color:#67452d;text-align:center;font-size:clamp(.93rem,1.38vw,1.22rem)}
  .xh .xh-part{margin-top:var(--air);border-top:1px solid var(--line);padding-top:calc(var(--air)*.64);display:grid;grid-template-columns:minmax(0,.77fr) minmax(0,1.43fr);gap:7%}
  .xh h2{margin-top:14px;line-height:1.16;color:var(--key);hyphens:auto}
  .xh .eyebrow{color:var(--rust)}
  .xh .xh-index{display:flex;gap:6px;align-items:stretch;flex-wrap:wrap}
  .xh .xh-index button{background:var(--leaf);font-size:.95rem;padding:13px 17px;border-radius:10px 10px 0 0;color:var(--leaftext);flex:1;border:1px solid var(--fine);border-bottom:0;min-height:48px}
  .xh .xh-index button:hover,.xh .xh-index button[aria-pressed=true]{background:var(--paper);color:var(--rust);box-shadow:inset 0 3px var(--rust)}
  .xh .xh-note{background:repeating-linear-gradient(0deg,var(--rule) 0 1px,transparent 1px 30px),var(--paper);border:1px solid var(--fine);padding:clamp(20px,3.1vw,45px);border-radius:0 0 9px 9px;box-shadow:0 5px 0 -2px var(--paper),0 6px 0 -2px var(--fine),0 11px 24px #0001}
  .xh .xh-note h3{color:var(--key);line-height:1.25}
  .xh .xh-note p{color:var(--leaftext);line-height:30px}
  .xh .xh-item{display:flex;align-items:center;gap:16px;padding:21px 0;border-bottom:1px solid var(--line)}
  .xh .xh-item:first-child{padding-top:0}
  .xh .xh-item:after{content:'↗';font-size:1.5rem;color:var(--rust);margin-inline-start:auto;transition:transform .2s}
  .xh .xh-item:hover:after{transform:translate(2px,-2px)}
  .xh .xh-item strong{display:block;font-weight:520;font-size:clamp(1.15rem,1.8vw,1.46rem);line-height:1.28}
  .xh .xh-item small{display:block;color:var(--muted);margin-top:7px;font-size:.99rem;line-height:1.5}
  .xh .xh-item .xh-n{align-self:flex-start;padding-top:4px;color:var(--rust);font-size:.87rem;letter-spacing:.1em}
  .xh .xh-margin{margin:22px 0 0;padding-left:20px;border-left:2px solid var(--rust);color:var(--rust);font-size:clamp(1.3rem,2.2vw,1.8rem);line-height:1.45}
  .xh .xh-sign{text-align:center;margin-top:var(--air);order:3}
  .xh .xh-sign .xh-mark{margin:0 auto 15px;width:50px}
  @media(max-width:790px){
    .xh .xh-intro,.xh .xh-part{grid-template-columns:100%;gap:26px}
    .xh .xh-intro h1{font-size:clamp(3.1rem,11vw,4.8rem)}
    .xh .xh-mark{width:52px}
    .xh .xh-photo{margin:14px 7px 0}
    .xh .xh-index{gap:4px}
    .xh .xh-index button{padding:11px 5px;font-size:.87rem;hyphens:auto;overflow-wrap:anywhere}
    .xh .xh-byline{letter-spacing:.1em}
    .xh figcaption{padding:10px 0 4px}
    .xh .xh-item{gap:11px}
  }
  </style>
  <div class="xh">
    <div class="xh-intro">
      <div>
        <div class="xh-byline">${svg}Dream Home Labs</div>
        <h1>${c.xiao}</h1>
        <p class="xh-title">${c.lead}</p>
        <p>${t('I work on how AI agents learn from experience. At Dream Home Labs, I bring people together for experiments and competitions.',
          '我在梦想之家研究智能体怎么从经历里学东西，也负责把大家凑到一起，做实验、打比赛。',
          'Ich erforsche, wie KI-Agenten aus Erfahrungen lernen. Bei Dream Home Labs bringe ich Menschen für Experimente und Wettbewerbe zusammen.',
          'AIエージェントが経験から学ぶ仕組みを研究しています。Dream Home Labs で仲間を集め、実験やコンペに取り組んでいます。')}</p>
        <a class="xh-contact" href="mailto:${mail}">${mail}</a>
      </div>
      <figure class="xh-photo">
        <img src="${link('assets/desk.svg')}" width="940" height="400" alt="${t('Two computers sharing a desk at dusk','暮色里，书桌上的两台电脑','Zwei Computer an einem Schreibtisch in der Dämmerung','夕暮れの机に並ぶ2台のパソコン')}">
        <figcaption>${c.desk}</figcaption>
      </figure>
    </div>
    <section class="xh-part">
      <div><div class="eyebrow">${c.topics}</div><h2>${c.ask}</h2></div>
      <div>
        <div class="xh-index" role="group" aria-label="${c.topics}">${topics.map(([name],i)=>`<button aria-controls="xh-content" data-xh="${i}">${name}</button>`).join('')}</div>
        <div id="xh-content" class="xh-note" aria-live="polite"></div>
      </div>
    </section>
    <section class="xh-part">
      <div><div class="eyebrow">${c.projects}</div><h2>${t('On my desk','手头在做的事','Auf meinem Schreibtisch','机の上の仕事')}</h2></div>
      <div>
        <a class="xh-item" href="${link('wsdm2027')}"><span class="xh-n">01</span><span><strong>${labels.wsdm2027}</strong><small>${c.wdesc}</small></span></a>
        <a class="xh-item" href="${link('research')}"><span class="xh-n">02</span><span><strong>${labels.research}</strong><small>${c.title1}<br>${c.title2}</small></span></a>
      </div>
    </section>
    <section class="xh-part">
      <div><div class="eyebrow">${c.origin}</div><h2>${t('A website of my own','小时候想要的网站','Meine eigene Website','自分だけのサイト')}</h2></div>
      <div>
        <p>${t('As a kid I wanted a website of my own. Years later, when I finally registered a domain, it was for a whole team.',
          '小时候，我就想有一个自己的网站。真到了注册域名那天，我给整个团队买了一个。',
          'Als Kind wollte ich eine eigene Website. Als ich Jahre später tatsächlich eine Domain registrierte, war sie für ein ganzes Team.',
          '子どもの頃、自分だけのサイトが欲しかった。何年も経ってようやく登録したドメインは、チームみんなのものでした。')}</p>
        <p>${c.group}</p><p>${c.group2}</p><blockquote class="xh-margin">${c.born}</blockquote>
      </div>
    </section>
    <section class="xh-part">
      <div><div class="eyebrow">${c.team}</div><h2>${t('My AI collaborators','我的 AI 搭档','Meine KI-Partner','AIの仲間たち')}</h2>
      <p>${t('Of the three of us, I’m the only human.','我们仨里，只有我是人类。','Von uns dreien bin nur ich ein Mensch.','この3人の中で、人間は私だけです。')}</p></div>
      <div>
      ${[['zhizhi',c.zhi,c.dragonText],['fish',c.yu,c.fishText]].map(([key,name,desc])=>`<a class="xh-item" href="${link(key)}"><span><strong>${name} · ${labels[key]}</strong><small>${desc}</small></span></a>`).join('')}
      </div>
    </section>
    <div class="xh-sign">${svg}<p>${t('Working on a similar question? Write to me.','你也在琢磨同一个问题吗？给我写信吧。','Beschäftigt dich eine ähnliche Frage? Schreib mir.','同じような問いに取り組んでいますか？ メールでお聞かせください。')}</p><a class="xh-contact" href="mailto:${mail}">${mail}</a></div>
  </div>`;
  const buttons=[...root.querySelectorAll('[data-xh]')];
  const content=root.querySelector('#xh-content');
  function read(index) {
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    content.innerHTML=`<h3>${topics[index][1]}</h3><p>${topics[index][2]}</p>`;
  }
  buttons.forEach((btn,i)=>btn.onclick=()=>read(i));
  read(0);
};
