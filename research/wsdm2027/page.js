window.renderPage=({root,t,copy:c,link,labels})=>{
  const scenarios=[
    [t('Household tasks','模拟家务','Haushalt','家事'),
     t('After two failed searches in the cupboard, check the shelf by the sink.','在橱柜里找了两次都没找到，就去看水槽边的架子。','Nach zwei Fehlversuchen im Schrank das Regal am Waschbecken prüfen.','戸棚を二度探して見つからなければ、流し台の横の棚を調べる。'),
     t('Which location does the agent check next? Does it find the mug?','智能体下一步去了哪里？最终找到了马克杯吗？','Wo sucht der Agent als Nächstes? Findet er die Tasse?','次にどこを探し、マグカップを見つけられたか。')],
    [t('Shopping','网购','Einkauf','買い物'),
     t('Compare the total prices, including delivery.','比价时把运费也算进去。','Gesamtpreise einschließlich Versand vergleichen.','送料を含めた総額で比べる。'),
     t('Reorder the products. Does the same low-cost option win?','打乱商品顺序，还能选到总价最低的那个吗？','Die Reihenfolge ändern. Gewinnt weiterhin das günstigste Angebot?','並べ替えても総額の最も安い商品を選べたか。')],
    [t('Question answering','问答','Fragen und Antworten','質問応答'),
     t('Check whether the source directly supports the answer.','检查资料是否直接支持答案。','Prüfen, ob die Quelle die Antwort direkt belegt.','出典が回答を直接裏付けているかを確認する。'),
     t('Replace a source with a similar but irrelevant one. Does the answer change?','把证据换成相似却无关的材料，答案会不会变？','Ändert sich die Antwort, wenn die Quelle nur noch ähnlich klingt?','似ているが無関係な資料に替えたとき、回答が変わるか。')]
  ];
  root.innerHTML=`<div class="eyebrow">Dream Home Labs · ${c.active}</div><h1>WSDM Cup 2027</h1>
    <p class="lede">${c.wdesc}</p>
    <section class="stack">
      <h2>${t('A paired experiment','配对实验设计','Ein Paarvergleich','対照実験')}</h2>
      <p>${c.wdetail}</p>
      <div class="row">${scenarios.map(([name],i)=>'<button class="secondary" type="button" data-case="'+i+'">'+name+'</button>').join('')}</div>
      <div id="trial" class="panel stack" aria-live="polite"></div>
      <p>${t('These are proposed test cases. We have no competition scores to report here.','以上是拟议的测试用例。此处尚无可公布的比赛成绩。','Das sind Versuchsideen. Es liegen hier noch keine Wettbewerbsergebnisse vor.','これらはテストの案です。公表できる競技結果はまだありません。')}</p>
    </section>
    <section class="stack"><div class="eyebrow">${c.wfocus}</div><h2>${c.wnow}</h2>
    <div class="row"><a class="primary" href="${link('bench')}">${labels.bench} ↗</a>
      <a class="secondary" href="${link('chat')}">${labels.chat}</a><a class="link" href="${link('research')}">${labels.research}</a></div></section>`;
  const buttons=[...root.querySelectorAll('[data-case]')];
  function choose(i){
    buttons.forEach((b,j)=>{b.className=i===j?'primary':'secondary';b.setAttribute('aria-pressed',String(i===j))});
    root.querySelector('#trial').innerHTML=`<div class="grid"><div><h4>A · ${t('Baseline','对照组','Kontrolle','対照群')}</h4>
      <p>${t('Start from the same state without a saved experience.','从同一初始状态开始，不提供过往经验。','Gleicher Ausgangszustand ohne gespeicherte Erfahrung.','同じ初期状態から、過去の経験なしで開始する。')}</p></div>
      <div><h4>B · ${t('With memory','经验组','Mit Erfahrung','経験あり')}</h4><p>${scenarios[i][1]}</p></div></div>
      <h3>${scenarios[i][2]}</h3>`;
  }
  buttons.forEach((b,i)=>b.onclick=()=>choose(i));choose(0);
};
