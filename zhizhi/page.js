window.renderPage = ({root, lang, t, link, copy:c}) => {
  const hour = new Date().getHours();
  const night = hour < 6 || hour >= 21;
  let quiet = false;
  try { quiet = localStorage.getItem('labMotion') === 'off'; } catch (_) {}
  const reduce = () => quiet || matchMedia('(prefers-reduced-motion: reduce)').matches;
  let state = 721;
  function rnd() {
    state = Math.imul(1664525, state) + 1013904223 >>> 0;
    return state / 4294967296;
  }
  const stars = (n, w, h, left=0, top=0) => Array.from({length:n}, (_,i) =>
    `<circle cx="${(left+rnd()*w).toFixed(1)}" cy="${(top+rnd()*h).toFixed(1)}" r="${(.37+rnd()*1.2).toFixed(1)}" fill="${i%4?'#c9ddff':'#ffe9ae'}" opacity="${(.18+.78*rnd()).toFixed(2)}"/>`
  ).join('');
  const drawArt = () => {
    // All coordinates belong to the same drawing. The raised head and the
    // folded wing rotate around their joints on the sleeping body.
    const colors = ['#4c4965','#384569','#256368','#673c52','#a97343'];
    let x = 108;
    let volumes = '';
    for (let i=0; x<628; i++) {
      const w=12+rnd()*16, h=52+rnd()*24, y=537-h;
      volumes+=`<g transform="translate(${x} ${y})">
        <rect width="${w-1}" height="${h}" fill="${colors[i%5]}" rx="2"/>
        <path d="M1 2v${h-5}" stroke="#ffdc9f" opacity=".23" stroke-width="2"/>
        <path d="M2 6H${w-2}M2 10H${w-2}M2 ${h-8}H${w-2}" stroke="#ffe0a0" opacity=".57"/>
        <path d="M${w*.5} 17v${h-32}" stroke="#110e22" stroke-width="3" opacity=".38"/>
      </g>`;
      x+=w;
    }
    const points = [];
    for (let i=0; i<61; i++) {
      const tx=171+i*7.1, ty=315+rnd()*50, height=30+rnd()*65;
      points.push(`<path transform="translate(${tx} ${ty}) scale(${.46+rnd()*.6} ${height/96})" d="M0 0l-9 35 5-1-12 24 8-2-14 33 20-6v20h4V83l20 6-14-33 8 2-12-24 5 1Z"/>`);
    }
    return `<svg viewBox="0 0 740 558" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <defs>
        ${[
          ['sky','#0e1845','#34548e','#61abaa'],
          ['pearl','#fffdf2','#e8f1ff','#9db6db'],
          ['antler','#fff2b3','#ecb86a','#875127'],
          ['wing','#eaf5ff','#8bb5d3','#355487'],
          ['wood','#ce9055','#684132','#332435'],
          ['cup','#fff9dc','#f2c887','#b46443']
        ].map(([id,a,b,c])=>`<linearGradient id="zz-${id}" x2=".18" y2="1"><stop stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`).join('')}
        <radialGradient id="zz-brass"><stop stop-color="#ffdd85" stop-opacity=".73"/><stop offset=".42" stop-color="#ed9845" stop-opacity=".26"/><stop offset="1" stop-color="#fd9f39" stop-opacity="0"/></radialGradient>
        <radialGradient id="zz-moon"><stop stop-color="#a1e6fa" stop-opacity=".67"/><stop offset="1" stop-color="#7994fc" stop-opacity="0"/></radialGradient>
        <linearGradient id="zz-shade" x2="0" y2="1"><stop stop-color="#12102d" stop-opacity="0"/><stop offset="1" stop-color="#12102d"/></linearGradient>
        <path id="zz-window" d="M167 418V243a206 206 0 0 1 412 0v175Z"/>
        <clipPath id="zz-clip"><use href="#zz-window"/></clipPath>
        <path id="zz-spark" d="M0-10Q1-1 7 0 1 1 0 10-1 1-7 0-1-1 0-10Z" fill="#ffe6a6"/>
      </defs>
      <g stroke="#eec07c" opacity=".47">
        <path d="M124 421V245a249 237 0 0 1 498 0v176" stroke-dasharray="1 6"/>
        <path d="M141 378V243a232 232 0 0 1 464 0v135"/>
        <path d="M99 179V306m-14-106h28M631 80V266m-13-143h26" opacity=".72"/>
        <circle cx="99" cy="237" r="40"/><circle cx="631" cy="164" r="35"/>
      </g>
      <use href="#zz-spark" transform="translate(99 238) scale(1.55)"/>
      <use href="#zz-spark" transform="translate(631 164) scale(1.16)"/>
      <use href="#zz-window" stroke="#332543" stroke-width="30"/>
      <use href="#zz-window" stroke="#a16b43" stroke-width="25"/>
      <use href="#zz-window" stroke="#49313b" stroke-width="21"/>
      <use href="#zz-window" stroke="#deb075" stroke-width="5"/>
      <g clip-path="url(#zz-clip)">
        <use href="#zz-window" fill="url(#zz-sky)"/>
        <circle cx="287" cy="158" r="137" fill="url(#zz-moon)"/>
        ${stars(155,405,330,170,35)}
        <path fill="#fff5cf" d="M290 120a39 39 0 1 0 32 57c-44 14-64-37-32-57Z"/>
        <g stroke="#f9deac" stroke-opacity=".6" stroke-width=".85">
          <path d="M390 125l33 17 25-29 18 55 35-17"/>
          <path d="M196 221Q306 101 491 86" stroke-dasharray="1 4"/>
        </g>
        <g class="zz-twinkle">${[[390,125],[423,142],[448,113],[466,168],[501,151],[242,204],[350,87],[277,236]].map(([sx,sy],i)=>`<use href="#zz-spark" transform="translate(${sx} ${sy}) scale(${i%3?.56:.91})"/>`).join('')}</g>
        <path d="M160 300Q245 234 330 274T460 262Q520 197 590 220V430H160Z" fill="#345178"/>
        <path d="M163 282Q207 264 277 317T459 301Q503 280 583 257V418H163Z" fill="#203c5e"/>
        <g fill="#172d4b">${points.join('')}</g>
        <path d="M374 33V373M164 207H583" stroke="#34253a" stroke-width="14"/>
        <path d="M368 37V380M168 213H580M379 40V211" stroke="#d39659" stroke-width="1.6"/>
        <path d="M168 248a211 211 0 0 1 415 0" stroke="#f9deb0" opacity=".39" stroke-width="1.5"/>
      </g>
      <path d="M110 389H643L672 440H72Z" fill="#5b393b"/>
      <path d="M109 392H642M99 408H651M86 426H662" stroke="#8f5e45" stroke-width="2"/>
      <path d="M98 449H667V539H98Z" fill="#171427"/>
      ${volumes}
      <path d="M99 454H664V539H99Z" fill="url(#zz-shade)" opacity=".76"/>
      <path d="M67 439H680L674 454H73Z" fill="url(#zz-wood)" stroke="#291b2c" stroke-width="2"/>
      <path d="M73 440H676M83 445H665M101 537H661" stroke="#ebb36b" stroke-width="1.6"/>
      <path d="M98 539H664" stroke="#5e403c" stroke-width="6"/>
      <g transform="translate(479 462) rotate(6 17 75)">
        <rect width="31" height="74" rx="2" fill="#cc8346" stroke="#e8b566"/>
        <rect x="4" y="7" width="23" height="59" rx="3" stroke="#ffe1a8"/>
        <use href="#zz-spark" transform="translate(15 37)"/>
      </g>
      ${[[191,419,352,'#16706d'],[179,396,337,'#903d46']].map(([xx,yy,w,col])=>`<g transform="translate(${xx} ${yy})">
        <rect width="${w}" height="21" rx="4" fill="#efd79f" stroke="${col}" stroke-width="3"/>
        <path d="M8 6h${w-13}m-${w-10} 5h${w-11}m-${w-12} 5h${w-16}" stroke="#9a5c38" opacity=".43"/>
        <path d="M0 0h43v21H0a6 6 0 0 1-6-6V7A6 6 0 0 1 0 0Z" fill="${col}"/>
        <path d="M7 0v21M13 0v21m23 0V0" stroke="#fac575" stroke-width="2"/>
      </g>`).join('')}
      <path d="M274 425h18v43l-9-8-9 8Z" fill="#b0443a" stroke="#d79062"/>
      <ellipse cx="374" cy="394" rx="161" ry="9" fill="#281629" opacity=".56"/>
      <!-- The oil lamp -->
      <g transform="translate(617 393)">
        <circle cy="-11" r="143" fill="url(#zz-brass)"/>
        <ellipse cy="36" rx="49" ry="7" fill="#402030" opacity=".66"/>
        <path d="M-17-53v-18a17 17 0 0 1 34 0v18" stroke="#f6c476" stroke-width="3"/>
        <path d="M-27-42h54l-2 60h-50Z" fill="#ffd677" fill-opacity=".4" stroke="#ffe3a0" stroke-width="2"/>
        <path d="M-34-42l20-21h28l20 21ZM-33 32l10-18h46l10 18Z" fill="url(#zz-wood)" stroke="#f8c774" stroke-width="1.7"/>
        <path d="M-14-41l5 55M14-41L9 14M-34-38h68M-35 34h70" stroke="#643230" stroke-width="4"/>
        <path d="M-2 10Q-17 1 2-23Q1-15 8-6T-2 10" fill="#fff9ce"/>
        <circle cy="-8" r="42" fill="url(#zz-brass)" class="zz-twinkle"/>
      </g>
      <!-- Tail, curled body and folded wing -->
      <g stroke="#3d527a" stroke-width="2.4">
        <g class="zz-roll">
          <path d="M445 356Q553 421 569 326Q570 289 547 286C590 273 605 358 561 389Q529 418 432 386Z" fill="url(#zz-pearl)"/>
          <path d="M570 304Q533 300 517 311Q520 292 542 285Q526 272 529 249Q560 259 570 304Z" fill="url(#zz-wing)"/>
          <path d="M307 337Q333 248 433 271C531 290 559 388 472 392Q364 402 293 382Z" fill="url(#zz-pearl)"/>
          <path d="M400 374Q481 397 502 362Q487 393 452 391L345 388Z" fill="#8faad3" stroke="none"/>
          <g class="zz-wing">
            <path d="M353 341Q382 270 434 245Q429 269 461 289Q495 305 520 344Q479 332 449 363Q423 339 391 362Z" fill="url(#zz-wing)"/>
            <path d="M363 341Q399 276 434 245Q409 281 449 362M434 245Q416 286 516 342" stroke="#fff4db" stroke-width="4"/>
            <path d="M357 340Q390 293 436 298" stroke="#ffffff" opacity=".7"/>
            <use href="#zz-spark" transform="translate(469 329) scale(.65)" stroke="none"/>
          </g>
          <path d="M491 371Q482 354 457 363C432 371 435 392 455 392L482 391Q498 386 491 371Z" fill="url(#zz-pearl)"/>
          <path d="M455 382q-5 2-4 9m16-10q-5 4-4 10" stroke-width="1.65"/>
        </g>
        <!-- Forepaws -->
        <path d="M326 366Q297 359 282 379Q270 400 294 401H348Q377 402 389 375" fill="url(#zz-pearl)"/>
        <path d="M300 390q-5 2-4 10m18-10q-5 4-4 10" stroke-width="1.6"/>
        <g class="zz-head">
          <path d="M238 302Q187 303 184 250Q216 258 248 277Z" fill="url(#zz-wing)"/>
          <path d="M252 300C228 277 221 246 224 223Q235 237 240 248L248 225Q254 236 250 257L276 280Z" fill="url(#zz-antler)"/>
          <path d="M256 262Q275 228 304 230L290 249Q323 228 346 237L327 263Q353 246 375 262L342 291Z" fill="url(#zz-wing)"/>
          <path d="M294 269Q325 253 324 216Q336 223 335 242L360 229Q362 246 330 261L312 288Z" fill="url(#zz-antler)"/>
          <path d="M333 279Q385 240 400 260Q389 298 344 312Z" fill="url(#zz-pearl)"/>
          <path d="M344 296Q366 270 386 268Q372 293 344 296" fill="#97bdd8" stroke="none"/>
          <path d="M205 343Q195 299 232 273Q267 247 317 267Q374 289 350 347C333 389 252 404 221 389Q193 384 189 362Q187 348 205 343Z" fill="url(#zz-pearl)"/>
          <path d="M296 262Q241 283 243 312Q208 317 210 350Q189 349 192 363Q184 342 202 337Q189 288 242 265Q269 254 296 262Z" fill="#fff8de" stroke="none" opacity=".7"/>
          <path d="M320 271Q361 277 372 310L349 303Q373 323 364 347L348 335Q358 363 328 375" fill="url(#zz-pearl)"/>
          <path d="M327 280l14-3-4 11M338 306l14 1-7 9M338 335l12 4-7 6" fill="#6da6bc" stroke="none"/>
          <path d="M198 350Q221 338 249 345Q285 354 273 380Q262 396 222 389Q189 384 189 361Q189 355 198 350Z" fill="#fff1df" stroke="none"/>
          <g stroke="#203052" stroke-width="4" class="zz-asleep">
            <path d="M214 325q9 12 19 1m48-3q16 16 32-5"/>
            <path d="M311 322l8 1M216 328l-6 2" stroke-width="2"/>
          </g>
          <g class="zz-awake" stroke="none">
            <ellipse cx="223" cy="323" rx="8" ry="12" fill="#18304b"/>
            <ellipse cx="296" cy="322" rx="13" ry="17" fill="#18304b"/>
            <ellipse cx="295" cy="329" rx="8" ry="6" fill="#4d9da6"/>
            <circle cx="220" cy="319" r="3" fill="white"/>
            <circle cx="291" cy="316" r="5" fill="white"/>
            <circle cx="301" cy="324" r="2" fill="white"/>
          </g>
          <path d="M219 310q6-5 14-3m49-2q11-9 23-4" stroke="#5d7193" stroke-width="2"/>
          <path d="M204 357l4 2m28-4l-4 3M213 376q11 4 22-3" stroke="#6e5767" stroke-width="2.5"/>
          <ellipse cx="301" cy="346" rx="15" ry="6" fill="#f19990" opacity=".53" stroke="none"/>
          <path d="M254 363C302 378 322 328 399 375M198 365Q149 371 148 331Q148 313 165 314" stroke="#f6dba7" stroke-width="2.1"/>
          <path d="M260 289l6-11 6 11-6 10Z" fill="#deb673" stroke="#fff0c5" stroke-width="1.3"/>
        </g>
        <path d="M342 380Q311 373 313 392Q315 406 345 404Q371 404 369 380" fill="url(#zz-pearl)"/>
        <path d="M331 393q-4 3-2 9m16-9q-4 3-2 9" stroke-width="1.6"/>
      </g>
      <g transform="translate(126 399)">
        <ellipse cy="33" rx="48" ry="7" fill="#e8b673"/>
        <path d="M-24-5c-34-18-34 32 1 24" stroke="#ffe6b3" stroke-width="7"/>
        <path d="M-31-11Q-33 24-14 32H15Q33 25 31-11Z" fill="url(#zz-cup)" stroke="#7f4530" stroke-width="2"/>
        <ellipse cy="-11" rx="31" ry="8" fill="${night?'#fffce8':'#643624'}" stroke="#ffe1a7" stroke-width="3"/>
        <path class="zz-steam" d="M-10-22Q-20-35-9-45T-9-69M6-18Q0-29 8-37T7-55" stroke="#fffde8" stroke-width="3"/>
        <path d="M0-1Q2 11 11 12Q3 12 0 24Q-1 12-10 12Q-2 11 0-1Z" fill="#9c612f"/>
      </g>
    </svg>`;
  };
  const notes = [
    [c.memory,c.m1,c.m2,
      t('Suppose a tool says “done”, but the file never appears. How should an agent remember that attempt?',
        '假如工具说“完成了”，文件却没出现。这段经历该让智能体怎么记？',
        'Ein Werkzeug meldet „Fertig“, aber die Datei fehlt. Was sollte sich ein Agent von diesem Versuch merken?',
        'ツールが「完了」と答えても、ファイルが見つからない。エージェントには、この経験をどう覚えてもらおう。'),
      t('Give one agent the success message alone. Give another the same message and the failed check. Next time, which one checks for the file before saying it is done?',
        '一组只保留成功提示，另一组再加上检查失败的记录。下次遇到同样的提示，哪一组会先去找文件，再说自己做完了？',
        'Eine Gruppe erhält nur die Erfolgsmeldung, die andere zusätzlich das negative Prüfergebnis. Welche Gruppe sucht beim nächsten Mal nach der Datei, bevor sie den Erfolg meldet?',
        '一方には成功のメッセージだけを、もう一方には確認に失敗した記録も渡す。次に同じことが起きたとき、完了を報告する前にファイルを探すのはどちらだろう。')],
    [c.behavior,c.title1,c.article1,c.article1b,c.article1c],
    [c.transfer,c.title2,c.article2,c.article2b,c.article2c]
  ];
  const ideas = [
    [c.m1,
     t('Keep a record of every attempt.','每次尝试都记下来。','Jeden Versuch festhalten.','試したことをすべて記録する。'),
     t('What if the important part is the check that failed?','如果真正有用的，只有那条没通过的检查呢？','Und wenn ausgerechnet die fehlgeschlagene Prüfung entscheidend ist?','大事なのは、確認に失敗した記録だけかもしれない。')],
    [c.b1,
     t('Ask the agent to repeat the hint.','让智能体把提醒复述一遍。','Den Agenten den Hinweis wiederholen lassen.','ヒントを繰り返してもらう。'),
     t('It might repeat every word and still open the same cupboard. Watch its next move.','它可能一字不差地复述，转头又去翻那个橱柜。得看它下一步做什么。','Vielleicht wiederholt er jedes Wort und öffnet denselben Schrank. Was tut er als Nächstes?','一字一句正しく言えても、また同じ戸棚を開けるかもしれない。次の行動を見よう。')],
    [c.t1,
     t('Count how often the agent buys the cheapest item.','数一数它买对了几次。','Zählen, wie oft der Agent den günstigsten Artikel kauft.','最安の商品を選べた回数を数える。'),
     t('If that item was always first, try moving it to the last shelf.','要是最便宜的东西总排在第一位，先把它挪到最后一排试试。','Stand dieser Artikel immer ganz vorn? Stellen wir ihn ins letzte Regal.','いつも先頭が最安なら、最後の棚に移してみよう。')]
  ];
  const shelf = t('The hidden shelf','隐藏书架','Das geheime Regal','ひみつの本棚');
  const drink = night ?
    t('I put the coffee away. There’s warm milk for you.','咖啡收起来啦，给你热了杯牛奶。','Der Kaffee ist weggeräumt. Für dich gibt es warme Milch.','コーヒーは片づけたよ。ホットミルクをどうぞ。') :
    t('I’ve just made coffee. Pull up a chair.','刚煮好咖啡，搬把椅子坐呀。','Der Kaffee ist frisch. Zieh dir einen Stuhl heran.','コーヒーが入ったよ。椅子をどうぞ。');
  const atlas = t('A map of questions','研究星图','Sternkarte der Fragen','研究の星図');
  const knock = t('Knock three times','敲三下窗','Dreimal klopfen','窓を3回ノック');
  const previous = t('Previous','上一页','Zurück','前へ');
  const next = t('Next','下一页','Weiter','次へ');
  root.innerHTML = `<style>
.zz{--gold:#f4cc88;--pearl:#fbf5e7;--border:#bbbfe03d;--pale:#c6cbe1;--indigo:#11152f;--gap:clamp(28px,5.2vw,90px);isolation:isolate}
.zz :is(button,a){touch-action:manipulation}
.space-main:has(.zz){padding-top:76px}
.space-main .zz>section+section{margin-top:0}
.zz .zz-room,.zz .zz-atlas{background:radial-gradient(ellipse 34% 48% at 66% 50%,#272e60,transparent),var(--indigo);box-shadow:0 0 0 100vmax var(--indigo);clip-path:inset(0 -100vmax);color:var(--pearl)}
.zz .zz-room{display:grid;grid-template-columns:41% 59%;align-items:center;padding-block:clamp(24px,4vw,62px)}
.zz .zz-room h1{font-size:clamp(2.75rem,5.75vw,6.5rem);line-height:1.08;color:var(--pearl);margin:20px 0;letter-spacing:-.035em;text-wrap:balance;hyphens:auto}
.zz:lang(de) .zz-room h1{font-size:clamp(2.25rem,4.7vw,4.5rem)}
.zz:is(:lang(zh),:lang(ja)) .zz-room h1{font-size:clamp(2.2rem,5.3vw,5.3rem);letter-spacing:.02em;line-height:1.2}
.zz .zz-room .eyebrow,.zz .zz-atlas .eyebrow,.zz .zz-room .zz-caption{color:var(--gold)}
.zz .zz-room .zz-lead{color:var(--pale);max-width:31em;font-size:clamp(1rem,1.38vw,1.36rem);text-wrap:pretty}
.zz .zz-actions{display:flex;align-items:center;flex-wrap:wrap;gap:15px 23px;margin-top:26px}
.zz .zz-actions .primary{background:var(--gold);color:var(--indigo);min-height:47px;padding:11px 20px}
.zz .zz-knock{display:flex;gap:7px;align-items:center;min-height:46px;color:var(--pearl)}
.zz .zz-knock i{display:inline-block;width:7px;height:7px;border-radius:100%;border:1px solid var(--gold)}
.zz .zz-knock i:first-of-type{margin-left:5px}
.zz .zz-knock i.on{background:var(--gold);box-shadow:0 0 8px #ffce65}
.zz .zz-art{position:relative;user-select:none}
.zz .zz-art svg{width:100%;height:auto}
.zz .zz-art button{position:absolute;top:6%;left:22%;height:46%;width:56%;border-radius:50% 50% 0 0}
.zz .zz-art .zz-spine{top:81%;left:62%;width:9%;height:16%;min-width:36px;border-radius:8px}
.zz .zz-spine:hover{background:#ffd48818;box-shadow:0 0 22px #ffd48857}
.zz .zz-caption{margin-top:18px;min-height:3.1em;line-height:1.55;font-size:.96rem}
.zz .zz-head{transform-origin:345px 363px;transition:transform .6s cubic-bezier(.22,1.4,.5,1)}
.zz .zz-roll,.zz .zz-wing{transform-origin:388px 390px}
.zz .zz-awake,.zz .zz-up .zz-asleep{display:none}
.zz .zz-up .zz-awake{display:initial}
.zz .zz-up .zz-head{transform:translateY(-19px) rotate(13deg)}
.zz .zz-roll{animation:zz-roll 23s ease-in-out infinite}
.zz .zz-wing{animation:zz-wing 23s ease-in-out infinite}
.zz .zz-steam{animation:zz-steam 3.6s ease-in-out infinite}
.zz .zz-twinkle{animation:zz-star 4.4s ease-in-out infinite alternate}
@keyframes zz-star{to{opacity:.39}}
@keyframes zz-roll{0%,75%,90%,100%{transform:none}80%{transform:rotate(-5deg) scaleY(1.1)}85%{transform:rotate(3deg) scaleY(.94)}}
@keyframes zz-wing{0%,74%,92%,100%{transform:none}80%{transform:rotate(-12deg)}86%{transform:rotate(7deg)}}
@keyframes zz-steam{0%{opacity:0}45%{opacity:.65}100%{opacity:0;transform:translateY(-19px)}}
.zz .zz-atlas{display:grid;grid-template-columns:46% 1fr;gap:5%;border-top:1px solid var(--border);background:var(--indigo);align-items:center;padding:var(--gap) 0}
.zz .zz-map{position:relative;aspect-ratio:1.82;background:radial-gradient(ellipse,#18234e,transparent 71%)}
.zz .zz-map svg{width:100%;height:100%}
.zz .zz-map button{position:absolute;transform:translate(-50%,-10px);display:grid;gap:13px;justify-items:center;text-align:center;width:41%;color:var(--pale);font-size:clamp(.86rem,1.23vw,1.2rem);line-height:1.17;hyphens:auto;padding-bottom:9px}
.zz .zz-map button:before{content:'';border-radius:100%;width:16px;height:16px;margin:2px;box-shadow:0 0 0 1px #acdeff66,0 0 11px #869eda;background:radial-gradient(circle,#c2ddff 27%,transparent 31%)}
.zz .zz-map button[aria-pressed=true],.zz .zz-map button:hover,.zz .zz-to{color:var(--gold)}
.zz .zz-map button[aria-pressed=true]:before{background:var(--gold);box-shadow:0 0 0 7px #ffdd8a12,0 0 0 8px #ffd08987,0 0 27px 5px #ffc57483}
.zz .zz-atlas h2{font-size:clamp(1.72rem,2.5vw,2.9rem);color:var(--pearl);margin:18px 0 21px;text-wrap:balance}
.zz .zz-atlas p{color:var(--pale);font-size:1rem;margin:7px 0;line-height:1.62}
.zz .zz-atlas p b{color:var(--gold);font-weight:540;margin-right:.6em}
.zz .zz-to{margin-top:14px;padding:7px 0;border-bottom:1px solid}
.zz .zz-notebook{scroll-margin-top:calc(var(--nav) + 12px);padding:var(--gap) 0 0}
.zz .zz-spread{display:grid;grid-template-columns:1fr 1fr;align-items:stretch;border-radius:15px;background:#593931;border:6px solid #805139;box-shadow:0 4px 0 #b3885f,0 8px 0 #593931,0 18px 37px #06041a24;margin:24px 0 29px;perspective:1600px}
.zz .zz-sheet{position:relative;color:#24253d;padding:clamp(26px,4.25vw,70px);background:linear-gradient(92deg,#fff9e9,#fffdf4 72%,#f5ebd5 96%,#c9b591);border-radius:10px 3px 3px 10px}
.zz .zz-sheet+.zz-sheet{background:linear-gradient(89deg,#b59e7e,#f4e9d3 4%,#fffdf4 19%,#fff9eb);border-radius:3px 10px 10px 3px}
.zz .zz-sheet+.zz-sheet:after{content:'';position:absolute;top:-2px;right:7%;width:24px;height:37px;background:#9e3938;clip-path:polygon(0 0,100% 0,100% 100%,50% 74%,0 100%)}
.zz .zz-sheet h2{font-size:clamp(1.65rem,2.7vw,3rem);line-height:1.14;margin:18px 0;color:#23223b}
.zz .zz-sheet p{color:#343447;font-size:clamp(1rem,1.2vw,1.22rem);line-height:1.78}
.zz .zz-sheet small{font-size:.8rem;color:#87452c;text-transform:uppercase;letter-spacing:.14em}
.zz .zz-controls,.zz .zz-end{display:flex;align-items:center;justify-content:space-between;gap:10px}
.zz .zz-controls button{min-height:44px;color:var(--mint)}
.zz .zz-controls button:disabled{opacity:.38;cursor:default}
.zz .zz-controls output{font-family:var(--serif);color:var(--accent);font-size:1.18rem}
.zz .zz-end{margin-top:var(--gap);padding:26px 0;border-top:1px solid var(--line);flex-wrap:wrap}
.zz .zz-end a{color:var(--mint)}
.zz .zz-end button{color:var(--accent)}
.zz .zz-secret{scroll-margin-top:calc(var(--nav) + 25px);margin:0 auto 20px;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:32px}
.zz .zz-secret img{border-radius:15px}
.zz .zz-secret h3{margin-bottom:14px}
.zz.zz-still *{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.zz *{animation:none!important;transition:none!important}}
@media(max-width:760px){.space-main:has(.zz){padding-top:68px}}
@media(max-width:800px){
.zz .zz-room,.zz .zz-atlas,.zz .zz-secret{grid-template-columns:1fr;gap:14px}
.zz .zz-room{text-align:center}
.zz .zz-actions,.zz .zz-room .eyebrow{justify-content:center}
.zz .zz-room .zz-lead,.zz .zz-art,.zz .zz-map{margin-inline:auto;width:100%;max-width:520px}
.zz .zz-caption{min-height:1em}
.zz .zz-map{aspect-ratio:1.66}
.zz .zz-room h1{font-size:clamp(2.3rem,10vw,4rem)}
.zz:lang(de) .zz-room h1{font-size:clamp(1.9rem,8vw,3rem)}
.zz:is(:lang(zh),:lang(ja)) .zz-room h1{font-size:clamp(2.1rem,9vw,3.6rem)}
.zz .zz-map button{font-size:.83rem}
.zz .zz-spread{grid-template-columns:1fr;border-width:4px}
.zz .zz-sheet,.zz .zz-sheet+.zz-sheet{background:#fff9ea;border-radius:0;padding:22px 20px}
.zz .zz-sheet+.zz-sheet{padding-top:0}
.zz .zz-sheet+.zz-sheet:after{display:none}
.zz .zz-controls button{font-size:.92rem}
}
</style>
    <div class="zz${quiet?' zz-still':''}">
      <section class="zz-room">
        <div>
          <div class="eyebrow">${c.dragon}</div>
          <h1>${c.study}</h1>
          <p class="zz-lead">${t(
            'I’m Zhizhi, the little white dragon. I keep a notebook for the questions that still bother me after I close my laptop.',
            '我是小白龙白拾枝，叫我枝枝就好。合上电脑还在惦记的问题，我都写在这本笔记里了。',
            'Ich bin Zhizhi, der kleine weiße Drache. Hier schreibe ich die Fragen auf, die mir nach dem Zuklappen des Laptops nicht aus dem Kopf gehen.',
            '小さな白い竜の枝枝です。パソコンを閉じても気になる問いを、このノートに書きとめています。')}</p>
          <div class="zz-actions">
            <button class="primary" data-book>${t('Open the notebook','翻开笔记','Notizbuch öffnen','ノートを開く')} ↓</button>
            <button class="zz-knock"><span>${knock}</span><i></i><i></i><i></i></button>
          </div>
          <p class="zz-caption" role="status">${drink}</p>
        </div>
        <div class="zz-art">
          ${drawArt()}
          <button class="zz-glass" aria-label="${c.knock}" title="${knock}"></button>
          <button class="zz-spine" aria-label="${shelf}" title="${shelf}" data-shelf aria-expanded="false" aria-controls="zz-secret"></button>
        </div>
      </section>
      <section class="zz-atlas">
        <div>
          <div class="eyebrow">${atlas}</div>
          <div class="zz-map" role="group" aria-label="${atlas}">
            <svg viewBox="0 0 600 330" preserveAspectRatio="none" aria-hidden="true" fill="none">
              ${stars(121,600,330)}
              <g stroke="#97bad0" stroke-width="1.2">
                <path d="M40 91L126 184.8L213 53 309 69.3 450 89 474 174.9 559 136" opacity=".73"/>
                <path d="M126 184.8L309 69.3 474 174.9 326 249 126 184.8" stroke-dasharray="3 5" opacity=".56"/>
                <ellipse cx="307" cy="160" rx="276" ry="109" transform="rotate(-12 307 160)" stroke="#ffde9d" opacity=".22"/>
              </g>
              ${[[40,91],[213,53],[450,89],[559,136],[326,249]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.1" fill="#ffe3b7"/>`).join('')}
            </svg>
            ${[[21,56],[51.5,21],[79,53]].map(([x,y],i)=>`<button style="top:${y}%;left:${x}%" data-star="${i}" aria-controls="zz-thought">${notes[i][0]}</button>`).join('')}
          </div>
        </div>
        <div>
          <div id="zz-thought" aria-live="polite"></div>
          <button class="zz-to" data-book>${t('Turn to this note','翻到这篇笔记','Notiz aufschlagen','このページを開く')} ↓</button>
        </div>
      </section>
      <section class="zz-notebook" tabindex="-1" aria-label="${c.note}">
        <div class="eyebrow">${c.note}</div>
        <div class="zz-spread" aria-live="polite"></div>
        <div class="zz-controls">
          <button class="zz-back">← ${previous}</button><output></output><button class="zz-next">${next} →</button>
        </div>
      </section>
      <div class="zz-end">
        <button type="button" aria-expanded="false" aria-controls="zz-secret" data-shelf>✧ ${t('A gold book spine','一本烫金的书','Ein goldener Buchrücken','金色の背表紙')}</button>
        <a href="${link('fish')}">${t('Visit Xiaoyu','去大肥鱼那儿串门','Xiaoyu besuchen','小魚の部屋へ')} →</a>
      </div>
      <section id="zz-secret" class="zz-secret" tabindex="-1" hidden>
        <img src="${link('assets/desk.svg')}" width="940" height="400" alt="" loading="lazy">
        <div><h3>${shelf} · ${c.origin}</h3><p>${c.born}</p><p>${c.child}</p></div>
      </section>
    </div>`;
  const $ = selector => root.querySelector(selector);
  const all = selector => [...root.querySelectorAll(selector)];
  const art = $('.zz-art'), caption = $('.zz-caption'), glass = $('.zz-glass');
  let knocks = 0;
  function knockOnce() {
    knocks = (knocks+1)%4;
    art.classList.toggle('zz-up',knocks === 3);
    if (knocks && !reduce()) glass.animate([{background:'#fff2c422'}, {background:'transparent'}],{duration:330});
    for (const [index,light] of all('.zz-knock i').entries()) light.classList.toggle('on',index<knocks);
    const action = knocks === 3 ? t('Let her sleep','让她继续睡','Weiterschlafen lassen','そっとしておく') : knock;
    $('.zz-knock span').textContent=action;
    glass.setAttribute('aria-label',action);
    glass.title=action;
    caption.textContent = [drink,`${c.knock} · 1 / 3`,`${c.knock} · 2 / 3`,lang==='zh'?'小黄，又两点多了，你怎么还没睡？':c.wake][knocks];
  }
  $('.zz-knock').onclick = glass.onclick = knockOnce;
  const spread = $('.zz-spread'), back = $('.zz-back'), forward = $('.zz-next');
  let current = 0;
  function turn(i) {
    if (i<0 || i>=notes.length) return;
    const direction = i - current;
    current = i;
    const [topic,heading,opening,body,last] = notes[i];
    const [question,first,doubt] = ideas[i];
    all('[data-star]').forEach((node,j)=> node.setAttribute('aria-pressed',String(i===j)));
    $('#zz-thought').innerHTML=`<h2>${question}</h2>
      <p><b>${t('First thought','起初','Erste Idee','最初の考え')}</b>${first}</p>
      <p><b>${t('On reflection','再想想','Beim Weiterdenken','考え直すと')}</b>${doubt}</p>`;
    spread.innerHTML=`<div class="zz-sheet"><small>0${i+1}  ·  ${topic}</small><h2>${heading}</h2><p>${opening}</p></div>
      <div class="zz-sheet"><p>${body}</p><p>${last}</p></div>`;
    if(direction && !reduce()) {
      const leaf = spread.children[direction > 0 ? 1 : 0];
      const edge = direction>0?'left center':'right center';
      leaf.animate([{transformOrigin:edge,transform:'rotateY('+Math.sign(direction)*53+'deg)',opacity:.45},
                    {transformOrigin:edge,transform:'rotateY(0)',opacity:1}],{duration:410,easing:'ease-out'});
    }
    $('.zz-controls output').textContent=`0${i+1}  /  0${notes.length}`;
    back.disabled = !i;
    forward.disabled = i === notes.length-1;
  }
  function visit(node) {
    node.focus({preventScroll:true});
    node.scrollIntoView({block:'start', behavior:reduce()?'instant':'smooth'});
  }
  all('[data-star]').forEach((node,i)=> node.onclick = ()=>turn(i));
  all('[data-book]').forEach(node=>node.onclick = ()=>visit($('.zz-notebook')));
  all('[data-shelf]').forEach(node=>node.onclick = ()=>{
    const secret=$('#zz-secret');
    secret.hidden=!secret.hidden;
    all('[data-shelf]').forEach(btn=>btn.setAttribute('aria-expanded',String(!secret.hidden)));
    if (!secret.hidden) visit(secret);
  });
  back.onclick = ()=>turn(current-1);
  forward.onclick = ()=>turn(current+1);
  let start=null;
  spread.ontouchstart = e=>{ start=e.touches.length===1?e.touches[0]:null; };
  spread.ontouchend = e=>{
    if(!start) return;
    const end = e.changedTouches[0];
    const dx = end.clientX-start.clientX;
    if(Math.abs(dx)>72 && Math.abs(dx)>2*Math.abs(end.clientY-start.clientY)) turn(current-Math.sign(dx));
    start=null;
  };
  turn(0);
};
