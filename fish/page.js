'use strict';
window.renderPage = ({root, t, link, copy}) => {
  const repeat = (n, draw) => Array.from({length:n}, (_,i)=>draw(i)).join('');
  const notes = [
    copy.lineFish,
    t('Move the cheapest item to the back. Does the agent still find it?', '把最便宜的那件挪到最后，智能体还找得到吗？', 'Stell den günstigsten Artikel ganz nach hinten. Findet ihn der Agent noch?', '最安の商品を一番後ろに移しても、エージェントは見つけられるかな？'),
    t('If a hint helps, try it one step later. Does the timing matter?', '提醒有用？晚一步再给试试，看看时机有多重要。', 'Der Hinweis hilft? Gib ihn einen Schritt später. Wie wichtig ist der Zeitpunkt?', 'ヒントが効いたら、一手遅らせてみよう。タイミングは大切かな？'),
    t('Two agents picked the same shell. Did they use the same rule?', '两位顾客选中了同一枚贝壳。它们的挑法也一样吗？', 'Zwei Käufer wählen dieselbe Muschel. Gelten für beide dieselben Regeln?', '同じ貝殻を選んでも、選び方は同じかな？'),
    t('Keep the task. Change just one detail. What would make your prediction fail?', '任务不变，只改一个细节。改哪里能让你的预测落空？', 'Gleiche Aufgabe, ein Detail anders. Was würde deine Vorhersage widerlegen?', '課題はそのままに、細部を一つ変えよう。どこを変えたら予想が外れるかな？')
  ];
  const visit = t('Tap Xiaoyu for another question','点点小鱼，换个问题','Für die nächste Frage auf Xiaoyu tippen','小魚をタップして次の問いへ');
  const coins = t('shell coins','枚贝币','Muschelmünzen','枚');
  const stores = [t('Reef','珊瑚礁','Riff','サンゴ礁'),t('Bay','月湾','Bucht','月の湾'),t('Cape','海角','Kap','岬'),t('Dune','沙丘','Düne','砂丘')];
  const prices = [3,5,7,9];
  const shell = `<svg viewBox="0 0 90 66" aria-hidden="true">
    <path d="M42 58Q13 50 7 34Q4 24 15 23Q12 9 27 13Q32 2 43 9Q56 1 62 14Q78 10 76 24Q89 27 80 39Q70 51 51 58L56 63H34L38 57Z" fill="currentColor" fill-opacity=".22" stroke="currentColor" stroke-width="2"/>
    <path d="M15 23Q27 46 43 57M27 13Q33 42 44 57M43 9L45 57M62 14Q57 40 46 57M76 24Q65 43 47 57M33 55Q46 51 57 55" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"/>
  </svg>`;
  // All of the reef, fish and schools are drawn with local vector paths.
  function kelp(x,y,scale,flip){
    return `<g transform="translate(${x} ${y}) scale(${scale*flip} ${scale})">${repeat(7,i=>{
      const height=0.7+.29*Math.sin(i*1.5);
      return `<g transform="rotate(${(i-3)*15}) scale(1 ${height})">
        <path d="M0 6C-22 -24 17 -57 -6 -92Q-24 -125 5 -159C-6 -110 28 -82 15 -47Q5 -16 6 0Z" fill="${['#174f5b','#148279','#267c74','#2a9b84'][i%4]}"/>
        <path d="M2 0Q9 -51 7 -71T1 -133" fill="none" stroke="#83dcb2" opacity=".37" stroke-width="1.6"/>
      </g>`;
    })}</g>`;
  }
  const reef = `<svg viewBox="0 0 740 420" aria-hidden="true" class="reef-art">
    <defs>
      <linearGradient id="xy-sea" x2="0" y2="1">
        <stop stop-color="#187475"/><stop offset=".46" stop-color="#0b3a4e"/><stop offset="1" stop-color="#041e2e"/>
      </linearGradient>
      <radialGradient id="xy-light"><stop stop-color="#a2fff0" stop-opacity=".67"/><stop offset="1" stop-color="#42bdb9" stop-opacity="0"/></radialGradient>
      <linearGradient id="xy-gold" x2=".18" y2="1">
        <stop stop-color="#fff4be"/><stop offset=".26" stop-color="#ffcd73"/><stop offset=".73" stop-color="#f68a45"/><stop offset="1" stop-color="#ad4d38"/>
      </linearGradient>
      <linearGradient id="xy-belly" x2="0" y2="1">
        <stop stop-color="#fff9dc"/><stop offset="1" stop-color="#ffcc8e"/>
      </linearGradient>
      <linearGradient id="xy-fin" x2="1" y2=".25">
        <stop stop-color="#cb633e"/><stop offset=".68" stop-color="#ffa254"/><stop offset="1" stop-color="#ffe7a4"/>
      </linearGradient>
      <path id="xy-backfish" d="M0 0Q13 -10 30 -1L40 -7L38 1L42 8L30 2Q13 12 0 0"/>
    </defs>
    <path fill="url(#xy-sea)" d="M0 0H740V420H0Z"/>
    <ellipse cx="245" cy="-15" rx="530" ry="336" fill="url(#xy-light)"/>
    <path d="M102 0L23 297L154 0M210 0L110 420L258 0M261 0L223 240L299 0M414 0L275 397L480 0M573 0L536 214L607 0" fill="#a4fff0" opacity=".075"/>
    ${repeat(19,i=>`<path d="M${i*41-30} ${i%4*5}q25 7 76 -1" fill="none" stroke="#cef8df" opacity=".22" stroke-width="${1+i%3}"/>`)}
    ${repeat(99,i=>`<circle cx="${(i*197+23)%740}" cy="${(i*i*19+i*13)%402}" r="${(i%5+2)/4}" fill="${i%7?'#acfbef':'#ffeba8'}" opacity="${(i%5+1)/9}"/>`)}
    <g opacity=".32" fill="#9ef2de">${repeat(10,i=>`<use href="#xy-backfish" transform="translate(${481+i*24} ${77+Math.round(25*Math.sin(i*.78))+(i%2)*26}) scale(${.42+i%4*.15})"/>`)}</g>
    <path d="M0 169Q48 175 79 235T191 293T326 345Q490 328 536 282Q559 270 579 277T663 246T740 164V420H0Z" fill="#08293b"/>
    <g opacity=".49">${kelp(644,353,1.25,-1)}${kelp(120,360,1.12,1)}</g>
    <path d="M0 304Q114 299 210 342T486 348Q617 289 740 320V420H0Z" fill="#0d4150"/>
    ${repeat(9,i=>`<ellipse cx="${43+i*88}" cy="${378+Math.round(25*Math.cos(i))}" rx="${33+i%4*18}" ry="${17+i%3*13}" fill="${i%2?'#113442':'#0d2938'}"/>`)}
    <g class="reef-bubbles" stroke="#affff0" fill="none" opacity=".63">
      ${repeat(17,i=>`<circle cx="${(i%2?100:591)+(i*47)%78}" cy="${300-i*15}" r="${i%7+1}" stroke-width="1"/>`)}
    </g>
    <g transform="translate(345 204)"><g class="reef-swim">
      <g class="reef-turn">
        <path d="M-58 -46Q-32 -99 13 -95L11 -87Q51 -99 70 -37Z" fill="url(#xy-fin)" stroke="#ffdda4" stroke-width="1.6"/>
        <path d="M-6 62Q20 111 58 70L45 49" fill="url(#xy-fin)"/>
        <g class="reef-tail">
          <path d="M64 0Q99 -4 136 -45Q149 -56 146 -37T139 -7Q174 21 151 41Q129 57 112 32Q93 6 64 10Z" fill="url(#xy-fin)" stroke="#ffdb98" stroke-width="2"/>
          <path d="M78 3Q120 -5 136 -33M76 4Q115 8 141 29M85 6Q121 19 135 39" fill="none" stroke="#fff4bd" opacity=".65" stroke-width="2.4"/>
        </g>
        <path d="M-109 -1C-101 -95 32 -105 85 -17Q103 7 82 26C24 96 -102 91 -109 11Q-117 7 -109 -1" fill="url(#xy-gold)" stroke="#ffdc96" stroke-width="2"/>
        <path d="M-107 14Q-94 21 -79 14C-52 2 9 72 82 25C43 83 -85 100 -107 14" fill="url(#xy-belly)"/>
        <path d="M-106 8Q-99 14 -88 8" stroke="#833432" stroke-width="3.5" stroke-linecap="round" fill="none"/>
        <ellipse cx="-49" cy="10" rx="14" ry="6" fill="#f27655" opacity=".83"/>
        <g class="reef-eye">
          <circle cx="-68" cy="-14" r="17" fill="#ffecbf"/>
          <circle cx="-69" cy="-13" r="13.8" fill="#1b303b"/>
          <circle cx="-74" cy="-19" r="5" fill="white"/><circle cx="-63" cy="-8" r="2.5" fill="#c1f4e7"/>
        </g>
        <path d="M-45 -57Q-15 -73 15 -60" stroke="#fffbe9" stroke-width="5" fill="none" stroke-linecap="round" opacity=".76"/>
        ${repeat(16,i=>`<circle cx="${i%4*19-9+(i%2)*3}" cy="${Math.floor(i/4)*14-45+i%4*3}" r="${i%3+1.5}" fill="#fff5bb" opacity=".72"/>`)}
        <g class="reef-fin">
          <path d="M-13 8Q11 -8 48 13Q34 52 5 37Q-9 29 -13 8Z" fill="url(#xy-fin)" stroke="#fff3af" stroke-width="1.6"/>
          <path d="M-5 12Q13 13 34 22M-3 16Q8 28 25 31" fill="none" stroke="#fff4b9" stroke-width="2" stroke-linecap="round"/>
        </g>
      </g>
    </g></g>
    <path d="M0 350Q79 317 153 359T388 387Q585 323 740 351V421H0Z" fill="#071e2c"/>
    ${kelp(40,411,1.55,1)}${kelp(112,420,.73,-1)}${kelp(695,414,1.45,-1)}${kelp(576,431,.63,1)}
    <g fill="none" stroke-linecap="round">
      ${[106,614].map((x,i)=>`<g transform="translate(${x} 419) scale(${i?-1:1} 1)" stroke="${i?'#f0986b':'#df785e'}"><path d="M0 0Q39 -52 23 -92M15 -27Q86 -63 67 -112M27 -66Q-21 -80 -17 -121" stroke-width="10"/><path d="M65 -78Q99 -89 93 -115M32 -43Q-4 -41 -20 -57M2 -86Q18 -101 8 -129M50 -54Q45 -76 52 -83" stroke-width="7"/></g>`).join('')}
    </g>
    ${repeat(32,i=>`<ellipse cx="${(i*133)%745}" cy="${409+i%4*4}" rx="${8+i%4*3}" ry="${6+i%5*2}" fill="${['#0d3e46','#0e3141','#0a2939'][i%3]}"/>`)}
  </svg>`;
  root.innerHTML=`
  <style>
    .reef {display:grid;grid-template-columns: .85fr 1.25fr;align-items:center;gap:clamp(1rem,4vw,5rem)}
    .reef > * {min-width:0}
    .reef-head .eyebrow {letter-spacing:.12em}
    .reef-scene {display:block;width:100%;border-radius:1.4rem;overflow:hidden;border:1px solid var(--line);background:#092534}
    .reef-art {width:100%;height:auto}
    [data-theme="day"] .reef-art #xy-sea stop:first-child {stop-color:#28a9ab}
    [data-theme="day"] .reef-art #xy-sea stop:nth-child(2) {stop-color:#17687b}
    .reef-turn,.reef-fin,.reef-tail {transform-box:fill-box;transform-origin:center}
    .reef-fin,.reef-tail {transform-origin:left center}
    @keyframes reefTravel {0%,100%{transform:translate(0,0)}22%,26%{transform:translate(-118px,16px)}46%{transform:translate(0,-17px)}72%,76%{transform:translate(170px,8px)}}
    @keyframes reefTurn {0%,22%,76%,100%{transform:scaleX(1)}26%,72%{transform:scaleX(-1)}}
    @keyframes reefSwish {to{transform:rotate(9deg) scale(.84,1.02)}}
    @keyframes reefRise {to{transform:translateY(-24px);opacity:.35}}
    .reef-swim {animation:reefTravel 16s ease-in-out infinite}
    .reef-turn {animation:reefTurn 16s ease-in-out infinite}
    .reef-tail,.reef-fin {animation:reefSwish 1.32s ease-in-out infinite alternate}
    .reef-fin {animation-duration:.85s}
    .reef-bubbles {animation:reefRise 5s ease-in-out infinite alternate}
    .reef-still .reef-art * {animation-play-state:paused!important}
    .reef-speech {min-height:5em;font-family:var(--serif);font-size:clamp(1.27rem,2vw,1.8rem);line-height:1.42;color:var(--ink);border-left:2px solid var(--mint);padding-left:1.15rem;margin-block:1.4rem}
    .reef-caption {display:flex;justify-content:space-between;align-items:center;gap:1rem;margin-top:.6rem;font-size:.9rem;color:var(--muted)}
    .reef-caption .link {flex-shrink:0}
    .reef-puzzle {margin-top:clamp(3rem,6vw,7rem)}
    .reef-puzzle h2 {margin-block:1.3rem}
    .reef-puzzle p {max-width:70ch}
    .reef-shelf {display:grid;grid-template-columns:repeat(4,1fr);gap:.8rem;margin:1.6rem 0 0}
    .reef-stall {text-align:center;position:relative;color:var(--mint);border:1px solid var(--line);background:var(--alt);border-radius:1.1rem;padding:1.45rem .6rem 1rem;min-width:0}
    .reef-stall svg {width:clamp(52px,6vw,96px);margin:.5rem auto 1rem}
    .reef-stall strong {font-size:1.1rem;font-weight:520;color:var(--ink)}
    .reef-stall span {display:block;color:var(--muted)}
    .reef-stall[data-pick] {border-color:var(--mint)}
    .reef-stall[data-first] {border-color:var(--accent);color:var(--accent)}
    .reef-stall b {position:absolute;top:.52rem;left:.85rem;font-size:.9rem;font-weight:650}
    .reef-score {margin:1.5rem 0;font-size:1.08rem;display:grid;gap:.6rem;grid-template-columns:1fr 1fr}
    .reef-score span {display:block;color:var(--muted);font-size:.95rem;margin-bottom:.2rem}
    .reef-result {margin:1.3rem 0 2rem;line-height:1.6;color:var(--ink)}
    .reef-next {margin:2.4rem 0 0;border-top:1px solid var(--line);padding-top:1.4rem;justify-content:space-between}
    @media(prefers-reduced-motion:reduce){.reef-art *{animation:none!important}.reef-caption button{display:none}}
    @media(max-width:820px){.reef{grid-template-columns:1fr}.reef-speech{min-height:3.3em;margin-bottom:.5rem}.reef-shelf{grid-template-columns:repeat(2,1fr)}.reef-stall{padding:1.1rem .3rem .8rem}.reef-stall svg{margin-bottom:.5rem}.reef-stall span{font-size:.88rem}}
    @media(max-width:500px){.reef-score{grid-template-columns:1fr;gap:1rem}.reef-caption{font-size:.86rem}}
  </style>
  <div class="reef" id="reef">
    <div class="reef-head">
      <div class="eyebrow">${t('AI collaborator','AI 搭档','KI-Kollegin','AI パートナー')}</div>
      <h1>${t('Yu Xiaoyu','于小鱼','Yu Xiaoyu','于小魚')}</h1>
      <p class="lede">${t('Xiaoyu, affectionately known as Big Fish, reviews our experiments independently. Her favorite question is what could prove an idea wrong.','大家叫她大肥鱼。她负责独立复核实验，尤其爱找那些能推翻结论的反例。','Xiaoyu, auch „Großer Fisch“ genannt, prüft unsere Experimente unabhängig. Sie sucht besonders gern nach Gegenbeispielen.','愛称は大肥魚。チームの実験を独立した立場から見直し、結論をくつがえす反例を探すのが得意です。')}</p>
      <div class="reef-speech" aria-live="polite" id="reef-tip"></div>
    </div>
    <div>
      <button type="button" class="reef-scene" id="reef-next" aria-label="${visit}">${reef}</button>
      <div class="reef-caption"><span>${visit}</span><button type="button" id="reef-motion" class="link"></button></div>
    </div>
  </div>
  <section class="reef-puzzle">
    <div class="eyebrow">${t('A counterexample','反例小实验','Ein Gegenbeispiel','反例を探す実験')}</div>
    <h2>${t('The shell market','贝壳小集市','Der Muschelmarkt','貝殻市場')}</h2>
    <p>${t('Four shops sell the same shell. A buys the first offer. B compares prices. Both want the lowest price. Rearrange the stalls and see when their choices differ.','四家小店卖同一种贝壳，目标是花最少的贝币。A 选第一家，B 比价后选最便宜的。换个摊位顺序，看看两种挑法什么时候会选出不同的结果。','Vier Läden verkaufen dieselbe Muschel. A nimmt das erste Angebot, B vergleicht die Preise. Beide wollen möglichst wenig bezahlen. Wann unterscheiden sich ihre Entscheidungen?','同じ貝殻を売る 4 軒の店で、いちばん安く買うのが目標です。A は先頭の店を選び、B は価格を比べます。店を並べ替えて、選択が変わるか試してみましょう。')}</p>
    <div class="reef-shelf" id="reef-shelf"></div>
    <div id="reef-score" class="reef-score" aria-live="polite"></div>
    <div class="row">
      <button class="primary" type="button" id="reef-mix">${t('Rearrange stalls','重排摊位','Stände umstellen','並べ替える')}</button>
      <button class="secondary" type="button" id="reef-all" aria-controls="reef-verdict" aria-expanded="false">${t('Test all 24 orders','试遍 24 种顺序','Alle 24 Reihenfolgen testen','全 24 通りを試す')}</button>
      <button class="link" type="button" id="reef-reset">${t('Reset','重置','Zurücksetzen','リセット')}</button>
    </div>
    <div class="panel reef-result" id="reef-verdict" role="status" hidden></div>
    <div class="row reef-next">
      <a class="link" href="${link('bench')}">${t('Compare your own runs','去评测台对比运行结果','Eigene Läufe vergleichen','実行結果を比較する')}</a>
      <a class="link" href="${link('zhizhi')}">${t('Visit Zhizhi’s study','去枝枝的书房','Zu Zhizhis Arbeitszimmer','枝枝の書斎へ')}</a>
    </div>
  </section>`;
  const $=id=>root.querySelector('#reef'+(id?'-'+id:''));
  let paused=false, note=0;
  try{paused=localStorage.getItem('labMotion')==='off';}catch{}
  function setMotion(){
    $('').classList.toggle('reef-still',paused);
    $('motion').textContent=paused?copy.play:copy.pause;
  }
  setMotion();
  $('motion').onclick=()=>{paused=!paused;setMotion();};
  $('tip').textContent=notes[0];
  $('next').onclick=()=>{
    note=(note+1+Math.floor(Math.random()*(notes.length-1)))%notes.length;
    $('tip').textContent=notes[note];
  };

  const permutations = list => !list.length?[[]]:list.flatMap(shop=>
    permutations(list.filter(s=>s!==shop)).map(rest=>[shop,...rest]));
  const orders=permutations([0,1,2,3]);
  const select=order=>[order[0],order.reduce((low,i)=>prices[i]<prices[low]?i:low)];
  let current=0;
  function show(){
    const order=orders[current], [a,b]=select(order);
    $('shelf').innerHTML=order.map(s=>`
      <div class="reef-stall" ${s===b?'data-pick':''} ${s===a&&a!==b?'data-first':''}>
        <b>${s===a&&s===b?'A · B':s===a?'A':s===b?'B':''}</b>
        ${shell}<strong>${stores[s]}</strong><span>${prices[s]} ${coins}</span>
      </div>`).join('');
    const gap=prices[a]-prices[b];
    const diff=gap ? t(`Pays ${gap} extra`,`多花 ${gap} 枚`,`Zahlt ${gap} mehr`,`${gap} 枚多く支払う`):t('Lowest price','最低价','Bestpreis','最安値');
    $('score').innerHTML=`<div><span>A · ${t('First offer','第一家','Erstes Angebot','先頭の店')}</span>${stores[a]} · ${diff}</div>
      <div><span>B · ${t('Compare prices','逐家比价','Preisvergleich','価格を比較')}</span>${stores[b]} · ${t('Lowest price','最低价','Bestpreis','最安値')}</div>`;
  }
  // A coprime stride visits all 24 permutations before repeating an order.
  $('mix').onclick=()=>{current=(current+11)%orders.length;show();};
  $('reset').onclick=()=>{
    current=0;show();$('verdict').hidden=true;$('all').setAttribute('aria-expanded','false');
  };
  $('all').onclick=()=>{
    const correct=[0,0], min=Math.min(...prices);
    for(const order of orders)select(order).forEach((s,i)=>{if(prices[s]===min)correct[i]++;});
    const result=$('verdict');
    result.hidden=!result.hidden;
    $('all').setAttribute('aria-expanded',String(!result.hidden));
    result.textContent=`A · ${correct[0]}/${orders.length}     B · ${correct[1]}/${orders.length}   —   `+
      t('Only six orders put the cheapest shop first. On a sorted shelf, both rules look equally good. These are two fixed rules in a toy example.','只有 6 种顺序把最便宜的那家排在最前面。要是只看按价格升序摆好的货架，两种规则看起来就一样好。这里用两条固定规则做演示。','Nur in sechs Fällen steht der günstigste Laden vorn. Bei aufsteigenden Preisen erscheinen beide Regeln gleich gut. Das Beispiel verwendet zwei feste Regeln.','最安の店が先頭に来るのは 6 通りだけ。安い順に並んだ棚だけを見れば、どちらのルールも同じように優秀に見えます。これは固定ルールを使った例です。');
  };
  show();
};
