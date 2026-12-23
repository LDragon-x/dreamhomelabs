window.renderPage=({root,t,copy:c,link,labels})=>{
  const topics=['memory','behavior','transfer'];
  const note=i=>`<article class="stack panel" id="note-${i}">
      <div class="eyebrow">${c.note} · 0${i}</div>
      <h2>${c['title'+i]}</h2>
      ${['','b','c'].map(k=>'<p>'+c['article'+i+k]+'</p>').join('')}
    </article>`;
  root.innerHTML=`
    <div class="eyebrow">Dream Home Labs · ${c.research}</div>
    <h1>${labels.research}</h1><p class="lede">${c.none}</p>
    <section class="grid">${note(1)}${note(2)}</section>
    <section class="stack">
      <h2>${c.projects}</h2>
      <div class="panel stack">
        <div class="row"><h3>WSDM Cup 2027</h3><span style="color:var(--accent)">${c.active}</span></div>
        <p>${c.wdesc}</p>
        <div class="row"><a class="primary" href="${link('wsdm2027')}">${t('Experiment plan','查看实验设计','Versuchsplan','実験計画')} ↗</a>
        <a class="secondary" href="${link('bench')}">${labels.bench}</a></div>
      </div>
      <div class="grid">${[['library','ldesc','chat'],['assistant','pdesc','life']].map(([k,d,id])=>`<div class="stack panel"><h3>${c[k]}</h3><p>${c[d]}</p><a class="link" href="${link(id)}">${labels[id]} ↗</a></div>`).join('')}</div>
    </section>
    <section class="stack"><h2>${c.topics}</h2>
      ${topics.map((k,i)=>`<details class="panel"><summary class="row"><img src="${link('assets/'+k+'.svg')}" width="106" height="64" alt=""><h3>${c[k]} ＋</h3></summary><p>${c[['m2','b2','t2'][i]]}</p></details>`).join('')}
      <a class="link" href="${link('api')}">${labels.api} ↗</a>
    </section>`;
};
