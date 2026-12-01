/* =====================================================
   EyeCon — Player profile persistence (localStorage)
   Exposes window.EC_STORE
===================================================== */
(function(){
  const KEY = 'eyecon_profile_v1';
  const UPGRADES = [
    { id:'grid-buddy', icon:'🧲', name:'Grid Buddy', price:110, description:'Starts every mission with the grid and snap switched on.' },
    { id:'guide-radar', icon:'📐', name:'Guide Radar', price:150, description:'Starts missions with alignment guides and the issue scanner on.' },
    { id:'studio-notes', icon:'🗒️', name:'Studio Notes', price:90, description:'Shows exact mission targets beside your canvas.' },
    // Daily capacity: 3 accepted projects a day, 4 with the first desk upgrade, 5 with the second.
    { id:'desk-4', icon:'🗂️', name:'Second Monitor', price:350, capacity:true, description:'Accept up to 4 freelance projects a day (from 3).' },
    { id:'desk-5', icon:'🖥️', name:'Studio Assistant', price:700, capacity:true, requires:'desk-4', description:'Accept up to 5 freelance projects a day (from 4).' },
  ];

  const BADGES = [
    { id:'first_job',    emoji:'🎓', name:'First Day',        cond:p => p.history.length >= 1 },
    { id:'perfectionist',emoji:'💎', name:'Perfectionist',    cond:p => p.history.some(h => h.grade === 'S+') },
    { id:'five_jobs',    emoji:'📁', name:'Five Projects',    cond:p => p.history.length >= 5 },
    { id:'all_novice',   emoji:'🌱', name:'Junior Cleared',   cond:p => window.EC_LEVELS.filter(l=>l.tier==='novice').every(l=>p.completed.includes(l.id)) },
    { id:'contrast_king',emoji:'◐',  name:'Contrast Champion',cond:p => p.history.filter(h=>h.scores && h.scores.contrast>=95).length >= 3 },
    { id:'no_mistakes',  emoji:'✨', name:'Flawless Run',     cond:p => p.history.some(h => h.score >= 98) },
    { id:'graduate',     emoji:'🏆', name:'Studio Graduate',  cond:p => p.completed.length >= window.EC_LEVELS.length },
    { id:'collector',    emoji:'🎨', name:'Collector',        cond:p => p.inventory.length >= 10 },
    { id:'legendary_pull',emoji:'🌟',name:'Legendary Find',   cond:p => p.inventory.some(id => { const it=window.EC_COSMETICS.getItem(id); return it && it.rarity==='legendary'; }) },
  ];

  function xpForLevel(level){
    // XP required to go from `level` to `level+1`
    return 100 + (level-1) * 60;
  }

  function levelFromTotalXp(totalXp){
    let level = 1, remaining = totalXp;
    while(remaining >= xpForLevel(level)){
      remaining -= xpForLevel(level);
      level++;
    }
    return { level, xpIntoLevel: remaining, xpForNext: xpForLevel(level) };
  }

  function defaultProfile(){
    const startingItems = Object.values(window.EC_COSMETICS.CATEGORY_DEFAULT);
    return {
      totalXp: 0,
      currency: 100, // small starter balance so the shop isn't empty on day one
      completed: [],       // level ids completed
      history: [],         // {levelId, name, date, score, grade, scores:{...}}
      unlockedBadges: [],
      inventory: startingItems.slice(),          // owned cosmetic item ids
      upgrades: [],                              // permanent, non-random editing assists
      daily: { date:'', streak:0 },
      onboarding: { seen:false },                 // first-day guide / intro email
      equipped: Object.assign({ decor: [], poster: [] }, window.EC_COSMETICS.CATEGORY_DEFAULT),
      shopCart: { date:'', ids:[] },
      purchases: [],
      designs: {},                               // levelId -> last approved design (for the Browser app)
      settings: defaultSettings(),
    };
  }

  // Settings only (no progress/currency/inventory) — used both to seed a
  // fresh profile and to back the Settings screen's "Reset to Default" button.
  function defaultSettings(){
    return {
      theme: 'default',   // 'default' | 'hc'
      uiScale: 1,
      reduceMotion:false,
      timedMode:false,
      soundEnabled:true,
      soundVolume:0.6,
      musicEnabled:true,
      musicVolume:0.28,
      particles:'full',    // off|reduced|full
    };
  }

  function load(){
    try{
      const raw = localStorage.getItem(KEY);
      if(!raw) return defaultProfile();
      const parsed = JSON.parse(raw);
      const base = defaultProfile();
      const merged = Object.assign({}, base, parsed, {
        settings: Object.assign({}, base.settings, parsed.settings||{}),
        equipped: Object.assign({}, base.equipped, parsed.equipped||{}),
        pity: Object.assign({}, base.pity, parsed.pity||{}),
        inventory: Array.isArray(parsed.inventory) ? parsed.inventory : base.inventory,
        upgrades: Array.isArray(parsed.upgrades) ? parsed.upgrades : base.upgrades,
        daily: Object.assign({}, base.daily, parsed.daily||{}),
        onboarding: Object.assign({}, base.onboarding, parsed.onboarding||{}),
      });
      return merged;
    }catch(e){
      console.warn('EyeCon: could not read save data, starting fresh.', e);
      return defaultProfile();
    }
  }

  function save(profile){
    if(window.EC_PREVIEW) return; // admin preview never touches a real save
    profile.savedAt = new Date().toISOString();
    try{ localStorage.setItem(KEY, JSON.stringify(profile)); }
    catch(e){ console.warn('EyeCon: could not persist save data.', e); }
    window.EC_DB?.queueSave(profile); // mirror to Supabase
  }

  function localDayKey(date){
    const y = date.getFullYear();
    const m = String(date.getMonth()+1).padStart(2,'0');
    const d = String(date.getDate()).padStart(2,'0');
    return `${y}-${m}-${d}`;
  }

  function previousDayKey(date){
    const prior = new Date(date);
    prior.setDate(prior.getDate()-1);
    return localDayKey(prior);
  }

  function claimDailyMissionBonus(profile){
    const today = 'workday-' + workday(profile).day;
    const daily = profile.daily || (profile.daily = { date:'', streak:0 });
    if(daily.date === today) return { bonus:0, streak:daily.streak, claimed:false };
    daily.streak = daily.date === 'workday-' + (workday(profile).day-1) ? daily.streak + 1 : 1;
    daily.date = today;
    return { bonus:20 + Math.min(daily.streak, 7) * 5, streak:daily.streak, claimed:true };
  }

  // Below this star rating the client sends the work back instead of
  // accepting it — the mission stays open in the inbox for a resubmit.
  const REVISION_STAR_THRESHOLD = 3;
  const GOOD_STARS = 4;
  function completedFeedback(profile){
    return (profile.history || []).filter(entry=>entry.missionComplete === true || (entry.missionComplete == null && profile.completed.includes(entry.levelId)));
  }
  // Best approved rating per page, so redoing a page can raise it but never
  // counts twice.
  function bestStars(profile){
    const best = {};
    completedFeedback(profile).forEach(e=>{ best[e.levelId] = Math.max(best[e.levelId] || 0, e.stars || 0); });
    return best;
  }
  function goodFeedbackCount(profile){
    return Object.values(bestStars(profile)).filter(stars=>stars >= GOOD_STARS).length;
  }
  function projectOf(level){ return (window.EC_PROJECTS || []).find(p=>p.id===level.project) || { needsGood:0, pay:40 }; }
  function projectUnlocked(profile, project){ return goodFeedbackCount(profile) >= project.needsGood; }
  // A day is a number of finished (approved) jobs; revisions don't use up the day.
  // Day 1: levels 1-3. Day 2: levels 4-6 (Antoks, Cones, Kolehiyo). Then BEAR ORAS.
  function dailyTaskLimit(profile){
    profile = profile || load();
    if(freelanceActive(profile)) return dailyCapacity(profile);
    if(!TUTORIAL_ONLY) return 3;
    return workday(profile).day > 2 ? 1 : 3;
  }
  function tutorialDone(profile){ return window.EC_LEVELS.filter(l => l.levelNumber <= 3).every(l => profile.completed.includes(l.id)); }
  function workday(profile){
    if(!profile.workday) profile.workday={day:1,submissions:0,reviews:[],coins:0,xp:0};
    return profile.workday;
  }
  function beginWorkSubmission(profile){
    if(profile.pendingClientReply || profile.readyReply) return false;
    if(freelanceActive(profile)) return !market(profile).ended;
    return workday(profile).submissions < dailyTaskLimit(profile);
  }
  // Is today finished? Story days end after their jobs; freelance days end when the
  // player says so, or when every accepted project is done and no slot or offer is left.
  function dayOver(profile){
    if(profile.pendingClientReply || profile.readyReply) return false;
    if(!freelanceActive(profile)) return workday(profile).submissions >= dailyTaskLimit(profile);
    const m = market(profile);
    if(m.ended) return true;
    const open = m.accepted.filter(id => !m.done.includes(id));
    const canAccept = m.acceptedToday < dailyCapacity(profile) && m.offers.some(id => !m.accepted.includes(id));
    return !open.length && !canAccept && m.done.length > 0;
  }
  function nextWorkday(profile){
    if(!dayOver(profile)) return false;
    const day=workday(profile);
    profile.workday={day:day.day+1,submissions:0,reviews:[],coins:0,xp:0};
    save(profile);return true;
  }

  // ---------------- Freelance: reputation, daily offers, capacity ----------------
  // After the story (BEAR ORAS), clients write in each day. Reputation decides the
  // offers; store upgrades decide how many can be accepted.
  const STORY_FINAL = 'oras-signin';
  const freelanceLevels = () => (window.EC_LEVELS || []).filter(l => l.freelance);
  function freelanceActive(profile){
    if(!profile.completed.includes(STORY_FINAL)) return false;
    if(profile.storyEndDay == null) profile.storyEndDay = workday(profile).day - 1; // saves from before freelance
    return workday(profile).day > profile.storyEndDay;
  }
  // Rating = average stars of the last 10 client reviews. Revisions count (1-2 stars), so
  // first-try work raises it and a low rating recovers with a few clean easy jobs.
  function reputation(profile){
    const recent = (profile.history || []).slice(0, 10);
    const rating = recent.length ? recent.reduce((s, h) => s + (h.stars || 0), 0) / recent.length : 3;
    const done = freelanceLevels().filter(l => profile.completed.includes(l.id)).length;
    const unlocked = ['easy'];
    if(done >= 2 && rating >= 3.5) unlocked.push('medium');
    if(done >= 5 && rating >= 4.2) unlocked.push('hard');
    const offers = Math.max(2, Math.min(6, 2 + Math.floor(done / 3) + (rating >= 4 ? 1 : 0) + (rating >= 4.6 ? 1 : 0)));
    return { rating, reviews: recent.length, done, unlocked, offers };
  }
  function dailyCapacity(profile){
    return 3 + UPGRADES.filter(u => u.capacity && hasUpgrade(profile, u.id)).length;
  }
  // Same offers all day (seeded by the day number), new ones each morning.
  function seededShuffle(list, seed){
    const out = list.slice();
    for(let i = out.length - 1; i > 0; i--){ seed = (seed * 9301 + 49297) % 233280; const j = Math.floor(seed / 233280 * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
    return out;
  }
  // Random tasks (panel feedback): each time a freelance page is offered, only some of its
  // tasks are asked for. The pieces that belong only to the left-out tasks start already
  // fixed (from the page's own solution), so the same page plays differently each time and
  // every draw stays solvable.
  const goalPieces = g => Object.values(g.check).filter(Array.isArray).flat();
  function pickTasks(level, seed){
    const n = (level.baseGoals || level.goals).length;
    const k = n <= 2 ? n : n - 1 - (n >= 5 ? seed % 2 : 0);
    return seededShuffle(Array.from({ length:n }, (_, i) => i), seed).slice(0, k).sort((a, b) => a - b);
  }
  function buildVariant(level, picks){
    const goals = level.baseGoals || level.goals, base = level.baseElements || level.elements;
    const kept = picks.map(i => goals[i]).filter(Boolean);
    const needed = new Set(kept.flatMap(goalPieces));
    const elements = base.map(el => !needed.has(el.id) && level.solution && level.solution[el.id] ? Object.assign({}, el, level.solution[el.id]) : el);
    return { goals: kept, elements };
  }
  // Put today's draw onto the level objects the mail, editor and grader read.
  function applyVariants(m){
    freelanceLevels().forEach(level => {
      if(!level.baseGoals){ level.baseGoals = level.goals; level.baseElements = level.elements; }
      const picks = m && m.picks && m.picks[level.id], key = picks ? picks.join() : '';
      if(level.variantKey === key) return;
      level.variantKey = key;
      Object.assign(level, picks ? buildVariant(level, picks) : { goals: level.baseGoals, elements: level.baseElements });
    });
  }
  const idSeed = id => [...id].reduce((n, c) => n + c.charCodeAt(0), 0);
  function market(profile){
    const m = marketFor(profile);
    applyVariants(m);
    return m;
  }
  function marketFor(profile){
    const day = workday(profile).day;
    let m = profile.market;
    if(!m || m.day !== day){
      // Accepted but unfinished projects carry over without using a new slot; unaccepted offers expire.
      const carried = m ? m.accepted.filter(id => !m.done.includes(id)) : [];
      const rep = reputation(profile);
      const pool = freelanceLevels().filter(l => rep.unlocked.includes(l.difficulty) && !carried.includes(l.id));
      const fresh = seededShuffle(pool.filter(l => !profile.completed.includes(l.id)), day);
      const replays = seededShuffle(pool.filter(l => profile.completed.includes(l.id)), day + 7);
      const order = [...fresh, ...replays], pick = [];
      // One of each unlocked difficulty first, so easy work never disappears.
      rep.unlocked.forEach(d => { const l = order.find(x => x.difficulty === d); if(l) pick.push(l); });
      order.forEach(l => { if(pick.length < rep.offers && !pick.includes(l)) pick.push(l); });
      // Carried projects keep the tasks they were accepted with; new offers get a fresh draw
      // (and start from the page as drawn, not from an old attempt).
      const picks = {};
      carried.forEach(id => { if(m.picks && m.picks[id]) picks[id] = m.picks[id]; });
      pick.forEach(l => { picks[l.id] = pickTasks(l, day * 31 + idSeed(l.id)); if(profile.revisionDrafts) delete profile.revisionDrafts[l.id]; });
      m = profile.market = { day, offers: pick.map(l => l.id), accepted: carried, acceptedToday: 0, done: [], ended: false, picks };
    }
    return m;
  }
  // Accepting uses one of today's slots; reopening an accepted project is free.
  function acceptProject(profile, id){
    const m = market(profile);
    if(m.accepted.includes(id)) return true;
    if(m.acceptedToday >= dailyCapacity(profile)) return false;
    m.accepted.push(id); m.acceptedToday++;
    save(profile); return true;
  }
  function endFreelanceDay(profile){ market(profile).ended = true; save(profile); }
  // Redoing an already-approved page (to earn a better review) pays half.
  function commissionPay(profile, level){
    // Freelance pay follows the tasks actually asked for (5 per task left out).
    const pay = projectOf(level).pay - (level.baseGoals ? 5 * (level.baseGoals.length - level.goals.length) : 0);
    const base = profile.completed.includes(level.id) ? Math.round(pay/2) : pay;
    return { base, perBonusStar: Math.round(base/4) };
  }
  function commissionPrize(profile, level){ return commissionPay(profile, level).base; }

  function recordSubmission(profile, level, result, elapsedMs){
    const stars = result.stars || window.EC_GRADING.scoreToStars(result.score);
    const missionComplete = stars >= REVISION_STAR_THRESHOLD && (!result.mission || result.mission.complete);
    const pay = commissionPay(profile, level);
    const templates = level.replyTemplates || {};
    const entry = {
      levelId: level.id, name: level.clientName, page: level.pageLabel, date: new Date().toISOString(),
      score: result.score, grade: result.grade, scores: result.categoryScores, stars, missionComplete,
      quote: missionComplete ? (stars >= 5 ? templates.great : templates.ok) : templates.bad,
    };
    profile.history.unshift(entry);
    const needsRevision = !missionComplete;
    const firstClear = missionComplete && !profile.completed.includes(level.id);
    if(firstClear) profile.completed.push(level.id);
    if(missionComplete) profile.totalXp += result.xpAwarded;
    if(missionComplete) workday(profile).submissions++; // only approved jobs use up the day
    if(missionComplete && level.id === STORY_FINAL && profile.storyEndDay == null) profile.storyEndDay = workday(profile).day;
    if(missionComplete && profile.market && profile.market.accepted.includes(level.id) && !profile.market.done.includes(level.id)) profile.market.done.push(level.id);

    // Exactly what the email promised: the client's fee, no star or streak bonus.
    const starBonus = 0;
    const daily = { bonus:0, streak:(profile.daily||{}).streak||0, claimed:false };
    const reward = missionComplete ? pay.base : 0;
    profile.currency += reward;
    const shift=workday(profile);
    entry.workDay=shift.day;
    entry.currencyEarned=reward;
    shift.coins+=reward;
    shift.xp+=missionComplete ? (result.xpAwarded || 0) : 0;
    shift.reviews.push({name:level.clientName,page:level.pageLabel,stars,approved:missionComplete,reward});

    const before = new Set(profile.unlockedBadges);
    BADGES.forEach(b => { if(!before.has(b.id) && b.cond(profile)) profile.unlockedBadges.push(b.id); });
    const newBadges = profile.unlockedBadges.filter(id => !before.has(id));

    save(profile);
    return { newBadges, currencyEarned: reward, stars, needsRevision, missionComplete,
      rewardBreakdown: { base: missionComplete ? pay.base : 0, starBonus, dailyBonus:daily.bonus, elapsedMs }, daily };
  }

  function xpAwardForGrade(grade){
    return { 'S+':160, 'S':130, 'A':100, 'B':70, 'C':45, 'Needs Improvement':20 }[grade] || 20;
  }

  // Emails come from a mix of clients in the order pages are listed. A page
  // is open once its client has written in (enough 4★+ reviews) and that
  // client's previous page is done; the inbox shows the first two, so there
  // are one or two emails at a time. A day holds three submissions. If no
  // new work is left while a client is still out of reach, earlier pages
  // rated below 4★ come back as polish requests to raise those reviews.
  const OPEN_EMAILS = 7;
  function dayKey(date){ return date.toISOString().slice(0,10); }
  function tasksDoneToday(profile, date = new Date()){
    return workday(profile).submissions;
  }
  function nextLockedProject(profile){
    return (window.EC_PROJECTS || []).find(p=>!projectUnlocked(profile, p));
  }
  // ponytail: the 7 Figma jobs only — day 1 is the tutorial (jobs 1–3, one at a time),
  // then jobs 4–7 open from day 2. Set EC_ALL_JOBS (tests) for the full game.
  const TUTORIAL_ONLY = !window.EC_ALL_JOBS;
  function commissionInbox(profile, date = new Date()){
    if(freelanceActive(profile)){
      const m = market(profile), byId = id => window.EC_LEVELS.find(l => l.id === id);
      const open = m.accepted.filter(id => !m.done.includes(id));
      return [...open, ...(m.ended ? [] : m.offers.filter(id => !m.accepted.includes(id)))].map(byId).filter(Boolean);
    }
    if(TUTORIAL_ONLY){
      const byNum = window.EC_LEVELS.filter(l => l.levelNumber <= 7).sort((a,b) => a.levelNumber - b.levelNumber);
      const open = byNum.filter(l => !profile.completed.includes(l.id));
      if(!tutorialDone(profile)) return open.slice(0, 1);            // tutorial: next job only
      if(workday(profile).day === 1) return [];                      // day 1 is over
      // Day 2: job 4 first; once it's done, jobs 5 and 6 arrive together.
      // Day 3+: job 7.
      const day = workday(profile).day;
      const today = open.filter(l => day === 2 ? l.levelNumber <= 6 : true);
      return today[0]?.levelNumber === 4 ? today.slice(0, 1) : today;
    }
    const remaining = Math.max(0, dailyTaskLimit(profile) - tasksDoneToday(profile, date));
    const levels = window.EC_LEVELS.filter(l => !l.freelance); // freelance pages only come as daily offers
    const done = id => profile.completed.includes(id);
    let tasks = levels.filter(level => {
      if(done(level.id) || !projectUnlocked(profile, projectOf(level))) return false;
      const earlier = levels.filter(l => l.project === level.project);
      return earlier.slice(0, earlier.indexOf(level)).every(l => done(l.id));
    }).slice(0, OPEN_EMAILS);
    if(!tasks.length && nextLockedProject(profile)){
      const best = bestStars(profile);
      tasks = levels.filter(l => done(l.id) && (best[l.id] || 0) < GOOD_STARS);
    }
    // Every open email shows; the day still allows only three submissions.
    return remaining ? tasks : [];
  }
  function isPolishTask(profile, level){ return profile.completed.includes(level.id); }

  // What the player needs for the next client, for the inbox and profile.
  function progression(profile, date = new Date()){
    const good = goodFeedbackCount(profile);
    const next = nextLockedProject(profile);
    return {
      good, doneToday: tasksDoneToday(profile, date), dailyLimit: dailyTaskLimit(profile),
      nextProject: next || null, goodNeeded: next ? Math.max(0, next.needsGood - good) : 0,
    };
  }

  // One deterministic selection per UTC day, independent of device or reload.
  const ITEM_PRICES = { common:35, rare:75, epic:140, legendary:240 };
  function dailyShop(date = new Date()){
    const key = date.toISOString().slice(0,10);
    const day = Math.floor(Date.parse(key+'T00:00:00Z')/86400000);
    const defaults = Object.values(window.EC_COSMETICS.CATEGORY_DEFAULT);
    const C=window.EC_COSMETICS;
    const always=C.ITEMS.filter(i=>i.alwaysInShop && !defaults.includes(i.id));
    const groups=C.CATEGORY_ORDER.map(category=>C.ITEMS.filter(i=>i.category===category && !defaults.includes(i.id) && !i.alwaysInShop));
    const catalog=[];
    for(let round=0;round<Math.max(...groups.map(g=>g.length));round++){
      groups.forEach(group=>{ if(group[round]) catalog.push(group[round]); });
    }
    const rotating = Array.from({length:Math.min(5-always.length,catalog.length)}, (_,i)=>catalog[(day*5+i)%catalog.length]);
    const items = [...always, ...rotating];
    return { date:key, items, refreshAt:(day+1)*86400000 };
  }
  function itemPrice(item){ return ITEM_PRICES[item.rarity]; }
  function getCart(profile, date = new Date()){
    const shop = dailyShop(date);
    const cart = profile.shopCart;
    const ids = cart && cart.date === shop.date && Array.isArray(cart.ids) ? cart.ids : [];
    profile.shopCart = { date:shop.date, ids:[...new Set(ids)].filter(id=>shop.items.some(i=>i.id===id) && !profile.inventory.includes(id)) };
    return profile.shopCart;
  }
  function toggleCart(profile, id){
    const cart = getCart(profile);
    if(!dailyShop().items.some(i=>i.id===id) || profile.inventory.includes(id)) return false;
    cart.ids = cart.ids.includes(id) ? cart.ids.filter(v=>v!==id) : [...cart.ids,id];
    save(profile); return true;
  }
  function checkout(profile, expectedDate){
    const shop = dailyShop();
    if(expectedDate !== shop.date){ getCart(profile); save(profile); return {error:'The daily selection refreshed. Choose from the new daily specials.'}; }
    const cart = getCart(profile);
    if(!cart.ids.length) return {error:'Your cart is empty.'};
    const items = cart.ids.map(id=>window.EC_COSMETICS.getItem(id));
    const total = items.reduce((sum,item)=>sum+itemPrice(item),0);
    if(profile.currency < total) return {error:'Not enough coins. Complete a client project to earn more.'};
    profile.currency -= total;
    profile.inventory.push(...items.map(i=>i.id));
    const order = { date:new Date().toISOString(), ids:items.map(i=>i.id), total };
    profile.purchases = [...(Array.isArray(profile.purchases) ? profile.purchases : []),order];
    profile.shopCart = {date:shop.date,ids:[]};
    save(profile);
    return {items,total};
  }

  // Categories where several items can be worn at once, each with its own
  // slot cap — decor (desk stickers) and poster (wall art).
  const MULTI_SLOT_CATEGORIES = { decor: 3, poster: 2 };

  function equipItem(profile, item){
    const slotCap = MULTI_SLOT_CATEGORIES[item.category];
    if(slotCap){
      const list = profile.equipped[item.category] || (profile.equipped[item.category] = []);
      const idx = list.indexOf(item.id);
      if(idx >= 0){ list.splice(idx,1); }
      else {
        if(list.length >= slotCap) return false; // slots full
        list.push(item.id);
      }
    } else {
      profile.equipped[item.category] = item.id;
    }
    save(profile);
    return true;
  }

  function hasUpgrade(profile, id){
    return (profile.upgrades || []).includes(id);
  }

  function buyUpgrade(profile, id){
    const upgrade = UPGRADES.find(u=>u.id===id);
    if(!upgrade || hasUpgrade(profile, id) || profile.currency < upgrade.price) return null;
    if(upgrade.requires && !hasUpgrade(profile, upgrade.requires)) return null;
    profile.currency -= upgrade.price;
    profile.upgrades.push(id);
    save(profile);
    return upgrade;
  }

  // ---------------- Skills report ----------------
  // How the player is doing per skill, from client work (profile.skillLog) and Practice
  // (profile.practiceLog): a way to see learning without a pre-test and post-test.
  const SKILLS = ['Alignment', 'Contrast', 'Typography'];
  function skillStats(profile){
    const rows = SKILLS.map(skill => {
      const client = (profile.skillLog || []).filter(e => e.skill === skill), practice = (profile.practiceLog || []).filter(e => e.skill === skill);
      const sum = (list, k) => list.reduce((n, e) => n + (e[k] || 0), 0);
      const correct = sum(client, 'correct') + sum(practice, 'correct'), total = sum(client, 'total') + sum(practice, 'total');
      return { skill, correct, total, pct: total ? Math.round(correct / total * 100) : null,
        client: { correct: sum(client, 'correct'), total: sum(client, 'total') },
        practice: { correct: sum(practice, 'correct'), total: sum(practice, 'total') },
        firstTry: { n: client.filter(e => e.first && e.correct === e.total).length, of: client.filter(e => e.first).length },
        hints: (profile.skillHints || {})[skill] || 0 };
    });
    // Name a strongest and weakest skill only with enough tasks to mean something.
    const rated = rows.filter(r => r.total >= 3).sort((a, b) => b.pct - a.pct);
    const strong = rated.length >= 2 && rated[0].pct > rated[rated.length - 1].pct ? rated[0].skill : null;
    const weak = strong ? rated[rated.length - 1].skill : null;
    return { rows, strong, weak };
  }

  window.EC_STORE = {
    skillStats,
    workday, beginWorkSubmission, nextWorkday, dayOver, freelanceActive, reputation, dailyCapacity, market, pickTasks, buildVariant, acceptProject, endFreelanceDay,
    load, save, defaultProfile, defaultSettings, levelFromTotalXp, xpForLevel, recordSubmission, xpAwardForGrade, BADGES,
    commissionInbox, commissionPrize, commissionPay, completedFeedback, goodFeedbackCount, bestStars, dailyTaskLimit, progression, isPolishTask, projectUnlocked, GOOD_STARS, dailyShop, itemPrice, getCart, toggleCart, checkout, equipItem, hasUpgrade, buyUpgrade, UPGRADES, MULTI_SLOT_CATEGORIES,
    REVISION_STAR_THRESHOLD,
  };
})();
