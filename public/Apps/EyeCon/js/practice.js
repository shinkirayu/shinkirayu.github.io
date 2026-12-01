/* =====================================================
   EyeCon — Mini-games (window.EC_PRACTICE)
   Nine quick games, three per skill (contrast, alignment, type sizes),
   offered as in-game ads on the desktop (panel feedback: mini-games for
   weak areas). Results and coins go through EC_PRACTICE_HOOKS (app.js).
===================================================== */
(() => {
  const hooks = () => window.EC_PRACTICE_HOOKS || {};
  const AD_MS = 20000; // how long the mini-game ad stays up (its white line counts this down)
  const COINS_PER_ROUND = 4; // a drill pays 4 coins per round right on the first check (paid drills are capped per day in app.js)
  const DRILLS = {
    read:{ skill:'Contrast', name:'Can you read it?', icon:'👀', rounds:3, ad:'Can You Read It?', pitch:'Two designs, one is hard to read. Spot the readable one!', question:'Which one is easier to read? Tap it!' },
    neat:{ skill:'Alignment', name:'Spot the neat one', icon:'📐', rounds:3, ad:'Spot the Neat One!', pitch:'One design has something out of line. Can you spot the tidy one?', question:'Which one looks neater? Tap it!' },
    clear:{ skill:'Typography', name:'Size it right', icon:'🔤', rounds:3, ad:'Size It Right!', pitch:'One design has text that is too small or the wrong size. Pick the clear one!', question:'Which one has better text sizes? Tap it!' },
    passfail:{ skill:'Contrast', name:'Pass or fail?', icon:'✅', rounds:3, ad:'Pass or Fail?', pitch:'Quick-fire! Can everyone read the text? Yes or no!', question:'Can everyone read this text?' },
    swatch:{ skill:'Contrast', name:'Pick the colour', icon:'🎨', rounds:3, ad:'Pick the Colour!', pitch:'Four text colours, one background. Only one is readable. Find it!', question:'Which text colour is readable? Tap it!' },
    oddcard:{ skill:'Alignment', name:'Odd one out', icon:'🔍', rounds:3, ad:'Odd One Out!', pitch:'Six cards, one is out of line. Spot it fast!', question:'Which card is out of line? Tap it!' },
    gaps:{ skill:'Alignment', name:'Even gaps?', icon:'📏', rounds:3, ad:'Even Gaps?', pitch:'Are the gaps between the boxes all the same? Trust your eye!', question:'Are all the gaps the same size?' },
    tiny:{ skill:'Typography', name:'Find the tiny text', icon:'🔎', rounds:3, ad:'Find the Tiny Text!', pitch:'One menu word shrank. Can you find it?', question:'Which word is smaller than the rest? Tap it!' },
    bigenough:{ skill:'Typography', name:'Big enough?', icon:'🔠', rounds:3, ad:'Big Enough?', pitch:'Is the body text big enough to read? Quick, yes or no!', question:'Is the body text big enough to read (16px or more)?' } };
  // A skill can have more than one mini-game: pick one of them at random.
  const drillFor = skill => { const ids = Object.keys(DRILLS).filter(id => DRILLS[id].skill === skill); return ids[Math.floor(Math.random() * ids.length)]; };
  const rnd = n => Math.floor(Math.random() * n);
  const pick = list => list[rnd(list.length)];
  const hsl = (h, s, l) => { s /= 100; l /= 100; const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
    const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return '#' + [0, 8, 4].map(n => Math.round(f(n) * 255).toString(16).padStart(2, '0')).join(''); };

  const modal = document.createElement('div');
  modal.id = 'practice'; modal.className = 'practice hidden';
  modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); modal.setAttribute('aria-labelledby', 'pr-title');
  modal.innerHTML = `<div class="pr-card"><header class="pr-head"><h2 id="pr-title">Mini-game</h2><button type="button" class="pr-close" aria-label="Close mini-game">✕</button></header><div class="pr-body"></div></div>`;
  document.body.appendChild(modal);
  const body = modal.querySelector('.pr-body'), title = modal.querySelector('#pr-title');
  let cleanup = null;
  const view = (name, html) => { cleanup?.(); cleanup = null; title.textContent = name; modal.classList.toggle('pr-ad-mode', !name); body.innerHTML = html; body.scrollTop = 0; };

  // Result, in the same purple style as the ad that started it; pays the coins.
  function finish(id, firstTry, rounds){
    const d = DRILLS[id];
    hooks().record?.({ kind:'drill', skill:d.skill, correct:firstTry, total:rounds });
    const coins = hooks().reward?.(firstTry * COINS_PER_ROUND) || 0;
    view('', `<div class="pr-splash"><div class="pr-splash-hero"><span class="pr-splash-icon" aria-hidden="true">${d.icon}</span>
        ${coins ? `<span class="pr-ad-burst big"><b>+${coins}</b><small>coins</small></span>` : ''}</div>
        <h3>${firstTry === rounds ? 'Perfect!' : firstTry >= rounds / 2 ? 'Nice work!' : 'Good try!'}</h3>
        <p class="pr-splash-score"><b>${firstTry} / ${rounds}</b> right on the first try</p>
        <p>${firstTry === rounds ? 'This skill is in good shape.' : firstTry >= rounds / 2 ? 'One more run will lock it in.' : 'Read the guidebook page for this skill, then try again.'}</p>
        ${coins ? `<p class="pr-splash-deal"><b>+${coins} coins</b> added to your wallet.</p>` : `<p class="pr-splash-deal">No coins this time: today's 3 paid mini-games are used up, or no round was right first try.</p>`}
        <button type="button" class="pr-ad-cta big" id="pr-done">${coins ? 'Collect' : 'Done'}</button></div>`);
    body.querySelector('#pr-done').addEventListener('click', close);
    body.querySelector('#pr-done').focus();
  }

  // ---------------- Spot-the-better-design games (after cantunsee.space) ----------------
  // Every mini-game is the same quick game: the same small UI twice, one has a design mistake,
  // click the better one. Mistakes start obvious and get a little subtler each round; after the
  // click both versions are labelled with what was right or wrong.
  const ratioOf = (a, b) => window.WCAG.contrastRatio(a, b);
  // A colour of hue h whose contrast with bg is as close to `target` as possible, on the darker
  // side of bg when that can reach the target, else on the lighter side.
  function colourAt(bg, target, h, sat){
    const bgL = window.WCAG.relativeLuminanceHex(bg);
    const lum = m => window.WCAG.relativeLuminanceHex(hsl(h, sat, m));
    const search = dark => { let lo = 0, hi = 100; for(let i = 0; i < 30; i++){ const m = (lo + hi) / 2, r = dark ? (bgL + .05) / (lum(m) + .05) : (lum(m) + .05) / (bgL + .05); if(dark ? r > target : r < target) lo = m; else hi = m; } return hsl(h, sat, (lo + hi) / 2); };
    const darkMax = (bgL + 0.05) / 0.05, lightMax = 1.05 / (bgL + 0.05);
    return search(darkMax >= target || darkMax >= lightMax);
  }
  const ease = (round, rounds, from, to) => from + (to - from) * (round / (rounds - 1));

  // Each round builder returns { good, bad, why, goodTag, badTag }: two HTML versions and the reveal.
  const GAMES = {
    // Contrast: one version's text is below the WCAG AA minimum.
    read(round, rounds){
      const uis = [
        { what:'button text', large:false, bg:h => hsl(h, 65, 42), html:(c, bg, h) => `<div class="rd-card"><p class="rd-title">Invite friends to this chat?</p><span class="rd-btn" style="background:${bg};color:${c}">Invite friends</span><span class="rd-link">Skip</span></div>` },
        { what:'time stamp', large:false, bg:() => '#ffffff', html:(c, bg, h) => `<div class="rd-card rd-row"><span class="rd-avatar" style="background:${hsl(h, 55, 60)}"></span><span><b class="rd-name">Michelle Evans</b><span class="rd-sub" style="color:${c}">2 hours ago</span></span></div>` },
        { what:'message', large:false, bg:h => hsl(h, 75, 45), html:(c, bg) => `<div class="rd-card rd-chat"><span class="rd-bubble" style="background:${bg};color:${c}">See you at the café at 3?</span><span class="rd-bubble them">Sounds good!</span></div>` },
        { what:'placeholder', large:false, bg:() => '#ffffff', html:(c, bg, h) => `<div class="rd-card"><span class="rd-label">Email</span><span class="rd-field" style="color:${c}">you@example.com</span><span class="rd-btn" style="background:${hsl(h, 60, 34)};color:#fff">Sign up</span></div>` },
        { what:'headline', large:true, bg:h => hsl(h, 55, 30), html:(c, bg) => `<div class="rd-card rd-hero" style="background:${bg}"><b class="rd-big" style="color:${c}">Summer Sale</b><span class="rd-hero-sub">Up to 50% off this week</span></div>` },
      ];
      const ui = pick(uis), h = rnd(360), bg = ui.bg(h), need = ui.large ? 3 : 4.5;
      const badC = colourAt(bg, ease(round, rounds, 1.2, need * 0.45), (h + 180) % 360, 15);
      const goodC = colourAt(bg, Math.min(7, need * 1.4), (h + 180) % 360, 15);
      const b = ratioOf(badC, bg), g = ratioOf(goodC, bg);
      return { good:ui.html(goodC, bg, h), bad:ui.html(badC, bg, h), goodTag:`${g.toFixed(1)}:1 ✓`, badTag:`${b.toFixed(1)}:1 ✗`,
        why:`The ${ui.what} is ${ui.large ? 'large text, so it needs 3:1' : 'normal text, so it needs 4.5:1'}. The faint one only has ${b.toFixed(1)}:1.` };
    },
    // Alignment: one item is off the line, or one gap is wider.
    neat(round, rounds){
      const off = Math.round(ease(round, rounds, 40, 24) / 8) * 8, h = rnd(360), tint = hsl(h, 60, 88), ink = hsl(h, 50, 30);
      const layouts = [
        { what:'One card sits lower than the others.', html:bad => `<div class="rd-card"><b class="rd-name">Best sellers</b><div class="nt-row">${[0,1,2].map(i => `<span class="nt-box" style="background:${tint};margin-top:${bad && i === 1 ? off : 0}px"></span>`).join('')}</div></div>` },
        { what:'One gap in the menu is wider.', html:bad => `<div class="rd-card"><div class="nt-nav" style="color:${ink}">${['Home','Shop','About','Help'].map((t, i) => `<span style="margin-left:${i ? (bad && i === 2 ? 16 + off : 16) : 0}px">${t}</span>`).join('')}</div><span class="nt-line" style="background:${tint}"></span><span class="nt-line short" style="background:${tint}"></span></div>` },
        { what:'One label sticks out from the left edge.', html:bad => `<div class="rd-card">${['Name','Email','Phone'].map((t, i) => `<span class="rd-label" style="margin-left:${bad && i === 1 ? off : 0}px">${t}</span><span class="nt-field"></span>`).join('')}</div>` },
        { what:'One icon is out of line.', html:bad => `<div class="rd-card">${['Messages','Photos','Settings'].map((t, i) => `<span class="nt-item"><span class="nt-icon" style="background:${hsl(h + i * 40, 60, 55)};margin-left:${bad && i === 2 ? off : 0}px"></span>${t}</span>`).join('')}</div>` },
      ];
      const l = pick(layouts);
      return { good:l.html(false), bad:l.html(true), goodTag:'Lined up ✓', badTag:`${off}px off ✗`, why:`${l.what} Shared edges and equal gaps make a page look tidy.` };
    },
    // Typography: sizes are too small, out of order, or don't match.
    clear(round, rounds){
      const h = rnd(360), ink = '#1f1f24', accent = hsl(h, 60, 40);
      const kinds = [
        () => { const small = Math.round(ease(round, rounds, 10, 12));
          return { html:bad => `<div class="rd-card"><b style="font-size:24px;color:${ink}">Weekend Market</b><span style="font-size:${bad ? small : 16}px;color:${ink};line-height:1.4">Fresh fruit, bread and flowers from local farms every Saturday.</span></div>`,
            goodTag:'Body 16px ✓', badTag:`Body ${small}px ✗`, why:`Body text should be at least 16px. The other one is only ${small}px, which is hard to read.` }; },
        () => { const t = Math.round(ease(round, rounds, 12, 14));
          return { html:bad => `<div class="rd-card"><b style="font-size:${bad ? t : 28}px;color:${ink}">Big News!</b><span style="font-size:18px;color:${accent};font-weight:700">Our new app is here</span><span style="font-size:16px;color:${ink}">Download it today and get a free month.</span></div>`,
            goodTag:'Title biggest ✓', badTag:'Title too small ✗', why:'The title should be the biggest text, so readers know where to start.' }; },
        () => { const odd = Math.round(ease(round, rounds, 10, 12));
          return { html:bad => `<div class="rd-card"><b class="rd-name">Menu</b>${['Coffee','Tea','Juice','Water'].map((t, i) => `<span style="font-size:${bad && i === 2 ? odd : 18}px;color:${ink}">${t}</span>`).join('')}</div>`,
            goodTag:'All match ✓', badTag:`One is ${odd}px ✗`, why:'Items that do the same job should be the same size. One item in the other menu is smaller.' }; },
      ];
      const k = pick(kinds)();
      return { good:k.html(false), bad:k.html(true), goodTag:k.goodTag, badTag:k.badTag, why:k.why };
    },
  };

  // ---------------- More game types ----------------
  // Every round builder returns either an A/B pair { good, bad, goodTag, badTag, why } or a
  // choice { stage?, options:[{ html, tag }], correct, why, layout } where layout is 'pair',
  // 'grid' (spot the odd one) or 'buttons' (answer buttons under a stage, like a yes/no quiz).
  const swatchText = (c, bg, size = 18) => `<span class="ch-swatch" style="background:${bg};color:${c};font-size:${size}px">Aa</span>`;
  Object.assign(GAMES, {
    // Contrast, yes/no (after the Kontrast quiz): is this text readable enough?
    passfail(round, rounds){
      const h = rnd(360), large = rnd(3) === 0, need = large ? 3 : 4.5, passes = rnd(2) === 1;
      const bg = pick([hsl(h, 60, 92), hsl(h, 55, 25), hsl(h, 65, 45), '#ffffff']);
      const target = passes ? Math.min(7, need * ease(round, rounds, 2, 1.5)) : need * ease(round, rounds, .3, .55);
      const c = colourAt(bg, target, (h + 150) % 360, 20), r = ratioOf(c, bg);
      const sample = `<div class="pf-sample" style="background:${bg};color:${c}"><b style="font-size:${large ? 28 : 18}px">${large ? 'Big Weekend Sale' : 'Your order ships tomorrow.'}</b><small>${large ? 'large text: needs 3:1' : 'normal text: needs 4.5:1'}</small></div>`;
      const ok = r >= need;
      return { stage:sample, layout:'buttons', correct:ok ? 0 : 1,
        options:[{ html:'✓ Readable', tag:`${r.toFixed(1)}:1` }, { html:'✗ Too faint', tag:`${r.toFixed(1)}:1` }],
        why:`It is ${r.toFixed(1)}:1. ${large ? 'Large' : 'Normal'} text needs ${need}:1, so it ${ok ? 'passes' : 'fails'}.` };
    },
    // Contrast, pick a colour (after method.ac Color): which text colour works on this background?
    swatch(round, rounds){
      const h = rnd(360), bg = pick([hsl(h, 70, 88), hsl(h, 60, 30), hsl(h, 70, 50)]);
      const near = ease(round, rounds, .3, .5), cols = [colourAt(bg, 5.5, (h + 180) % 360, 25)];
      for(let i = 0; i < 3; i++) cols.push(colourAt(bg, 4.5 * near * (0.6 + i * 0.2), (h + 60 + i * 90) % 360, 40));
      const order = [0, 1, 2, 3].sort(() => Math.random() - .5);
      return { layout:'grid', correct:order.indexOf(0),
        options:order.map(i => ({ html:swatchText(cols[i], bg, 28), tag:`${ratioOf(cols[i], bg).toFixed(1)}:1` })),
        why:`Only one colour reaches 4.5:1 here (${ratioOf(cols[0], bg).toFixed(1)}:1). The others look nice but are too faint.` };
    },
    // Alignment, spot the odd one: one card in the grid is out of line.
    oddcard(round, rounds){
      const off = Math.round(ease(round, rounds, 40, 24) / 8) * 8, h = rnd(360), odd = rnd(6), axis = rnd(2) ? 'top' : 'left';
      return { layout:'grid', correct:odd, cols:3,
        options:Array.from({ length:6 }, (_, i) => ({ html:`<span class="oc-card"><i style="background:${hsl(h + i * 20, 60, 75)};margin-${axis}:${i === odd ? off : 0}px"></i><b style="margin-${axis}:${i === odd ? off : 0}px"></b></span>`, tag:i === odd ? `${off}px off` : '' })),
        why:`That card is ${off}px ${axis === 'top' ? 'lower' : 'to the right'}. Items in a grid share the same edges.` };
    },
    // Alignment, yes/no: are the gaps even?
    gaps(round, rounds){
      const even = rnd(2) === 1, diff = Math.round(ease(round, rounds, 40, 24) / 8) * 8, base = pick([16, 24]), at = 1 + rnd(2);
      const gapsList = [0, 1, 2].map(i => even || i !== at ? base : base + diff), h = rnd(360);
      const row = `<div class="gp-row">${[0, 1, 2, 3].map(i => `<span style="background:${hsl(h, 60, 70)};margin-left:${i ? gapsList[i - 1] : 0}px"></span>`).join('')}</div>`;
      return { stage:`<div class="rd-card">${row}</div>`, layout:'buttons', correct:even ? 0 : 1,
        options:[{ html:'✓ Even gaps', tag:gapsList.join(' / ') + 'px' }, { html:'✗ Uneven', tag:gapsList.join(' / ') + 'px' }],
        why:`The gaps are ${gapsList.join(', ')}px. ${even ? 'All the same, so the row looks tidy.' : 'One is wider, so the row looks messy.'}` };
    },
    // Typography, spot the odd one: one menu item is smaller than the rest.
    tiny(round, rounds){
      const small = Math.round(ease(round, rounds, 10, 12)), odd = rnd(5), words = ['Home', 'Shop', 'Stories', 'About', 'Help'];
      return { layout:'grid', correct:odd, cols:5,
        options:words.map((w, i) => ({ html:`<span class="tn-word" style="font-size:${i === odd ? small : 18}px">${w}</span>`, tag:i === odd ? `${small}px` : '18px' })),
        why:`"${words[odd]}" is ${small}px while the others are 18px. Items that do the same job should be the same size.` };
    },
    // Typography, yes/no: is this body text big enough (16px or more)?
    bigenough(round, rounds){
      const ok = rnd(2) === 1, size = ok ? pick([16, 18]) : Math.round(ease(round, rounds, 10, 12));
      return { stage:`<div class="rd-card"><b style="font-size:24px;color:#1f1f24">Weekend Market</b><span style="font-size:${size}px;color:#1f1f24;line-height:1.45">Fresh fruit, bread and flowers from local farms, every Saturday morning.</span></div>`,
        layout:'buttons', correct:ok ? 0 : 1, options:[{ html:'✓ Big enough', tag:`${size}px` }, { html:'✗ Too small', tag:`${size}px` }],
        why:`The body text is ${size}px. Body text should be at least 16px, so it is ${ok ? 'fine' : 'too small'}.` };
    },
  });

  // Plays any game: an A/B pair is turned into a two-option choice with a random side.
  function playGame(id){
    const d = DRILLS[id], rounds = d.rounds;
    let round = 0, right = 0;
    const draw = () => {
      let r = GAMES[id](round, rounds);
      if(r.good){ const g = rnd(2), opts = [{ html:r.good, tag:r.goodTag }, { html:r.bad, tag:r.badTag }];
        r = { layout:'pair', correct:g, options:g ? opts.reverse() : opts, why:r.why }; }
      const L = r.layout, list = L === 'pair' ? 'rd-pair' : L === 'grid' ? 'rd-grid' : 'rd-answers';
      view(d.name, `<div class="mg">
        <div class="mg-top"><ol class="mg-dots" aria-label="Round ${round + 1} of ${rounds}">${Array.from({ length:rounds }, (_, i) => `<li class="${i < round ? 'past' : i === round ? 'on' : ''}"></li>`).join('')}</ol>
          <p class="mg-q">${d.question}</p></div>
        ${r.stage ? `<div class="mg-stage">${r.stage}</div>` : ''}
        <div class="${list}"${r.cols ? ` style="--cols:${r.cols}"` : ''}>${r.options.map((o, i) => `<button type="button" class="rd-pick" data-i="${i}"${L === 'pair' ? ` aria-label="Design ${i ? 'B' : 'A'}"` : ''}>${o.html}<span class="rd-verdict" hidden></span></button>`).join('')}</div>
        <p class="sr-only" id="pr-msg" role="status"></p>
        <div class="mg-foot"><button type="button" class="mg-next" id="pr-check">${round + 1 < rounds ? 'Next ▸' : 'See result ▸'}</button></div></div>`);
      const box = body.querySelector('.' + list), picks = [...box.querySelectorAll('.rd-pick')];
      picks.forEach(btn => btn.addEventListener('click', () => {
        if(box.classList.contains('done')) return;
        box.classList.add('done');
        const chosen = +btn.dataset.i, ok = chosen === r.correct;
        if(ok) right++;
        // Pairs label both sides; grids and answer buttons label only the right one and the pick.
        picks.forEach((b, i) => { const tag = r.options[i].tag;
          if(i === r.correct) b.classList.add('good'); else if(i === chosen) b.classList.add('bad');
          if(tag && (L === 'pair' || (i === r.correct || i === chosen) && !(L === 'buttons' && i !== r.correct))){ const v = b.querySelector('.rd-verdict'); v.hidden = false; v.textContent = tag; } });
        body.querySelector('#pr-msg').textContent = (ok ? 'Right. ' : 'Not quite. ') + r.why; // screen readers only; the tags show it on screen
        window.EC_SOUND?.play(ok ? 'equip' : 'error');
        const next = body.querySelector('#pr-check'); next.classList.add('show'); next.focus(); // its space is kept, so nothing jumps
        next.addEventListener('click', () => { round++; round < rounds ? draw() : finish(id, right, rounds); });
      }));
    };
    draw();
  }

  function open(){ modal.classList.remove('hidden'); modal.querySelector('.pr-close').focus(); }
  function close(){ cleanup?.(); cleanup = null; modal.classList.add('hidden'); }
  modal.querySelector('.pr-close').addEventListener('click', close);
  addEventListener('keydown', e => { if(e.key === 'Escape' && !modal.classList.contains('hidden')) close(); });


  // drill(skill) plays one of that skill's mini-games; drill(id) plays that one.
  const drill = key => { open(); playGame(DRILLS[key] ? key : drillFor(key)); };

  // Mini-game invite, styled like an in-game ad: a banner at the bottom right; clicking it
  // opens an ad splash with Play now / No thanks.
  function invite(skill){
    if(document.getElementById('pr-invite') || !modal.classList.contains('hidden')) return false;
    const id = DRILLS[skill] ? skill : drillFor(skill), d = DRILLS[id], max = d.rounds * COINS_PER_ROUND; // a skill, or one game's id (admin testing)
    const n = document.createElement('div');
    n.id = 'pr-invite'; n.className = 'pr-ad'; n.setAttribute('role', 'button'); n.tabIndex = 0;
    n.setAttribute('aria-label', `Ad: ${d.ad} Win up to ${max} coins. Play now`);
    n.innerHTML = `<span class="pr-ad-tag">AD</span><button type="button" class="pr-ad-x" aria-label="Close ad">✕</button>
      <span class="pr-ad-icon" aria-hidden="true">${d.icon}</span>
      <span class="pr-ad-copy"><b>${d.ad}</b><small>Win up to ${max} coins · free to play</small></span>
      <span class="pr-ad-timer" aria-hidden="true" style="animation-duration:${AD_MS}ms"></span>`;
    const go = e => {
      if(e.target.closest('.pr-ad-x')){ n.remove(); return; }
      n.remove(); open();
      view('', `<div class="pr-splash"><span class="pr-ad-tag">AD</span>
          <div class="pr-splash-hero"><span class="pr-splash-icon" aria-hidden="true">${d.icon}</span><span class="pr-ad-burst big" aria-hidden="true"><b>+${max}</b><small>coins</small></span></div>
          <h3>${d.ad}</h3><p>${d.pitch}</p>
          <p class="pr-splash-deal">Win up to <b>${max} coins</b>. Free to play, takes about a minute.</p>
          <button type="button" class="pr-ad-cta big" id="pr-play">Play now ▸</button></div>`);
      body.querySelector('#pr-play').addEventListener('click', () => drill(id));
      body.querySelector('#pr-play').focus();
    };
    n.addEventListener('click', go);
    n.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); go(e); } });
    document.body.appendChild(n);
    window.EC_SOUND?.play('newMail');
    setTimeout(() => n.remove(), AD_MS);
    return true;
  }

  window.EC_PRACTICE = { close, drill, invite, games:Object.entries(DRILLS).map(([id, d]) => ({ id, skill:d.skill, name:d.name })) };
})();
