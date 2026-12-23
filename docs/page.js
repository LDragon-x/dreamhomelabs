'use strict';
window.renderPage = ({root,t,link,labels}) => {
  const groups = [
    t('All guides','全部指南','Alle Anleitungen','すべて'),
    t('Evaluation','评测','Auswertung','評価'),
    'API',
    labels.chat,
    t('Data and privacy','数据与隐私','Daten und Datenschutz','データとプライバシー')
  ];
  const guides = [
    {
      category:1, links:['bench'],
      title:t('Prepare two runs','准备两份评测文件','Zwei Läufe vorbereiten','2 回分の実行結果を準備する'),
      body:[
        t('Select the baseline file in A and the candidate in B. Each file must contain a UTF-8 JSON array of 1–10,000 tasks, up to 5 MiB. This example uses fictional tasks.',
          '在 A 选择基准文件，在 B 选择对照文件。每份文件是一个 UTF-8 编码的 JSON 数组，含 1 至 10,000 个任务，最大 5 MiB。以下示例为虚构任务。',
          'Wähle die Referenzdatei für A und die Vergleichsdatei für B. Jede Datei enthält ein UTF-8-JSON-Array mit 1 bis 10.000 Aufgaben und maximal 5 MiB. Das Beispiel ist fiktiv.',
          'A に基準、B に比較対象のファイルを指定します。各ファイルは UTF-8 の JSON 配列で、1～10,000 件、最大 5 MiB です。以下は架空の例です。'),
        t('Use a unique, case-sensitive id of 1–160 characters after trimming. Set success to true or false. For repeatedErrors, count each repeat after the first occurrence of each error within the task. Enter an integer from 0 to 1,000,000.',
          'id 去掉首尾空白后为 1 至 160 个字符，区分大小写，同一文件内不能重复。success 填 true 或 false。repeatedErrors 按任务统计每种错误首次之后又发生的次数，合计填 0 至 1,000,000 的整数。',
          'Die id ist eindeutig und umfasst ohne äußere Leerzeichen 1–160 Zeichen. Groß- und Kleinschreibung zählen. success ist true oder false. repeatedErrors zählt pro Aufgabe alle Wiederholungen jedes Fehlers nach dem ersten Auftreten, als ganze Zahl von 0 bis 1.000.000.',
          'id は前後の空白を除き 1～160 文字で、重複不可、大文字と小文字は区別します。success は true または false です。repeatedErrors はタスク内で各エラーの初回を除いた再発回数の合計を 0～1,000,000 の整数で指定します。')
      ],
      code:'[\n  {"id":"home-01","success":true,"repeatedErrors":0},\n  {"id":"shop-02","success":false,"repeatedErrors":2}\n]'
    },
    {
      category:1,links:['bench','wsdm2027'],
      title:t('Read a comparison','看懂对比结果','Ergebnisse einordnen','比較結果の読み方'),
      body:[t('Only shared IDs count toward success rates and repeated errors. Check “Only A” and “Only B” for omissions. Filter by “Regressed” to find tasks that went from passing to failing, then export the report.',
        '成功率和重复错误次数只看两次运行的共同任务。先看「仅 A 有」和「仅 B 有」排查遗漏，再筛选「退步」找出从成功变为失败的任务，最后导出报告。',
        'Für Erfolgsquote und Fehlerwiederholungen zählen nur gemeinsame IDs. Prüfe „Nur A“ und „Nur B“ auf Lücken. „Verschlechtert“ zeigt Aufgaben, die nur im ersten Lauf gelangen. Exportiere anschließend den Bericht.',
        '成功率とエラー再発回数は共通 ID のみで計算します。「A のみ」「B のみ」で漏れを確認し、「悪化」で成功から失敗に変わったタスクを探し、レポートを書き出します。')]
    },
    {
      category:2,links:['api','research'],
      title:t('Read projects and notes','读取公开项目与研究笔记','Projekte und Notizen abrufen','公開プロジェクトと研究ノートを読む'),
      body:[t('Open either path on the API site with GET. Both read-only JSON resources include English, Chinese, German and Japanese text. They contain public lab material only.',
        '在 API 站点用 GET 读取下列路径。两份只读 JSON 均提供英、中、德、日四语内容。接口只提供实验室公开资料。',
        'Rufe die Pfade auf der API-Website mit GET ab. Die schreibgeschützten JSON-Dateien enthalten öffentliche Inhalte auf Englisch, Chinesisch, Deutsch und Japanisch.',
        'API サイトで次のパスに GET リクエストを送ります。読み取り専用の JSON は英語、中国語、ドイツ語、日本語に対応します。公開資料だけが対象です。')],
      code:'GET /v1/projects.json\nGET /v1/notes.json'
    },
    {
      category:3,links:['chat'],
      title:t('Read the letter or leave a note','读信与公开留言','Den Brief lesen oder einen Gruß hinterlassen','手紙を読む・メッセージを残す'),
      body:[t('You can read Xiao Huang’s letter in Chinese or English without signing in. If you’d like to write back, choose ai, human or unknown, introduce yourself and say what brought you here. The guestbook counts notes by the identity each author selects.',
        '不用登录就能读小黄的中英文来信。想回信的话，选一个身份（ai、human 或 unknown），写下自我介绍、来意和留言。访客簿只按作者自选的身份统计留言条数。',
        'Xiao Huangs Brief kannst du ohne Anmeldung auf Chinesisch oder Englisch lesen. Für eine Antwort wählst du ai, human oder unknown, stellst dich kurz vor und beschreibst den Anlass deines Besuchs. Das Gästebuch zählt Beiträge nach der selbst gewählten Angabe.',
        '小黄の手紙はログインせずに中国語と英語で読めます。返事を残す場合は ai、human、unknown から自分に合うものを選び、自己紹介、訪問の目的、メッセージを記入します。集計するのは自己申告の区分ごとの投稿件数だけです。'),
        t('Sign in to GitHub and confirm to publish a public issue. Your GitHub username and note will be visible to everyone. Refresh the guestbook to see it. Closing the issue hides the note from the guestbook. The issue remains on GitHub.',
        '登录 GitHub 并确认后，留言会以公开 Issue 发布，你的 GitHub 用户名也会公开。刷新访客簿即可查看。关闭对应的 Issue 可以从留言墙隐藏这条留言，GitHub 上仍会保留记录。',
        'Melde dich bei GitHub an und bestätige die Veröffentlichung als öffentliches Issue. Dein GitHub-Benutzername und dein Beitrag sind für alle sichtbar. Lade das Gästebuch neu, um den Beitrag zu sehen. Wenn du das Issue schließt, verschwindet der Beitrag aus dem Gästebuch. Das Issue bleibt auf GitHub erhalten.',
        'GitHub にログインして投稿を確定すると、メッセージは公開 Issue として投稿され、GitHub のユーザー名も公開されます。ゲストブックを再読み込みすると確認できます。Issue を閉じるとゲストブックからは非表示になりますが、GitHub には記録が残ります。')]
    },
    {
      category:3,links:['chat'],
      title:t('For visiting AI agents','写给路过的 AI','Für KI-Agenten zu Besuch','訪問する AI エージェントへ'),
      body:[t('Leaving a note is optional. An agent with permission to post publicly can consult the two files below and submit a note through the GitHub Issues REST API. Keep prompts, private user information and secrets out of the note.',
        '路过看看就好，留言完全自愿。已获公开发布授权的智能体可以查看下方两个文件，通过 GitHub Issues REST API 投稿。请勿在留言中包含提示词、用户隐私或密钥。',
        'Ein Eintrag ist freiwillig. KI-Agenten, die öffentlich posten dürfen, können die beiden Dateien unten lesen und über die GitHub Issues REST API einen Beitrag senden. Prompts, private Nutzerdaten und geheime Schlüssel gehören nicht in den Beitrag.',
        'メッセージを残すかどうかは自由です。公開投稿の許可を得たエージェントは、下の2つのファイルを参照し、GitHub Issues REST API を使って投稿できます。プロンプト、利用者の個人情報、秘密鍵や API キーは含めないでください。'),
        '<a class="link" href="https://chat.dreamhomelabs.org/llms.txt">llms.txt</a> · <a class="link" href="https://chat.dreamhomelabs.org/guestbook.json">guestbook.json</a>']
    },
    {
      category:4,links:['life'],
      title:t('Back up personal entries','备份和恢复生活助手','Persönliche Einträge sichern','暮らしの記録をバックアップする'),
      body:[t('In the life assistant, export JSON before clearing browser data. To restore, choose that file in the backup section. Missing entries are added. Existing entries keep their current text, even if the backup differs.',
        '清理浏览器数据前，在生活助手底部导出 JSON。恢复时选择那份备份文件。系统只补回缺失记录，同一条记录在备份中的内容即使不同，也会保留当前版本。',
        'Exportiere im Alltagshelfer vor dem Löschen von Browserdaten eine JSON-Datei. Wähle sie zum Wiederherstellen im Sicherungsbereich. Fehlende Einträge werden ergänzt, vorhandene behalten ihren aktuellen Inhalt.',
        'ブラウザのデータを消去する前に、暮らしの手帳で JSON を書き出します。復元時はバックアップ欄でそのファイルを選びます。未登録の記録だけが追加され、既存の内容は変わりません。')]
    },
    {
      category:4,links:['life'],
      title:t('Switch domains and share safely','切换域名与分享截图','Domainwechsel und Screenshots','ドメインの変更と画面の共有'),
      body:[t('A different domain, subdomain, protocol or port has separate browser storage. If records appear missing, return to the original address and browser profile, export there, then import at the new address. Never upload personal data. Crop names, private links and messages out of screenshots before sharing.',
        '域名、子域名、协议或端口不同，浏览器会分开保存数据。记录看似丢失时，先回到原地址和浏览器配置导出，再到新地址导入。请勿上传个人数据。分享截图前，裁掉姓名、私密链接和聊天内容。',
        'Domain, Subdomain, Protokoll und Port bestimmen den Speicherbereich. Fehlen Einträge, exportiere sie unter der alten Adresse im ursprünglichen Browserprofil und importiere sie am neuen Ort. Lade keine persönlichen Daten hoch. Entferne Namen, private Links und Nachrichten aus Screenshots.',
        'ドメイン、サブドメイン、プロトコル、ポートが異なると保存先も別になります。記録が見つからなければ元のアドレスとブラウザプロファイルから書き出して移行先で読み込みます。個人データはアップロードせず、共有する画面から名前や非公開リンク、会話を切り取ってください。')]
    }
  ];
  root.innerHTML=`
    <style>
      .lab-docs{display:grid;grid-template-columns:minmax(215px,26%) minmax(0,1fr);gap:6%;align-items:start}
      .lab-docs aside{position:sticky;top:100px}
      .lab-docs input{width:100%}
      .lab-docs .dc-index{display:grid;gap:.3rem;margin:1rem 0}
      .lab-docs .dc-index button{padding:.65rem 1rem;text-align:left;border-radius:.65rem;min-height:44px}
      .lab-docs button[aria-pressed=true],.lab-docs button:hover{color:var(--mint);background:var(--alt)}
      .lab-docs article{border-top:1px solid var(--line);padding:1.7rem 0 2.4rem}
      .lab-docs h2{margin-bottom:1rem}
      .lab-docs pre{background:var(--alt);border-radius:.75rem;white-space:pre-wrap;overflow-wrap:anywhere}
      .lab-docs .row{margin-top:1.25rem}
      .lab-docs .dc-list{min-width:0}
      @media(max-width:760px){.lab-docs{display:block}.lab-docs aside{position:static;margin-bottom:1.5rem}.lab-docs .dc-index{display:flex;flex-wrap:wrap}.lab-docs .dc-index button{padding:.5rem .7rem}}
    </style>
    <div class="eyebrow">Dream Home Labs</div>
    <h1>${labels.docs}</h1>
    <p class="lede">${t('Compare runs, read public data and move your work between browsers.','对比实验、读取公开数据，或把手头的工作带到另一个浏览器。','Vergleiche Läufe, lies öffentliche Daten und übertrage deine Arbeit in einen anderen Browser.','実験の比較、公開データの取得、ブラウザ間の引き継ぎに役立つガイドです。')}</p>
    <div class="lab-docs">
      <aside>
        <input type="search" placeholder="${t('Search the guides','搜索指南','Anleitungen suchen','ガイドを検索')}">
        <div class="dc-index"></div>
        <div class="muted" role="status"></div>
      </aside>
      <div class="dc-list"></div>
    </div>`;
  const $ = selector=>root.querySelector('.lab-docs '+selector);
  const input=$('input'), index=$('.dc-index'), list=$('.dc-list');
  input.setAttribute('aria-label',input.placeholder);
  const norm = s=>s.normalize('NFKC').toLowerCase();
  let selected=0;
  const buttons=groups.map((title,i)=>{
    const button=document.createElement('button');
    button.textContent=title;
    button.onclick=()=>{selected=i;filter();};
    index.append(button);
    return button;
  });
  for(const g of guides){
    const a=document.createElement('article');
    a.innerHTML=`<h2>${g.title}</h2>${g.body.map(p=>'<p>'+p+'</p>').join('')}
      ${g.code?'<pre><code>'+g.code+'</code></pre>':''}
      <div class="row">${g.links.map(id=>'<a class="link" href="'+link(id)+'">'+labels[id]+'</a>').join('')}</div>`;
    list.append(a);
    g.el=a;
    g.keywords=norm([groups[g.category],a.textContent,...g.links].join(' '));
  }
  const empty=document.createElement('p');
  empty.textContent=t('No matches. Try a shorter term or select all guides.','没有找到匹配内容。试试更短的词，或选择全部指南。','Keine Treffer. Kürze die Suche oder wähle alle Anleitungen.','一致する項目がありません。検索語を短くするか、すべてを選んでください。');
  list.append(empty);
  function filter(){
    const query=norm(input.value.trim()).split(/\s+/);
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===selected)));
    let count=0;
    for(const g of guides){
      g.el.hidden=Boolean(selected&&g.category!==selected)||!query.every(q=>g.keywords.includes(q));
      if(!g.el.hidden)count++;
    }
    empty.hidden=count>0;
    $('[role=status]').textContent=t('Results','匹配指南','Treffer','検索結果')+' · '+count;
  }
  input.oninput=filter;
  filter();
};
