/* =====================================================
   EyeCon — Client projects and their pages
   Emails arrive from a mix of clients, and each client sends its own
   website one page at a time (homepage first), coming back later for
   the next page. Every page has plain-language goals: required ones get
   the work approved, bonus ones earn extra stars. New clients only write
   in once you've collected enough 4★+ reviews.
   Exposes window.EC_LEVELS, window.EC_PROJECTS, window.EC_ROLE_DEFAULTS
===================================================== */
(function(){

  // Fallback typography scale used by the grading engine & the
  // in-editor "Type Scale" reference panel, unless a level overrides a role.
  const ROLE_DEFAULTS = {
    heading:    { minSize:28, maxSize:46 },
    subheading: { minSize:18, maxSize:26 },
    body:       { minSize:14, maxSize:17 },
    small:      { minSize:12, maxSize:13 },
    button:     { minSize:14, maxSize:20, minW:88, minH:44 },
    nav:        { minSize:14, maxSize:17, minW:44, minH:44 },
    label:      { minSize:12, maxSize:14 },
  };

  // needsGood = how many different pages you need rated 4★ or better before
  // this client writes in. pay = coins for an approved page; each bonus
  // star adds a quarter of that on top.
  const PROJECTS = [
    { id:'mayo',       name:'Mayonnaisegee',       avatarEmoji:'<img src="assets/sprites/Mayonaisse.png" alt="">', tier:'novice', needsGood:0, pay:40 },
    { id:'yappers',    name:'Yappers.com',         avatarEmoji:'<img src="assets/sprites/Yappers.png" alt="">', tier:'novice', needsGood:1, pay:50 },
    { id:'haybuhay',   name:'Hay Buhay 3',         avatarEmoji:'<img src="assets/sprites/haybuhay3.png" alt="">', tier:'novice',       needsGood:2,  pay:55 },
    { id:'antoks',     name:'Antoks Manoks',       avatarEmoji:'<img src="assets/levels/antoks/avatar.png" alt="">', tier:'intermediate', needsGood:3, pay:60 },
    { id:'cones',      name:'Cones',               avatarEmoji:'<img src="assets/sprites/cones.png" alt="">', tier:'intermediate', needsGood:4, pay:65 },
    { id:'kolehiyo',   name:'Kolehiyo ng Lungsod ng Biringan', avatarEmoji:'<img src="assets/sprites/pitipiwpyiw.png" alt="">', tier:'intermediate', needsGood:5, pay:70 },
    { id:'oras',       name:'BEAR ORAS',           avatarEmoji:'<img src="assets/levels/oras/badge.png" alt="">', tier:'advanced', needsGood:6, pay:80 },
  ];

  // Compact builders for the page artwork.
  const txt = (id, role, text, x, y, w, h, fontSize, color, o={}) => Object.assign(
    { id, type:'text', role, text, x, y, w, h, fontFamily:'Quicksand', fontSize, fontWeight:'600', color, bg:null, align:'left', z:2 }, o);
  const btn = (id, text, x, y, w, h, fontSize, color, bg, o={}) => Object.assign(
    { id, type:'rect', role:'button', text, x, y, w, h, fontFamily:'Baloo 2', fontSize, fontWeight:'700', color, bg, radius:8, align:'center', z:3 }, o);
  const shape = (id, role, x, y, w, h, bg, o={}) => Object.assign({ id, type:'rect', role, x, y, w, h, bg, locked:true, z:1 }, o);
  // Artwork layer exported from Figma (locked unless o says otherwise); bgSize/bgPos crop it.
  const img = (id, src, x, y, w, h, o={}) => shape(id, 'decorative', x, y, w, h, null, Object.assign({ src, z:2 }, o));
  // Goals: label is the to-do, why explains the design reason once it's met,
  // tip says which control to use. Bonus goals each add a star.
  const goal = (label, check, why, tip, bonus=false) => ({ label, check, why, tip, bonus });
  const bonus = (label, check, why, tip) => goal(label, check, why, tip, true);

  // Pages are listed in the order they arrive: consecutive emails come from
  // different clients, and earlier clients come back with their next page.
  // levelNumber is the skill stage: it decides which editing tools are open
  // (1 position + text alignment, 2 size, 3 type, 4 color, 5+ everything).
  const LEVELS = [
    // ---- Figma client levels (1, 2, 3, 5, 6) ----
    {
      id:'mayo-portfolio', project:'mayo', levelNumber:1, tools:['position'], pageLabel:'Portfolio', concept:'Even spacing',
      emailPreview:'I want my UI fixed. The spacing is inconsistent.',
      emailBody:`Good day,

I want my UI fixed. There is inconsistency in the spacing between elements.

I have an urgent deadline.

Thanks.
— Mayonnaisegee`,
      attachmentName:'mayonnaisegee_portfolio.png',
      canvas:{ w:1920, h:1080, bg:'#C9EEFF' },
      rubric:{ gridColumns:12, gridGutter:24, spacingUnit:8, weights:{ spacing:30 } },
      elements:[
        shape('bg','background',0,0,1920,1080,'#C9EEFF',{z:0}),
        img('art','assets/levels/mayo/art-strips.png',0,120,1920,960,{bgSize:'100% auto',bgPos:'top'}),
        shape('nav','card',0,0,1920,112,'#FFFFFF'),
        txt('logo','heading','Mayonnaisegee',104,32,376,48,36,'#1B1E93',{fontFamily:'Autour One',fontWeight:'400',locked:true}),
        txt('home','nav','Home',1560,40,80,32,24,'#1B1E93',{fontFamily:'Roboto Slab',fontWeight:'400',locked:true}),
        txt('about','nav','About',1656,40,88,32,24,'#1B1E93',{fontFamily:'Roboto Slab',fontWeight:'400',locked:true}),
        txt('contact','nav','Contact',1756,40,120,32,24,'#1B1E93',{fontFamily:'Roboto Slab',fontWeight:'400',locked:true}),
        txt('title','heading','Explore for more!',368,208,384,48,36,'#1B1E93',{fontFamily:'Autour One',fontWeight:'400',align:'center'}),
        img('card1','assets/levels/mayo/card1.png',192,280,184,464,{locked:false,z:3}),
        img('card2','assets/levels/mayo/card2.png',456,280,184,464,{locked:false,z:3}),
        img('card3','assets/levels/mayo/card3.png',688,304,184,464,{locked:false,z:3}),
        img('insta','assets/levels/mayo/instagram.png',432,784,48,48,{locked:false,z:3}),
        img('illus','assets/levels/mayo/illustration.png',496,784,56,48,{locked:false,z:3}),
        img('tumblr','assets/levels/mayo/tumblr.png',600,784,48,48,{locked:false,z:3}),
        txt('caption','body','🇵🇭 Fine Arts Student • Storyboard Artist • Illustrator',224,848,616,32,24,'#1B1E93',{fontFamily:'Roboto Slab',fontWeight:'400',align:'center'}),
        img('banner','assets/levels/mayo/banner.png',80,920,896,88),
      ],
      goals:[
        goal('Space the three artwork cards evenly, 64–80px apart.', {evenGapsX:['card1','card2','card3'], minGap:64, maxGap:80},
          'Equal gaps make the cards read as one tidy set instead of a random pile; too far apart and they stop looking like a set.',
          'Match the gap between cards 2 and 3 to the gap between cards 1 and 2.'),
        goal('Put the three cards on the same line.', {sameY:['card1','card2','card3']},
          'Cards that share a top edge look like a row, so the eye moves across them smoothly.',
          'Give all three cards the same Y number.'),
        goal('Space the three social icons evenly, 24–32px apart.', {evenGapsX:['insta','illus','tumblr'], minGap:24, maxGap:32},
          'Icons that sit close together with equal gaps read as one group of links.',
          'Keep the icons close: the same 24–32px gap on both sides of the middle icon.'),
        bonus('Keep "Explore for more!" just above the cards, 16–24px away.', {above:['title','card2'], minGap:16, maxGap:24},
          'A heading belongs with the group it introduces, close above it.',
          'Move the title so the gap down to the cards is 16–24px.'),
        bonus('Center "Explore for more!" over the caption.', {sameCenterX:['title','caption']},
          'A shared center line ties the heading and caption to the cards between them.',
          "Move the title until its center matches the caption's center."),
      ],
      replyTemplates:{
        great:'Wow, it finally looks clean! Just in time for my deadline. Thank you!',
        ok:'Better, thanks. Still a little uneven in places.',
        bad:"The spacing still looks off. Can you take another look?"
      }
    },
    {
      id:'yappers-login', project:'yappers', levelNumber:2, tools:['color'], pageLabel:'Login screen', concept:'Readable colors',
      emailPreview:'Commission: Yappers.com Login Screen UI Update',
      emailFrom:'Yappers.com Product Design Team', emailSubject:'Commission: Yappers.com Login Screen UI Update',
      emailBody:`Greetings,

We're commissioning you to help refresh the Yappers.com login screen. Our review found that the input labels, placeholder text, and error messages currently fail the WCAG 2.2 minimum 4.5:1 contrast ratio.

Please update these elements to meet accessibility requirements while keeping the interface clean, friendly, and unmistakably Yappers. The welcome heading should stand out the most, and the placeholders should still look like hints, not text someone already typed in.

We're looking forward to seeing your take on the updated login experience. Please share the revised designs with the team once they're ready for review.

Thanks, and happy yapping!

Best regards,
Yappers.com Product Design Team`,
      attachmentName:'yappers_login.png',
      canvas:{ w:1920, h:1080, bg:'#FFF9E1' },
      rubric:{ gridColumns:12, gridGutter:24, spacingUnit:8, weights:{ contrast:30 } },
      elements:[
        shape('bg','background',0,0,1920,1080,'#FFF9E1',{z:0}),
        img('feet','assets/levels/yappers/feet.png',0,8,1920,1072),
        shape('card','card',272,144,1376,776,'#FFFFFF',{radius:32,z:2,shadow:{enabled:true,blur:24,color:'rgba(160,120,40,.35)'}}),
        img('duck','assets/levels/yappers/duck.png',328,184,560,680,{z:3}),
        txt('title','heading','Welcome Bak!',1104,240,344,80,64,'#FFEA96',{fontFamily:'Londrina Solid',fontWeight:'400',z:4}),
        shape('input1','card',1040,360,456,56,'#FFFFFF',{radius:16,border:{width:1,style:'solid',color:'#000000'},z:3}),
        shape('input2','card',1040,448,456,56,'#FFFFFF',{radius:16,border:{width:1,style:'solid',color:'#000000'},z:3}),
        txt('user','label','Phone, username, or email ...',1048,376,400,24,16,'#E7E7E7',{fontFamily:'Niramit',z:4}),
        txt('pass','label','Password',1048,464,400,24,16,'#E7E7E7',{fontFamily:'Niramit',z:4}),
        txt('forgot','small','Forgot Password?',1048,512,448,24,16,'#0060D6',{fontFamily:'Niramit',align:'right',locked:true,z:4}),
        btn('login','Log in',1040,552,456,72,36,'#CDCDCD','#EDC45C',{fontFamily:'Londrina Solid',fontWeight:'300',radius:32,z:4}),
        txt('or','small','or continue with',1200,648,120,24,15,'#C2C1C1',{fontFamily:'Niramit',fontWeight:'500',align:'center',z:4}),
        img('line1','assets/levels/yappers/line.svg',1024,656,160,8,{bgSize:'100% 1px',z:3}),
        img('line2','assets/levels/yappers/line.svg',1320,656,160,8,{bgSize:'100% 1px',z:3}),
        shape('c1','decorative',1168,688,56,56,'#FFFFFF',{radius:28,border:{width:1,style:'solid',color:'#C2C1C1'},z:3}),
        shape('c2','decorative',1232,688,56,56,'#FFFFFF',{radius:28,border:{width:1,style:'solid',color:'#C2C1C1'},z:3}),
        shape('c3','decorative',1296,688,56,56,'#FFFFFF',{radius:28,border:{width:1,style:'solid',color:'#C2C1C1'},z:3}),
        img('facebook','assets/levels/yappers/facebook.png',1184,704,24,24,{z:4}),
        img('google','assets/levels/yappers/google.png',1248,704,24,24,{z:4}),
        img('apple','assets/levels/yappers/apple.png',1312,704,24,24,{z:4}),
      ],
      goals:[
        Object.assign(goal('Make "Welcome Bak!" readable: at least 3:1, since it is large text. Keep it gold.', {contrast:'AA', ids:['title']},
          'Large text (24px and up, or 18.66px bold) needs at least 3:1 under WCAG AA.',
          'Slide its brightness down to a deeper gold.'), { key:'heading' }),
        Object.assign(goal('Make both placeholders readable: at least 4.5:1, the same for both.', {contrast:'AA', ids:['user','pass']},
          'Placeholders are small text, so they need the full 4.5:1.',
          'Select both and darken them together.'), { key:'placeholders' }),
        Object.assign(goal('Make the "Log in" button text readable: at least 3:1, since it is large text.', {contrast:'AA', ids:['login']},
          'If people cannot read the main button, they cannot log in.',
          'Change the text color until it passes.'), { key:'login' }),
        bonus('Make "or continue with" readable too.', {contrast:'AA', ids:['or']},
          'Small helper text needs the full 4.5:1, not just the big stuff.',
          'Darken its text color.'),
      ],
      replyTemplates:{
        great:'Clean, friendly and readable. That is unmistakably Yappers. Happy yapping!',
        ok:'Much easier to read, thanks. A few bits are still faint.',
        bad:'Some text is still hard to read. Could you have another go?'
      }
    },
    {
      id:'haybuhay-settings', project:'haybuhay', levelNumber:3, tools:['typography'], pageLabel:'Settings screen', concept:'Text sizes',
      emailPreview:'Settings screen in Hay Buhay 3 needs your help (ASAP, please!)',
      emailFrom:'Dan, Lead Developer at Hay Buhay 3', emailSubject:'Settings screen in Hay Buhay 3 needs your help (ASAP, please!)',
      emailBody:`Hi there,

This is Hay Buhay 3! We'd like to task you with a rescue mission. I built the settings screen at 3 a.m. after too much coffee, and it shows.

Labels, helper text, and values all look the same right now, so players don't know where to look. Please give each its own size, weight, and color. Also, my line-height is under 1.2x and everything feels crammed like a jeepney at rush hour, so please open up the spacing.

Keep the titles standing out; just make the small text comfortable to read. Keep it warm and calm, not like a tax form, and make sure contrast works for weaker eyesight and smaller laptop screens. You're free to regroup sections or change controls if you explain why.

Send me a mockup or short screen recording by Friday. Rough is fine, I just want to see your thinking. Ask me anything, salamat!

Mabuhay,
Dan
Lead Developer, Hay Buhay 3`,
      attachmentName:'haybuhay3_settings.png',
      canvas:{ w:1920, h:1080, bg:'#1A0A22' },
      rubric:{ gridColumns:12, gridGutter:24, spacingUnit:8, weights:{ hierarchy:30 } },
      elements:[
        img('photo','assets/levels/haybuhay/photo.png',0,0,1920,1080,{bgSize:'cover',z:0}),
        shape('shade','decorative',0,0,1920,1080,'rgba(0,0,0,.5)'),
        shape('outer','card',552,56,808,968,'linear-gradient(180deg,#7E5590,#6C248A)',{radius:48,z:2}),
        shape('inner','card',576,88,768,912,'radial-gradient(circle,#D87EFF,#AB4FD2)',{radius:40,z:3}),
        // Tabs in Figma order: Graphics (selected, lighter) then Audio, Settings, Video, Music.
        ...[[640,'#D397EC',96,'graphics'],[752,null,128,'audio'],[864,null,128,'settings'],[976,null,128,'video'],[1080,null,128,'music']].flatMap(([x,bg,h,name],i)=>[
          shape('tab'+i,'decorative',x,200,88,h,bg || 'linear-gradient(180deg,#A82ADE,#D573FF)',{radius:16,z:4}),
          img('tabicon'+i,`assets/levels/haybuhay/tab-${name}.png`,x+20,216,48,48,{bgSize:'contain',z:5}),
        ]),
        shape('panel','card',600,288,720,688,'linear-gradient(180deg,#D398EC,#9535BD)',{radius:32,z:6}),
        // Text sizes are the Figma ones: headings are fine, but the small text
        // (options, slider labels, values) is all crammed at 14-15px.
        txt('title','heading','Settings',880,128,160,56,40,'#310032',{fontFamily:'Righteous',fontWeight:'400',locked:true,z:7}),
        txt('graphics','subheading','Graphics',888,304,144,48,32,'#310032',{fontFamily:'Righteous',fontWeight:'400',locked:true,z:7}),
        txt('sec1','subheading','Screen Settings',632,344,192,32,24,'#310032',{fontFamily:'Righteous',fontWeight:'400',z:7}),
        txt('sec2','subheading','Detail Settings',632,448,184,32,24,'#310032',{fontFamily:'Righteous',fontWeight:'400',z:7}),
        shape('div1','decorative',824,376,480,8,'linear-gradient(#310032,#310032) center/100% 3px no-repeat',{z:7}),
        shape('div2','decorative',816,464,488,8,'linear-gradient(#310032,#310032) center/100% 3px no-repeat',{z:7}),
        shape('sizeBox','decorative',896,408,168,24,'#EBCDF7',{radius:6,shadow:{enabled:true,blur:4,color:'rgba(49,0,50,.25)'},z:7}),
        shape('rateBox','decorative',1096,408,168,24,'#EBCDF7',{radius:6,shadow:{enabled:true,blur:4,color:'rgba(49,0,50,.25)'},z:7}),
        img('sizeArrow','assets/levels/haybuhay/arrow-down.svg',1040,412,16,16,{z:8}),
        img('rateArrow','assets/levels/haybuhay/arrow-down.svg',1240,412,16,16,{z:8}),
        txt('size','label','Screen Size',896,384,160,24,16,'#310032',{fontFamily:'Kumbh Sans',fontWeight:'700',locked:true,z:7}),
        txt('rate','label','Screen Refresh Rate',1096,384,200,24,16,'#310032',{fontFamily:'Kumbh Sans',fontWeight:'700',locked:true,z:8}),
        txt('sizeVal','small','1080 x 1920',904,408,136,24,14,'#310032',{fontFamily:'Righteous',fontWeight:'400',z:8}),
        txt('rateVal','small','Default',1104,408,136,24,14,'#310032',{fontFamily:'Righteous',fontWeight:'400',z:8}),
        txt('hz','small','Hz',1272,408,24,24,14,'#310032',{fontFamily:'Righteous',fontWeight:'400',z:8}),
        // Checkbox, label, and whether Figma shows it ticked.
        ...[['opt1','Full Screen Mode',656,400,688,400,true],['opt2','Object Hiding',672,504,704,512,true],['opt3','Reflections',672,552,704,560,false],
            ['opt4','Animation Smoothing',1016,504,1056,512,true],['opt5','Advance Rendering',1016,552,1056,560,false]].flatMap(([id,t,bx,by,x,y,ticked])=>[
          shape(id+'box','decorative',bx,by,32,32,'#D9D9D9',{radius:8,z:7}),
          ...(ticked ? [img(id+'check','assets/levels/haybuhay/check.svg',bx-8,by-8,48,48,{bgSize:'70% auto',z:8})] : []),
          txt(id,'label',t,x,y,256,24,15,'#310032',{fontFamily:'Kumbh Sans',fontWeight:'700',z:7}),
        ]),
        // Slider label, bar and star knob.
        ...[['s1','Edge Smoothing',680,600,688,640,736],['s2','Visual Effects',680,672,688,712,736],['s3','Lighting and Shadows',680,752,688,784,736],['s4','Tree Detail',680,824,672,864,736],
            ['s5','Draw Distance',1056,600,1072,640,1112],['s6','High Detail Lots',1056,672,1072,712,1112],['s7','Texture Detail',1056,752,1072,784,1112],['s8','Character Detail',1056,824,1056,864,1112]].flatMap(([id,t,x,y,bx,by,sx])=>[
          txt(id,'label',t,x,y,240,24,15,'#310032',{fontFamily:'Kumbh Sans',fontWeight:'700',z:7}),
          shape(id+'bar','decorative',bx,by,200,8,'#CE92E8',{border:{width:1,style:'solid',color:'#310032'},radius:4,z:7}),
          img(id+'star','assets/levels/haybuhay/star.svg',sx,by-16,32,40,{bgSize:'contain',z:8}), // centred on the 8px bar
        ]),
        // Close (X) and confirm (check): rings and icons share one centre, all on the 8px grid.
        img('ring1','assets/levels/haybuhay/ring1.svg',1288,40,128,128,{z:7}),
        img('ring2','assets/levels/haybuhay/ring2.svg',1304,56,96,96,{z:8}),
        img('confirm','assets/levels/haybuhay/check.svg',1312,64,80,80,{bgSize:'60% auto',z:9}),
        img('ring3','assets/levels/haybuhay/ring3.svg',1216,24,96,96,{z:7}),
        img('ring4','assets/levels/haybuhay/ring4.svg',1232,40,64,64,{z:8}),
        img('close','assets/levels/haybuhay/x.svg',1240,48,48,48,{bgSize:'55% auto',z:9}),
        btn('restore','Restore Defaults',872,904,184,48,20,'#310032','#E3B2F5',{fontFamily:'Righteous',fontWeight:'400',radius:8,locked:true,z:7,shadow:{enabled:true,blur:6,color:'rgba(49,0,50,.3)'}}),
      ],
      goals:[
        // Only the labels the Level Maker marks as needed count (see data/levels/haybuhay-settings.json);
        // the locked ones are already at 16px and show the target size.
        Object.assign(goal('Make "1920 x 1080" exactly 16px, like "Default".', {minFont:16, ids:['sizeVal','rateVal']},
          'Values are what players check and change, so they must not be the smallest text on the screen.',
          'Raise the screen size value to 16px.'), { key:'values' }),
        Object.assign(goal('Make the checkbox labels exactly 16px, like "Reflections".', {minFont:16, ids:['opt1','opt2','opt3','opt4','opt5']},
          'Options players tick need to be readable, and matching sizes make them read as one list.',
          'Raise each small checkbox label to 16px.'), { key:'checkboxes' }),
        Object.assign(goal('Make the slider labels exactly 16px, like "Visual Effects".', {minFont:16, ids:['s1','s2','s3','s4','s5','s6','s7','s8']},
          'Slider labels that match in size keep the screen calm instead of crammed.',
          'Raise each small slider label to 16px.'), { key:'sliders' }),
        Object.assign(goal('Keep the hierarchy: titles bigger than group titles, bigger than labels.', {ladder:['title','graphics','sec1','opt1']},
          'Bigger text is read first. When labels grow as big as titles, nobody can tell what is a heading.',
          'Keep labels at 16px, smaller than the group titles.'), { key:'hierarchy', compare:true, guard:true }),
      ],
      replyTemplates:{
        great:'Salamat! Players can finally tell where to look. Hay Buhay 3 feels so much calmer.',
        ok:'Better! Some text still blends together, though.',
        bad:'Still feels like a tax form. Everything is the same size, so it is hard to tell what is a title.'
      }
    },
    {
      id:'antoks-home', project:'antoks', levelNumber:4, tools:['position'], pageLabel:'Homepage', concept:'Lining things up',
      emailPreview:'Our menu cards are all over the place. Help!',
      emailBody:`Hi!

We're Antoks Manoks, a lechon manok place. Our nephew updated the homepage last night and now it looks like the chickens rearranged it.

Our four best-seller cards sit at different heights with uneven gaps, and two of the menu links at the top have dropped lower than the others.

Could you line everything up again? Customers should spot our best sellers at a glance.

Gising sa Sarap!
— Antoks Manoks`,
      attachmentName:'antoks_home.png',
      canvas:{ w:1920, h:1080, bg:'#EECFAB' },
      rubric:{ gridColumns:12, gridGutter:24, spacingUnit:8, weights:{ alignment:30 } },
      elements:[
        img('banner','assets/levels/antoks/banner.svg',0,0,1920,1080,{z:0}),
        img('chicken','assets/levels/antoks/chicken.png',872,152,1048,344,{z:1}),
        // Matches the Figma design; only the cards and two menu links are knocked out of place.
        shape('header','card',0,0,1920,160,'#FEFBF7',{z:2,shadow:{enabled:true,blur:19,color:'rgba(0,0,0,.25)'}}),
        txt('logo','heading','ANTOKS MANOKS',40,32,680,112,85,'#7E0000',{fontFamily:'Lilita One',fontWeight:'400',align:'center',locked:true,z:3}),
        img('mascot','assets/levels/antoks/mascot.png',728,40,80,80,{bgSize:'contain',z:3}),
        txt('nav1','nav','Home',1000,56,168,40,32,'#7E0000',{fontFamily:'Lato',fontWeight:'400',align:'center',z:3}),
        txt('nav2','nav','Delivery',1184,56,168,40,32,'#7E0000',{fontFamily:'Lato',fontWeight:'400',align:'center',z:3}),
        txt('nav3','nav','Contact',1360,80,168,40,32,'#7E0000',{fontFamily:'Lato',fontWeight:'400',align:'center',z:3}),
        txt('nav4','nav','About',1528,80,168,40,32,'#7E0000',{fontFamily:'Lato',fontWeight:'400',align:'center',z:3}),
        btn('order','Order Now',176,216,408,88,65,'#FFFFFF','#7E0000',{fontFamily:'Lilita One',fontWeight:'400',radius:200,z:3}),
        txt('tagline','heading','Gising sa Sarap!',784,200,528,104,80,'#7E0000',{fontFamily:'Mr Dafoe',fontWeight:'400',align:'center',locked:true,z:3}),
        btn('best','Best Sellers',216,432,320,64,44,'#7E0000','#FDFDFD',{fontFamily:'Lilita One',fontWeight:'400',radius:200,z:3}),
        img('card1','assets/levels/antoks/card1.png',232,512,304,472,{locked:false,z:4,radius:40,shadow:{enabled:true,blur:23,color:'rgba(0,0,0,.25)'}}),
        img('card2','assets/levels/antoks/card2.png',624,560,304,472,{locked:false,z:4,radius:40,shadow:{enabled:true,blur:23,color:'rgba(0,0,0,.25)'}}),
        img('card3','assets/levels/antoks/card3.png',1048,600,304,472,{locked:false,z:4,radius:40,shadow:{enabled:true,blur:23,color:'rgba(0,0,0,.25)'}}),
        img('card4','assets/levels/antoks/card4.png',1400,536,304,472,{locked:false,z:4,radius:40,shadow:{enabled:true,blur:23,color:'rgba(0,0,0,.25)'}}),
      ],
      goals:[
        goal('Put the four best-seller cards on the same line.', {sameY:['card1','card2','card3','card4']},
          'Cards that share a top edge read as one row, so customers compare them at a glance.',
          'Give all four cards the same Y number.'),
        goal('Space the four cards evenly, 80–104px apart.', {evenGapsX:['card1','card2','card3','card4'], minGap:80, maxGap:104},
          'Equal gaps make the menu look planned instead of scattered, and keep the four cards reading as one row.',
          'Make every gap between neighbouring cards the same, between 80 and 104px.'),
        goal('Put the four menu links on one line.', {sameY:['nav1','nav2','nav3','nav4']},
          'Links on one line read as a single menu.',
          'Give Home, Delivery, Contact and About the same Y number.'),
        bonus('Space the menu links evenly.', {evenGapsX:['nav1','nav2','nav3','nav4']},
          'Even gaps keep the menu tidy and easy to scan.',
          'Group the links together and match the gaps between them.'),
        bonus('Center "Best Sellers" over the first card.', {sameCenterX:['best','card1']},
          'Centering the label over the card ties it to the row it introduces.',
          ''),
      ],
      replyTemplates:{
        great:'Ang ganda! Everything lines up perfectly now. Gising sa Sarap!',
        ok:'Much neater, salamat! A couple of things still look a little off.',
        bad:'The cards still look like they are running around. Can you try again?'
      }
    },
    {
      id:'cones-landing', project:'cones', levelNumber:5, tools:['color'], pageLabel:'Landing page', concept:'Readable colors',
      emailPreview:'Our colour-blindness site is hard to read. Ironic, right?',
      emailBody:`Hi!

We run Cones, a small site that helps people understand colour blindness. Embarrassingly, a visitor told us parts of our own landing page are hard to read.

The orange headline fades into the cream background, the "Try the simulator" button text is almost invisible, and the little tagline above the headline is too pale. The headline and section titles should stand out the most, the tagline a little softer, and please don't turn everything black: we love our colours.

Could you fix the colours so everything passes WCAG AA, while keeping our bright orange and blue look?

Thanks for helping everyone see clearly,
— The Cones Team`,
      attachmentName:'cones_landing.png',
      canvas:{ w:1920, h:1080, bg:'#F8F2D8' },
      rubric:{ gridColumns:12, gridGutter:24, spacingUnit:8, weights:{ contrast:30 } },
      elements:[
        shape('bg','background',0,0,1920,1080,'#F8F2D8',{z:0}),
        shape('nav','card',0,0,1920,152,'#1400C3'),
        img('eye','assets/levels/cones/eye.png',40,24,104,104,{z:2}),
        txt('logo','heading','Cones',160,48,200,56,32,'#F8F2D8',{fontFamily:'Boldonse',fontWeight:'400',locked:true}),
        ...[['Home',1352],['Learn',1472],['Tools',1600],['About',1792]].map(([t,x],i)=>txt('nav'+i,'nav',t,x,56,112,40,32,'#F8F2DA',{fontFamily:'Sansation',fontWeight:'700',locked:true})),
        txt('tagline','subheading','Color vision awareness',88,208,400,32,24,'#9D95FF',{fontFamily:'Sansation',fontWeight:'700'}),
        txt('headline','heading','See the world through different eyes!',88,256,944,240,64,'#FF8A4F',{fontFamily:'Boldonse',fontWeight:'400'}),
        txt('para','body','Around 1 in 12 men and 1 in 200 women see colour differently. Explore how everyday colours look through their eyes.',88,512,880,136,32,'#1400C3',{fontFamily:'Sansation',fontWeight:'400',locked:true}),
        btn('sim','Try the simulator',88,656,472,112,36,'#FFD9C4','#FF8A4C',{fontFamily:'Sansation',radius:56}),
        btn('test','Take test',600,656,376,112,36,'#A9A1FF','#FFFFFF',{fontFamily:'Sansation',radius:56}),
        shape('card1','card',1072,256,392,496,'#FFFFFF',{radius:48,z:2}),
        shape('card2','card',1488,256,392,496,'#FFFFFF',{radius:48,z:2}),
        ...['#E11D48','#16A34A','#F59E0B','#2563EB','#9333EA'].map((c,i)=>shape('t'+i,'decorative',1104+i*66,288,64,352,c,{radius:32,z:3})),
        ...['#B0AE41','#707169','#D5D452','#4848D4','#7675D0'].map((c,i)=>shape('p'+i,'decorative',1520+i*66,288,64,352,c,{radius:32,z:3})),
        txt('typical','subheading','Typical Vision',1104,680,328,40,32,'#1400C3',{fontFamily:'Sansation',fontWeight:'700',align:'center',locked:true,z:3}),
        txt('prota','subheading','Protanopia',1520,680,328,40,32,'#1400C3',{fontFamily:'Sansation',fontWeight:'700',align:'center',locked:true,z:3}),
        txt('types','heading','Types of Color Blindness',88,848,960,64,40,'#FFB38A',{fontFamily:'Boldonse',fontWeight:'400'}),
        ...['#8C7A2B','#A69A57','#2E8B94','#8A8A8A'].map((c,i)=>shape('b'+i,'decorative',88+i*448,952,416,128,c,{radius:32,z:1})),
      ],
      goals:[
        // Harder contrast level: every text here is large, so WCAG AA needs 3:1, while keeping the
        // brand colors (text slider only).
        Object.assign(goal('Make the headline readable. Keep it orange.', {contrast:'AA', ids:['headline']},
          'The headline is large text, so WCAG AA needs at least 3:1.', ''), { hint:'The headline is hard to read on the cream.', key:'headline' }),
        Object.assign(goal('Make the "Color vision awareness" tagline readable.', {contrast:'AA', ids:['tagline']},
          'Bold 24px text counts as large, so 3:1 is enough.', ''), { hint:'The tagline is too pale to read.', key:'tagline' }),
        Object.assign(goal('Make "Types of Color Blindness" readable.', {contrast:'AA', ids:['types']},
          'Section titles guide people down the page, so they must be readable.', ''), { hint:'This section title is too pale.', key:'types' }),
        Object.assign(goal('Make "Try the simulator" readable on its orange button.', {contrast:'AA', ids:['sim']},
          'The main call to action is useless if nobody can read it.', ''), { hint:'This button text should be easy to read.', key:'sim' }),
        Object.assign(goal('Make "Take test" readable too.', {contrast:'AA', ids:['test']},
          'The second button should be just as readable as the first.', ''), { hint:'This button text should be easy to read.', key:'test' }),
      ],
      replyTemplates:{
        great:'Everything pops and passes now. Exactly what a colour-blindness site should look like!',
        ok:'Much better, thanks. A couple of bits are still faint.',
        bad:'Some text is still hard to read. That is a bad look for us!'
      }
    },
    {
      id:'kolehiyo-dashboard', project:'kolehiyo', levelNumber:6, sizeGuide:[{id:'welcome',name:'Welcome title'},{id:'unitsVal',name:'Card values & month'},{id:'name',name:'Name, menu & card labels'},{id:'day1',name:'Smallest text'}], tools:['typography'], pageLabel:'Student dashboard', concept:'Text sizes',
      emailPreview:"Our student dashboard's numbers are smaller than their labels.",
      emailBody:`Good day!

This is the IT office of Kolehiyo ng Lungsod ng Biringan. Students keep telling us our new dashboard is confusing.

The stat cards shout "GWA", "UNITS" and "ENROLLMENT" in big letters, but the actual numbers are smaller than the labels, so nobody notices their grades. The welcome message is also tiny compared to the date above it, and the program line is so small that students squint. The card titles don't match each other either.

Could you fix the text sizes so the important information stands out first? Most of the page already looks right, so please make the odd ones out match their neighbours. Our calendar days show the smallest size we're happy with.

Maraming salamat,
— Kolehiyo IT Office`,
      attachmentName:'kolehiyo_dashboard.png',
      canvas:{ w:1920, h:1080, bg:'#011E60' },
      rubric:{ gridColumns:12, gridGutter:24, spacingUnit:8, weights:{ hierarchy:30 } },
      elements:[
        shape('bg','background',0,0,1920,1080,'linear-gradient(180deg,#011E60,#023EC6)',{z:0}),
        shape('main','card',248,0,1640,1080,'#DADADA',{radius:32,z:1}),
        shape('side','card',104,0,384,1080,'#F2F1EF',{radius:32,z:2}),
        img('logo','assets/levels/kolehiyo/logo.png',104,56,128,96,{bgSize:'contain',z:4}),
        txt('school','small','Kolehiyo ng Lungsod ng Biringan',240,64,200,80,24,'#011E60',{fontFamily:'Niramit',fontWeight:'600',locked:true,z:3}),
        img('schoolArrow','assets/levels/kolehiyo/chevron.svg',440,48,24,24,{z:4}),
        shape('navhl','decorative',32,176,456,88,'linear-gradient(90deg,#011E60,#023EC6)',{radius:24,z:3}),
        ...[['Dashboard',208,'home.svg'],['My Profile',272,'user.png'],['Enrollment',344,'pen.png'],['Schedule',424,'calendar.svg'],['Grades',496,'book.png'],['Documents',568,'docs.png'],['Announcements',640,'marketing.png'],['Help',712,'help.svg']].flatMap(([t,y,icon],i)=>[
          txt('nav'+i,'nav',t,160,y,280,40,24,i ? '#011E60' : '#FFFFFF',{fontFamily:'Niramit',fontWeight:'600',locked:true,z:4}),
          img('navicon'+i,`assets/levels/kolehiyo/icon-${icon}`,40,y,40,40,{z:4}),
        ]),
        img('bell','assets/levels/kolehiyo/bell.svg',1464,72,48,48,{z:3}),
        img('juan','assets/levels/kolehiyo/juan.png',1536,48,88,88,{radius:44,bgSize:'cover',z:3}),
        txt('name','subheading','Dela Cruz, Juan',1632,64,240,32,24,'#011E60',{fontFamily:'Niramit',fontWeight:'500',locked:true,z:3}),
        txt('year','small','3rd Year',1632,96,120,32,20,'#6A6A6A',{fontFamily:'Niramit',fontWeight:'500',locked:true,z:3}),
        shape('hero','card',512,168,1336,296,'linear-gradient(90deg,#011E60,#023EC6)',{radius:32,z:3}),
        txt('date','small','Wednesday, July 07, 2027',560,184,400,40,28,'#FFFFFF',{fontFamily:'Liter',fontWeight:'400',z:4}),
        txt('welcome','heading','Welcome Back, Juan!',608,288,720,64,24,'#FFFFFF',{fontFamily:'Niramit',fontWeight:'700',z:4}),
        txt('program','body','BS Entertainment and Multimedia Computing | 3rd Year',696,360,720,32,14,'#FFFFFF',{fontFamily:'Niramit',fontWeight:'500',z:4}),
        shape('stat1','card',512,488,200,128,'#FFFFFF',{radius:24,z:3}),
        shape('stat2','card',744,488,200,128,'#FFFFFF',{radius:24,border:{width:2,style:'solid',color:'#023EC6'},z:3}),
        shape('stat3','card',984,488,432,128,'#FFFFFF',{radius:24,z:3}),
        txt('gwaLbl','label','GWA :',528,496,168,48,24,'#011E60',{fontFamily:'Niramit',fontWeight:'700',z:4}),
        txt('unitsLbl','label','UNITS :',768,496,168,48,24,'#011E60',{fontFamily:'Niramit',fontWeight:'700',z:4}),
        txt('enrLbl','label','ENROLLMENT :',1000,496,400,48,32,'#011E60',{fontFamily:'Niramit',fontWeight:'700',z:4}),
        txt('gwaVal','subheading','1.75',552,552,144,48,48,'#011E60',{fontFamily:'Niramit',fontWeight:'600',z:4}),
        txt('unitsVal','subheading','24',792,552,144,48,32,'#011E60',{fontFamily:'Niramit',fontWeight:'600',z:4}),
        txt('enrVal','subheading','Enrolled',1048,552,352,48,32,'#011E60',{fontFamily:'Niramit',fontWeight:'600',z:4}),
        shape('cal','card',1456,488,384,384,'#FFFFFF',{radius:24,z:3}),
        txt('month','subheading','July, 2027',1480,504,320,48,32,'#011E60',{fontFamily:'Niramit',fontWeight:'700',locked:true,z:4}),
        // July 2027 starts on a Thursday.
        ...['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((d,i)=>txt('dow'+i,'small',d,1480+i*48,568,40,32,14,'#6A6A6A',{fontFamily:'Niramit',fontWeight:'700',align:'center',locked:true,z:4})),
        ...Array.from({length:31},(_,n)=>{ const c=(n+4)%7, r=Math.floor((n+4)/7);
          return txt('day'+(n+1),'small',String(n+1),1480+c*48,600+r*40,40,40,16,n===6 ? '#FFFFFF' : '#011E60',
            {fontFamily:'Niramit',fontWeight:'600',align:'center',locked:true,z:4,bg:n===6 ? '#023EC6' : null,radius:16}); }),
        shape('announce','card',528,656,888,400,'#FFFFFF',{radius:24,z:3}),
        txt('annTitle','subheading','Announcement :',584,688,400,48,20,'#011E60',{fontFamily:'Niramit',fontWeight:'700',z:4}),
        shape('annBody','decorative',560,760,832,272,'#DADADA',{radius:16,z:4}),
      ],
      goals:[
        // Harder level 3, no guides: each broken text sits next to correct ones (refs) it should match.
        Object.assign(goal('Make "Enrollment" and "Documents" the same size as the other sidebar links (Menu link size).', {minFont:24, ids:['nav2','nav5']},
          'Links that do the same job should look the same, so the menu reads as one list.', ''),
          { key:'sidebar', refs:['nav1','nav3','nav4','nav6'], hint:'These menu links don\u2019t match the ones around them.' }),
        Object.assign(goal('Make "ENROLLMENT :" the same size as "GWA :" and "UNITS :" (Card label size).', {minFont:24, ids:['enrLbl']},
          'The three stat cards are one set, so their labels should match. The value is what matters, so the label stays smaller.', ''),
          { key:'enrLabel', refs:['gwaLbl','unitsLbl'], hint:'One card label doesn\u2019t match the other two.' }),
        Object.assign(goal('Make the GWA value the same size as "24" and "Enrolled" (Card value size).', {minFont:32, ids:['gwaVal']},
          'Values in matching cards should match too, so none looks more important by accident.', ''),
          { key:'gwaValue', refs:['unitsVal','enrVal'], hint:'One card value doesn\u2019t match the other two.' }),
        Object.assign(goal('Make the program line the Subtitle size (24px), like the student name.', {minFont:24, ids:['program']},
          'It sits under a 48px welcome, so 16px gets lost. A clear step down (48 to 24) keeps it readable and second in line.', ''),
          { key:'program', refs:['welcome','name'], hint:'This line is too small next to the welcome message.' }),
      ],
      replyTemplates:{
        great:'Students can finally see their grades at a glance. Maraming salamat!',
        ok:'Clearer, thanks. A couple of cards still feel off.',
        bad:'The numbers still get lost. Could you try again?'
      }
    },
    {
      id:'oras-signin', project:'oras', levelNumber:7, tools:['position','typography','color'], pageLabel:'Sign-in page', concept:'Putting it together',
      emailPreview:'Our staff sign-in page is a mess. Can you clean it up?',
      emailBody:`Good day,

This is the BEAR ORAS internal systems team. Our new staff sign-in page went live this week, and the help desk has been flooded with calls.

Some things inside the sign-in card don't line up, and the email label is stuck inside its box. A few words are so pale that staff squint at them, even the "Sign in" link up in the blue header, and the Sign in button looks switched off. Some of the text is also too small to read comfortably.

You've helped other clients with each of these. Could you fix all of it on this one page?

Thank you,
BEAR ORAS Systems Team`,
      emailFrom:'BEAR ORAS Systems Team', emailSubject:'Staff sign-in page needs a full clean-up',
      attachmentName:'oras_signin.png',
      canvas:{ w:1920, h:1080, bg:'#F4F6FB' },
      rubric:{ gridColumns:12, gridGutter:24, spacingUnit:8, weights:{ alignment:30 } },
      // Final level: one page, all three skills. The form labels are broken three ways at once
      // (inside the boxes, pale, tiny), so fixing them means moving, recolouring and resizing.
      sizeLadder:true,
      elements:[
        shape('bg','background',0,0,1920,1080,'#F4F6FB',{z:0}),
        shape('header','card',0,0,1920,104,'#0A31AC',{z:1}),
        img('logo','assets/levels/oras/logo.png',48,16,200,80,{bgSize:'contain',z:2}),
        txt('headSign','label','Sign in',1632,40,136,32,16,'#FFFFFF',{fontFamily:'Inter',fontWeight:'500',locked:true,z:2}),
        img('userIcon','assets/levels/oras/user.svg',1776,24,56,56,{z:2}),
        // The card is off-centre.
        shape('card','card',608,136,592,824,'#FAFBFE',{radius:8,border:{width:2,style:'solid',color:'#D3D8E2'},locked:false,allow:['move'],z:1}),
        txt('kicker','label','For BEAR Employees Use only',712,184,480,32,12,'#1D2030',{fontFamily:'Inter',fontWeight:'600',allow:['move','font'],z:2}),
        txt('title','heading','Sign in',728,224,480,48,14,'#9DB0E6',{fontFamily:'Inter',fontWeight:'700',allow:['move','font','color'],z:2}),
        txt('roleLabel','label','Sign in as (required)',712,296,480,32,11,'#1D2030',{fontFamily:'Inter',fontWeight:'500',allow:['move','font'],z:2}),
        ...[['Head',360,712],['Registration Officer',416,720],['National Office',472,704]].flatMap(([t,y,x],i)=>[
          img('radio'+i,'assets/levels/oras/radio.svg',x,y,32,32,{locked:false,allow:['move'],z:2}),
          txt('role'+i,'label',t,x+48,y,320,32,11,'#1D2030',{fontFamily:'Inter',fontWeight:'400',allow:['move','font'],z:2}),
        ]),
        // Labels stuck inside the boxes, pale and tiny; boxes and button of different sizes.
        txt('emailLabel','label','Email (required)',728,592,480,32,11,'#A9ADBB',{fontFamily:'Inter',fontWeight:'500',allow:['move','font','color'],z:3}),
        shape('email','card',712,576,488,48,'#FFFFFF',{radius:8,border:{width:2,style:'solid',color:'#1D2030'},locked:false,allow:['move','resize'],z:2}),
        txt('passLabel','label','Password (required)',728,712,480,32,11,'#A9ADBB',{fontFamily:'Inter',fontWeight:'500',allow:['move','font','color'],z:3}),
        shape('password','card',720,696,456,56,'#FFFFFF',{radius:8,border:{width:2,style:'solid',color:'#1D2030'},locked:false,allow:['move','resize'],z:2}),
        img('eye','assets/levels/oras/eye-off.svg',1136,712,32,32,{locked:false,allow:['move'],z:3}),
        txt('forgot','small','Forgot Password?',720,824,224,32,11,'#1A1AE0',{fontFamily:'Inter',fontWeight:'400',allow:['move','font'],z:2}),
        // White text on a pale button looks disabled.
        btn('signin','Sign in',704,880,472,48,12,'#FFFFFF','#C5CCF6',{fontFamily:'Inter',fontWeight:'600',radius:8,locked:false,allow:['move','resize','font','color'],z:2}),
        shape('footer','card',0,992,1920,88,'#E4EAF4',{z:1}),
        txt('version','small','Internal module v.0.6.8.0305',72,1016,520,40,16,'#4A5068',{fontFamily:'Inter',fontWeight:'400',locked:true,z:2}),
        txt('copyright','small','© 2026 BEAR ORAS. All rights reserved.',1192,1016,624,40,16,'#4A5068',{fontFamily:'Inter',fontWeight:'400',align:'right',locked:true,z:2}),
      ],
      goals:[
        // One problem per element; the correct neighbours are locked, as references.
        // Alignment
        Object.assign(goal('Line up "Registration Officer" with the other roles.', {sameX:['role0','role1','role2']},
          'Choices in one list share one left edge.', ''), { key:'roles', refs:['role0','role2'], hint:'One role doesn’t line up with the other two.' }),
        Object.assign(goal('Move "Email (required)" out of its box, above it like "Password (required)".', {above:['emailLabel','email']},
          'A label inside a box looks like typed text and disappears once people type.', ''), { key:'emailLabel', refs:['passLabel'], hint:'This label is sitting inside its box.' }),
        Object.assign(goal('Line up the second radio button with the others.', {sameX:['radio0','radio1','radio2']},
          'Choices in one list share one left edge.', ''), { key:'radios', refs:['radio0','radio2'], hint:'One radio button is out of line.' }),
        // Contrast (WCAG AA: all four are large text, so 3:1)
        Object.assign(goal('Make the "Sign in" title readable: at least 3:1.', {contrast:'AA', ids:['title']},
          'The title is large text, so WCAG AA needs at least 3:1.', ''),
          { key:'title', hint:'The title is too pale to read.' }),
        Object.assign(goal('Make "Sign in as (required)" readable, like the other labels: at least 3:1.', {contrast:'AA', ids:['roleLabel']},
          'This 24px label counts as large text, so it needs at least 3:1.', ''),
          { key:'roleLabel', refs:['emailLabel','passLabel'], hint:'This label is paler than the other labels.' }),
        Object.assign(goal('Make "Sign in" in the header readable on the blue bar: at least 3:1.', {contrast:'AA', ids:['headSign']},
          'Header links are how people find their way, so they must be readable.', ''), { key:'headSign', hint:'This header link is hard to see on the blue.' }),
        Object.assign(goal('Make the Sign in button text readable: at least 3:1.', {contrast:'AA', ids:['signin']},
          'A button that looks disabled stops people from signing in.', ''), { key:'button', hint:'This button looks switched off.' }),
        // Size ladder
        Object.assign(goal('Make "National Office" the same size as the other roles (24px).', {minFont:24, ids:['role2']},
          'Choices in one list should all be easy to read.', ''), { key:'nationalOffice', refs:['role0','role1'], hint:'One role is much smaller than the others.' }),
        Object.assign(goal('Put "Verify email" on the same row as "Forgot Password?".', {sameY:['forgot','verify']},
          'Two links side by side on one line look intentional.', ''), { key:'verifyRow', refs:['forgot'], hint:'This link has dropped below the other one.' }),
        Object.assign(goal('Make "Forgot Password?" the same size as the link beside it (24px).', {minFont:24, ids:['forgot']},
          'Links on one row should match.', ''), { key:'forgotSize', refs:['verify'], hint:'This link is smaller than the one beside it.' }),
      ],
      // This page's size ladder (shown in the Design Panel).
      ladderNames:['Title','Buttons and header','Labels and links','Fine print'],
      replyTemplates:{
        great:'The help desk phones finally went quiet. Everyone can find and read everything now, thank you!',
        ok:'Much tidier and easier to read, thanks. A few things still need attention.',
        bad:'Staff still struggle with the page. Could you take another look?'
      }
    },
  ];

  // Freelance pages (js/freelance-levels.js) join here, so they get the same clean-up as the story.
  (window.EC_EXTRA_LEVELS || []).forEach(make => {
    const extra = make({ txt, btn, shape, img, goal });
    PROJECTS.push(...extra.projects); LEVELS.push(...extra.levels);
  });

  // Every client is open from the start; the day schedule decides when each email arrives.
  PROJECTS.forEach(p => p.needsGood = 0);

  // Edits saved from the Level Maker ("Save to game") replace a level's
  // canvas and artwork on this browser. An edit that removed an element a
  // goal needs is ignored so the level stays solvable.
  // Goals after the Level Maker marks which elements are "needed to solve"
  // (the rest are locked). Per-element checks (ids: font size, contrast)
  // keep only the needed elements. Comparison checks keep every element:
  // locked ones act as fixed reference points the player lines things up
  // against. A goal is dropped when none of its elements are needed, or when
  // its locked elements already disagree so it could never be solved.
  function pruneGoals(goals, elements){
    const byId = new Map(elements.map(el=>[el.id, el]));
    const locked = id => !byId.has(id) || byId.get(id).locked;
    const value = { sameX:e=>e.x, sameY:e=>e.y, sameRight:e=>e.x+e.w, sameCenterX:e=>e.x+e.w/2 };
    return (goals || []).map(g=>{
      if(!Array.isArray(g.check.ids)) return g;
      return Object.assign({}, g, { check:Object.assign({}, g.check, { ids:g.check.ids.filter(id=>!locked(id)) }) });
    }).filter(g=>{
      const [kind, ids] = Object.entries(g.check).find(([, v])=>Array.isArray(v)) || [];
      if(!ids || !ids.some(id=>!locked(id))) return false;
      const fixed = ids.filter(locked).map(id=>byId.get(id)).filter(Boolean);
      if(value[kind] && new Set(fixed.map(value[kind])).size > 1) return false;
      return true;
    });
  }
  window.EC_PRUNE_GOALS = pruneGoals;
  // Apply a Level Maker layout to a level. Goals always start from the
  // level's own (code) goals, so an edit can be undone by saving again.
  function applyEdit(level, edit){
    if(!edit || !Array.isArray(edit.elements)) return;
    const base = level.originalGoals || level.goals;
    const ids = new Set(edit.elements.map(el=>el.id));
    if(!(base || []).flatMap(g=>Object.values(g.check).filter(Array.isArray).flat()).every(id=>ids.has(id))) return;
    const goals = pruneGoals(base, edit.elements);
    // Color groups set in the Level Maker: grouped elements must share one color.
    const groups = {};
    edit.elements.filter(el=>!el.locked && el.colorGroup).forEach(el=>(groups[el.colorGroup] = groups[el.colorGroup] || []).push(el.id));
    Object.entries(groups).filter(([, g])=>g.length > 1).forEach(([name, g])=>goals.push({
      label:`Give the "${name}" group one matching color.`, check:{sameColor:g},
      why:'Elements that do the same job should look the same, so the page feels consistent.',
      tip:'Set every element in the group to the exact same color.', bonus:false }));
    // An element marked "needed to solve" that no goal checks gets its own
    // task: line it up with the similar items in its row (or column).
    // Lining-up and spacing tasks the layout already satisfies are left out,
    // so the player never starts with a task already done.
    const byId = new Map(edit.elements.map(el=>[el.id, el]));
    const metNow = check => {
      const kind = Object.keys(check).find(k=>Array.isArray(check[k]) && k!=='ids'), els = (check[kind]||[]).map(id=>byId.get(id)).filter(Boolean);
      const same = f => els.every(e=>Math.abs(f(e)-f(els[0]))<=1);
      if(kind==='sameX') return same(e=>e.x);
      if(kind==='sameY') return same(e=>e.y);
      if(kind==='sameRight') return same(e=>e.x+e.w);
      if(kind==='sameCenterX') return same(e=>e.x+e.w/2);
      if(kind==='evenGapsX' || kind==='evenGapsY'){
        const [p, z] = kind==='evenGapsX' ? ['x','w'] : ['y','h'];
        const sorted = els.slice().sort((a,b)=>a[p]-b[p]), gaps = sorted.slice(1).map((e,i)=>e[p]-(sorted[i][p]+sorted[i][z]));
        return gaps.every(g=>g >= (check.minGap ?? 8) && g <= (check.maxGap ?? Infinity) && Math.abs(g-gaps[0])<=1);
      }
      return false;
    };
    for(let i = goals.length - 1; i >= 0; i--) if(metNow(goals[i].check)) goals.splice(i, 1);
    // A row being spaced evenly must also sit on one line (and a column on one edge).
    goals.slice().forEach(g=>{
      for(const [gapKind, lineKind, axis, word] of [['evenGapsX','sameY','y','row'],['evenGapsY','sameX','x','column']]){
        const ids = g.check[gapKind]; if(!ids) continue;
        const els = ids.map(id=>byId.get(id)).filter(Boolean);
        if(new Set(els.map(e=>e[axis])).size > 1 && !goals.some(o=>o.check[lineKind] && ids.every(id=>o.check[lineKind].includes(id))))
          // Name the items the way the spacing task does ("Space the three social icons evenly…").
          goals.push({ label:`Put ${(g.label.match(/^Space (.+?) evenly/) || [, `the items in this ${word}`])[1]} on one ${word==='row'?'line':'edge'}.`,
            check:{[lineKind]:ids}, why:'Evenly spaced items also need to share a line to read as one group.',
            tip:`Give every item in the ${word} the same ${axis.toUpperCase()}.`, bonus:false });
      }
    });
    const inGoals = new Set(goals.flatMap(g=>Object.values(g.check).filter(Array.isArray).flat()));
    const canMove = el => (!el.allow || el.allow.includes('move')) && (!level.tools || level.tools.includes('position'));
    const overlap = (a1,a2,b1,b2) => Math.min(a2,b2) - Math.max(a1,b1) > 0;
    const similar = (a,b,k) => b[k] <= a[k]*2 && b[k] >= a[k]/2;
    edit.elements.filter(el=>!el.locked && !inGoals.has(el.id) && canMove(el)).forEach(el=>{
      const others = edit.elements.filter(o=>o.id!==el.id && o.role===el.role);
      const row = others.filter(o=>overlap(el.y-16,el.y+el.h+16,o.y,o.y+o.h) && !overlap(el.x,el.x+el.w,o.x,o.x+o.w) && similar(el,o,'h'));
      const col = others.filter(o=>overlap(el.x,el.x+el.w,o.x,o.x+o.w) && !overlap(el.y,el.y+el.h,o.y,o.y+o.h) && similar(el,o,'w'));
      const name = el.text ? `"${el.text}"` : el.id;
      const ids = arr => arr.concat(el).sort((a,b)=>a.x-b.x||a.y-b.y).map(o=>o.id);
      let g = null;
      if(row.length && row.some(o=>o.y!==el.y)) g = { label:`Line up ${name} with the others in its row.`, check:{sameY:ids(row)},
        why:'Items in one row should share a line, so they read as a set.', tip:`Give ${name} the same Y as the items beside it.` };
      else if(col.length && col.some(o=>o.x!==el.x)) g = { label:`Line up ${name} with the others in its column.`, check:{sameX:ids(col)},
        why:'Items in one column should share an edge, so they read as a set.', tip:`Give ${name} the same X as the items above and below it.` };
      if(g) goals.push(Object.assign(g, {bonus:false}));
    });
    if(goals.some(g=>!g.bonus)) Object.assign(level, { canvas:edit.canvas, elements:JSON.parse(JSON.stringify(edit.elements)), originalGoals:base, goals, edited:true });
  }
  // Built-in layouts made in the Level Maker (js/level-edits.js), then this
  // browser's own "Save to game" edits on top.
  const builtIn = window.EC_LEVEL_EDITS || {};
  LEVELS.forEach(level=>applyEdit(level, builtIn[level.id]));
  try{
    const saved = JSON.parse(localStorage.getItem('eyecon_level_overrides') || '{}');
    LEVELS.forEach(level=>applyEdit(level, saved[level.id]));
  }catch(e){ /* No storage (tests) or bad data: keep the built-in levels. */ }

  // Antoks: "Best Sellers" is centred over the first card, not left-aligned —
  // also fixes saved Level Maker copies that still carry the old left-edge task.
  LEVELS.filter(l=>l.id==='antoks-home').forEach(l=>l.goals.forEach(g=>{
    const ids=g.check.sameX;
    if(ids && ids.includes('best') && ids.includes('card1')){
      g.check={sameCenterX:['best','card1']};
      g.label='Center "Best Sellers" over the first card.';
      g.tip='';
    }
  }));
  // Level 1 teaches spacing by moving things: no resizing or recoloring.
  LEVELS.filter(l=>l.id==='mayo-portfolio'||l.id==='antoks-home').forEach(l=>l.elements.forEach(el=>{ if(!el.locked && !el.allow) el.allow=['move']; }));
  // Contrast levels are color only: nothing moves or resizes (Yappers, Cones).
  LEVELS.filter(l=>l.id==='yappers-login'||l.id==='cones-landing').forEach(l=>l.elements.forEach(el=>{ if(!el.locked) el.allow=['color']; }));
  // Level 3 is text only: nothing moves, resizes or recolors.
  LEVELS.filter(l=>l.id==='haybuhay-settings'||l.id==='kolehiyo-dashboard').forEach(l=>l.elements.forEach(el=>{ el.allow=['font']; })); // text size only (Hay Buhay, Kolehiyo)

  // No bonus tasks for now: former bonus tasks count as required ones, so
  // every task on a page is needed and finishing them all earns 5 stars.
  const required = g => Object.assign({}, g, { bonus:false });
  LEVELS.forEach(level=>{
    level.goals = (level.goals || []).map(required);
    if(level.originalGoals) level.originalGoals = level.originalGoals.map(required);
  });

  // Keep every canvas element's position and size on the 8-point grid.
  const to8=n=>Math.round(n/8)*8;
  LEVELS.forEach(level=>{
    level.canvas.w=to8(level.canvas.w); level.canvas.h=to8(level.canvas.h);
    level.rubric.gridUnit=8; level.rubric.spacingUnit=8;
    level.elements.forEach(el=>{
      el.w=Math.max(8,to8(el.w)); el.h=Math.max(8,to8(el.h));
      el.x=to8(el.x);el.y=to8(el.y);
      el.x=Math.max(0,Math.min(el.x,level.canvas.w-el.w));
      el.y=Math.max(0,Math.min(el.y,level.canvas.h-el.h));
    });
  });
  // Normalize the final authored artwork, including the poster overrides.
  LEVELS.forEach(level=>level.elements.forEach(el=>{
    for(const key of ['x','y','w','h','padding','margin','radius']){
      if(typeof el[key] === 'number') el[key] = to8(el[key]);
    }
    el.w = Math.max(8, el.w);
    el.h = Math.max(8, el.h);
    el.x = Math.max(0, Math.min(el.x, level.canvas.w - el.w));
    el.y = Math.max(0, Math.min(el.y, level.canvas.h - el.h));
  }));

  // Invisible answer boxes used by the placement grader. They deliberately
  // live in level data rather than the editor's element list, so players
  // cannot see or select them. Each editable element has one identity-matched
  // destination; imperfect proximity still earns proportional credit.
  LEVELS.forEach(level=>{
    level.hiddenTargets = level.elements.filter(el=>!el.locked).map(el=>({
      id:el.id,
      x:to8(el.x),
      y:to8(el.y),
      w:el.w,
      h:el.h,
    }));
  });

  // Link each page to its company and remember where it sits in that project.
  LEVELS.forEach(level=>{
    const project = PROJECTS.find(p=>p.id===level.project);
    const pages = LEVELS.filter(l=>l.project===level.project);
    Object.assign(level, {
      name: project.name, clientName: project.name, avatarEmoji: project.avatarEmoji, tier: project.tier,
      pageIndex: pages.indexOf(level), pageCount: pages.length,
    });
  });

  // Difficulty shown on every job: story levels 1-3 easy, 4-6 medium, 7 hard (freelance pages set their own).
  LEVELS.forEach(l => { if(!l.difficulty) l.difficulty = l.levelNumber <= 3 ? 'easy' : l.levelNumber <= 6 ? 'medium' : 'hard'; });
  window.EC_LEVELS = LEVELS;
  // Client emails, reply lines and task text are editable from the admin page.
  if(window.EC_TEXT) LEVELS.filter(l => l.levelNumber <= 7).forEach(l => {
    const T = window.EC_TEXT, k = `level.${l.id}`;
    ['emailSubject','emailPreview','emailBody'].forEach(f => { if(typeof l[f] === 'string') T.bind(`${k}.${f}`, l[f], 'emails', `${l.clientName}: request email`, v => { l[f] = v; }); });
    Object.keys(l.replyTemplates || {}).forEach(f => T.bind(`${k}.reply.${f}`, l.replyTemplates[f], 'emails', `${l.clientName}: client reply (${f})`, v => { l.replyTemplates[f] = v; }));
    (l.goals || []).forEach((g, i) => {
      // Tasks with a stable key keep their own saved text even if tasks are reordered.
      if(g.key) i = g.key;
      T.bind(`${k}.task.${i}.label`, g.label, 'tasks', `${l.clientName}: task ${i + 1}`, v => { g.label = v; });
      if(g.tip) T.bind(`${k}.task.${i}.tip`, g.tip, 'tasks', `${l.clientName}: task ${i + 1} tip`, v => { g.tip = v; });
      if(g.tooDark) T.bind(`${k}.reply.note.${i}`, g.tooDark, 'emails', `${l.clientName}: fix-again note`, v => { g.tooDark = v; });
    });
  });
  window.EC_PROJECTS = PROJECTS;
  window.EC_ROLE_DEFAULTS = ROLE_DEFAULTS;
})();
