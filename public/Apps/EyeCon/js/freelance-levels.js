/* =====================================================
   EyeCon — Freelance clients (after the story)
   20 extra pages that arrive as daily client offers once BEAR ORAS is done
   (see market() in storage.js). Built with the same kit and goal checks as
   the 7 story levels; levels.js adds them before it normalises everything.
   difficulty: easy (one skill) → medium (two skills) → hard (all three).
   solution: the answer the unit tests apply to prove each page is solvable.
===================================================== */
(window.EC_EXTRA_LEVELS = window.EC_EXTRA_LEVELS || []).push(({ txt, btn, shape, img, goal }) => {
  const PAY = { easy:45, medium:75, hard:110 };
  const TIER = { easy:'novice', medium:'intermediate', hard:'advanced' };
  const TOOLS = { position:'position', color:'color', type:'typography' };
  const box = (id, x, y, w, h, o={}) => shape(id, 'card', x, y, w, h, '#FFFFFF', Object.assign({ radius:12, border:{ width:2, style:'solid', color:'#C9CED6' } }, o));
  // Illustrations (assets/levels/freelance, drawn for EyeCon after real sites): locked decoration,
  // kept clear of graded text so they never change a contrast check.
  const art = (id, name, x, y, w, h, o={}) => img(id, `assets/levels/freelance/${name}.svg`, x, y, w, h, Object.assign({ bgSize:'contain', z:1 }, o));
  const projects = [], levels = [];
  // One client per page: its project row (inbox avatar, pay, tier) comes from the page itself.
  const add = (l) => {
    const pay = PAY[l.difficulty] + 5 * l.goals.length; // bigger scope, bigger fee
    projects.push({ id:l.project, name:l.client, avatarEmoji:`<span class="av-emoji" aria-hidden="true">${l.avatar}</span>`, tier:TIER[l.difficulty], needsGood:0, pay });
    levels.push(Object.assign({ freelance:true, levelNumber:8 + levels.length, attachmentName:l.id + '.png',
      rubric:{ gridColumns:12, gridGutter:24, spacingUnit:8, weights:{} },
      tools:[...new Set(l.skills.map(s => TOOLS[s]))] }, l));
  };
  const G = (label, check, why, hint, extra={}) => Object.assign(goal(label, check, why, ''), { hint }, extra);

  // ---------------- EASY: one skill, a few fixes ----------------
  add({
    id:'brightside-booking', project:'brightside', client:'Brightside Dental', avatar:'🦷', difficulty:'easy', skills:['position'],
    pageLabel:'Booking page', concept:'Even spacing', device:'Tablet',
    emailPreview:'Our booking times look jumbled on tablets.',
    emailBody:`Hello!

Patients book cleanings on our tablet at the front desk. The time slots look jumbled: one sits lower than the rest and the gaps are uneven, so people tap the wrong time.

Could you line the slots up neatly?

Thank you,
— Brightside Dental`,
    canvas:{ w:1024, h:768, bg:'#F2F8FB' },
    elements:[
      shape('bg','background',0,0,1024,768,'#F2F8FB',{z:0}),
      shape('header','card',0,0,1024,80,'#FFFFFF'),
      txt('logo','heading','Brightside Dental',40,24,320,32,24,'#14506B',{fontFamily:'Lilita One',fontWeight:'400',locked:true}),
      txt('title','heading','Pick a time for your cleaning',64,128,720,40,32,'#1D2A33',{fontFamily:'Lato',fontWeight:'700',locked:true}),
      txt('day','body','Tuesday, 14 October',64,184,400,32,20,'#3D4A55',{fontFamily:'Lato',fontWeight:'400',locked:true}),
      btn('slot1','9:00 AM',64,248,192,64,20,'#14506B','#DDEFF6',{fontFamily:'Lato',radius:16,allow:['move']}),
      btn('slot2','10:30 AM',280,248,192,64,20,'#14506B','#DDEFF6',{fontFamily:'Lato',radius:16,allow:['move']}),
      btn('slot3','1:00 PM',512,264,192,64,20,'#14506B','#DDEFF6',{fontFamily:'Lato',radius:16,allow:['move']}),
      btn('slot4','3:30 PM',712,248,192,64,20,'#14506B','#DDEFF6',{fontFamily:'Lato',radius:16,allow:['move']}),
      txt('note','body','All times are in Philippine Standard Time.',64,352,600,32,16,'#3D4A55',{locked:true}),
      art('hero','brightside-hero',640,384,320,320),
      btn('next','Continue',64,640,240,64,20,'#FFFFFF','#14506B',{fontFamily:'Lato',locked:true}),
    ],
    goals:[
      G('Put the four time slots on one line.', {sameY:['slot1','slot2','slot3','slot4']},
        'Choices in one row read as one set, so patients compare them at a glance.', 'One time slot sits lower than the others.'),
      G('Space the time slots evenly, 16–24px apart.', {evenGapsX:['slot1','slot2','slot3','slot4'], minGap:16, maxGap:24},
        'Equal gaps make every choice look equally important.', 'One gap between the slots is wider.'),
    ],
    solution:{ slot3:{ x:496, y:248 } },
    replyTemplates:{ great:'Patients pick the right time on the first tap now. Thank you!', ok:'Neater, thanks.', bad:'The time slots still look jumbled.' },
  });

  add({
    id:'pawpal-signup', project:'pawpal', client:'PawPal', avatar:'🐶', difficulty:'easy', skills:['color'],
    pageLabel:'Sign-up screen', concept:'Readable colors', device:'Phone',
    emailPreview:'Nobody can read our sign-up form outdoors.',
    emailBody:`Hi there,

PawPal connects pet owners with walkers. People sign up on their phones, often outside, and they can't see the hints inside our form or the words on our big green button.

Please make them readable. Keep the hints looking like hints, not typed text.

Woof,
— The PawPal team`,
    canvas:{ w:392, h:848, bg:'#FFF7EE' },
    elements:[
      shape('bg','background',0,0,392,848,'#FFF7EE',{z:0}),
      txt('title','heading','Join PawPal',32,96,328,48,32,'#3B2A1E',{fontFamily:'Lilita One',fontWeight:'400',locked:true}),
      txt('sub','body','Find walkers and sitters near you.',32,152,328,48,16,'#5A4636',{locked:true}),
      box('emailBox',32,232,328,56),
      txt('emailPh','body','you@email.com',48,248,296,24,16,'#CDBFB2',{allow:['color'],z:3}),
      box('passBox',32,312,328,56),
      txt('passPh','body','At least 8 characters',48,328,296,24,16,'#D2C4B6',{allow:['color'],z:3}),
      btn('create','Create account',32,408,328,56,20,'#FFFFFF','#9ED9B8',{allow:['color']}),
      txt('login','body','Already a member? Log in',32,488,328,32,16,'#7A4B2A',{locked:true}),
      art('dog','pawpal-dog',96,576,200,200),
    ],
    goals:[
      G('Make both hints readable: at least 4.5:1, the same for both.', {contrast:'AA', ids:['emailPh','passPh']},
        '16px hints are normal text, so WCAG AA asks for 4.5:1. Matching colours keep the two boxes consistent.', 'The hints inside the boxes are too faint.'),
      G('Make "Create account" readable on the green button: at least 3:1.', {contrast:'AA', ids:['create']},
        'Bold 20px text counts as large, so 3:1 is enough. A button nobody can read loses sign-ups.', 'The button text fades into the green.'),
    ],
    solution:{ emailPh:{ color:'#6E5A48' }, passPh:{ color:'#6E5A48' }, create:{ color:'#1F5A3A' } },
    replyTemplates:{ great:'Sign-ups jumped this week. Everyone can read the form now!', ok:'Better, thank you.', bad:'Some text is still hard to read outside.' },
  });

  add({
    id:'tindahan-product', project:'tindahan', client:'Tindahan ni Aling Nena', avatar:'🧺', difficulty:'easy', skills:['type'],
    pageLabel:'Product page', concept:'Text sizes', device:'Desktop',
    emailPreview:'Shoppers say our product details are too tiny.',
    emailBody:`Magandang araw!

We sell handwoven bags online. Shoppers keep messaging us questions that are already answered on the page, because the description is tiny and one of the feature lines is smaller than the others.

Could you fix the text sizes? The other feature lines are the size we like.

Salamat po,
— Aling Nena`,
    canvas:{ w:1440, h:896, bg:'#FFFDF8' },
    elements:[
      shape('bg','background',0,0,1440,896,'#FFFDF8',{z:0}),
      shape('nav','card',0,0,1440,80,'#7A2E1E'),
      txt('logo','heading','Tindahan ni Aling Nena',48,24,480,40,24,'#FFF4E0',{fontFamily:'Righteous',fontWeight:'400',locked:true}),
      art('photo','tindahan-bag',96,144,560,560),
      txt('name','heading','Handwoven Abaca Bag',736,160,560,48,40,'#2B1A12',{fontFamily:'Lato',fontWeight:'700',locked:true}),
      txt('price','heading','₱ 1,250',736,232,320,48,32,'#7A2E1E',{fontFamily:'Lato',fontWeight:'700',locked:true}),
      txt('desc','body','Made by weavers in Catanduanes from sun-dried abaca fiber. Light, strong and roomy enough for a laptop.',736,312,560,96,12,'#4A3A30',{allow:['font']}),
      txt('f1','body','• Fits a 14-inch laptop',736,440,560,32,16,'#4A3A30',{locked:true}),
      txt('f2','body','• Water-resistant lining',736,480,560,32,12,'#4A3A30',{allow:['font']}),
      txt('f3','body','• Ships in 2–3 days',736,520,560,32,16,'#4A3A30',{locked:true}),
      btn('buy','Add to cart',736,600,264,64,20,'#FFFFFF','#7A2E1E',{fontFamily:'Lato',locked:true}),
    ],
    goals:[
      G('Make the description 16px so it’s comfortable to read.', {minFont:16, ids:['desc']},
        '16px is the smallest size most people read comfortably on a screen.', 'The description is much smaller than everything else.'),
      G('Make all three feature lines the same size.', {sameFont:['f1','f2','f3']},
        'Lines that do the same job should look the same, so the list reads as one group.', 'One feature line is smaller than the others.', { refs:['f1','f3'] }),
    ],
    solution:{ desc:{ fontSize:16 }, f2:{ fontSize:16 } },
    replyTemplates:{ great:'Fewer questions, more orders. Salamat!', ok:'Easier to read, thank you.', bad:'Some text is still too small.' },
  });

  add({
    id:'kape-menu', project:'kape', client:'Kape Kiosk', avatar:'☕', difficulty:'easy', skills:['position'],
    pageLabel:'Menu app screen', concept:'Lining things up', device:'Phone',
    emailPreview:'Our phone menu looks crooked.',
    emailBody:`Hi!

Customers order from our phone menu while they wait in line. The list looks crooked: one drink name sticks out, one price is out of line, and the rows are spaced unevenly.

Could you straighten it out?

Thanks,
— Kape Kiosk`,
    canvas:{ w:360, h:784, bg:'#F6EFE6' },
    elements:[
      shape('bg','background',0,0,360,784,'#F6EFE6',{z:0}),
      shape('header','card',0,0,360,96,'#3E2A1F'),
      txt('title','heading','Kape Kiosk',24,32,312,40,28,'#F6EFE6',{fontFamily:'Lilita One',fontWeight:'400',locked:true}),
      art('cup','kape-cup',288,24,48,48,{z:2}),
      art('promo','kape-promo',24,416,312,224),
      txt('section','subheading','Hot drinks',24,128,312,32,20,'#3E2A1F',{fontWeight:'700',locked:true}),
      ...[['Barako Brew','₱ 95',24,184,264],['Spanish Latte','₱ 140',40,240,248],['Tablea Mocha','₱ 150',24,304,264],['Salted Caramel','₱ 155',24,352,264]].flatMap(([n,p,x,y,px],i)=>[
        txt('n'+(i+1),'body',n,x,y,200,32,16,'#3E2A1F',{allow:['move']}),
        txt('p'+(i+1),'body',p,px,y,72,32,16,'#3E2A1F',{align:'right',allow:['move']}),
      ]),
      btn('order','View my order',24,688,312,64,20,'#FFFFFF','#3E2A1F',{locked:true}),
    ],
    goals:[
      G('Line up the drink names on one left edge.', {sameX:['n1','n2','n3','n4']},
        'A shared left edge lets the eye run straight down the list.', 'One drink name sticks out.'),
      G('Space the drink rows evenly, 16–32px apart.', {evenGapsY:['n1','n2','n3','n4'], minGap:16, maxGap:32},
        'Even rows make a list feel calm and easy to scan.', 'The rows are spaced unevenly.'),
      G('Line up the prices on one edge.', {sameX:['p1','p2','p3','p4']},
        'Prices in a column are easy to compare.', 'One price is out of line.'),
    ],
    solution:{ n2:{ x:24 }, n3:{ y:296 }, p2:{ x:264 } },
    replyTemplates:{ great:'The menu looks tidy now. Ordering is faster!', ok:'Straighter, thanks.', bad:'The menu still looks a bit crooked.' },
  });

  add({
    id:'lakad-profile', project:'lakad', client:'Lakad Fitness', avatar:'👟', difficulty:'easy', skills:['color'],
    pageLabel:'Profile screen', concept:'Readable colors', device:'Tablet',
    emailPreview:'Users can’t read their own name and stats.',
    emailBody:`Hello,

Lakad is a walking app for tablets. On the profile screen, the greeting disappears into the yellow banner and the labels under each number are so pale that people don't know what the numbers mean.

Could you fix the colours? Keep our bright yellow banner.

Keep walking,
— Lakad Fitness`,
    canvas:{ w:768, h:1024, bg:'#FFFFFF' },
    elements:[
      shape('bg','background',0,0,768,1024,'#FFFFFF',{z:0}),
      shape('banner','card',0,0,768,240,'#FFE08A'),
      txt('hello','heading','Hi, Marisol!',48,96,480,56,40,'#FFFFFF',{fontFamily:'Kumbh Sans',fontWeight:'700',allow:['color']}),
      art('avatar','lakad-avatar',576,72,144,144,{z:2}),
      ...[['8,214','Steps today',48],['46','Minutes active',280],['5.9','Kilometers',512]].flatMap(([v,l,x],i)=>[
        shape('card'+(i+1),'card',x,304,208,160,'#F7F7F7',{radius:16}),
        txt('v'+(i+1),'heading',v,x+24,336,160,48,32,'#1F2A30',{fontFamily:'Kumbh Sans',fontWeight:'700',locked:true,z:3}),
        txt('l'+(i+1),'label',l,x+24,400,160,32,16,'#B8BEC2',{allow:['color'],z:3}),
      ]),
      txt('weekly','body','Weekly goal: 50,000 steps',48,520,672,32,20,'#1F2A30',{locked:true}),
      art('map','lakad-map',48,584,672,256),
      btn('walk','Start a walk',48,880,672,72,24,'#FFFFFF','#2E7D5B',{locked:true}),
    ],
    goals:[
      G('Make "Hi, Marisol!" readable on the yellow banner: at least 3:1.', {contrast:'AA', ids:['hello']},
        'At 40px it’s large text, so WCAG AA needs 3:1.', 'The greeting disappears into the banner.'),
      G('Make the three stat labels readable: at least 4.5:1, all the same.', {contrast:'AA', ids:['l1','l2','l3']},
        'Without its label a number means nothing. 16px labels are normal text, so 4.5:1.', 'The labels under the numbers are too pale.'),
    ],
    solution:{ hello:{ color:'#7A5200' }, l1:{ color:'#5E6A70' }, l2:{ color:'#5E6A70' }, l3:{ color:'#5E6A70' } },
    replyTemplates:{ great:'Users finally know what their numbers mean. Thanks!', ok:'Clearer, thank you.', bad:'Some text is still too pale.' },
  });

  add({
    id:'bayanihan-form', project:'bayanihan', client:'Bayanihan Volunteers', avatar:'🤝', difficulty:'easy', skills:['position'],
    pageLabel:'Volunteer form', concept:'Labels and fields', device:'Desktop',
    emailPreview:'People skip fields on our volunteer form.',
    emailBody:`Good day!

We organise weekend clean-ups. On our sign-up form, one label sits inside its box (people think it's already filled in), another label overlaps its box, and one box is out of line with the others.

Please tidy the form so every label sits above its box.

Salamat,
— Bayanihan Volunteers`,
    canvas:{ w:1280, h:800, bg:'#F4F7F2' },
    elements:[
      shape('bg','background',0,0,1280,800,'#F4F7F2',{z:0}),
      shape('card','card',320,64,640,672,'#FFFFFF',{radius:24}),
      txt('title','heading','Volunteer sign-up',384,112,512,48,36,'#1E3A2B',{fontFamily:'Lato',fontWeight:'700',locked:true,z:3}),
      art('hands','bayanihan-hands',32,264,256,256),
      box('nameBox',384,232,512,56,{z:2}),
      txt('nameLabel','label','Full name',400,244,480,32,18,'#1E3A2B',{allow:['move'],z:3}),
      box('phoneBox',384,360,512,56,{z:2}),
      txt('phoneLabel','label','Mobile number',384,336,480,32,18,'#1E3A2B',{allow:['move'],z:3}),
      txt('emailLabel','label','Email',384,448,480,32,18,'#1E3A2B',{locked:true,z:3}),
      box('emailBox',400,488,512,56,{locked:false,allow:['move'],z:2}),
      btn('join','Join the team',384,608,512,64,20,'#FFFFFF','#2F6B48',{locked:true}),
    ],
    goals:[
      G('Move "Full name" out of its box, just above it (8–16px).', {above:['nameLabel','nameBox'], minGap:8, maxGap:16},
        'A label inside a box looks like typed text and vanishes once people type.', 'This label is sitting inside its box.'),
      G('Move "Mobile number" just above its box (8–16px).', {above:['phoneLabel','phoneBox'], minGap:8, maxGap:16},
        'A label that overlaps its box is hard to read and easy to miss.', 'This label overlaps its box.'),
      G('Line up the three boxes on one left edge.', {sameX:['nameBox','phoneBox','emailBox']},
        'Fields on one edge read top to bottom without zig-zagging.', 'One box is out of line.'),
    ],
    solution:{ nameLabel:{ x:384, y:192 }, phoneLabel:{ y:320 }, emailBox:{ x:384 } },
    replyTemplates:{ great:'Sign-ups doubled this weekend. Salamat!', ok:'Much tidier, thank you.', bad:'The form still looks a bit messy.' },
  });

  add({
    id:'salinlahi-article', project:'salinlahi', client:'Salinlahi News', avatar:'📰', difficulty:'easy', skills:['type'],
    pageLabel:'Article page', concept:'Size hierarchy', device:'Desktop',
    emailPreview:'Our headline is smaller than the text under it.',
    emailBody:`Hello,

Readers say our article pages are confusing: the summary under the headline is bigger than the headline itself, so they don't know where the story starts. The byline is also too small to read.

Could you fix the sizes so the headline leads?

Thank you,
— Salinlahi News desk`,
    canvas:{ w:1920, h:1080, bg:'#FAFAF7' },
    elements:[
      shape('bg','background',0,0,1920,1080,'#FAFAF7',{z:0}),
      shape('mast','card',0,0,1920,120,'#111111'),
      txt('logo','heading','SALINLAHI NEWS',96,32,640,56,40,'#FFFFFF',{fontFamily:'Fjalla One',fontWeight:'400',locked:true}),
      txt('kicker','label','CULTURE',160,200,400,32,18,'#B3261E',{fontWeight:'700',locked:true}),
      art('photo','salinlahi-weaving',1344,248,480,360),
      txt('headline','heading','Young weavers bring back a 300-year-old pattern',160,248,1120,144,32,'#111111',{fontFamily:'Roboto Slab',fontWeight:'700',allow:['font']}),
      txt('deck','subheading','In a small town in Ilocos, students learn inabel weaving from their grandparents.',160,416,1120,96,40,'#333333',{fontFamily:'Roboto Slab',fontWeight:'400',allow:['font']}),
      txt('byline','small','By Ana Reyes · 12 October 2026',160,544,800,32,12,'#555555',{allow:['font']}),
      txt('body','body','Every Saturday, the old weaving house fills with teenagers. They sit beside looms older than their parents, learning patterns that almost disappeared after the last master weaver retired.',160,608,1120,160,20,'#222222',{fontFamily:'Roboto Slab',fontWeight:'400',locked:true}),
    ],
    goals:[
      G('Size the text so headline > summary > body text.', {ladder:['headline','deck','body']},
        'Size tells readers what to read first. The headline must be the biggest.', 'The summary is bigger than the headline.'),
      G('Make the byline 16px.', {minFont:16, ids:['byline']},
        '16px is the smallest comfortable reading size.', 'The byline is too small to read.'),
    ],
    solution:{ headline:{ fontSize:56 }, deck:{ fontSize:28 }, byline:{ fontSize:16 } },
    replyTemplates:{ great:'Readers know exactly where each story starts now. Thank you!', ok:'Clearer, thanks.', bad:'The sizes still feel off.' },
  });

  // ---------------- MEDIUM: two skills, less obvious ----------------
  add({
    id:'ridepinoy-dashboard', project:'ridepinoy', client:'RidePinoy', avatar:'🛺', difficulty:'medium', skills:['position','color'],
    pageLabel:'Driver dashboard', concept:'Rows and readable alerts', device:'Desktop',
    emailPreview:'Drivers miss important alerts on our dashboard.',
    emailBody:`Hi,

Our drivers check this dashboard before each shift. The four stat cards look scattered, the licence warning is so pale that drivers miss it, and the "View trips" button is hard to read.

Could you clean it up? Keep our orange button.

Thanks,
— RidePinoy Ops`,
    canvas:{ w:1440, h:896, bg:'#F3F5F9' },
    elements:[
      shape('bg','background',0,0,1440,896,'#F3F5F9',{z:0}),
      shape('side','card',0,0,240,896,'#14213D'),
      txt('logo','heading','RidePinoy',32,32,192,40,28,'#FCA311',{fontFamily:'Righteous',fontWeight:'400',locked:true}),
      ...['Dashboard','Trips','Earnings','Profile'].map((t,i)=>txt('nav'+i,'nav',t,32,128+i*56,176,32,18,'#FFFFFF',{locked:true})),
      txt('title','heading','Good morning, Jun',304,48,800,48,36,'#14213D',{fontFamily:'Lato',fontWeight:'700',locked:true}),
      btn('c1','₱ 1,840 today',304,144,248,152,24,'#14213D','#FFFFFF',{fontFamily:'Lato',radius:16,allow:['move']}),
      btn('c2','12 trips',576,144,248,152,24,'#14213D','#FFFFFF',{fontFamily:'Lato',radius:16,allow:['move']}),
      btn('c3','4.9 ★ rating',856,144,248,152,24,'#14213D','#FFFFFF',{fontFamily:'Lato',radius:16,allow:['move']}),
      btn('c4','6 h online',1112,160,248,152,24,'#14213D','#FFFFFF',{fontFamily:'Lato',radius:16,allow:['move']}),
      txt('alert','body','Your licence expires in 12 days. Renew it to keep driving.',304,344,1000,32,18,'#F2B8B5',{allow:['color']}),
      art('map','ridepinoy-map',304,408,1032,352),
      btn('trips','View trips',304,800,200,56,20,'#FFFFFF','#FCA311',{allow:['color']}),
    ],
    goals:[
      G('Put the four stat cards on one line.', {sameY:['c1','c2','c3','c4']},
        'Cards in one row read as one summary.', 'One card sits lower than the rest.'),
      G('Space the stat cards evenly, 24–32px apart.', {evenGapsX:['c1','c2','c3','c4'], minGap:24, maxGap:32},
        'Equal gaps keep the row from looking scattered.', 'The gaps between the cards are uneven.'),
      G('Make the licence warning readable: at least 4.5:1.', {contrast:'AA', ids:['alert']},
        'An 18px warning is normal text, so it needs 4.5:1. A missed warning costs a driver their shift.', 'The warning is too pale to notice.'),
      G('Make "View trips" readable on the orange button: at least 3:1, at most 7:1.', {contrast:'AA', ids:['trips']},
        'Bold 20px is large text: 3:1 is the minimum, and staying under 7:1 keeps it from looking harsh.', 'The button text fades into the orange.'),
    ],
    solution:{ c3:{ x:848 }, c4:{ x:1120, y:144 }, alert:{ color:'#A3302A' }, trips:{ color:'#5C3A00' } },
    replyTemplates:{ great:'Drivers spot every alert now. Great work!', ok:'Better, thanks.', bad:'The dashboard still needs work.' },
  });

  add({
    id:'luntian-shop', project:'luntian', client:'Luntian Plants', avatar:'🪴', difficulty:'medium', skills:['position','type','color'],
    pageLabel:'Shop grid', concept:'Grids and headings', device:'Desktop',
    emailPreview:'Our plant grid looks uneven.',
    emailBody:`Hello!

Our online plant shop shows products in two rows. The top row's gaps are uneven, one plant in the bottom row sits lower, our two section titles are different sizes, and the "Sale" tag is barely visible.

Could you tidy the grid?

Green regards,
— Luntian Plants`,
    canvas:{ w:1280, h:800, bg:'#F5FAF5' },
    elements:[
      shape('bg','background',0,0,1280,800,'#F5FAF5',{z:0}),
      art('logo','luntian-logo',96,32,160,64),
      txt('h1','heading','Indoor plants',96,112,560,40,28,'#1F3D2B',{fontFamily:'Lato',fontWeight:'700',locked:true}),
      btn('t1','Monstera · ₱ 650',96,176,360,232,24,'#1F3D2B','#E3F1E6',{radius:16,allow:['move']}),
      btn('t2','Snake plant · ₱ 420',488,176,360,232,24,'#1F3D2B','#E3F1E6',{radius:16,allow:['move']}),
      btn('t3','Pothos · ₱ 280',864,176,360,232,24,'#1F3D2B','#E3F1E6',{radius:16,allow:['move']}),
      txt('sale','label','Sale',864,128,96,32,18,'#A8D5BA',{fontWeight:'700',allow:['color'],z:4}),
      txt('h2','heading','Outdoor plants',96,432,560,40,20,'#1F3D2B',{fontFamily:'Lato',fontWeight:'700',allow:['font']}),
      btn('t4','Bougainvillea · ₱ 520',96,488,360,232,24,'#1F3D2B','#E3F1E6',{radius:16,allow:['move']}),
      btn('t5','Santan · ₱ 300',480,504,360,232,24,'#1F3D2B','#E3F1E6',{radius:16,allow:['move']}),
      btn('t6','Kalamansi · ₱ 480',864,488,360,232,24,'#1F3D2B','#E3F1E6',{radius:16,allow:['move']}),
    ],
    goals:[
      G('Space the top row evenly, 16–32px apart.', {evenGapsX:['t1','t2','t3'], minGap:16, maxGap:32},
        'A grid with equal gaps looks deliberate and easy to browse.', 'One gap in the top row is wider.'),
      G('Put the bottom-row plants on one line.', {sameY:['t4','t5','t6']},
        'Products in a row should share a top edge.', 'One plant in the bottom row sits lower.'),
      G('Make both section titles the same size.', {sameFont:['h1','h2']},
        'Titles that do the same job should match, so the page has a clear rhythm.', 'One section title is smaller.', { refs:['h1'] }),
      G('Make the "Sale" tag readable: at least 4.5:1.', {contrast:'AA', ids:['sale']},
        'Bold 18px is still normal text (large starts at 18.66px bold), so 4.5:1.', 'The Sale tag is barely visible.'),
    ],
    solution:{ t2:{ x:480 }, t5:{ y:488 }, h2:{ fontSize:28 }, sale:{ color:'#2F6B48' } },
    replyTemplates:{ great:'The shop looks like a real store now. Thank you!', ok:'Neater, thanks.', bad:'The grid still looks uneven.' },
  });

  add({
    id:'hilom-booking', project:'hilom', client:'Hilom Clinic', avatar:'🩺', difficulty:'medium', skills:['position','type','color'],
    pageLabel:'Booking screen', concept:'Spacing and readable buttons', device:'Phone',
    emailPreview:'Patients can’t tell which date they picked.',
    emailBody:`Good day,

Patients book check-ups on our phone app. The date buttons are spaced unevenly, one doctor's name is smaller than the others, and the "Confirm booking" text is hard to read.

Could you fix this screen?

Thank you,
— Hilom Clinic`,
    canvas:{ w:392, h:848, bg:'#F7FBFA' },
    elements:[
      shape('bg','background',0,0,392,848,'#F7FBFA',{z:0}),
      art('logo','hilom-logo',24,24,48,48),
      txt('title','heading','Book a check-up',24,88,344,40,28,'#16403A',{fontFamily:'Lato',fontWeight:'700',locked:true}),
      txt('d1','body','Dr. Lim · Family medicine',24,152,344,32,18,'#16403A',{locked:true}),
      txt('d2','body','Dr. Santos · Pediatrics',24,192,344,32,14,'#16403A',{allow:['font']}),
      txt('d3','body','Dr. Cruz · Dermatology',24,232,344,32,18,'#16403A',{locked:true}),
      ...[['Mon',24],['Tue',96],['Wed',160],['Thu',240],['Fri',312]].map(([t,x],i)=>btn('day'+(i+1),t,x,296,56,72,16,'#16403A','#DDF1EC',{radius:12,allow:['move']})),
      txt('slotsTitle','subheading','Available times',24,400,344,32,20,'#16403A',{fontWeight:'700',locked:true}),
      art('slots','hilom-slots',24,448,344,240),
      btn('confirm','Confirm booking',24,744,344,64,20,'#FFFFFF','#8FD3C7',{allow:['color']}),
    ],
    goals:[
      G('Space the date buttons evenly, 8–16px apart.', {evenGapsX:['day1','day2','day3','day4','day5'], minGap:8, maxGap:16},
        'Even spacing makes each date an equal, easy target.', 'The gaps between the dates are uneven.'),
      G('Make all three doctor names the same size.', {sameFont:['d1','d2','d3']},
        'Items in one list should match, so no doctor looks less important.', 'One doctor’s name is smaller.', { refs:['d1','d3'] }),
      G('Make "Confirm booking" readable: at least 3:1.', {contrast:'AA', ids:['confirm']},
        'Bold 20px is large text, so 3:1. The most important button must be the easiest to read.', 'The button text fades into the button.'),
    ],
    solution:{ day3:{ x:168 }, d2:{ fontSize:18 }, confirm:{ color:'#14524A' } },
    replyTemplates:{ great:'No more mixed-up bookings. Thank you!', ok:'Better, salamat.', bad:'Patients still struggle with this screen.' },
  });

  add({
    id:'eskwela-schedule', project:'eskwela', client:'Eskwela Portal', avatar:'🏫', difficulty:'medium', skills:['type'],
    pageLabel:'Class schedule', concept:'Size hierarchy', device:'Tablet',
    emailPreview:'Students can’t scan their weekly schedule.',
    emailBody:`Hello,

Students check their class schedule on school tablets. The page title is smaller than the day names, one day name doesn't match the others, and two class lines are tiny.

Could you sort out the text sizes? The Monday class line is the size we want for classes.

Thank you,
— Eskwela IT`,
    canvas:{ w:768, h:1024, bg:'#FFFFFF' },
    elements:[
      shape('bg','background',0,0,768,1024,'#FFFFFF',{z:0}),
      txt('title','heading','This week',48,64,672,56,24,'#1C2B4A',{fontFamily:'Kumbh Sans',fontWeight:'700',allow:['font']}),
      txt('mon','subheading','Monday',48,160,672,40,28,'#1C2B4A',{fontFamily:'Kumbh Sans',fontWeight:'700',locked:true}),
      txt('c1','body','Math 9 · Room 204 · 8:00 AM',48,208,672,32,16,'#33415C',{locked:true}),
      txt('tue','subheading','Tuesday',48,288,672,40,22,'#1C2B4A',{fontFamily:'Kumbh Sans',fontWeight:'700',allow:['font']}),
      txt('c2','body','Science 9 · Lab 2 · 9:30 AM',48,336,672,32,12,'#33415C',{allow:['font']}),
      txt('wed','subheading','Wednesday',48,416,672,40,28,'#1C2B4A',{fontFamily:'Kumbh Sans',fontWeight:'700',locked:true}),
      txt('c3','body','Filipino 9 · Room 108 · 1:00 PM',48,464,672,32,12,'#33415C',{allow:['font']}),
      art('crest','eskwela-crest',624,40,96,96),
      art('books','eskwela-books',48,560,672,400),
    ],
    goals:[
      G('Make the page title bigger than the day names, and day names bigger than classes.', {ladder:['title','mon','c1']},
        'The biggest text should be the most important: page, then day, then class.', 'The page title is smaller than the day names.'),
      G('Make all three day names the same size.', {sameFont:['mon','tue','wed']},
        'Matching headings show the days are equals.', 'One day name is smaller.', { refs:['mon','wed'] }),
      G('Make the Tuesday and Wednesday class lines 16px, like Monday’s.', {minFont:16, ids:['c2','c3']},
        '16px is the smallest comfortable reading size, and matching lines read as a set.', 'Two class lines are too small.', { refs:['c1'] }),
    ],
    solution:{ title:{ fontSize:40 }, tue:{ fontSize:28 }, c2:{ fontSize:16 }, c3:{ fontSize:16 } },
    replyTemplates:{ great:'Students find their classes in seconds now!', ok:'Clearer, thanks.', bad:'The schedule is still hard to scan.' },
  });

  add({
    id:'sarap-checkout', project:'sarap', client:'Sarap Delivery', avatar:'🍜', difficulty:'medium', skills:['position','color'],
    pageLabel:'Checkout page', concept:'Forms and readable totals', device:'Tablet',
    emailPreview:'Customers abandon our checkout.',
    emailBody:`Hi!

Customers order food on tablets, but many give up at checkout. One label is stuck inside its box, another has slipped under its box, the total is hard to read, and the "Place order" button looks washed out.

Could you fix the checkout? Keep our coral button.

Salamat,
— Sarap Delivery`,
    canvas:{ w:1024, h:768, bg:'#FFFFFF' },
    elements:[
      shape('bg','background',0,0,1024,768,'#FFFFFF',{z:0}),
      txt('title','heading','Checkout',64,56,560,48,36,'#3A1F14',{fontFamily:'Lato',fontWeight:'700',locked:true}),
      box('addrBox',64,176,560,56,{z:2}),
      txt('addrLabel','label','Delivery address',80,188,480,32,18,'#3A1F14',{allow:['move'],z:3}),
      box('phoneBox',64,296,560,56,{z:2}),
      txt('phoneLabel','label','Contact number',64,360,480,32,18,'#3A1F14',{allow:['move'],z:3}),
      shape('summary','card',672,112,304,400,'#FFF3E6',{radius:16}),
      txt('items','body','2 × Pancit Canton\n1 × Lumpia',704,152,240,96,18,'#3A1F14',{locked:true,z:3}),
      art('food','sarap-noodles',736,256,176,128,{z:3}),
      txt('total','heading','Total ₱ 486',704,400,240,40,28,'#F4A261',{fontWeight:'700',allow:['color'],z:3}),
      btn('pay','Place order',672,544,304,64,20,'#FFE8D6','#E76F51',{allow:['color']}),
    ],
    goals:[
      G('Move "Delivery address" just above its box (8–16px).', {above:['addrLabel','addrBox'], minGap:8, maxGap:16},
        'A label inside its box looks like an answer already typed.', 'This label is sitting inside its box.'),
      G('Move "Contact number" just above its box (8–16px).', {above:['phoneLabel','phoneBox'], minGap:8, maxGap:16},
        'People read a label first, then fill the box under it.', 'This label has slipped under its box.'),
      G('Make the total readable: at least 3:1.', {contrast:'AA', ids:['total']},
        'Bold 28px is large text, so 3:1. Nobody pays a total they can’t read.', 'The total is hard to read on the cream card.'),
      G('Make "Place order" readable on the coral button: at least 3:1.', {contrast:'AA', ids:['pay']},
        'Bold 20px is large text, so 3:1. A washed-out button looks disabled.', 'The button text looks washed out.'),
    ],
    solution:{ addrLabel:{ x:64, y:136 }, phoneLabel:{ y:256 }, total:{ color:'#A4501A' }, pay:{ color:'#FFFFFF' } },
    replyTemplates:{ great:'Fewer abandoned carts already. Thank you!', ok:'Better, salamat.', bad:'Checkout still feels confusing.' },
  });

  add({
    id:'kalye-landing', project:'kalye', client:'Kalye Food Fest', avatar:'🎪', difficulty:'medium', skills:['position','type','color'],
    pageLabel:'Event landing page', concept:'A clear hero section', device:'Desktop',
    emailPreview:'Our festival headline is invisible.',
    emailBody:`Hello!

Kalye Food Fest is next month and our landing page isn't working. The headline blends into the purple, the date line is tiny next to the venue, and the two buttons don't line up.

Please make the top of the page clear. Keep our purple.

See you at the fest,
— Kalye Events`,
    canvas:{ w:1920, h:1080, bg:'#FFFFFF' },
    elements:[
      shape('bg','background',0,0,1920,1080,'#FFFFFF',{z:0}),
      shape('hero','card',0,0,1920,640,'#5B3A8E'),
      txt('headline','heading','Kalye Food Fest 2026',160,184,1200,96,80,'#8E6BBF',{fontFamily:'Lilita One',fontWeight:'400',allow:['color']}),
      txt('date','body','Nov 21–23',160,320,600,40,16,'#FFFFFF',{fontWeight:'700',allow:['font']}),
      txt('venue','body','Bonifacio High Street',160,376,600,40,28,'#FFFFFF',{fontWeight:'700',locked:true}),
      btn('tickets','Get tickets',160,480,280,72,24,'#3B2266','#FFD166',{allow:['move']}),
      btn('schedule','See the schedule',480,496,320,72,24,'#FFFFFF','#7E5BB5',{allow:['move']}),
      txt('about','heading','40 stalls, live music, three nights.',160,720,1200,56,40,'#2B1B47',{fontWeight:'700',locked:true}),
      art('stall','kalye-stall',1360,120,480,480,{z:2}),
    ],
    goals:[
      G('Make the headline readable on the purple: at least 3:1, at most 7:1.', {contrast:'AA', ids:['headline']},
        'At 80px it’s large text, so 3:1. Very bright white-on-purple above 7:1 glares on screens.', 'The headline blends into the purple.'),
      G('Make the date the same size as the venue line.', {sameFont:['date','venue']},
        'When and where are equally important, so they should match.', 'The date is much smaller than the venue.', { refs:['venue'] }),
      G('Put the two buttons on one line.', {sameY:['tickets','schedule']},
        'Buttons side by side should share a line, or one looks like an afterthought.', 'One button sits lower.'),
      G('Space the two buttons 16–24px apart.', {evenGapsX:['tickets','schedule'], minGap:16, maxGap:24},
        'Close buttons read as a pair of choices.', 'The buttons are too far apart.'),
    ],
    solution:{ headline:{ color:'#D9C8F5' }, date:{ fontSize:28 }, schedule:{ x:464, y:480 } },
    replyTemplates:{ great:'Ticket sales are up. The page finally pops!', ok:'Clearer, thanks.', bad:'The top of the page still needs work.' },
  });

  add({
    id:'tala-bank', project:'tala', client:'Tala Bank', avatar:'🏦', difficulty:'medium', skills:['position','color'],
    pageLabel:'Banking app home', concept:'Quick actions', device:'Phone',
    emailPreview:'Our app home screen looks unfinished.',
    emailBody:`Good evening,

Tala Bank's app home screen shows the balance and four quick actions. The "Available balance" label is hard to read on the green, and the action buttons are uneven: one sits lower, and the gaps don't match.

Could you polish this screen?

Regards,
— Tala Bank Digital`,
    canvas:{ w:360, h:784, bg:'#F4F7F6' },
    elements:[
      shape('bg','background',0,0,360,784,'#F4F7F6',{z:0}),
      shape('top','card',0,0,360,280,'#0B6E4F'),
      txt('greet','body','Good evening, Rio',24,56,312,32,18,'#FFFFFF',{locked:true}),
      txt('balLabel','label','Available balance',24,112,312,24,16,'#5FA88E',{allow:['color']}),
      txt('balance','heading','₱ 24,580.00',24,144,312,48,36,'#FFFFFF',{fontWeight:'700',locked:true}),
      btn('a1','Send',24,312,64,64,16,'#0B6E4F','#DCEFE7',{radius:16,allow:['move']}),
      btn('a2','Pay',104,320,64,64,16,'#0B6E4F','#DCEFE7',{radius:16,allow:['move']}),
      btn('a3','Load',184,312,64,64,16,'#0B6E4F','#DCEFE7',{radius:16,allow:['move']}),
      btn('a4','Save',272,312,64,64,16,'#0B6E4F','#DCEFE7',{radius:16,allow:['move']}),
      txt('recent','subheading','Recent activity',24,416,312,32,20,'#1B2B26',{fontWeight:'700',locked:true}),
      art('list','tala-activity',24,464,312,272),
    ],
    goals:[
      G('Make "Available balance" readable on the green: at least 4.5:1.', {contrast:'AA', ids:['balLabel']},
        '16px is normal text, so 4.5:1. People need to know what the big number is.', 'This label is hard to read on the green.'),
      G('Put the four action buttons on one line.', {sameY:['a1','a2','a3','a4']},
        'Actions in a row read as one toolbar.', 'One action sits lower than the rest.'),
      G('Space the action buttons evenly, 16–24px apart.', {evenGapsX:['a1','a2','a3','a4'], minGap:16, maxGap:24},
        'Equal gaps make each action an equally easy tap.', 'The last gap is wider.'),
    ],
    solution:{ balLabel:{ color:'#E3F4EC' }, a2:{ y:312 }, a4:{ x:264 } },
    replyTemplates:{ great:'The home screen looks trustworthy now. Thank you!', ok:'Better, thanks.', bad:'The screen still looks unfinished.' },
  });

  // ---------------- HARD: all three skills on one page ----------------
  add({
    id:'habi-home', project:'habi', client:'Habi Weaves', avatar:'🧵', difficulty:'hard', skills:['position','type','color'],
    pageLabel:'Store homepage', concept:'Putting it together', device:'Desktop',
    emailPreview:'Our new storefront needs a full design pass.',
    emailBody:`Hello,

Habi Weaves sells handwoven textiles from Mindanao. Our new homepage has a bit of everything wrong: the menu links are uneven, the hero title is off-centre and hard to read, the "Shop the collection" button is washed out, and one product name is smaller than the others.

Could you fix the whole page?

Thank you,
— Habi Weaves`,
    canvas:{ w:1920, h:1080, bg:'#FFFFFF' },
    elements:[
      shape('bg','background',0,0,1920,1080,'#FFFFFF',{z:0}),
      shape('nav','card',0,0,1920,96,'#FFFFFF'),
      txt('logo','heading','HABI',64,24,240,48,36,'#6B4A2B',{fontFamily:'Righteous',fontWeight:'400',locked:true}),
      txt('l1','nav','Shop',1280,32,104,32,20,'#3D2A14',{align:'center',allow:['move']}),
      txt('l2','nav','Stories',1408,32,104,32,20,'#3D2A14',{align:'center',allow:['move']}),
      txt('l3','nav','Weavers',1536,40,104,32,20,'#3D2A14',{align:'center',allow:['move']}),
      txt('l4','nav','Visit',1680,32,104,32,20,'#3D2A14',{align:'center',allow:['move']}),
      shape('hero','card',0,96,1920,560,'#E9DCC9'),
      txt('heroTitle','heading','Woven by hand in Mindanao',240,256,1120,96,64,'#C9A27E',{fontFamily:'Lato',fontWeight:'700',align:'center',allow:['move','color']}),
      btn('shop','Shop the collection',760,432,400,72,24,'#FFFFFF','#D9B88F',{allow:['color']}),
      art('pattern','habi-pattern',0,576,1920,80,{bgSize:'100% 100%',z:2}),
      ...[['Malong Throw',24,160],['Tinalak Runner',18,720],['Inaul Scarf',24,1280]].flatMap(([n,s,x],i)=>[
        art('ph'+(i+1),['habi-malong','habi-runner','habi-scarf'][i],x,712,480,200),
        txt('pn'+(i+1),'body',n,x,936,480,40,s,'#3D2A14',{fontWeight:'700',align:'center',...(i===1?{allow:['font']}:{locked:true})}),
      ]),
    ],
    goals:[
      G('Put the four menu links on one line.', {sameY:['l1','l2','l3','l4']},
        'Menu links in one row read as one menu.', 'One menu link sits lower.'),
      G('Space the menu links evenly, 16–32px apart.', {evenGapsX:['l1','l2','l3','l4'], minGap:16, maxGap:32},
        'Even gaps keep the menu calm and balanced.', 'One gap in the menu is wider.'),
      G('Centre the hero title on the page.', {centeredX:['heroTitle']},
        'A centred title over a centred button gives the hero one clear focus.', 'The hero title is off-centre.'),
      G('Make the hero title readable: at least 3:1.', {contrast:'AA', ids:['heroTitle']},
        'Bold 64px is large text, so 3:1.', 'The hero title blends into the background.'),
      G('Make "Shop the collection" readable: at least 3:1, at most 7:1.', {contrast:'AA', ids:['shop']},
        'Large button text needs 3:1; above 7:1 looks harsh next to soft colours.', 'The button text looks washed out.'),
      G('Make all three product names the same size.', {sameFont:['pn1','pn2','pn3']},
        'Products are equals, so their names should match.', 'One product name is smaller.', { refs:['pn1','pn3'] }),
    ],
    solution:{ l3:{ y:32 }, l4:{ x:1664 }, heroTitle:{ x:400, color:'#6B4A2B' }, shop:{ color:'#5A4020' }, pn2:{ fontSize:24 } },
    replyTemplates:{ great:'It finally feels like our brand. Maraming salamat!', ok:'Much better, thank you.', bad:'A few things on the page still need attention.' },
  });

  add({
    id:'agos-dashboard', project:'agos', client:'Agos Water', avatar:'💧', difficulty:'hard', skills:['position','type','color'],
    pageLabel:'Account dashboard', concept:'Putting it together', device:'Desktop',
    emailPreview:'Customers miss overdue warnings on our dashboard.',
    emailBody:`Good day,

Agos Water customers pay their bills from this dashboard. The side menu is crooked and unevenly spaced, one summary card sits lower, the overdue warning is pale, the "Pay now" button is hard to read, and our two section titles don't match.

Please fix the dashboard so nobody misses a bill.

Thank you,
— Agos Water Customer Care`,
    canvas:{ w:1440, h:896, bg:'#F3F5F9' },
    elements:[
      shape('bg','background',0,0,1440,896,'#F3F5F9',{z:0}),
      shape('side','card',0,0,256,896,'#0E4D64'),
      txt('logo','heading','agos',32,40,192,48,36,'#FFFFFF',{fontFamily:'Righteous',fontWeight:'400',locked:true}),
      txt('m1','nav','Overview',32,144,192,32,18,'#FFFFFF',{allow:['move']}),
      txt('m2','nav','Bills',32,200,192,32,18,'#FFFFFF',{allow:['move']}),
      txt('m3','nav','Usage',48,256,192,32,18,'#FFFFFF',{allow:['move']}),
      txt('m4','nav','Support',32,320,192,32,18,'#FFFFFF',{allow:['move']}),
      txt('title','heading','Account overview',320,48,800,48,36,'#0E2A35',{fontFamily:'Lato',fontWeight:'700',locked:true}),
      btn('k1','₱ 642 due',320,128,320,160,28,'#0E2A35','#FFFFFF',{radius:16,allow:['move']}),
      btn('k2','18 m³ used',664,144,320,160,28,'#0E2A35','#FFFFFF',{radius:16,allow:['move']}),
      btn('k3','Next reading 4 Nov',1008,128,320,160,24,'#0E2A35','#FFFFFF',{radius:16,allow:['move']}),
      txt('warn','body','Your bill is overdue. Pay by 30 October to avoid disconnection.',320,328,800,32,18,'#E9A8A0',{allow:['color']}),
      btn('payNow','Pay now',1160,320,216,56,20,'#FFFFFF','#7FC8DD',{allow:['color']}),
      txt('s1','heading','Monthly usage',320,416,560,40,28,'#0E2A35',{fontWeight:'700',locked:true}),
      art('chart','agos-chart',320,472,1056,144),
      txt('s2','heading','Recent payments',320,656,560,40,20,'#0E2A35',{fontWeight:'700',allow:['font']}),
      shape('pays','card',320,712,1056,144,'#FFFFFF',{radius:16}),
    ],
    goals:[
      G('Line up the menu links on one left edge.', {sameX:['m1','m2','m3','m4']},
        'A shared edge lets people scan the menu straight down.', 'One menu link sticks out.'),
      G('Space the menu links evenly, 16–32px apart.', {evenGapsY:['m1','m2','m3','m4'], minGap:16, maxGap:32},
        'Even spacing keeps a menu calm.', 'One gap in the menu is bigger.'),
      G('Put the three summary cards on one line.', {sameY:['k1','k2','k3']},
        'Cards in a row read as one summary.', 'One card sits lower.'),
      G('Make the overdue warning readable: at least 4.5:1.', {contrast:'AA', ids:['warn']},
        '18px is normal text, so 4.5:1. A missed warning means a cut-off.', 'The warning is too pale.'),
      G('Make "Pay now" readable: at least 3:1.', {contrast:'AA', ids:['payNow']},
        'Bold 20px is large text, so 3:1.', 'The button text fades into the button.'),
      G('Make both section titles the same size.', {sameFont:['s1','s2']},
        'Matching titles show the page’s structure.', 'One section title is smaller.', { refs:['s1'] }),
    ],
    solution:{ m3:{ x:32 }, m4:{ y:312 }, k2:{ y:128 }, warn:{ color:'#B03A2E' }, payNow:{ color:'#0E3A4A' }, s2:{ fontSize:28 } },
    replyTemplates:{ great:'Overdue calls dropped this month. Thank you!', ok:'Better, thank you.', bad:'Customers still miss things on the dashboard.' },
  });

  add({
    id:'bituin-hotel', project:'bituin', client:'Bituin Hotel', avatar:'🏨', difficulty:'hard', skills:['position','type','color'],
    pageLabel:'Room booking', concept:'Putting it together', device:'Tablet',
    emailPreview:'Guests struggle to book on our tablet kiosk.',
    emailBody:`Hello,

Guests book rooms on the tablet in our Baguio lobby. Our name disappears into the blue banner, the check-in label sits inside its box and the two date boxes don't line up, the guest line is tiny, and the price and "Book now" button are hard to read.

Could you fix the booking screen?

Warm regards,
— Bituin Hotel`,
    canvas:{ w:1024, h:768, bg:'#FFFFFF' },
    elements:[
      shape('bg','background',0,0,1024,768,'#FFFFFF',{z:0}),
      shape('banner','card',0,0,1024,224,'#2C3E73'),
      txt('name','heading','Bituin Hotel · Baguio',48,80,720,56,40,'#4A5E9E',{fontFamily:'Lato',fontWeight:'700',allow:['color']}),
      box('ci',48,312,280,56,{z:2}),
      txt('ciLabel','label','Check-in',64,324,240,32,18,'#1E2A4A',{allow:['move'],z:3}),
      box('co',360,328,280,56,{locked:false,allow:['move'],z:2}),
      txt('coLabel','label','Check-out',360,280,240,32,18,'#1E2A4A',{allow:['move'],z:3}),
      txt('guests','body','Guests: 2 adults',48,416,400,32,12,'#1E2A4A',{allow:['font']}),
      txt('room','body','Room: Deluxe twin',48,464,400,32,16,'#1E2A4A',{locked:true}),
      art('pines','bituin-pines',760,32,240,176,{z:2}),
      art('roomPhoto','bituin-room',48,528,592,200),
      txt('price','heading','₱ 4,800 / night',672,320,320,48,32,'#E8B4B8',{fontWeight:'700',allow:['color']}),
      btn('book','Book now',672,400,320,64,20,'#FFFFFF','#F7C873',{allow:['color']}),
    ],
    goals:[
      G('Make the hotel name readable on the blue: at least 3:1, at most 7:1.', {contrast:'AA', ids:['name']},
        'Bold 40px is large text, so 3:1. Pure white on deep blue goes past 7:1 and glares.', 'The hotel name disappears into the banner.'),
      G('Put the check-in and check-out boxes on one line.', {sameY:['ci','co']},
        'Two dates that belong together should sit side by side.', 'The check-out box sits lower.'),
      G('Put both date labels just above their boxes (8–16px).', {above:['ciLabel','ci','coLabel','co'], minGap:8, maxGap:16},
        'Labels belong above their boxes, close enough to read as a pair.', 'A date label isn’t sitting just above its box.'),
      G('Make the guest line the same size as the room line.', {sameFont:['guests','room']},
        'Booking details are equally important, so they match.', 'The guest line is tiny.', { refs:['room'] }),
      G('Make the price readable: at least 3:1.', {contrast:'AA', ids:['price']},
        'Bold 32px is large text, so 3:1.', 'The price is too pale.'),
      G('Make "Book now" readable: at least 3:1.', {contrast:'AA', ids:['book']},
        'Bold 20px is large text, so 3:1.', 'The button text fades into the yellow.'),
    ],
    solution:{ name:{ color:'#B9C6EE' }, co:{ y:312 }, ciLabel:{ x:48, y:272 }, coLabel:{ y:272 }, guests:{ fontSize:16 }, price:{ color:'#A63D48' }, book:{ color:'#5A3E00' } },
    replyTemplates:{ great:'Guests book in seconds now. Thank you!', ok:'Better, thanks.', bad:'Guests still struggle with the kiosk.' },
  });

  add({
    id:'kumare-profile', project:'kumare', client:'Kumare', avatar:'🍳', difficulty:'hard', skills:['position','type','color'],
    pageLabel:'Social profile', concept:'Putting it together', device:'Phone',
    emailPreview:'Creator profiles on our app look messy.',
    emailBody:`Hi!

Kumare is a recipe-sharing app. Creator profiles look messy: the username is off-centre, the bio is tiny, the follower stats are uneven, and the Follow button and "Recent posts" title are hard to read.

Could you fix the profile screen?

Love,
— Team Kumare`,
    canvas:{ w:392, h:848, bg:'#FFFFFF' },
    elements:[
      shape('bg','background',0,0,392,848,'#FFFFFF',{z:0}),
      shape('cover','card',0,0,392,160,'#F28C9B'),
      art('avatar','kumare-avatar',144,104,104,104,{z:2}),
      txt('user','heading','@liza.cooks',48,224,232,40,24,'#2A1A1E',{fontWeight:'700',align:'center',allow:['move']}),
      txt('bio','body','Home cook from Iloilo. I post one budget recipe every day.',32,288,328,72,12,'#4A3A3E',{align:'center',allow:['font']}),
      btn('s1','1.2k posts',32,384,96,72,16,'#2A1A1E','#FFF0F2',{radius:12,allow:['move']}),
      btn('s2','48k fans',152,400,96,72,16,'#2A1A1E','#FFF0F2',{radius:12,allow:['move']}),
      btn('s3','310 saved',264,384,96,72,16,'#2A1A1E','#FFF0F2',{radius:12,allow:['move']}),
      btn('follow','Follow',32,488,328,56,20,'#FFFFFF','#F7B7C1',{allow:['color']}),
      txt('postsHead','subheading','Recent posts',32,576,328,32,20,'#E3C9CD',{fontWeight:'700',allow:['color']}),
      art('grid','kumare-posts',32,624,328,192),
    ],
    goals:[
      G('Centre the username on the screen.', {centeredX:['user']},
        'A centred name under a centred photo looks balanced.', 'The username is off-centre.'),
      G('Make the bio 16px.', {minFont:16, ids:['bio']},
        '16px is the smallest comfortable reading size on a phone.', 'The bio is too small.'),
      G('Put the three stats on one line.', {sameY:['s1','s2','s3']},
        'Stats in a row read as one summary.', 'One stat sits lower.'),
      G('Space the stats evenly, 16–24px apart.', {evenGapsX:['s1','s2','s3'], minGap:16, maxGap:24},
        'Even gaps make the row tidy.', 'The gaps between the stats differ.'),
      G('Make "Follow" readable on the pink button: at least 3:1.', {contrast:'AA', ids:['follow']},
        'Bold 20px is large text, so 3:1.', 'The Follow text fades into the button.'),
      G('Make "Recent posts" readable: at least 4.5:1.', {contrast:'AA', ids:['postsHead'], min:4.5},
        'Bold 20px counts as large, but this title guides the whole lower half, so aim for 4.5:1.', 'The section title is too pale.'),
    ],
    solution:{ user:{ x:80 }, bio:{ fontSize:16 }, s2:{ y:384 }, s3:{ x:272 }, follow:{ color:'#7A1F2E' }, postsHead:{ color:'#9C4A57' } },
    replyTemplates:{ great:'Creators love their new profiles!', ok:'Much better, thanks.', bad:'The profile still looks messy.' },
  });

  add({
    id:'lingkod-permit', project:'lingkod', client:'Lingkod City Hall', avatar:'🏛️', difficulty:'hard', skills:['position','type','color'],
    pageLabel:'Permit application form', concept:'Putting it together', device:'Desktop',
    emailPreview:'Applicants keep making mistakes on our permit form.',
    emailBody:`Good day,

This is the Lingkod City business permits office. Applicants keep leaving fields blank. One label sits inside its box, one box is out of line, our two section titles don't match, the "Required fields" note is pale, the help phone number is tiny, and the Submit button looks disabled.

Kindly fix the whole form.

Respectfully,
— Business Permits and Licensing Office`,
    canvas:{ w:1280, h:800, bg:'#F7F9FC' },
    elements:[
      shape('bg','background',0,0,1280,800,'#F7F9FC',{z:0}),
      shape('header','card',0,0,1280,88,'#1B3A6B'),
      txt('htitle','heading','Lingkod City · Business permit',48,24,800,40,28,'#FFFFFF',{fontWeight:'700',locked:true}),
      art('seal','lingkod-seal',1184,8,72,72,{z:2}),
      txt('sec1','heading','Business details',160,128,560,40,28,'#13294B',{fontWeight:'700',locked:true}),
      box('bn',160,216,560,56,{z:2}),
      txt('bnLabel','label','Business name',176,228,480,32,18,'#13294B',{allow:['move'],z:3}),
      txt('tinLabel','label','TIN',160,304,480,32,18,'#13294B',{locked:true,z:3}),
      box('tin',176,344,560,56,{locked:false,allow:['move'],z:2}),
      txt('sec2','heading','Owner details',160,448,560,40,20,'#13294B',{fontWeight:'700',allow:['font']}),
      txt('ownLabel','label','Owner full name',160,520,480,32,18,'#13294B',{locked:true,z:3}),
      box('own',160,560,560,56,{z:2}),
      txt('req','body','* Required fields',160,640,400,32,16,'#F0A3A3',{allow:['color']}),
      btn('submit','Submit application',160,704,320,56,20,'#FFFFFF','#9DB4D9',{allow:['color']}),
      shape('help','card',800,128,400,240,'#FFFFFF',{radius:16}),
      txt('helpTitle','heading','Need help?',832,160,336,40,24,'#13294B',{fontWeight:'700',locked:true,z:3}),
      txt('helpBody','body','Call our help desk, Monday to Friday, 8 AM–5 PM.',832,216,336,64,16,'#33415C',{locked:true,z:3}),
      txt('helpPhone','body','(02) 8123 4567',832,296,336,32,12,'#33415C',{allow:['font'],z:3}),
    ],
    goals:[
      G('Move "Business name" out of its box, just above it (8–16px).', {above:['bnLabel','bn'], minGap:8, maxGap:16},
        'A label inside a box looks like a pre-filled answer.', 'This label is sitting inside its box.'),
      G('Line up the three boxes on one left edge.', {sameX:['bn','tin','own']},
        'Fields on one edge make a form easy to follow.', 'One box is out of line.'),
      G('Make both section titles the same size.', {sameFont:['sec1','sec2']},
        'Matching titles show the form has two equal parts.', 'One section title is smaller.', { refs:['sec1'] }),
      G('Make "* Required fields" readable: at least 4.5:1.', {contrast:'AA', ids:['req']},
        '16px is normal text, so 4.5:1. People can’t follow a rule they can’t read.', 'The required-fields note is too pale.'),
      G('Make the help phone number 16px, like the text above it.', {minFont:16, ids:['helpPhone']},
        'The number people need most shouldn’t be the smallest text.', 'The phone number is tiny.', { refs:['helpBody'] }),
      G('Make "Submit application" readable: at least 3:1.', {contrast:'AA', ids:['submit']},
        'Bold 20px is large text, so 3:1. A pale button looks disabled.', 'The button looks switched off.'),
    ],
    solution:{ bnLabel:{ x:160, y:176 }, tin:{ x:160 }, sec2:{ fontSize:28 }, req:{ color:'#B3261E' }, helpPhone:{ fontSize:16 }, submit:{ color:'#13294B' } },
    replyTemplates:{ great:'Complete applications are up. Salamat po!', ok:'Clearer, thank you.', bad:'Applicants still struggle with the form.' },
  });

  add({
    id:'pulso-health', project:'pulso', client:'Pulso Health', avatar:'❤️', difficulty:'hard', skills:['position','type','color'],
    pageLabel:'Health tracker', concept:'Putting it together', device:'Tablet',
    emailPreview:'Our tablet health tracker is hard to read.',
    emailBody:`Hello,

Pulso is a health tracker for tablets. On the daily screen, the title is smaller than the date, two metric tiles are out of line, the sleep alert is pale, the tip under it is tiny, and the "Sync my watch" button is hard to read.

Could you fix the whole screen?

Stay healthy,
— Pulso Health`,
    canvas:{ w:768, h:1024, bg:'#FFFFFF' },
    elements:[
      shape('bg','background',0,0,768,1024,'#FFFFFF',{z:0}),
      txt('title','heading','Today',48,56,672,56,24,'#123A35',{fontFamily:'Kumbh Sans',fontWeight:'700',allow:['font']}),
      txt('date','subheading','Thursday, 23 October',48,128,672,40,28,'#335E58',{fontFamily:'Kumbh Sans',fontWeight:'400',locked:true}),
      art('heart','pulso-heart',640,48,80,80),
      btn('t1','Heart rate 72 bpm',48,200,320,200,24,'#123A35','#E6F5F1',{radius:24,allow:['move']}),
      btn('t2','Steps 6,420',400,200,320,200,24,'#123A35','#E6F5F1',{radius:24,allow:['move']}),
      btn('t3','Sleep 5 h 10 m',48,432,320,200,24,'#123A35','#E6F5F1',{radius:24,allow:['move']}),
      btn('t4','Water 6 glasses',416,448,320,200,24,'#123A35','#E6F5F1',{radius:24,allow:['move']}),
      txt('alert','body','Your sleep was 2 hours shorter than usual.',48,704,672,32,18,'#F6B26B',{allow:['color']}),
      txt('tip','body','Try going to bed by 10 PM tonight.',48,752,672,32,12,'#335E58',{allow:['font']}),
      btn('sync','Sync my watch',48,880,672,72,24,'#FFFFFF','#9FD8CB',{allow:['color']}),
    ],
    goals:[
      G('Make "Today" bigger than the date under it.', {ladder:['title','date']},
        'The page title should lead; the date supports it.', 'The title is smaller than the date.'),
      G('Put the bottom two tiles on one line.', {sameY:['t3','t4']},
        'Tiles in a row should share a top edge.', 'One bottom tile sits lower.'),
      G('Line up the right-hand tiles on one edge.', {sameX:['t2','t4']},
        'Tiles in a column should share an edge, so the grid looks deliberate.', 'One right-hand tile is out of line.'),
      G('Make the sleep alert readable: at least 4.5:1.', {contrast:'AA', ids:['alert']},
        '18px is normal text, so 4.5:1. Health alerts must never be missed.', 'The alert is too pale.'),
      G('Make the tip 16px.', {minFont:16, ids:['tip']},
        '16px is the smallest comfortable reading size.', 'The tip is tiny.'),
      G('Make "Sync my watch" readable: at least 3:1.', {contrast:'AA', ids:['sync']},
        '24px is large text, so 3:1.', 'The button text fades into the button.'),
    ],
    solution:{ title:{ fontSize:40 }, t4:{ x:400, y:432 }, alert:{ color:'#9A5A00' }, tip:{ fontSize:16 }, sync:{ color:'#1B5E52' } },
    replyTemplates:{ great:'Our users finally read their alerts. Thank you!', ok:'Better, thanks.', bad:'The screen is still hard to read.' },
  });

  return { projects, levels };
});
