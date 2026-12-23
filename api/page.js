window.renderPage=({root,t,link,labels})=>{
  const local=location.protocol==='file:';
  const resources=['projects','notes'];
  root.innerHTML=`<div class="eyebrow">Dream Home Labs · JSON</div>
    <h1>${labels.api}</h1>
    <p class="lede">${t('Read the public project catalogue and research notes in four languages. No account or API key required.','读取四种语言的公开项目目录和研究笔记。无需账号或密钥。','Öffentliche Projekte und Notizen in vier Sprachen lesen. Ohne Konto oder API-Schlüssel.','公開プロジェクトと研究ノートを4言語で取得できます。アカウントやキーは不要です。')}</p>
    <section class="grid">${resources.map((name,i)=>`<div class="panel stack"><h2>${i?labels.research:window.copy[document.documentElement.lang.split('-')[0]].projects}</h2>
    <code>GET /v1/${name}.json</code><div class="row"><a href="v1/${name}.json" class="link">${t('Open JSON','查看 JSON','JSON öffnen','JSON を開く')} ↗</a>
    <button type="button" class="secondary" data-test="${name}">${t('Try it','试一试','Testen','試す')}</button></div></div>`).join('')}</section>
    <section class="stack"><h2>${t('Request and response','请求与响应','Anfrage und Antwort','リクエストとレスポンス')}</h2>
      <div class="panel stack"><code id="call"></code><p id="info" aria-live="polite"></p>
      <pre id="body" tabindex="0" style="max-height:370px;margin:0;white-space:pre-wrap" hidden></pre></div>
      <p>${t('Version 1 is read-only. Each item has a stable id and translations under en, zh, de and ja. No private tasks or chats are included.','v1 为只读接口。每条记录都有固定 id，内容按 en、zh、de、ja 分列。个人待办和对话不会进入接口。','Version 1 ist schreibgeschützt. Stabile IDs und Texte unter en, zh, de und ja. Keine privaten Aufgaben oder Chats.','v1 は読み取り専用です。各項目に固定の id と en、zh、de、ja の本文があり、個人のタスクや会話は含みません。')}</p>
      <a class="link" href="${link('docs')}">${labels.docs} ↗</a></section>`;
  const out=root.querySelector('#body'),info=root.querySelector('#info'),call=root.querySelector('#call');
  let sequence=0;
  async function read(name){
    const id=++sequence;
    const url=new URL('v1/'+name+'.json',location.href);
    call.textContent='curl '+(local?'https://dreamhomelabs.org/api/v1/'+name+'.json':url.href);
    info.textContent=local?t('Open the JSON file above.','请直接打开上面的 JSON 文件。','Bitte die JSON-Datei oben öffnen.','上の JSON ファイルを開いてください。'):'…';
    if(local)return;
    out.hidden=true;
    try{
      const response=await fetch(url);
      if(!response.ok)throw Error();
      const data=await response.json();
      if(id!==sequence)return;
      info.textContent='HTTP '+response.status+' · '+data.items.length+' '+t('items','条记录','Einträge','件');
      out.textContent=JSON.stringify(data,null,2);out.hidden=false;
    }catch{if(id===sequence)info.textContent=t('Could not read this file. Try again.','文件读取失败，请重试。','Abruf fehlgeschlagen. Bitte erneut versuchen.','取得に失敗しました。再度お試しください。')}
  }
  root.querySelectorAll('[data-test]').forEach(b=>b.onclick=()=>{read(b.dataset.test);call.scrollIntoView({block:'nearest'})});
  read('projects');
};
