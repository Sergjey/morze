(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={А:`.-`,Б:`-...`,В:`.--`,Г:`--.`,Д:`-..`,Е:`.`,Ж:`...-`,З:`--..`,И:`..`,Й:`.---`,К:`-.-`,Л:`.-..`,М:`--`,Н:`-.`,О:`---`,П:`.--.`,Р:`.-.`,С:`...`,Т:`-`,У:`..-`,Ф:`..-.`,Х:`....`,Ц:`-.-.`,Ч:`---.`,Ш:`----`,Щ:`--..`,Ъ:`--.-`,Ы:`-.--`,Ь:`-..-`,Э:`..-..`,Ю:`..--`,Я:`.-.-`},t=Object.keys(e);new Map(Object.entries(e).map(([e,t])=>[t,e]));function n(t){let n=t.toUpperCase();return n===`Ё`?e.Е:e[n]}function r(e,t){return e===t?`ok`:t.startsWith(e)?`prefix`:`wrong`}function i(e){return e[Math.floor(Math.random()*e.length)]}function a(e,t,n=3){let r=[...t.filter(t=>t!==e)].sort(()=>Math.random()-.5).slice(0,n);return r.push(e),r.sort(()=>Math.random()-.5)}var o=[{id:`first_letter`,title:`Первый сигнал`,description:`Угадал первую букву`,icon:`🎯`},{id:`streak_5`,title:`Серия 5`,description:`5 правильных ответов подряд`,icon:`🔥`},{id:`level_1_done`,title:`Старт`,description:`Пройден уровень 1`,icon:`🚀`},{id:`level_5_done`,title:`Полпути`,description:`Пройден уровень 5`,icon:`⭐`},{id:`level_12_done`,title:`Мастер Морзе`,description:`Пройден финальный уровень`,icon:`🏆`},{id:`all_vowels`,title:`Гласные`,description:`Освоены все гласные`,icon:`🅰️`},{id:`alphabet_master`,title:`Алфавит`,description:`Освоены все буквы`,icon:`📡`},{id:`perfect_level`,title:`Идеально`,description:`3 звезды на уровне`,icon:`💎`},{id:`writer`,title:`Оператор`,description:`50 вводов в режиме «Пиши»`,icon:`✍️`},{id:`listener`,title:`Радист`,description:`50 угадываний «Слушай»`,icon:`👂`},{id:`comeback`,title:`Возвращение`,description:`Играл 3 дня подряд`,icon:`📅`},{id:`xp_100`,title:`100 XP`,description:`Набрал 100 опыта`,icon:`✨`},{id:`xp_500`,title:`500 XP`,description:`Набрал 500 опыта`,icon:`🌟`},{id:`no_hints`,title:`Без подсказок`,description:`Уровень без подсказок`,icon:`🧠`},{id:`tutorial_done`,title:`Ученик`,description:`Прошёл обучение`,icon:`📖`}],s=[`А`,`Е`,`И`,`О`,`У`,`Ы`,`Э`,`Ю`,`Я`];function c(e,n){let r=[],i=t=>{e.achievements.includes(t)||(e.achievements.push(t),e.achievementDates[t]=new Date().toISOString(),r.push(t))};return e.stats.totalCorrect>=1&&i(`first_letter`),e.stats.bestStreak>=5&&i(`streak_5`),e.levels[1]?.completed&&i(`level_1_done`),e.levels[5]?.completed&&i(`level_5_done`),e.levels[12]?.completed&&i(`level_12_done`),e.xp>=100&&i(`xp_100`),e.xp>=500&&i(`xp_500`),e.stats.listenCorrect>=50&&i(`listener`),e.stats.writeCorrect>=50&&i(`writer`),e.streakDays>=3&&i(`comeback`),e.tutorialDone&&i(`tutorial_done`),s.every(t=>e.letters[t]?.mastered)&&i(`all_vowels`),t.every(t=>e.letters[t]?.mastered)&&i(`alphabet_master`),n?.stars===3&&i(`perfect_level`),n?.justCompletedLevel&&n.hintsUsed===0&&i(`no_hints`),{save:e,unlocked:r}}function l(e){return o.find(t=>t.id===e)}var u=[{id:`1`,title:`Знакомство`,description:`Узнай точку и тире`,letters:[`Е`,`Т`],modes:[`see`,`listen`],roundsCount:6,passScore:60,xpReward:30},{id:`2`,title:`Е, Т, И, А`,description:`Короткие буквы`,letters:[`Е`,`Т`,`И`,`А`],modes:[`listen`,`write`,`see`],roundsCount:8,passScore:70,xpReward:40,unlockAfter:`1`},{id:`3`,title:`Н, М, О`,description:`Ещё три буквы`,letters:[`Н`,`М`,`О`],modes:[`listen`,`write`],roundsCount:8,passScore:70,xpReward:40,unlockAfter:`2`},{id:`4`,title:`Гласные`,description:`А, О, У, Ы, Э, Ю, Я`,letters:[`А`,`О`,`У`,`Ы`,`Э`,`Ю`,`Я`],modes:[`listen`,`write`,`see`],roundsCount:10,passScore:70,xpReward:50,unlockAfter:`3`},{id:`5`,title:`Согласные 1`,description:`К, Л, С, Р, В, Г`,letters:[`К`,`Л`,`С`,`Р`,`В`,`Г`],modes:[`listen`,`write`],roundsCount:10,passScore:70,xpReward:50,unlockAfter:`4`},{id:`6`,title:`Согласные 2`,description:`Д, Ж, З, П, Ф, Х`,letters:[`Д`,`Ж`,`З`,`П`,`Ф`,`Х`],modes:[`listen`,`write`,`repeat`],roundsCount:10,passScore:70,xpReward:55,unlockAfter:`5`},{id:`7`,title:`Алфавит 1`,description:`Б, Ц, Ч, Ш, Щ`,letters:[`Б`,`Ц`,`Ч`,`Ш`,`Щ`],modes:[`listen`,`write`,`see`],roundsCount:10,passScore:75,xpReward:60,unlockAfter:`6`},{id:`8`,title:`Алфавит 2`,description:`Й, Ъ, Ь`,letters:[`Й`,`Ъ`,`Ь`],modes:[`listen`,`write`,`repeat`],roundsCount:8,passScore:75,xpReward:60,unlockAfter:`7`},{id:`9`,title:`Слова 2 буквы`,description:`Мама, папа, кот`,letters:[`М`,`А`,`П`,`К`,`О`,`Т`],modes:[`word`,`listen`],roundsCount:8,passScore:70,xpReward:70,unlockAfter:`8`},{id:`10`,title:`Слова 3 буквы`,description:`Дом, сок, лес`,letters:[`Д`,`О`,`М`,`С`,`К`,`Л`,`Е`],modes:[`word`,`write`],roundsCount:8,passScore:70,xpReward:75,unlockAfter:`9`},{id:`11`,title:`Скорость`,description:`Все буквы быстрее`,letters:[`А`,`Е`,`И`,`Н`,`О`,`Р`,`С`,`Т`],modes:[`listen`,`repeat`,`write`],roundsCount:12,passScore:80,xpReward:80,unlockAfter:`10`},{id:`12`,title:`Финал`,description:`Весь алфавит!`,letters:`А.Б.В.Г.Д.Е.Ж.З.И.Й.К.Л.М.Н.О.П.Р.С.Т.У.Ф.Х.Ц.Ч.Ш.Щ.Ъ.Ы.Ь.Э.Ю.Я`.split(`.`),modes:[`listen`,`write`,`see`,`repeat`,`word`],roundsCount:12,passScore:80,xpReward:100,unlockAfter:`11`}];function d(e){return u.find(t=>t.id===e)}var f={9:[`МА`,`ПА`,`КО`,`ТО`,`ОН`],10:[`ДОМ`,`СОК`,`ЛЕС`,`МИР`,`СЫН`],12:[`МАМА`,`РАДИО`,`СИГНАЛ`]},p=5,m=.8;function h(e,t){let n=d(t);return n?n.unlockAfter?e.levels[n.unlockAfter]?.completed===!0:!0:!1}function g(e,t,n){let r=e.letters[t]??{correct:0,wrong:0,mastered:!1};n?r.correct++:r.wrong++;let i=r.correct+r.wrong;return r.mastered=r.correct>=p&&i>0&&r.correct/i>=m,{...e,letters:{...e.letters,[t]:r}}}function _(e,t,n,r){return e<r?0:e>=100||n>=5?3:e>=85&&t===0?2:1}function v(e,t,n,r){let i=t.rounds.length,a=i>0?Math.round(t.correct/i*100):0,o=_(a,t.hintsUsed,t.maxStreak,n),s=e.levels[t.levelId]??{stars:0,bestScore:0,completed:!1},c={stars:Math.max(s.stars,o),bestScore:Math.max(s.bestScore,a),completed:o>=1||s.completed},l=o>0?r+o*10:0;return{save:{...e,xp:e.xp+l,levels:{...e.levels,[t.levelId]:c}},stars:o,scorePercent:a}}function y(e){return e[Math.floor(Math.random()*e.length)]}function b(e){let t=[],r=f[e.id];for(let o=0;o<e.roundsCount;o++){let s=y(e.modes);if(r&&r.length>0&&(s===`word`||o%3==2)){let e=r[o%r.length],i=[...r.filter(t=>t!==e).slice(0,3),e].sort(()=>Math.random()-.5);t.push({mode:`word`,word:e,morse:[...e].map(e=>n(e)??``).join(` `),options:i});continue}s===`word`&&(s=`listen`);let c=i(e.letters),l=n(c);s===`listen`||s===`see`||s===`repeat`?t.push({mode:s,letter:c,morse:l,options:a(c,e.letters,3)}):t.push({mode:`write`,letter:c,morse:l})}return t}var x=`morze_save_v1`;function S(){return{version:1,xp:0,levels:{},letters:{},achievements:[],achievementDates:{},settings:{speed:`normal`,sound:!0},lastPlayed:``,streakDays:0,stats:{listenCorrect:0,writeCorrect:0,hintsUsed:0,totalCorrect:0,currentStreak:0,bestStreak:0},tutorialDone:!1}}function C(){try{let e=localStorage.getItem(x);if(!e)return S();let t=JSON.parse(e);return t.version===1?{...S(),...t,settings:{...S().settings,...t.settings}}:S()}catch{return S()}}function w(e){localStorage.setItem(x,JSON.stringify(e))}function T(){localStorage.removeItem(x)}function E(e){let t=new Date().toISOString().slice(0,10);if(e.lastPlayed===t)return e;let n=new Date;n.setDate(n.getDate()-1);let r=n.toISOString().slice(0,10),i=e.lastPlayed===r?e.streakDays+1:1;return{...e,lastPlayed:t,streakDays:i}}function D(e,t){return{...e,settings:{...e.settings,speed:t}}}function O(e,t){return{...e,settings:{...e.settings,sound:t}}}var k={slow:1.6,normal:1,fast:.7};function A(e=`normal`){let t=k[e],n=Math.round(120*t);return{unit:n,dash:n*3,symbolGap:n,letterGap:n*3}}var j=null,M=!1;function N(){return j||=new AudioContext,j}function P(){let e=N();e.state===`suspended`&&e.resume()}function F(e,t){let n=N(),r=n.createOscillator(),i=n.createGain();r.type=`sine`,r.frequency.value=600,i.gain.value=.3,r.connect(i),i.connect(n.destination);let a=n.currentTime;return r.start(a),r.stop(a+e/1e3),new Promise(n=>setTimeout(n,e+A(t).symbolGap))}async function I(e,t=`normal`,n){if(M)return;M=!0;let r=A(t);try{for(let i=0;i<e.length;i++){let a=e[i];n?.(i,a),await F(a===`.`?r.unit:r.dash,t)}await new Promise(e=>setTimeout(e,r.letterGap))}finally{M=!1}}async function L(e,t=`normal`){let r=n(e);r&&await I(r,t)}async function R(e,t=`normal`){for(let n of e)await L(n,t),await new Promise(e=>setTimeout(e,A(t).letterGap))}function z(e,t){let n=t.save.xp%100,r=Math.min(100,n/100*100);e.innerHTML=`
    <div class="logo">📡</div>
    <h1>Азбука Морзе</h1>
    <p class="subtitle">Научись передавать секретные послания!</p>

    <div class="card">
      <div class="stats-row">
        <div class="stat-item"><strong>${t.save.xp}</strong>XP</div>
        <div class="stat-item"><strong>${t.save.streakDays}</strong>дней</div>
        <div class="stat-item"><strong>${t.save.achievements.length}</strong>ачивок</div>
      </div>
      <div style="margin-top:12px">
        <div class="xp-bar-wrap"><div class="xp-bar" style="width:${r}%"></div></div>
      </div>
    </div>

    <div class="home-btns">
      <button class="btn btn-primary" data-action="play">▶ Играть</button>
      <button class="btn btn-secondary" data-action="achievements">🏆 Ачивки</button>
      <button class="btn btn-secondary" data-action="settings">⚙️ Настройки</button>
      ${t.save.tutorialDone?``:`<button class="btn btn-secondary" data-action="tutorial">📖 Обучение</button>`}
    </div>
  `,e.querySelector(`[data-action="play"]`)?.addEventListener(`click`,()=>t.navigate(`map`)),e.querySelector(`[data-action="achievements"]`)?.addEventListener(`click`,()=>t.navigate(`achievements`)),e.querySelector(`[data-action="settings"]`)?.addEventListener(`click`,()=>t.navigate(`settings`)),e.querySelector(`[data-action="tutorial"]`)?.addEventListener(`click`,()=>t.navigate(`tutorial`))}function B(e,t=3){let n=`<div class="stars">`;for(let r=1;r<=t;r++)n+=`<span class="${r<=e?`star-filled`:`star-empty`}">★</span>`;return n+=`</div>`,n}function V(e,t){e.innerHTML=`
    <button class="btn-back" data-action="back">← Назад</button>
    <h1>Уровни</h1>
    <p class="subtitle">Выбери уровень для прохождения</p>
    <div class="level-grid">${u.map(e=>{let n=h(t.save,e.id),r=t.save.levels[e.id]?.stars??0;return`
      <div class="level-card ${n?``:`locked`}" data-level="${e.id}" ${n?``:`aria-disabled="true"`}>
        <div class="level-num">${e.id}</div>
        <div class="level-info">
          <h3>${e.title}</h3>
          <p>${e.description}</p>
          ${r>0?B(r):``}
        </div>
        ${n?`▶`:`🔒`}
      </div>
    `}).join(``)}</div>
  `,e.querySelector(`[data-action="back"]`)?.addEventListener(`click`,()=>t.navigate(`home`)),e.querySelectorAll(`.level-card:not(.locked)`).forEach(e=>{e.addEventListener(`click`,()=>{let n=e.dataset.level;n&&t.startLevel(n)})})}function H(e){return{listen:`Слушай`,see:`Смотри`,write:`Пиши`,repeat:`Повтори`,word:`Слово`}[e]??e}function U(e,t){let i=n(t);return i?r(e,i):`wrong`}function W(e,t){return U(e,t)===`ok`}function G(e,t){let n=``,r=document.createElement(`div`);r.className=`morse-input`,r.textContent=`—`;let i=document.createElement(`div`);i.className=`morse-pad`;let a=document.createElement(`div`);a.className=`morse-pad-row`;let o=document.createElement(`button`);o.className=`btn btn-dot`,o.textContent=`· Точка`,o.type=`button`;let s=document.createElement(`button`);s.className=`btn btn-dash`,s.textContent=`— Тире`,s.type=`button`,a.append(o,s);let c=document.createElement(`div`);c.className=`morse-pad-row`;let l=document.createElement(`button`);l.className=`btn btn-secondary btn-small`,l.textContent=`Стереть`,l.type=`button`;let u=document.createElement(`button`);u.className=`btn btn-primary btn-small`,u.textContent=`Проверить`,u.type=`button`,c.append(l,u),i.append(r,a,c),e.appendChild(i);let d=()=>{r.textContent=n||`—`,t.onInput(n)};o.addEventListener(`click`,()=>{n+=`.`,d()}),s.addEventListener(`click`,()=>{n+=`-`,d()}),l.addEventListener(`click`,()=>{n=``,d(),t.onClear()}),u.addEventListener(`click`,()=>t.onCheck());let f=e=>{e.key===`.`?(n+=`.`,d()):e.key===`-`?(n+=`-`,d()):e.key===`Backspace`?(n=n.slice(0,-1),d()):e.key===`Enter`&&t.onCheck()};return document.addEventListener(`keydown`,f),{setInput(e){n=e,d()},getInput:()=>n,destroy:()=>document.removeEventListener(`keydown`,f)}}function K(e,t){let r=t.session,i=t.getCurrentRound(),a=d(r.levelId),o=r.currentIndex+1,s=r.rounds.length,c=H(i.mode);e.innerHTML=`
    <button class="btn-back" data-action="back">← Выйти</button>
    <div class="progress-bar-wrap">
      <div class="progress-label"><span>Уровень ${a.id}: ${a.title}</span><span>${o}/${s}</span></div>
      <div class="xp-bar-wrap"><div class="xp-bar" style="width:${o/s*100}%"></div></div>
    </div>
    <p class="subtitle">Режим: ${c}</p>

    <div class="play-area card" id="play-area"></div>

    <div class="hint-row">
      <button class="btn btn-secondary btn-small" data-action="hint">💡 Подсказка</button>
      <button class="btn btn-secondary btn-small" data-action="replay">🔊 Ещё раз</button>
    </div>

    <p class="feedback" id="feedback"></p>
  `;let l=e.querySelector(`#play-area`),u=e.querySelector(`#feedback`),f=!1,p=null,m=(e,t)=>{u.textContent=e,u.className=`feedback ${t?`ok`:`err`}`},h=(e=800)=>{setTimeout(()=>{f=!1,t.nextRound()},e)};if(i.mode===`listen`||i.mode===`see`||i.mode===`repeat`||i.mode===`word`){let e=i.mode===`word`,n=e?i.word:i.letter,r=i.morse??``;l.innerHTML=`
      ${i.mode===`see`||i.mode===`word`?`<div class="morse-display">${r}</div>`:``}
      ${i.mode===`see`?``:`<div class="lamp" id="lamp"></div>`}
      ${i.mode===`listen`||i.mode===`repeat`?`<p class="subtitle">Послушай и выбери букву</p>`:``}
      ${e&&i.mode!==`see`?`<p class="subtitle">Угадай слово (${i.word.length} букв)</p>`:``}
      ${e&&i.mode===`see`?`<p class="subtitle">Какое это слово?</p>`:``}
      ${i.mode===`see`?`<p class="subtitle">Какая это буква?</p>`:``}
      <div class="options-grid" id="options"></div>
    `;let a=l.querySelector(`#lamp`),o=l.querySelector(`#options`);(i.mode===`listen`||i.mode===`repeat`)&&(e&&i.word?R(i.word,t.save.settings.speed):I(r,t.save.settings.speed,(e,t)=>{a&&(a.classList.add(`on`),setTimeout(()=>a.classList.remove(`on`),t===`.`?120:360))}));let s=i.options;for(let r of s){let a=document.createElement(`button`);a.className=`option-btn`,a.textContent=r,a.addEventListener(`click`,()=>{if(f)return;f=!0;let o=e?r===i.word:r===i.letter;a.classList.add(o?`correct`:`wrong`),l.querySelectorAll(`.option-btn`).forEach(e=>e.disabled=!0),o?(m(`Отлично! 🎉`,!0),t.answerCorrect(i)):(m(`Правильно: ${n}`,!1),t.answerWrong(i)),h()}),o.appendChild(a)}}else if(i.mode===`write`){l.innerHTML=`
      <p class="subtitle">Набери код для буквы:</p>
      <div class="letter-display">${i.letter}</div>
      <div id="pad-container"></div>
    `;let e=G(l.querySelector(`#pad-container`),{onInput:()=>{},onClear:()=>{},onCheck:()=>{if(f)return;let r=e.getInput();if(U(r,i.letter)===`prefix`&&!W(r,i.letter)){m(`Ещё немного…`,!1);return}f=!0,W(r,i.letter)?(m(`Верно! 🎉`,!0),t.answerCorrect(i)):(m(`Нужно: ${n(i.letter)}`,!1),t.answerWrong(i)),h()}});p=e.destroy}e.querySelector(`[data-action="back"]`)?.addEventListener(`click`,()=>{p?.(),t.session=null,t.navigate(`map`)}),e.querySelector(`[data-action="hint"]`)?.addEventListener(`click`,()=>t.useHint()),e.querySelector(`[data-action="replay"]`)?.addEventListener(`click`,()=>void t.playCurrentSound())}function q(e,t){let n=t.lastResult;e.innerHTML=`
    <h1>Итог уровня</h1>
    <p class="subtitle">${d(t.session?.levelId??``).title}</p>
    <div class="result-stars">${B(n.stars)}</div>
    <div class="card" style="text-align:center">
      <p style="font-size:2rem;font-weight:800">${n.scorePercent}%</p>
      <p class="subtitle">${{0:`Попробуй ещё раз!`,1:`Молодец, уровень пройден!`,2:`Отличный результат!`,3:`Идеально! Ты звезда!`}[n.stars]}</p>
      <p style="margin-top:12px;color:var(--accent)">+${n.xpGain} XP</p>
    </div>
    <button class="btn btn-primary" data-action="map">К уровням</button>
    <button class="btn btn-secondary" data-action="retry">Играть снова</button>
    <button class="btn btn-secondary" data-action="home">На главную</button>
  `;let r=t.session?.levelId;t.session=null,e.querySelector(`[data-action="map"]`)?.addEventListener(`click`,()=>t.navigate(`map`)),e.querySelector(`[data-action="home"]`)?.addEventListener(`click`,()=>t.navigate(`home`)),e.querySelector(`[data-action="retry"]`)?.addEventListener(`click`,()=>{r&&t.startLevel(r)})}function J(e,t){let n=o.map(e=>{let n=t.save.achievements.includes(e.id);return`
      <div class="ach-card ${n?`unlocked`:``}">
        <div class="ach-icon">${n?e.icon:`❓`}</div>
        <div class="ach-title">${n?e.title:`???`}</div>
        <div class="ach-desc">${n?e.description:`Открой, играя`}</div>
      </div>
    `}).join(``);e.innerHTML=`
    <button class="btn-back" data-action="back">← Назад</button>
    <h1>Ачивки</h1>
    <p class="subtitle">${t.save.achievements.length} из ${o.length}</p>
    <div class="achievements-grid">${n}</div>
  `,e.querySelector(`[data-action="back"]`)?.addEventListener(`click`,()=>t.navigate(`home`))}function Y(e,t){let{speed:n,sound:r}=t.save.settings;e.innerHTML=`
    <button class="btn-back" data-action="back">← Назад</button>
    <h1>Настройки</h1>

    <div class="card settings-group">
      <div class="setting-row">
        <span>Скорость сигнала</span>
        <div class="speed-btns">
          <button class="btn btn-secondary ${n===`slow`?`active`:``}" data-speed="slow">Медл.</button>
          <button class="btn btn-secondary ${n===`normal`?`active`:``}" data-speed="normal">Норм.</button>
          <button class="btn btn-secondary ${n===`fast`?`active`:``}" data-speed="fast">Быстр.</button>
        </div>
      </div>
      <div class="setting-row">
        <span>Звук</span>
        <button class="toggle ${r?`on`:``}" data-action="sound" aria-label="Звук"></button>
      </div>
    </div>

    <button class="btn btn-secondary" data-action="reset" style="color:var(--error)">Сбросить прогресс</button>
  `,e.querySelector(`[data-action="back"]`)?.addEventListener(`click`,()=>t.navigate(`home`)),e.querySelectorAll(`[data-speed]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=e.dataset.speed;t.updateSettings(n)})}),e.querySelector(`[data-action="sound"]`)?.addEventListener(`click`,()=>{t.updateSettings(void 0,!t.save.settings.sound)}),e.querySelector(`[data-action="reset"]`)?.addEventListener(`click`,()=>{confirm(`Точно сбросить весь прогресс?`)&&t.resetProgress()})}var X=[{title:`Что такое Морзе?`,text:`Буквы передают короткими и длинными сигналами. Короткий — точка (·), длинный — тире (—).`,demo:`.`},{title:`Буква Е и Т`,text:`Е — одна точка (·). Т — одно тире (—). Послушай!`,demo:`.`},{title:`Буква А`,text:`А — точка, потом тире (.-). Попробуй запомнить!`,demo:`.-`}];function Z(e,t){let n=0,r=()=>{let i=X[n];e.innerHTML=`
      <h1>Обучение</h1>
      <p class="subtitle">Шаг ${n+1} из ${X.length}</p>
      <div class="card tutorial-step">
        <h2>${i.title}</h2>
        <p>${i.text}</p>
        <div class="lamp" id="t-lamp"></div>
        <div class="morse-display">${i.demo}</div>
        <button class="btn btn-secondary" data-action="listen">🔊 Послушать</button>
      </div>
      <div style="display:flex;gap:10px">
        ${n>0?`<button class="btn btn-secondary" data-action="prev">← Назад</button>`:``}
        <button class="btn btn-primary" data-action="next" style="flex:1">
          ${n<X.length-1?`Далее →`:`Начать игру!`}
        </button>
      </div>
      <button class="btn-back" data-action="skip">Пропустить</button>
    `,e.querySelector(`[data-action="listen"]`)?.addEventListener(`click`,()=>{P();let n=e.querySelector(`#t-lamp`);I(i.demo,t.save.settings.speed,()=>{n.classList.add(`on`),setTimeout(()=>n.classList.remove(`on`),200)})}),e.querySelector(`[data-action="prev"]`)?.addEventListener(`click`,()=>{n--,r()}),e.querySelector(`[data-action="next"]`)?.addEventListener(`click`,()=>{n<X.length-1?(n++,r()):t.completeTutorial()}),e.querySelector(`[data-action="skip"]`)?.addEventListener(`click`,()=>t.completeTutorial())};r()}function Q(e,t=3e3){document.querySelector(`.toast`)?.remove();let n=document.createElement(`div`);n.className=`toast`,n.textContent=e,document.body.appendChild(n),setTimeout(()=>n.remove(),t)}function $(e){for(let t of e){let n=l(t);n&&setTimeout(()=>Q(`${n.icon} Ачивка: ${n.title}`),e.indexOf(t)*500)}}function ee(){let e=document.createElement(`div`);e.className=`confetti`;let t=[`#38bdf8`,`#4ade80`,`#fbbf24`,`#a78bfa`,`#f87171`];for(let n=0;n<40;n++){let r=document.createElement(`div`);r.className=`confetti-piece`,r.style.left=`${Math.random()*100}%`,r.style.top=`${-10+Math.random()*20}%`,r.style.background=t[n%t.length],r.style.animationDelay=`${Math.random()*.5}s`,e.appendChild(r)}document.body.appendChild(e),setTimeout(()=>e.remove(),2e3)}new class{save=C();screen=`home`;session=null;lastResult=null;appEl;constructor(){this.appEl=document.getElementById(`app`),this.save=E(this.save),w(this.save),this.save.tutorialDone||(this.screen=`tutorial`),this.render()}navigate(e){this.screen=e,this.render()}startLevel(e){let t=d(e);!t||!h(this.save,e)||(P(),this.session={levelId:e,rounds:b(t),currentIndex:0,score:0,correct:0,hintsUsed:0,streak:0,maxStreak:0},this.screen=`play`,this.render())}getCurrentRound(){return this.session?this.session.rounds[this.session.currentIndex]??null:null}async playCurrentSound(){let e=this.getCurrentRound();!e||!this.save.settings.sound||(P(),e.word?await R(e.word,this.save.settings.speed):e.letter&&await L(e.letter,this.save.settings.speed))}useHint(){if(!this.session)return;let e=this.getCurrentRound();e&&(this.session.hintsUsed++,this.save.stats.hintsUsed++,e.morse&&Q(`Подсказка: начинается с «${e.morse.split(` `)[0]??e.morse[0]}»`),this.playCurrentSound(),w(this.save))}answerCorrect(e){if(!this.session)return;if(this.session.correct++,this.session.streak++,this.session.maxStreak=Math.max(this.session.maxStreak,this.session.streak),this.save.stats.totalCorrect++,this.save.stats.currentStreak=this.session.streak,this.save.stats.bestStreak=Math.max(this.save.stats.bestStreak,this.session.streak),(e.mode===`listen`||e.mode===`see`||e.mode===`repeat`)&&this.save.stats.listenCorrect++,e.mode===`write`&&this.save.stats.writeCorrect++,e.letter)this.save=g(this.save,e.letter,!0);else if(e.word)for(let t of e.word)this.save=g(this.save,t,!0);let{save:t,unlocked:n}=c(this.save);this.save=t,n.length&&$(n),w(this.save)}answerWrong(e){this.session&&(this.session.streak=0,this.save.stats.currentStreak=0,e.letter&&(this.save=g(this.save,e.letter,!1)),w(this.save))}nextRound(){this.session&&(this.session.currentIndex++,this.session.currentIndex>=this.session.rounds.length?this.finishSession():this.render())}finishSession(){if(!this.session)return;let e=d(this.session.levelId),t=this.save.xp,{save:n,stars:r,scorePercent:i}=v(this.save,this.session,e.passScore,e.xpReward);this.save=n;let{save:a,unlocked:o}=c(this.save,{justCompletedLevel:this.session.levelId,stars:r,hintsUsed:this.session.hintsUsed});this.save=a,o.length&&$(o),w(this.save);let s=this.save.xp-t;this.lastResult={stars:r,scorePercent:i,xpGain:s},r===3&&ee(),this.screen=`result`,this.render()}completeTutorial(){this.save.tutorialDone=!0;let{save:e,unlocked:t}=c(this.save);this.save=e,t.length&&$(t),w(this.save),this.navigate(`home`)}updateSettings(e,t){e&&(this.save=D(this.save,e)),t!==void 0&&(this.save=O(this.save,t)),w(this.save),this.render()}resetProgress(){T(),this.save=C(),this.session=null,this.navigate(`home`),Q(`Прогресс сброшен`)}render(){this.appEl.innerHTML=``;let e=document.createElement(`div`);switch(e.className=`screen`,this.screen){case`home`:z(e,this);break;case`map`:V(e,this);break;case`play`:K(e,this);break;case`result`:q(e,this);break;case`achievements`:J(e,this);break;case`settings`:Y(e,this);break;case`tutorial`:Z(e,this);break}this.appEl.appendChild(e)}};