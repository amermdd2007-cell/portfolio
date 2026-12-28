// Every word on the site, English first and Arabic beside it. tools/build.mjs turns this into the pages.
// Voice: Amer's own, first person, plain; sentences mostly 8 to 16 words; no humour in headings;
// house words: screens, Figma, Flutter, Google Play, reel, post. Facts only from Amer and his files.

export const EMAIL = 'amer.mdddd.2007@gmail.com';
export const LINKEDIN = ''; // Amer will send the address; the link stays hidden until it is filled in
export const PLAY = 'https://play.google.com/store/apps/details?id=com.amer.bughunter';
export const IG_BH = 'https://www.instagram.com/bughunter_code/';
export const IG_WASLA = 'https://www.instagram.com/wasla.j/';
export const WASLA_SITE = 'https://amermdd2007-cell.github.io/wasla/';
export const KITCHEN_SITE = 'https://amermdd2007-cell.github.io/wasla-kitchen-demo/';
export const VWS = 'https://workplace-sim-alpha.vercel.app';
export const VWS_VIDEO = 'https://workplace-sim-alpha.vercel.app/demo-video.mp4';

export const site = {
  name: { en: 'Amer AL Dalaq', ar: 'عامر الدلق' },
  email: { en: 'Email Amer', ar: 'راسل عامر' },
  langOther: { en: 'العربية', ar: 'English' },
  pause: { en: 'Pause motion', ar: 'أوقف الحركة' },
  play: { en: 'Play motion', ar: 'شغّل الحركة' },
  skip: { en: 'Skip to content', ar: 'تخطَّ إلى المحتوى' },
  menu: { en: 'Menu', ar: 'القائمة' },
  nav: [
    { id: 'work', en: 'Work', ar: 'الأعمال' },
    { id: 'process', en: 'Process', ar: 'الطريقة' },
    { id: 'services', en: 'Services', ar: 'الخدمات' },
    { id: 'about', en: 'About', ar: 'عنّي' },
  ],
  footerLede: {
    en: 'I design apps, logos, posts and reels, and build the apps in Flutter.',
    ar: 'أصمّم التطبيقات والشعارات والمنشورات والفيديوهات القصيرة، وأبني التطبيقات بـ Flutter.',
  },
  colProjects: { en: 'Projects', ar: 'المشاريع' },
  colPages: { en: 'Pages', ar: 'الصفحات' },
  colContact: { en: 'Contact', ar: 'التواصل' },
  linkedin: { en: 'LinkedIn', ar: 'LinkedIn' },
  home: { en: 'Home', ar: 'الرئيسية' },
  closeH: { en: 'Start your app or brand with me', ar: 'ابدأ تطبيقك أو هويتك معي' },
  closeProject: { en: 'Start a project like {name} with me', ar: 'ابدأ مشروعاً مثل {name} معي' },
  closeShort: { en: 'Tell me what you are making. I read every message at', ar: 'أخبرني بما تريد صنعه. أقرأ كل رسالة تصل إلى' },
  reviewLead: { en: 'Reviewing my design work? Start with these three:', ar: 'تراجع أعمالي في التصميم؟ ابدأ بهذه الثلاثة:' },
  reviewAnd: { en: 'and', ar: 'و' },
  fromLeft: { en: 'From the left:', ar: 'من اليسار:' },
  fromTop: { en: 'From the top:', ar: 'من الأعلى:' },
  openLarger: { en: 'Open the picture: {h}', ar: 'افتح الصورة: {h}' },
  closeLine: {
    en: `Tell me what you are making. I read every message at ${EMAIL}.`,
    ar: `أخبرني بما تريد صنعه. أقرأ كل رسالة تصل إلى ${EMAIL}.`,
  },
  nextLabel: { en: 'Next project', ar: 'المشروع التالي' },
  allWork: { en: 'See all projects', ar: 'شاهد كل المشاريع' },
  role: { en: 'My role', ar: 'دوري' },
  year: { en: 'Year', ar: 'السنة' },
};

export const home = {
  title: { en: 'Amer AL Dalaq: app and brand designer', ar: 'عامر الدلق: مصمم تطبيقات وهويات بصرية' },
  desc: {
    en: 'Amer AL Dalaq designs apps, logos, posts and reels and builds the apps in Flutter. His coding game, Bug Hunter, is on Google Play.',
    ar: 'عامر الدلق يصمّم التطبيقات والشعارات والمنشورات والفيديوهات القصيرة ويبني التطبيقات بـ Flutter. لعبته البرمجية Bug Hunter منشورة على Google Play.',
  },
  h1: { en: 'Amer AL Dalaq, app and brand designer', ar: 'عامر الدلق، مصمم تطبيقات وهويات بصرية' },
  lead: {
    en: 'I design app screens, logos, posts and reels, then build the apps myself in Flutter. My coding game, Bug Hunter, is live on Google Play.',
    ar: 'أصمّم شاشات التطبيقات والشعارات والمنشورات والفيديوهات القصيرة، ثم أبني التطبيقات بنفسي بـ Flutter. لعبتي البرمجية Bug Hunter منشورة على Google Play.',
  },
  seeWork: { en: 'See the work', ar: 'شاهد الأعمال' },
  proof: { en: 'See the 25 phone screens of Bug Hunter 3.0', ar: 'شاهد شاشات Bug Hunter 3.0 الخمس والعشرين' },
  heroAria: {
    en: 'Amer’s work: the IEEE SIGHT coming-soon post, a Bug Hunter level in Arabic, the Wasla mark and the C++ in a minute reel',
    ar: 'من أعمال عامر: منشور IEEE SIGHT «قريباً»، ومرحلة من Bug Hunter بالعربية، وعلامة وَصلة، وفيديو ⁦C++⁩ في دقيقة',
  },
  appH: { en: 'Bug Hunter, the coding game I built', ar: 'Bug Hunter، اللعبة البرمجية التي بنيتها' },
  appP: {
    en: 'Each level is real code with one bug in it: here a loop reads past the end of its array. Players type the fixed line and check it. I designed it in Figma and built it in Flutter.',
    ar: 'كل مرحلة كود حقيقي فيه خطأ واحد: هنا حلقة تقرأ بعد نهاية مصفوفتها. يكتب اللاعب السطر مُصلَحاً ثم يتحقّق منه. صمّمتها في Figma وبنيتها بـ Flutter.',
  },
  fixAria: {
    en: 'Level 7 of Bug Hunter playing: a C++ loop reads a[5], past the end of its five numbers. The condition changes from less-or-equal to less, the total comes out as 14 and the phone shows the level solved',
    ar: 'المرحلة 7 من Bug Hunter وهي تُلعب: حلقة ⁦C++⁩ تقرأ ⁦a[5]⁩ بعد نهاية أرقامها الخمسة. يتغيّر الشرط من أصغر أو يساوي إلى أصغر، فيصبح المجموع 14 ويعرض الهاتف أن المرحلة حُلّت',
  },
  fixCheck: { en: 'Check', ar: 'تحقّق' },
  appLink: { en: 'Read the game’s story', ar: 'اقرأ قصة اللعبة' },
  playLink: { en: 'Get it on Google Play', ar: 'حمّلها من Google Play' },
  appAria: {
    en: 'Three Bug Hunter 3.0 screens in Arabic: the home screen, level 7 with the loop that reads past its array underlined, and the result after the fix',
    ar: 'ثلاث شاشات من Bug Hunter 3.0 بالعربية: الرئيسية، والمرحلة 7 وتحت الحلقة التي تقرأ بعد نهاية المصفوفة خط، والنتيجة بعد الإصلاح',
  },
  statement: { en: 'One reel, 112,700 views', ar: 'فيديو واحد، 112,700 مشاهدة' },
  statementLine: {
    en: '“C++ in a minute” was animated in code with Remotion. Students saved it 3,616 times before their exams.',
    ar: 'صنعت فيديو «⁦C++⁩ في دقيقة» بالكود باستخدام Remotion، وحفظه الطلاب 3,616 مرة قبل امتحاناتهم.',
  },
  statementLink: { en: 'Watch the reels', ar: 'شاهد الفيديوهات' },
  workH: { en: 'Brands, posts, apps and reels', ar: 'هويات ومنشورات وتطبيقات وفيديوهات' },
  workP: {
    en: 'Each project page shows the problem, what I made and what changed after.',
    ar: 'كل صفحة مشروع تعرض المشكلة، وما صنعته، وما تغيّر بعده.',
  },
  processH: { en: 'From the first Figma frame to Google Play', ar: 'من أول إطار في Figma حتى Google Play' },
  process: [
    {
      h: { en: 'Design the product system in Figma first', ar: 'نظام المنتج في Figma أولاً' },
      p: {
        en: 'Colours, type and components go into Figma first. Every screen is then built from those parts, so the app stays one piece.',
        ar: 'الألوان والخطوط والمكوّنات تدخل Figma أولاً، ثم تُبنى كل شاشة من هذه القطع فيبقى التطبيق قطعة واحدة.',
      },
      pics: ['bug-hunter/design-system', 'bug-hunter/home', 'bug-hunter/game'],
    },
    {
      h: { en: 'Build it in Flutter', ar: 'أبنيه بـ Flutter' },
      p: {
        en: 'I write the app from my own Figma file, in Arabic and English, and publish it on Google Play myself.',
        ar: 'أكتب التطبيق من ملف Figma الخاص بي، بالعربية والإنجليزية، وأنشره على Google Play بنفسي.',
      },
      pics: ['bug-hunter/code-flutter'],
    },
    {
      h: { en: 'Launch posts and reels in the app’s brand', ar: 'منشورات وفيديوهات الإطلاق بهوية التطبيق' },
      p: {
        en: 'Store art, A4 posters for campus and reels for Instagram, all in the app’s own style.',
        ar: 'صور المتجر وملصقات A4 للجامعة وفيديوهات إنستغرام، كلها بأسلوب التطبيق نفسه.',
      },
      pics: ['marketing/poster-dark', 'marketing/launch-post'],
    },
  ],
  servicesH: { en: 'Design and build services', ar: 'خدمات التصميم والبناء' },
  servicesP: {
    en: 'Send me a sketch, a brief or an idea, and I reply by email with what I would make.',
    ar: 'أرسل لي رسمة أو وصفاً أو فكرة، وأردّ عليك بالبريد بما سأصنعه.',
  },
  services: [
    { en: 'App and UI design', ar: 'تصميم التطبيقات والواجهات', p: { en: 'Screens and a design system in Figma, in Arabic and English.', ar: 'شاشات ونظام تصميم في Figma، بالعربية والإنجليزية.' }, icon: 'figma' },
    { en: 'Logos and brand identity', ar: 'الشعارات والهوية البصرية', p: { en: 'A name, a mark and colours that still read at profile-picture size.', ar: 'اسم وعلامة وألوان تبقى واضحة حتى بحجم صورة الحساب.' }, icon: 'brand' },
    { en: 'Posts and reels', ar: 'المنشورات والفيديوهات القصيرة', p: { en: 'Instagram posts, carousels and short videos animated in code with Remotion.', ar: 'منشورات إنستغرام وكاروسيل وفيديوهات قصيرة مصنوعة بالكود باستخدام Remotion.' }, icon: 'remotion' },
    { en: 'Flutter apps', ar: 'تطبيقات Flutter', p: { en: 'From my design to a working app on Google Play.', ar: 'من تصميمي حتى تطبيق يعمل على Google Play.' }, icon: 'flutter' },
  ],
  aboutH: { en: 'Student, designer and Flutter developer', ar: 'طالب ومصمم ومطوّر Flutter' },
  aboutP: [
    {
      en: 'I started with Figma in 2023, in grade 11, on a tourism app I designed over eight months. Then I wanted my designs to be real, so I learned Flutter and shipped Bug Hunter myself.',
      ar: 'بدأت مع Figma عام 2023، وأنا في الصف الأول الثانوي، بتطبيق سياحي صمّمته على مدى ثمانية أشهر. ثم أردت أن تصبح تصاميمي حقيقية، فتعلّمت Flutter ونشرت Bug Hunter بنفسي.',
    },
    {
      en: 'I use AI tools, mostly Claude, to move faster on code and video. The ideas and every final decision are mine.',
      ar: 'أستخدم أدوات الذكاء الاصطناعي، وأكثرها Claude، لأسرع في الكود والفيديو. الأفكار وكل قرار أخير مني.',
    },
  ],
  aboutAlt: { en: 'Amer in a white jacket, working on his laptop at a shared table', ar: 'عامر بجاكيت أبيض يعمل على حاسوبه على طاولة مشتركة' },
  tools: [
    { icon: 'figma', name: 'Figma' },
    { icon: 'flutter', name: 'Flutter' },
    { icon: 'react', name: 'React and Remotion' },
    { icon: 'claude', name: 'Claude' },
  ],
};

// The project pages, in the order the work grid shows them (Bug Hunter leads the home page on its own).
export const projects = [
  {
    slug: 'bug-hunter',
    proof: { href: 'PLAY', en: 'Get Bug Hunter on Google Play', ar: 'حمّل Bug Hunter من Google Play' },
    name: { en: 'Bug Hunter', ar: 'Bug Hunter' },
    card: { en: 'A coding game on Google Play, redesigned to look like a real debugger.', ar: 'لعبة برمجة على Google Play، أعدت تصميمها لتشبه أداة تصحيح حقيقية.' },
    cover: 'bug-hunter/ipad-game',
    cover: ['bug-hunter/home', 'bug-hunter/game', 'bug-hunter/result'],
    show: ['bug-hunter/game', 'bug-hunter/result', 'bug-hunter/home', 'bug-hunter/paths', 'bug-hunter/profile'],
    coverAlt: { en: 'Three Bug Hunter screens: home, a level with the bug line in red, and the result after the fix', ar: 'ثلاث شاشات من Bug Hunter: الرئيسية، ومرحلة سطر خطئها بالأحمر، والنتيجة بعد الإصلاح' },
    title: { en: 'Bug Hunter: a coding game designed and built by Amer AL Dalaq', ar: 'Bug Hunter: لعبة برمجة صمّمها وبناها عامر الدلق' },
    desc: {
      en: 'How Amer AL Dalaq redesigned Bug Hunter 3.0 in Figma to look like a real debugger, built it in Flutter and shipped it on Google Play.',
      ar: 'كيف أعاد عامر الدلق تصميم Bug Hunter 3.0 في Figma لتشبه أداة تصحيح حقيقية، وبناها بـ Flutter ونشرها على Google Play.',
    },
    h1: { en: 'Bug Hunter, a game for learning code', ar: 'Bug Hunter، لعبة لتعلّم البرمجة' },
    lead: {
      en: 'Players fix one bug a level in real code, in C++, Python, Java and more. I designed three versions of it and built each one in Flutter.',
      ar: 'يصلح اللاعب خطأً واحداً في كل مرحلة داخل كود حقيقي، بلغات ⁦C++⁩ وPython وJava وغيرها. صمّمت منها ثلاث نسخ وبنيت كل واحدة بـ Flutter.',
    },
    facts: [
      { en: 'Design, Flutter and the store page', ar: 'التصميم وFlutter وصفحة المتجر' },
      { en: '25 phone and 3 tablet screens', ar: '25 شاشة هاتف و3 شاشات تابلت' },
      { en: 'Live on Google Play since 2026', ar: 'منشورة على Google Play منذ 2026' },
    ],
    hero: 'bug-hunter/ipad-game',
    heroAlt: { en: 'Five Bug Hunter 3.0 phone screens in a row: a level with the bug underlined, the result, home, paths and the profile', ar: 'خمس شاشات هاتف من Bug Hunter 3.0 في صف: مرحلة تحت خطئها خط والنتيجة والرئيسية والمسارات والملف الشخصي' },
    storyH: { en: 'The problem, the redesign and the launch', ar: 'المشكلة وإعادة التصميم والإطلاق' },
    story: [
      {
        h: { en: 'Version 2.0 looked AI-made', ar: 'النسخة 2.0 بدت مصنوعة بالذكاء الاصطناعي' },
        p: { en: 'Neon gradients, glowing cards and emoji everywhere. Players told me so, and some did not believe a student had built it.', ar: 'تدرّجات نيون وبطاقات متوهجة وإيموجي في كل مكان. قال لي اللاعبون ذلك، وبعضهم لم يصدّق أن طالباً بناها.' },
        pics: ['bug-hunter/v2-home', 'bug-hunter/v2-level'],
      },
      {
        h: { en: 'Version 3.0 copies a real debugger', ar: 'النسخة 3.0 تنقل أداة تصحيح حقيقية' },
        p: { en: 'Line numbers, a red squiggle under the bug, breakpoint dots, 4px corners and amber only for warnings. I built the design system first.', ar: 'أرقام أسطر، وخط أحمر متعرّج تحت الخطأ، ونقاط توقّف، وزوايا 4px، والعنبري للتحذيرات فقط. بنيت نظام التصميم أولاً.' },
        pics: ['bug-hunter/paths', 'bug-hunter/boss'],
      },
      {
        h: { en: 'Shipped as version 3.0', ar: 'نُشرت كنسخة 3.0' },
        p: { en: 'The redesign went live on Google Play in November 2026, with new store screenshots and a banner in the same style.', ar: 'نزلت إعادة التصميم على Google Play في نوفمبر 2026، مع صور متجر جديدة ولافتة بالأسلوب نفسه.' },
        pics: ['bug-hunter/game', 'bug-hunter/result'],
      },
    ],
    galleries: [
      {
        h: { en: 'Bug Hunter 3.0, screen by screen', ar: 'Bug Hunter 3.0 شاشةً شاشة' },
        p: { en: 'The path a player takes: home, the languages, a level, the result and the lesson.', ar: 'الطريق الذي يمشيه اللاعب: الرئيسية واللغات والمرحلة والنتيجة والدرس.' },
        kind: 'phones',
        items: [
          ['bug-hunter/home', 'Home: the next level open like a code editor', 'الرئيسية: المرحلة التالية مفتوحة كمحرّر كود'],
          ['bug-hunter/paths', 'Paths: the languages as a file explorer', 'المسارات: اللغات كمستكشف ملفات'],
          ['bug-hunter/language', 'The C++ path with its levels', 'مسار ⁦C++⁩ ومراحله'],
          ['bug-hunter/game', 'A level: the bug line underlined in red', 'مرحلة: سطر الخطأ تحته خط أحمر'],
          ['bug-hunter/result', 'The result screen after the fix', 'شاشة النتيجة بعد الإصلاح'],
          ['bug-hunter/lesson', 'A short lesson before the level', 'درس قصير قبل المرحلة'],
        ],
      },
      {
        h: { en: 'Daily bugs, duels and the pet bug', ar: 'خطأ اليوم والمبارزات والحشرة الأليفة' },
        p: { en: 'Six more of the 25 screens: the modes that bring players back each day.', ar: 'ست شاشات أخرى من الخمس والعشرين: الأوضاع التي تعيد اللاعبين كل يوم.' },
        kind: 'phones',
        items: [
          ['bug-hunter/daily', 'The daily bug', 'خطأ اليوم'],
          ['bug-hunter/boss', 'A boss fight level', 'مرحلة الزعيم'],
          ['bug-hunter/duel', 'A live duel between two players', 'مبارزة مباشرة بين لاعبَين'],
          ['bug-hunter/profile', 'The profile with progress per language', 'الملف الشخصي والتقدّم في كل لغة'],
          ['bug-hunter/code-golf', 'Code golf: the shortest working answer', 'جولف الكود: أقصر إجابة تعمل'],
          ['bug-hunter/pet', 'The pet bug that grows as you play', 'الحشرة الأليفة التي تكبر كلما لعبت'],
        ],
      },
      {
        h: { en: 'The same game on an iPad', ar: 'اللعبة نفسها على الآيباد' },
        p: { en: 'Three tablet layouts: the editor gets the room the phone cannot give it.', ar: 'ثلاثة تصاميم للتابلت: المحرّر يأخذ المساحة التي لا يعطيها الهاتف.' },
        kind: 'tablets',
        items: [
          ['bug-hunter/ipad-home', 'Home on an iPad', 'الرئيسية على الآيباد'],
          ['bug-hunter/ipad-game', 'A level on an iPad', 'مرحلة على الآيباد'],
          ['bug-hunter/ipad-paths', 'Paths on an iPad', 'المسارات على الآيباد'],
        ],
      },
    ],
  },
  {
    slug: 'ieee-sight',
    theme: 'sight',
    name: { en: 'IEEE SIGHT PU', ar: 'IEEE SIGHT PU' },
    card: { en: 'Linked coming-soon posts and a logo lockup for IEEE SIGHT at Philadelphia University.', ar: 'منشورات «قريباً» مترابطة وشعار مركّب لـ IEEE SIGHT في جامعة فيلادلفيا.' },
    cover: 'ieee/post-middle',
    cover: ['ieee/post-middle', 'ieee/lockup', 'ieee/triptych'],
    show: ['ieee/lockup', 'ieee/post-middle'],
    coverAlt: { en: 'The middle IEEE SIGHT post, the logo lockup and the three linked posts', ar: 'منشور IEEE SIGHT الأوسط والشعار المركّب والمنشورات الثلاثة المتصلة' },
    title: { en: 'IEEE SIGHT PU: launch posts and logo by Amer AL Dalaq', ar: 'IEEE SIGHT PU: منشورات الإطلاق والشعار من تصميم عامر الدلق' },
    desc: {
      en: 'Three linked coming-soon posts, a logo lockup and a profile picture for IEEE SIGHT at Philadelphia University, designed by Amer AL Dalaq.',
      ar: 'ثلاثة منشورات «قريباً» مترابطة وشعار مركّب وصورة حساب لـ IEEE SIGHT في جامعة فيلادلفيا، من تصميم عامر الدلق.',
    },
    h1: { en: 'Launch posts for IEEE SIGHT PU', ar: 'منشورات إطلاق IEEE SIGHT في فيلادلفيا' },
    lead: {
      en: 'The student branch is starting SIGHT, its humanitarian technology group. I designed three linked coming-soon posts, the logo lockup and the profile picture.',
      ar: 'يبدأ فرع الطلاب مجموعة SIGHT للتكنولوجيا الإنسانية. صمّمت ثلاثة منشورات «قريباً» مترابطة، والشعار المركّب، وصورة الحساب.',
    },
    facts: [
      { en: 'Posts, logo lockup, profile picture', ar: 'المنشورات والشعار المركّب وصورة الحساب' },
      { en: 'Three posts at 1080 × 1440', ar: 'ثلاثة منشورات بمقاس 1080 × 1440' },
      { en: 'Montserrat and IBM Plex Sans Arabic', ar: 'خطّا Montserrat وIBM Plex Sans Arabic' },
    ],
    hero: 'ieee/post-middle',
    heroAlt: { en: 'The IEEE SIGHT logo lockup with the crimson Philadelphia University ribbon, beside the middle post: Is coming soon', ar: 'شعار IEEE SIGHT المركّب مع شريط جامعة فيلادلفيا القرمزي، وبجانبه المنشور الأوسط: قريباً' },
    storyH: { en: 'From a global logo to a branch launch', ar: 'من شعار عالمي إلى إطلاق فرع' },
    story: [
      {
        h: { en: 'A launch look for SIGHT at PU', ar: 'شكل لإطلاق SIGHT في فيلادلفيا' },
        p: { en: 'SIGHT had a global logo but nothing for Philadelphia University. The launch had to read as one story on the profile.', ar: 'كان لـ SIGHT شعار عالمي ولا شيء يخص جامعة فيلادلفيا، وكان على الإطلاق أن يُقرأ كقصة واحدة في الحساب.' },
        pics: ['ieee/lockup'],
      },
      {
        h: { en: 'Three posts, one ring', ar: 'ثلاثة منشورات وحلقة واحدة' },
        p: { en: 'The ring from the SIGHT logo runs across all three posts. Crimson from the university ribbon marks the outer edges.', ar: 'تمتد حلقة شعار SIGHT عبر المنشورات الثلاثة، والقرمزي المأخوذ من شريط الجامعة يحدّد الأطراف الخارجية.' },
        pics: ['ieee/triptych'],
      },
      {
        h: { en: 'Changed after the team’s notes', ar: 'عدّلتها بعد ملاحظات الفريق' },
        p: { en: 'They asked for the branch logo on top, edges that hold on the grid and the ribbon cut like other branches’. The posts became 3:4, so nothing is cropped.', ar: 'طلبوا شعار الفرع في الأعلى، وأطرافاً ثابتة في الشبكة، وشريطاً بقصّة الفروع الأخرى. صارت المنشورات 3:4 فلا يُقصّ منها شيء.' },
        pics: ['ieee/grid'],
      },
    ],
    galleries: [
      {
        h: { en: 'The three posts, in posting order', ar: 'المنشورات الثلاثة بترتيب النشر' },
        p: { en: 'The right one goes up first, so the profile shows them left to right in the end.', ar: 'يُنشر الأيمن أولاً، فيظهرون في الحساب بالترتيب الصحيح في النهاية.' },
        kind: 'posts',
        items: [
          ['ieee/post-left', 'Left post: Tech for humanity', 'المنشور الأيسر: التكنولوجيا من أجل الإنسانية'],
          ['ieee/post-middle', 'Middle post: SIGHT is coming soon', 'المنشور الأوسط: SIGHT قريباً'],
          ['ieee/post-right', 'Right post: Ready to build tech that helps?', 'المنشور الأيمن: جاهز لبناء تكنولوجيا تساعد؟'],
        ],
      },
      {
        h: { en: 'The SIGHT PU logo and profile picture', ar: 'شعار SIGHT PU وصورة الحساب' },
        p: { en: 'The ribbon copies the corner cuts of the other branches’ ribbons, in the university’s crimson, #CC1A42.', ar: 'يأخذ الشريط قصّة زوايا شرائط الفروع الأخرى، بقرمزي الجامعة #CC1A42.' },
        kind: 'logo',
        items: [
          ['ieee/lockup', 'The SIGHT PU logo lockup on white', 'شعار SIGHT PU المركّب على الأبيض'],
          ['ieee/pfp', 'The round Instagram profile picture', 'صورة حساب إنستغرام الدائرية'],
        ],
      },
    ],
  },
  {
    slug: 'reels',
    proof: { href: 'IG_BH', en: 'See @bughunter_code on Instagram', ar: 'شاهد ⁦@bughunter_code⁩ على إنستغرام' },
    name: { en: 'Reels for @bughunter_code', ar: 'فيديوهات ⁦@bughunter_code⁩' },
    card: { en: 'Short videos for programming students, animated in code with Remotion.', ar: 'فيديوهات قصيرة لطلاب البرمجة، مصنوعة بالكود باستخدام Remotion.' },
    cover: 'video:exam-bugs',
    cover: ['video:cpp-in-a-minute', 'video:cpp-cheat-sheet', 'video:python-in-a-minute'],
    coverAlt: { en: 'Frames from three reels: C++ in a minute, the C++ cheat sheet and Python in a minute', ar: 'لقطات من ثلاثة فيديوهات: ⁦C++⁩ في دقيقة، وملخّص ⁦C++⁩، وPython في دقيقة' },
    title: { en: 'Reels for @bughunter_code by Amer AL Dalaq', ar: 'فيديوهات ⁦@bughunter_code⁩ من صنع عامر الدلق' },
    desc: {
      en: 'Short animated videos for programming students, animated in code with Remotion. One reached 112,700 views and 3,616 saves.',
      ar: 'فيديوهات قصيرة متحركة لطلاب البرمجة، مصنوعة بالكود باستخدام Remotion. أحدها وصل إلى 112,700 مشاهدة و3,616 حفظاً.',
    },
    h1: { en: 'Reels for programming students', ar: 'فيديوهات قصيرة لطلاب البرمجة' },
    lead: {
      en: 'Short videos for the Bug Hunter Instagram page, animated in code with Remotion: one idea a scene, captions word by word and an Arabic voice-over.',
      ar: 'فيديوهات قصيرة لصفحة Bug Hunter على إنستغرام، مصنوعة بالكود باستخدام Remotion: فكرة واحدة في كل مشهد، وترجمة كلمة بكلمة، وتعليق صوتي بالعربية.',
    },
    facts: [
      { en: 'Idea, script, motion and posting', ar: 'الفكرة والنص والحركة والنشر' },
      { en: 'More than 20 reels published', ar: 'أكثر من 20 فيديو منشوراً' },
      { en: 'Made with Remotion and React', ar: 'مصنوعة بـ Remotion وReact' },
    ],
    hero: 'video:cpp-in-a-minute',
    heroAlt: { en: 'Four reels playing in a row: C++ in a minute, the C++ cheat sheet, Python in a minute, and the i++ quiz', ar: 'أربعة فيديوهات تعمل في صف: ⁦C++⁩ في دقيقة، وملخّص ⁦C++⁩، وPython في دقيقة، واختبار ⁦i++⁩' },
    storyH: { en: 'From 250 views to 112,700', ar: 'من 250 مشاهدة إلى 112,700' },
    story: [
      {
        h: { en: 'Quiz reels reached few people', ar: 'فيديوهات الاختبارات وصلت إلى قلّة' },
        p: { en: 'My first quiz reels reached 250 to 600 people and brought almost no followers.', ar: 'وصلت أول فيديوهات الاختبارات إلى 250 حتى 600 شخص، ولم تجلب متابعين تقريباً.' },
        pics: ['video:i-plus-plus', 'video:i-plus-plus-b'],
      },
      {
        h: { en: 'Reels students save before exams', ar: 'فيديوهات يحفظها الطلاب قبل الامتحان' },
        p: { en: 'I read the numbers after every post. Fast summaries before exams were saved and shared; definitions were not. A cheat sheet reached 40,100 views.', ar: 'قرأت الأرقام بعد كل منشور. الملخّصات السريعة قبل الامتحانات حُفظت وشوركت، والتعريفات لم تُحفظ. ملخّص واحد وصل إلى 40,100 مشاهدة.' },
        pics: ['video:cpp-cheat-sheet', 'video:cpp-cheat-sheet-b'],
      },
      {
        h: { en: '112,700 views on one reel', ar: '112,700 مشاهدة لفيديو واحد' },
        p: { en: '“C++ in a minute” reached 112,700 views, 3,616 saves and 2,557 shares. The page grew from 564 to 1,873 followers in a day and a half.', ar: 'وصل «⁦C++⁩ في دقيقة» إلى 112,700 مشاهدة و3,616 حفظاً و2,557 مشاركة، ونمت الصفحة من 564 إلى 1,873 متابعاً في يوم ونصف.' },
        pics: ['video:cpp-in-a-minute', 'video:cpp-in-a-minute-b'],
      },
    ],
    galleries: [
      {
        h: { en: 'Six reels to watch', ar: 'ستة فيديوهات للمشاهدة' },
        p: { en: 'Press a reel to play it with sound. Each one loads only when you press it.', ar: 'اضغط على الفيديو لتشغيله بالصوت. لا يُحمَّل أي فيديو قبل أن تضغط عليه.' },
        kind: 'reels',
        items: [
          ['cpp-in-a-minute', 'C++ in a minute', '⁦C++⁩ في دقيقة'],
          ['cpp-cheat-sheet', 'C++ cheat sheet', 'ملخّص ⁦C++⁩'],
          ['exam-bugs', 'Three bugs that cost exam marks', 'ثلاثة أخطاء تكلّف علامات الامتحان'],
          ['python-in-a-minute', 'Python in a minute', 'Python في دقيقة'],
          ['i-plus-plus', 'i++ or ++i', 'i++ أم ++i'],
          ['three-am', 'Coding at 3 a.m.', 'البرمجة في الثالثة فجراً'],
        ],
      },
    ],
  },
  {
    slug: 'bug-hunter-launch',
    proof: { href: 'PLAY', en: 'See the store page on Google Play', ar: 'شاهد صفحة المتجر على Google Play' },
    name: { en: 'Bug Hunter launch', ar: 'إطلاق Bug Hunter' },
    card: { en: 'The Google Play page, A4 posters and Instagram posts for the game’s launch.', ar: 'صفحة Google Play وملصقات A4 ومنشورات إنستغرام لإطلاق اللعبة.' },
    cover: 'marketing/poster-dark',
    cover: ['marketing/poster-dark', 'marketing/launch-post'],
    show: ['marketing/poster-dark', 'marketing/launch-post', 'marketing/poster-light'],
    coverAlt: { en: 'The dark A4 Bug Hunter poster and the launch post on Instagram', ar: 'ملصق Bug Hunter الداكن بمقاس A4 ومنشور الإطلاق على إنستغرام' },
    title: { en: 'Bug Hunter launch: store page, posters and posts by Amer AL Dalaq', ar: 'إطلاق Bug Hunter: صفحة المتجر والملصقات والمنشورات من تصميم عامر الدلق' },
    desc: {
      en: 'The Google Play store art, A4 campus posters, Instagram posts, stories and the launch post Amer AL Dalaq designed for Bug Hunter.',
      ar: 'صور متجر Google Play وملصقات A4 للجامعة ومنشورات إنستغرام وقصصه ومنشور الإطلاق التي صمّمها عامر الدلق للعبة Bug Hunter.',
    },
    h1: { en: 'Store page and posts for Bug Hunter', ar: 'صفحة المتجر والمنشورات لـ Bug Hunter' },
    lead: {
      en: 'Everything around the game had to look like the game: the Google Play page, A4 posters for campus, Instagram posts and stories, and the launch post.',
      ar: 'كل ما حول اللعبة كان يجب أن يشبهها: صفحة Google Play، وملصقات A4 للجامعة، ومنشورات إنستغرام وقصصه، ومنشور الإطلاق.',
    },
    facts: [
      { en: 'Every piece, from store art to stories', ar: 'كل قطعة، من صور المتجر حتى القصص' },
      { en: 'More than 50 Instagram posts', ar: 'أكثر من 50 منشوراً على إنستغرام' },
      { en: 'Arabic and English store pages', ar: 'صفحتا متجر بالعربية والإنجليزية' },
    ],
    hero: 'marketing/poster-dark',
    heroAlt: { en: 'The dark A4 poster, the launch post and the light A4 poster in a row', ar: 'ملصق A4 الداكن ومنشور الإطلاق وملصق A4 الفاتح في صف' },
    storyH: { en: 'Bug Hunter’s launch with no ad budget', ar: 'إطلاق Bug Hunter بلا ميزانية إعلانات' },
    story: [
      {
        h: { en: 'Campus posters for Bug Hunter', ar: 'ملصقات Bug Hunter في الجامعة' },
        p: { en: 'There was no money for ads. Students had to meet Bug Hunter on campus, in the store and on Instagram.', ar: 'لم يكن هناك مال للإعلانات، فكان على الطلاب أن يلتقوا Bug Hunter في الجامعة وفي المتجر وعلى إنستغرام.' },
        pics: ['marketing/poster-light', 'marketing/poster-dark'],
      },
      {
        h: { en: 'One style for the store and posts', ar: 'أسلوب واحد للمتجر والمنشورات' },
        p: { en: 'Store screenshots, posters and posts use the app’s own look: dark code panels, amber buttons and the bug mascot.', ar: 'صور المتجر والملصقات والمنشورات تستخدم شكل التطبيق نفسه: لوحات كود داكنة وأزرار عنبرية وتميمة الحشرة.' },
        pics: ['marketing/store-level', 'marketing/carousel-1'],
      },
      {
        h: { en: 'A post and a story for each update', ar: 'منشور وقصة لكل تحديث' },
        p: { en: 'Daily coding quizzes, carousels that explain the game, and a post and a story for each update, like 3.1.1.', ar: 'اختبارات برمجة يومية، وكاروسيل يشرح اللعبة، ومنشور وقصة لكل تحديث مثل 3.1.1.' },
        pics: ['marketing/update-post', 'marketing/story'],
      },
    ],
    galleries: [
      {
        h: { en: 'The Google Play page', ar: 'صفحة Google Play' },
        p: { en: 'Six of the eight store screenshots, each with one line on what the screen does.', ar: 'ست من صور المتجر الثماني، لكل صورة سطر واحد عمّا تفعله الشاشة.' },
        kind: 'phones',
        items: [
          ['marketing/store-home', 'Store screenshot: home', 'صورة المتجر: الرئيسية'],
          ['marketing/store-paths', 'Store screenshot: paths', 'صورة المتجر: المسارات'],
          ['marketing/store-level', 'Store screenshot: a level', 'صورة المتجر: مرحلة'],
          ['marketing/store-boss', 'Store screenshot: the boss fight', 'صورة المتجر: مرحلة الزعيم'],
          ['marketing/store-daily', 'Store screenshot: the daily bug', 'صورة المتجر: خطأ اليوم'],
          ['marketing/store-lab', 'Store screenshot: the code lab', 'صورة المتجر: مختبر الكود'],
        ],
      },
      {
        h: { en: 'Instagram launch post and carousel', ar: 'منشور الإطلاق والكاروسيل على إنستغرام' },
        p: { en: 'The post that said the game is out, and the first slides that explain it.', ar: 'المنشور الذي أعلن نزول اللعبة، وأولى الشرائح التي تشرحها.' },
        kind: 'posts',
        items: [
          ['marketing/launch-post', 'The launch post: the game is out', 'منشور الإطلاق: اللعبة نزلت'],
          ['marketing/carousel-1', 'Carousel, slide 1: learn to code while you play', 'كاروسيل، الشريحة 1: تعلّم البرمجة وأنت تلعب'],
          ['marketing/carousel-3', 'Carousel, slide 3: 13 zones and 330 levels', 'كاروسيل، الشريحة 3: 13 منطقة و330 مرحلة'],
        ],
      },
      {
        h: { en: 'Daily Instagram posts for the game', ar: 'منشورات إنستغرام يومية للعبة' },
        p: { en: 'A slide on the code lab, a daily C++ quiz and a post about the grand master certificate.', ar: 'شريحة عن مختبر الكود، واختبار ⁦C++⁩ يومي، ومنشور عن شهادة المعلّم الأكبر.' },
        kind: 'posts',
        items: [
          ['marketing/carousel-5', 'Carousel, slide 5: lessons and a code lab', 'كاروسيل، الشريحة 5: دروس ومختبر للكود'],
          ['marketing/daily-1', 'Daily quiz: a C++ bool', 'اختبار يومي: قيمة bool في ⁦C++⁩'],
          ['marketing/daily-3', 'Daily post: the grand master certificate', 'منشور يومي: شهادة المعلّم الأكبر'],
        ],
      },
    ],
  },
  {
    slug: 'workplace',
    theme: 'workplace',
    heroVideo: 'workplace-ticket',   // a 22-second clip of one ticket, start to report, from the Virtual Workplace session   // the platform's own colours and type, like the IEEE SIGHT page
    cardRise: true,   // the home card shows the whole screen standing in its panel
    name: { en: 'Virtual Workplace simulation', ar: 'محاكاة Virtual Workplace' },
    card: { en: 'A job simulation where BTEC students work at a made-up company.', ar: 'محاكاة وظيفة يعمل فيها طلاب BTEC في شركة افتراضية.' },
    cover: 'workplace/lab-en',
    cover: ['workplace/lab-en'],
    show: ['workplace/home', 'workplace/teacher'],
    coverAlt: { en: 'The Help Desk lab of Virtual Workplace: a ticket queue, a desk with a black-screen PC and the chat with the employee', ar: 'مختبر الدعم الفني في Virtual Workplace: قائمة التذاكر، ومكتب عليه حاسوب بشاشة سوداء، والمحادثة مع الموظفة' },
    title: { en: 'Virtual Workplace: a job simulation for BTEC students, by Amer AL Dalaq', ar: 'Virtual Workplace: محاكاة وظيفة لطلاب BTEC، من عامر الدلق' },
    desc: {
      en: 'A web app where BTEC students work as employees at a made-up company: IT support tickets, invoices, investment and more across nine labs, with customers to talk to, decisions with consequences and a performance report at the end. Teachers follow a live dashboard. Arabic and English, built with Next.js and Supabase.',
      ar: 'تطبيق ويب يعمل فيه طلاب BTEC موظفين في شركة افتراضية: تذاكر الدعم الفني والفواتير والاستثمار وغيرها في تسعة مختبرات، مع زبائن يتحدثون معهم وقرارات لها عواقب وتقرير أداء في النهاية. ويتابع المعلم لوحة مباشرة. بالعربية والإنجليزية، ومبني بـ Next.js و Supabase.',
    },
    h1: { en: 'Virtual Workplace, a job simulation for BTEC students', ar: 'Virtual Workplace، محاكاة وظيفة لطلاب BTEC' },
    lead: {
      en: 'Students work as employees at a made-up company: they solve tickets and tasks, talk to customers, and every decision has a result. At the end they get a performance report.',
      ar: 'يعمل الطالب موظفاً في شركة افتراضية: يحلّ التذاكر والمهام، ويتحدث مع الزبائن، ولكل قرار نتيجة. وفي النهاية يحصل على تقرير أداء.',
    },
    facts: [
      { en: 'Nine labs, in Arabic and English', ar: 'تسعة مختبرات، بالعربية والإنجليزية' },
      { en: 'Built with Next.js and Supabase', ar: 'مبني بـ Next.js و Supabase' },
      { en: 'Entered in a competition on 7 December 2026', ar: 'قُدّم لمسابقة في 7 كانون الأول 2026' },
    ],
    hero: 'workplace/lab-en',
    heroAlt: { en: 'The Help Desk lab: the ticket queue, the back of the finance officer’s PC with its cables, the chat with her and the evidence found', ar: 'مختبر الدعم الفني: قائمة التذاكر، والجهة الخلفية لحاسوب موظفة المالية بكوابلها، والمحادثة معها، والأدلة التي وُجدت' },
    proofs: [
      { href: 'VWS', en: 'Open the live simulation', ar: 'افتح المحاكاة' },
      { href: 'VWS_VIDEO', en: 'Watch the demo video', ar: 'شاهد فيديو العرض' },
    ],
    built: {
      h: { en: 'How I built Virtual Workplace', ar: 'كيف بنيت Virtual Workplace' },
      p: { en: 'One Next.js app for students, teachers and the admin, a simulation engine in plain TypeScript, and Supabase behind the accounts and the live dashboard.', ar: 'تطبيق Next.js واحد للطلاب والمعلمين والمسؤول، ومحرك محاكاة بـ TypeScript خالص، وSupabase خلف الحسابات واللوحة المباشرة.' },
      stack: [
        { h: { en: 'Each task is data and a scene', ar: 'كل مهمة بيانات ومشهد' }, p: { en: 'Nine tasks with 114 student actions. In a scenario file one button, like Press the PC power button, has four outcomes, picked by what the student did before it.', ar: 'تسع مهام فيها 114 إجراءً للطالب. في ملف السيناريو زرّ واحد، مثل «اضغط زر تشغيل الحاسوب»، له أربع نتائج تُختار حسب ما فعله الطالب قبله.' } },
        { h: { en: 'A simulation engine', ar: 'محرك المحاكاة' }, p: { en: 'Pure functions with no screens in them. tick() moves the clock on: every minute the customer loses some patience, a hurried message comes when it runs low, and timed events fire.', ar: 'دوال نقية بلا شاشات. الدالة ⁦tick()⁩ تقدّم الوقت: مع كل دقيقة يقلّ صبر الزبون، وتصل رسالة استعجال حين ينفد، وتقع أحداث في أوقات محددة.' } },
        { h: { en: 'The report', ar: 'التقرير' }, p: { en: 'Each skill has a weight. Communication also counts how the customer feels at the end, and an unfinished task is capped at 60%.', ar: 'لكل مهارة وزن. والتواصل يحسب أيضاً شعور الزبون في النهاية، والمهمة غير المكتملة سقفها 60%.' } },
        { h: { en: 'A React scene for each desk', ar: 'مشهد React لكل مكتب' }, p: { en: 'The desk is a React component. Its buttons only send an action to the engine, and the result slides in with framer-motion.', ar: 'المكتب مكوّن React. أزراره ترسل الإجراء إلى المحرك فقط، وتظهر النتيجة بحركة من framer-motion.' } },
        { h: { en: 'Next.js 15, React 19 and TypeScript', ar: 'Next.js 15 و React 19 و TypeScript' }, p: { en: 'The student, teacher and admin pages in one app: about 7,900 lines of TypeScript, styled with Tailwind CSS 4.', ar: 'صفحات الطالب والمعلم والمسؤول في تطبيق واحد: نحو 7,900 سطر TypeScript، بتنسيق Tailwind CSS 4.' } },
        { h: { en: 'Supabase', ar: 'Supabase' }, p: { en: 'Accounts, classes and results for three roles: student, teacher and admin. The teacher’s dashboard updates live, with no refresh.', ar: 'الحسابات والصفوف والنتائج لثلاثة أدوار: الطالب والمعلم والمسؤول. وتتحدّث لوحة المعلم مباشرة من دون إعادة تحميل.' } },
        { h: { en: 'Arabic and English', ar: 'العربية والإنجليزية' }, p: { en: 'The interface and every task in full right-to-left Arabic, in IBM Plex Sans Arabic beside Inter.', ar: 'الواجهة وكل مهمة بعربية كاملة من اليمين إلى اليسار، بخط IBM Plex Sans Arabic إلى جانب Inter.' } },
      ],
      code: [
        ['workplace/code-scenario', 'Code from scenario.ts: the Press the PC power button action and its four outcomes', 'كود من scenario.ts: إجراء الضغط على زر تشغيل الحاسوب ونتائجه الأربع'],
        ['workplace/code-clock', 'Code from core.ts: the tick function that runs the clock and the customer’s patience', 'كود من core.ts: الدالة tick التي تدير الوقت وصبر الزبون'],
        ['workplace/code-scoring', 'Code from scoring.ts: the buildReport function that scores each skill by its weight', 'كود من scoring.ts: الدالة buildReport التي تحسب علامة كل مهارة بوزنها'],
        ['workplace/code-scene', 'Code from Scene.tsx: the desk scene’s buttons and the animated result', 'كود من Scene.tsx: أزرار مشهد المكتب والنتيجة المتحركة'],
      ],
    },
    storyH: { en: 'The problem Virtual Workplace solves, and how it works', ar: 'المشكلة التي تحلّها Virtual Workplace، وكيف تعمل' },
    story: [
      {
        h: { en: 'BTEC students read about jobs instead of doing them', ar: 'طلاب BTEC يقرؤون عن الوظائف بدل أن يمارسوها' },
        p: {
          en: 'Coursework explains what an IT technician or a business analyst does, but a slide cannot give a student a real ticket, a worried customer or a deadline. Virtual Workplace puts them in the job: they join a company, get a role and a manager, and start work.',
          ar: 'تشرح المقررات ما يفعله فني الدعم أو محلل الأعمال، لكن الشريحة لا تعطي الطالب تذكرة حقيقية ولا زبوناً قلقاً ولا موعداً نهائياً. تضع Virtual Workplace الطالب داخل الوظيفة: ينضم إلى شركة، ويحصل على دور ومدير، ثم يبدأ العمل.',
        },
        pics: ['workplace/home'],
      },
      {
        h: { en: 'Six Help Desk tickets at Meridian Tech', ar: 'ست تذاكر دعم فني في Meridian Tech' },
        p: {
          en: 'In IT Support the student works the ticket queue: a dead PC, no internet, a locked account, a printer, a slow PC and a phishing email. They look behind the desk, ask the user questions and pick a fix. The clock runs while they work, so the customer loses patience, and a wrong move costs time.',
          ar: 'في مسار الدعم الفني يعمل الطالب على قائمة التذاكر: حاسوب لا يعمل، وانقطاع الإنترنت، وحساب مقفل، وطابعة، وحاسوب بطيء، وبريد تصيّد. يفحص المكتب، ويسأل الموظف، ويختار الحل. والوقت يمضي أثناء العمل، فيفقد الزبون صبره، والخطوة الخاطئة تكلّف وقتاً.',
        },
        pics: ['workplace/lab-en'],
      },
      {
        h: { en: 'Three Virtual Workplace business tasks', ar: 'ثلاث مهام أعمال في Virtual Workplace' },
        p: {
          en: 'In Business, at Crescent Retail, the student is a junior analyst with a working spreadsheet: the monthly results for the board, an invoice check and an investment decision. They open the documents, find the evidence and write the summary their manager asked for.',
          ar: 'في مسار الأعمال، في Crescent Retail، يعمل الطالب محلل أعمال مبتدئاً مع جدول بيانات حقيقي: النتائج الشهرية لمجلس الإدارة، وتدقيق فاتورة، وقرار استثمار. يفتح المستندات، ويجد الأدلة، ويكتب الملخص الذي طلبه مديره.',
        },
        pics: ['workplace/analyst'],
      },
      {
        h: { en: 'A performance report for every BTEC student', ar: 'تقرير أداء لكل طالب BTEC' },
        p: {
          en: 'The report is built from what the student did, not what they memorised: a score out of 100, a bar for each skill, the evidence they found and what to practise next. Teachers open classes with a join code and follow them live: the class average, the score per task and who needs support. I entered the project in a competition on 7 December 2026.',
          ar: 'يُبنى التقرير مما فعله الطالب لا مما حفظه: علامة من 100، وشريط لكل مهارة، والأدلة التي وجدها، وما يتدرب عليه بعد ذلك. يفتح المعلمون صفوفاً برمز انضمام ويتابعونها مباشرة: معدل الصف، والعلامة في كل مهمة، ومن يحتاج إلى مساعدة. وقدّمت المشروع لمسابقة في 7 كانون الأول 2026.',
        },
        pics: ['workplace/teacher'],
      },
    ],
    galleries: [
      {
        h: { en: 'Virtual Workplace in Arabic, right to left', ar: 'Virtual Workplace بالعربية، من اليمين إلى اليسار' },
        p: { en: 'Every screen and every task is in Arabic too: the Help Desk lab, then a performance report of 99 out of 100.', ar: 'كل شاشة وكل مهمة بالعربية أيضاً: مختبر الدعم الفني، ثم تقرير أداء بعلامة 99 من 100.' },
        kind: 'desktop',
        items: [
          ['workplace/lab-ar', 'The Help Desk lab in Arabic', 'مختبر الدعم الفني بالعربية'],
          ['workplace/report-ar', 'A report of 99 out of 100', 'تقرير بعلامة 99 من 100'],
        ],
      },
    ],
  },
  {
    slug: 'wasla',
    proof: { href: 'IG_WASLA', en: 'See @wasla.j on Instagram', ar: 'شاهد ⁦@wasla.j⁩ على إنستغرام' },
    proofs: [
      { href: 'WASLA_SITE', en: 'Open the Wasla website', ar: 'افتح موقع وَصلة' },
      { href: 'IG_WASLA', en: 'See @wasla.j on Instagram', ar: 'شاهد ⁦@wasla.j⁩ على إنستغرام' },
    ],
    name: { en: 'Wasla brand and website', ar: 'هوية وموقع وَصلة' },
    card: { en: 'Name, logo, colours and the online store for my design and app studio.', ar: 'الاسم والشعار والألوان والمتجر الإلكتروني لاستوديو التصميم والتطبيقات الخاص بي.' },
    cover: 'wasla/profile',
    bigCover: 'wasla/site-hero',
    bigCoverAlt: { en: 'The services page of the Wasla website: every service with its price, its time and an add button', ar: 'صفحة الخدمات في موقع وَصلة: كل خدمة مع سعرها ومدتها وزر الإضافة' },
    cover: ['wasla/site-hero'],
    show: ['wasla/site-hero', 'wasla/site-phone-hero', 'wasla/site-phone-services'],
    coverAlt: { en: 'The Wasla website: from the idea to a product that works', ar: 'موقع وَصلة: من الفكرة إلى منتج شغّال' },
    title: { en: 'Wasla: brand and website for a design and app studio, by Amer AL Dalaq', ar: 'وَصلة: هوية وموقع لاستوديو تصميم وتطبيقات، من عامر الدلق' },
    desc: {
      en: 'Name, mark, colours and the online store of Wasla, the studio Amer AL Dalaq sells design, apps and websites through.',
      ar: 'الاسم والعلامة والألوان والمتجر الإلكتروني لوَصلة، الاستوديو الذي يبيع عامر الدلق من خلاله التصميم والتطبيقات والمواقع.',
    },
    h1: { en: 'Wasla, my studio’s brand and store', ar: 'وَصلة، هوية الاستوديو الخاص بي ومتجره' },
    lead: {
      en: 'One name and one mark for selling design, apps and websites, and a live store where clients pick a service and order it. Wasla means “a link”: from the idea to a product that works.',
      ar: 'اسم واحد وعلامة واحدة لبيع التصميم والتطبيقات والمواقع، ومتجر يعمل يختار منه العميل الخدمة ويطلبها. وَصلة تعني الرابط: من الفكرة إلى منتج يعمل.',
    },
    facts: [
      { en: 'Name, logo, colours, reel and website', ar: 'الاسم والشعار والألوان والفيديو والموقع' },
      { en: 'Live website, in Arabic', ar: 'موقع يعمل، بالعربية' },
      { en: 'Instagram @wasla.j', ar: 'إنستغرام ⁦@wasla.j⁩' },
    ],
    hero: 'wasla/profile',
    heroAlt: { en: 'The Wasla website on a laptop, and two of its phone screens', ar: 'موقع وَصلة على الحاسوب، وشاشتان منه على الهاتف' },
    storyH: { en: 'The name, the mark, the reel and the store', ar: 'الاسم والعلامة والفيديو والمتجر' },
    story: [
      {
        h: { en: 'A name in two languages', ar: 'اسم بلغتين' },
        p: { en: 'I needed a name clients can say in Arabic and English, and a mark that still reads at profile-picture size.', ar: 'احتجت اسماً يلفظه العملاء بالعربية والإنجليزية، وعلامة تبقى واضحة بحجم صورة الحساب.' },
        pics: ['wasla/logo-dark'],
      },
      {
        h: { en: 'A mark of two dots and a curve', ar: 'علامة من نقطتين ومنحنى' },
        p: { en: 'A hollow dot, the idea, joined by one curve to a full dot, the finished product. Ink #0E1116, paper #F4F2EC and one lime, #C8F560.', ar: 'نقطة مفرغة هي الفكرة، يصلها منحنى واحد بنقطة ممتلئة هي المنتج الجاهز. الحبر #0E1116، والورق #F4F2EC، وليموني واحد #C8F560.' },
        pics: ['wasla/logo-light'],
      },
      {
        h: { en: 'The first Wasla reel', ar: 'أول فيديو لوَصلة' },
        p: { en: 'A short video in the same colours opened the @wasla.j page and says what the studio makes.', ar: 'فيديو قصير بالألوان نفسها افتتح صفحة ⁦@wasla.j⁩ ويقول ما يصنعه الاستوديو.' },
        pics: ['wasla/reel-1', 'wasla/reel-2', 'wasla/reel-3'],
      },
      {
        h: { en: 'A store that takes orders', ar: 'متجر يستقبل الطلبات' },
        p: { en: 'Clients pick a service, see its price and time, and add it to a cart. The order reaches me as a WhatsApp message.', ar: 'يختار العميل الخدمة ويرى سعرها ومدتها ويضيفها إلى السلة. يصلني الطلب رسالة على واتساب.' },
        pics: ['wasla/site-services'],
      },
    ],
    galleries: [
      {
        h: { en: 'The Wasla website', ar: 'موقع وَصلة' },
        p: { en: 'I designed it in the brand’s ink, paper and lime and built it in HTML, CSS and JavaScript. It is in Arabic, right to left, with a dark mode.', ar: 'صمّمته بألوان الهوية، الحبر والورق والليموني، وبنيته بـ HTML وCSS وJavaScript. بالعربية من اليمين إلى اليسار، وفيه وضع داكن.' },
        kind: 'desktop',
        items: [
          ['wasla/site-hero', 'The first screen: pick what you want to build', 'الشاشة الأولى: اختر ما تريد بناءه'],
        ],
      },
      {
        h: { en: 'Every service, with a price and a time', ar: 'كل خدمة بسعرها ومدتها' },
        p: { en: 'Websites, apps, design and systems, each with a starting price in dinars and how long it takes. Then four steps from the first message to delivery.', ar: 'مواقع وتطبيقات وتصميم وأنظمة، لكل منها سعر يبدأ بالدينار ومدة تنفيذ. ثم أربع خطوات من أول رسالة إلى التسليم.' },
        kind: 'desktop',
        items: [
          ['wasla/site-services', 'All the services, with prices and times', 'كل الخدمات بأسعارها ومددها'],
        ],
      },
      {
        h: { en: 'Wasla on a phone', ar: 'وَصلة على الهاتف' },
        p: { en: 'Most clients open it from Instagram on a phone, so every part fits one hand.', ar: 'أغلب العملاء يفتحونه من إنستغرام على الهاتف، فكل جزء منه مريح بيد واحدة.' },
        kind: 'phones',
        items: [
          ['wasla/site-phone-hero', 'The first screen', 'الشاشة الأولى'],
          ['wasla/site-phone-services', 'The services list', 'قائمة الخدمات'],
          ['wasla/site-phone-idea', 'A custom project and the questions', 'مشروع خاص والأسئلة'],
        ],
      },
      {
        h: { en: 'The Wasla reel', ar: 'فيديو وَصلة' },
        p: { en: 'Press it to play with sound: “Got an idea?”, in the brand’s colours.', ar: 'اضغط عليه لتشغيله بالصوت: «عندك فكرة؟» بألوان الهوية.' },
        kind: 'reels',
        items: [['wasla-1', 'Got an idea?', 'عندك فكرة؟']],
      },
    ],
  },
  {
    slug: 'masar',
    cardRise: true,   // the home card shows the phone screen rising from the bottom of its panel
    name: { en: 'Masar study app', ar: 'تطبيق مسار' },
    card: { en: 'A study app from the JORDAN.NEXT() hackathon, made by a team of three.', ar: 'تطبيق مذاكرة من هاكاثون JORDAN.NEXT()، صنعه فريق من ثلاثة.' },
    cover: 'masar/rafeeq-dark',
    cover: ['masar/onboarding', 'masar/rafeeq-dark', 'masar/home-light'],
    show: ['masar/rafeeq-dark', 'masar/home-light', 'masar/onboarding', 'masar/home-dark', 'masar/profile-dark'],
    coverAlt: { en: 'Three Masar screens: the first questions, Rafeeq the mentor in dark mode and today’s plan', ar: 'ثلاث شاشات من مسار: الأسئلة الأولى، ورفيق المرشد في الوضع الداكن، وخطة اليوم' },
    title: { en: 'Masar: a study app from the JORDAN.NEXT() hackathon, with Amer AL Dalaq', ar: 'مسار: تطبيق مذاكرة من هاكاثون JORDAN.NEXT() بمشاركة عامر الدلق' },
    desc: {
      en: 'A team of three built Masar, a study app for university students. Amer AL Dalaq made its colour system, dark mode, mentor welcome and profile screens.',
      ar: 'بنى فريق من ثلاثة طلاب تطبيق مسار للمذاكرة الجامعية. صمّم عامر الدلق نظام ألوانه والوضع الداكن وشاشة ترحيب المرشد والملف الشخصي.',
    },
    h1: { en: 'Masar, a study app for exams', ar: 'مسار، تطبيق مذاكرة للامتحانات' },
    lead: {
      en: 'Built with two teammates at the JORDAN.NEXT() hackathon, Education track. A short test maps what a student knows, and a daily plan targets what past exams ask most.',
      ar: 'بنيته مع زميلين في هاكاثون JORDAN.NEXT() ضمن مسار التعليم. اختبار قصير يحدّد ما يعرفه الطالب، وخطة يومية تركّز على أكثر ما تسأل عنه الامتحانات السابقة.',
    },
    facts: [
      { en: 'Colours, dark mode, mentor and profile screens', ar: 'الألوان والوضع الداكن وشاشتا المرشد والملف الشخصي' },
      { en: 'Team of three students', ar: 'فريق من ثلاثة طلاب' },
      { en: 'Built in Flutter at a hackathon', ar: 'مبني بـ Flutter في هاكاثون' },
    ],
    hero: 'masar/rafeeq-dark',
    heroAlt: { en: 'Five Masar screens in a row, Rafeeq’s welcome in dark mode first', ar: 'خمس شاشات من مسار في صف، أولها ترحيب رفيق في الوضع الداكن' },
    storyH: { en: 'The problem Masar solves, and my part', ar: 'المشكلة التي يحلّها مسار، ودوري فيه' },
    story: [
      {
        h: { en: 'Students revise without a study plan', ar: 'الطلاب يراجعون بلا خطة مذاكرة' },
        p: { en: 'They revise every topic the same way, without knowing which ones their exam really asks about.', ar: 'يراجعون كل موضوع بالطريقة نفسها، دون أن يعرفوا أيّها يسأل عنه امتحانهم فعلاً.' },
        pics: ['masar/onboarding', 'masar/diagnostic'],
      },
      {
        h: { en: 'A study plan from real past exams', ar: 'خطة مذاكرة من امتحانات سابقة حقيقية' },
        p: { en: 'A readiness score per topic, a plan weighted by real past papers, and Rafeeq, a mentor who explains after two wrong answers.', ar: 'نسبة جاهزية لكل موضوع، وخطة مبنية على امتحانات سابقة حقيقية، ورفيق، مرشد يشرح بعد إجابتين خاطئتين.' },
        pics: ['masar/map', 'masar/home-dark'],
      },
      {
        h: { en: 'My screens in the Masar app', ar: 'شاشاتي في تطبيق مسار' },
        p: { en: 'The colour system, navy #24477B and teal #44BFB7, with a full dark mode; Rafeeq’s welcome screen; and the profile with its stats.', ar: 'نظام الألوان، الكحلي #24477B والتركوازي #44BFB7، مع وضع داكن كامل؛ وشاشة ترحيب رفيق؛ والملف الشخصي بإحصاءاته.' },
        pics: ['masar/rafeeq-dark', 'masar/profile-dark'],
      },
    ],
    galleries: [
      {
        h: { en: 'My screens, in dark and light', ar: 'شاشاتي، بالوضعين الداكن والفاتح' },
        p: { en: 'Each screen I made, in both modes of the colour system.', ar: 'كل شاشة صمّمتها، بوضعي نظام الألوان.' },
        kind: 'phones',
        items: [
          ['masar/rafeeq-dark', 'Rafeeq’s welcome, dark', 'ترحيب رفيق، داكن'],
          ['masar/rafeeq-light', 'Rafeeq’s welcome, light', 'ترحيب رفيق، فاتح'],
          ['masar/profile-light', 'The profile, light', 'الملف الشخصي، فاتح'],
          ['masar/appearance', 'The appearance setting', 'إعداد المظهر'],
          ['masar/home-dark', 'Home in my dark colours', 'الرئيسية بألواني الداكنة'],
          ['masar/home-light', 'Home in my light colours', 'الرئيسية بألواني الفاتحة'],
        ],
      },
    ],
  },
  {
    slug: 'pocketdeck',
    cardRise: true,   // the home card shows the phone screen rising from the bottom of its panel
    name: { en: 'PocketDeck PC control app', ar: 'تطبيق PocketDeck' },
    card: { en: 'A Flutter app that turns my old phone into a control panel for my PC.', ar: 'تطبيق Flutter يحوّل هاتفي القديم إلى لوحة تحكم لجهاز الكمبيوتر.' },
    cover: 'pocketdeck/monitor',
    cover: ['pocketdeck/deck', 'pocketdeck/monitor', 'pocketdeck/media'],
    show: ['pocketdeck/monitor', 'pocketdeck/deck', 'pocketdeck/media', 'pocketdeck/power', 'pocketdeck/share'],
    coverAlt: { en: 'Three PocketDeck tabs: the shortcut buttons, the Monitor with live charts from the PC, and media', ar: 'ثلاثة تبويبات من PocketDeck: أزرار الاختصارات، والمراقبة برسوم حيّة من الكمبيوتر، والوسائط' },
    title: { en: 'PocketDeck: a PC control panel on an old phone, by Amer AL Dalaq', ar: 'PocketDeck: لوحة تحكم للكمبيوتر على هاتف قديم، من عامر الدلق' },
    desc: {
      en: 'A Flutter app and a small Python agent that Amer AL Dalaq built for his own PC: live system numbers, music and volume, Claude Code sessions, shortcut buttons, a touchpad and file sharing, over Wi-Fi or a USB cable.',
      ar: 'تطبيق Flutter ووكيل Python صغير بناهما عامر الدلق لجهازه: أرقام النظام لحظة بلحظة، والموسيقى والصوت، وجلسات Claude Code، وأزرار الاختصارات، ولوحة لمس، ومشاركة الملفات، عبر Wi-Fi أو كابل USB.',
    },
    h1: { en: 'PocketDeck, a control panel for my PC', ar: 'PocketDeck، لوحة تحكم لجهازي' },
    lead: {
      en: 'I built PocketDeck in Flutter for my old Android phone, with a small Python agent on the PC. It shows the PC’s load live, controls music and volume, and works as a touchpad and keyboard.',
      ar: 'بنيت PocketDeck بـ Flutter لهاتفي القديم، مع وكيل Python صغير على الكمبيوتر. يعرض حمل الجهاز لحظة بلحظة، ويتحكم بالموسيقى والصوت، ويعمل لوحةَ لمس ولوحة مفاتيح.',
    },
    facts: [
      { en: 'Flutter app and a Python agent', ar: 'تطبيق Flutter ووكيل Python' },
      { en: 'Six tabs on one old phone', ar: 'ستة تبويبات على هاتف قديم' },
      { en: 'Wi-Fi or a USB cable', ar: 'عبر Wi-Fi أو كابل USB' },
    ],
    hero: 'pocketdeck/monitor',
    heroAlt: { en: 'Five PocketDeck tabs in a row: the Monitor, the shortcut buttons, media, disk and battery, and sharing', ar: 'خمسة تبويبات من PocketDeck في صف: المراقبة، وأزرار الاختصارات، والوسائط، والقرص والبطارية، والمشاركة' },
    storyH: { en: 'Why I built PocketDeck, and how it works', ar: 'لماذا بنيت PocketDeck، وكيف يعمل' },
    story: [
      {
        h: { en: 'The idea behind PocketDeck', ar: 'فكرة PocketDeck' },
        p: {
          en: 'I saw a reel of a phone used as a second screen for a PC, and I wanted more from my spare phone: the PC’s live numbers, control of the songs I play in Brave, and a link over a USB cable as well as Wi-Fi.',
          ar: 'رأيت فيديو لهاتف يُستعمل شاشةً ثانية للكمبيوتر، وأردت من هاتفي الاحتياطي أكثر من ذلك: أرقام الجهاز لحظة بلحظة، والتحكم بالأغاني التي أشغّلها في Brave، واتصالاً بكابل USB إلى جانب Wi-Fi.',
        },
        pics: ['pocketdeck/monitor', 'pocketdeck/media'],
      },
      {
        h: { en: 'A Flutter app and a Python agent', ar: 'تطبيق Flutter ووكيل Python' },
        p: {
          en: 'A small agent on the PC reads the CPU, memory, GPU, network, disk and battery every second and sends them to the phone. The phone pairs once with a six-digit PIN, and every command needs that pairing.',
          ar: 'وكيل صغير على الكمبيوتر يقرأ المعالج والذاكرة وكرت الشاشة والشبكة والقرص والبطارية كل ثانية ويرسلها إلى الهاتف. يقترن الهاتف مرة واحدة برمز من ستة أرقام، ولا يُنفَّذ أي أمر من دون هذا الاقتران.',
        },
        pics: ['pocketdeck/power', 'pocketdeck/deck'],
      },
      {
        h: { en: 'Six PocketDeck tabs on one phone', ar: 'ستة تبويبات في PocketDeck على هاتف واحد' },
        p: {
          en: 'Monitor, Claude, a deck of shortcut buttons, media with the volume of each app, a touchpad with a keyboard, and sharing for files, the clipboard and links.',
          ar: 'المراقبة، وClaude، وأزرار الاختصارات، والوسائط مع صوت كل تطبيق، ولوحة لمس مع لوحة مفاتيح، ومشاركة الملفات والحافظة والروابط.',
        },
        pics: ['pocketdeck/pad', 'pocketdeck/share'],
      },
    ],
    galleries: [
      {
        h: { en: 'Every PocketDeck tab', ar: 'كل تبويبات PocketDeck' },
        p: { en: 'Real screens from the app while it was linked to my PC.', ar: 'شاشات حقيقية من التطبيق وهو متصل بجهازي.' },
        kind: 'phones',
        items: [
          ['pocketdeck/monitor', 'Monitor: CPU, memory and GPU', 'المراقبة: المعالج والذاكرة وكرت الشاشة'],
          ['pocketdeck/power', 'Disk, battery and uptime', 'القرص والبطارية ومدة التشغيل'],
          ['pocketdeck/deck', 'Eight shortcut buttons', 'ثمانية أزرار اختصار'],
          ['pocketdeck/media', 'Media and the volume of each app', 'الوسائط وصوت كل تطبيق'],
          ['pocketdeck/pad', 'Touchpad and keyboard', 'لوحة اللمس ولوحة المفاتيح'],
          ['pocketdeck/share', 'Files, clipboard and links', 'الملفات والحافظة والروابط'],
        ],
      },
    ],
  },
  {
    slug: 'travel-jo',
    name: { en: 'Travel JO tourism app', ar: 'تطبيق Travel JO' },
    card: { en: 'My first big Figma project: a tourism app in Arabic, English and French.', ar: 'أول مشروع كبير لي في Figma: تطبيق سياحي بالعربية والإنجليزية والفرنسية.' },
    cover: 'travel-jo/001',
    cover: ['travel-jo/038', 'travel-jo/001', 'travel-jo/049'],
    show: ['travel-jo/001', 'travel-jo/038', 'travel-jo/012', 'travel-jo/014', 'travel-jo/049'],
    coverAlt: { en: 'Three Travel JO screens: places in virtual reality, the welcome over Petra and tour guides', ar: 'ثلاث شاشات من Travel JO: الأماكن بالواقع الافتراضي، والترحيب فوق البتراء، والمرشدون' },
    title: { en: 'Travel JO: a tourism app for Jordan, designed by Amer AL Dalaq', ar: 'Travel JO: تطبيق سياحي للأردن من تصميم عامر الدلق' },
    desc: {
      en: 'A learning project in Figma: a tourism app for Jordan in Arabic, English and French, with places, car rental, tour guides and payment.',
      ar: 'مشروع تعلّم في Figma: تطبيق سياحي للأردن بالعربية والإنجليزية والفرنسية، فيه الأماكن وتأجير السيارات والمرشدون والدفع.',
    },
    h1: { en: 'Travel JO, a tourism app for Jordan', ar: 'Travel JO، تطبيق سياحي للأردن' },
    lead: {
      en: 'My first big Figma file, designed over eight months: places like Petra and Wadi Mujib, car rental, tour guides and payment, in three languages.',
      ar: 'أول ملف كبير لي في Figma، صمّمته على مدى ثمانية أشهر: أماكن مثل البتراء ووادي الموجب، وتأجير السيارات، والمرشدون، والدفع، بثلاث لغات.',
    },
    facts: [
      { en: 'Every screen, alone', ar: 'كل الشاشات، وحدي' },
      { en: 'About eight months', ar: 'نحو ثمانية أشهر' },
      { en: '221 frames in one file', ar: '221 إطاراً في ملف واحد' },
    ],
    hero: 'travel-jo/001',
    heroAlt: { en: 'Five Travel JO screens in a row: the welcome over Petra, places in virtual reality, Petra in Arabic, a car rental office and tour guides', ar: 'خمس شاشات من Travel JO في صف: الترحيب فوق البتراء، والأماكن بالواقع الافتراضي، والبتراء بالعربية، ومكتب تأجير سيارات، والمرشدون' },
    storyH: { en: 'The problem the Travel JO app solves', ar: 'المشكلة التي يحلّها تطبيق Travel JO' },
    story: [
      {
        h: { en: 'Planning a Jordan trip on several sites', ar: 'التخطيط لرحلة إلى الأردن عبر مواقع عدة' },
        p: { en: 'A visitor reads about a place on one site, rents a car on another and looks for a guide on a third.', ar: 'يقرأ الزائر عن المكان في موقع، ويستأجر سيارة من موقع آخر، ويبحث عن مرشد في موقع ثالث.' },
        pics: ['travel-jo/038', 'travel-jo/049'],
      },
      {
        h: { en: 'One app in three languages', ar: 'تطبيق واحد بثلاث لغات' },
        p: { en: 'Each place with its story and photographs, rental offices with their cars, guides, saved trips and payment.', ar: 'كل مكان بقصته وصوره، ومكاتب التأجير بسياراتها، والمرشدون، والرحلات المحفوظة، والدفع.' },
        pics: ['travel-jo/012', 'travel-jo/017'],
      },
      {
        h: { en: 'What this tourism app taught me', ar: 'ما علّمني إياه هذا التطبيق السياحي' },
        p: { en: 'It is an early style, teal and busy. It taught me frames, components, three-language layouts and why the design system comes first.', ar: 'أسلوبه مبكر، تركوازي ومزدحم. علّمني الإطارات والمكوّنات وتخطيط ثلاث لغات، ولماذا يأتي نظام التصميم أولاً.' },
        pics: ['travel-jo/board', 'travel-jo/001'],
      },
    ],
    galleries: [
      {
        h: { en: 'Places and languages in the app', ar: 'الأماكن واللغات في التطبيق' },
        p: { en: 'Six of the 221 frames: the welcome, Petra in Arabic and French, and the places.', ar: 'ستة من 221 إطاراً: الترحيب، والبتراء بالعربية والفرنسية، والأماكن.' },
        kind: 'phones',
        items: [
          ['travel-jo/001', 'The welcome screen over Petra', 'شاشة الترحيب فوق البتراء'],
          ['travel-jo/010', 'Sign up', 'إنشاء حساب'],
          ['travel-jo/012', 'The Petra page in Arabic', 'صفحة البتراء بالعربية'],
          ['travel-jo/017', 'The Petra page in French', 'صفحة البتراء بالفرنسية'],
          ['travel-jo/038', 'Places to see in virtual reality', 'أماكن للمشاهدة بالواقع الافتراضي'],
          ['travel-jo/049', 'Tour guides', 'المرشدون السياحيون'],
        ],
      },
      {
        h: { en: 'Car rental, guides and payment in the app', ar: 'تأجير السيارات والمرشدون والدفع في التطبيق' },
        p: { en: 'Six more: rental offices, guides in Arabic, payment and the profile in French.', ar: 'ستة أخرى: مكاتب التأجير، والمرشدون بالعربية، والدفع، والملف الشخصي بالفرنسية.' },
        kind: 'phones',
        items: [
          ['travel-jo/014', 'A car rental office with its cars', 'مكتب تأجير سيارات وسياراته'],
          ['travel-jo/018', 'Another rental office in Amman', 'مكتب تأجير آخر في عمّان'],
          ['travel-jo/022', 'A rental office page in Arabic', 'صفحة مكتب تأجير بالعربية'],
          ['travel-jo/066', 'Tour guides in Arabic', 'المرشدون السياحيون بالعربية'],
          ['travel-jo/057', 'Choosing a payment method', 'اختيار طريقة الدفع'],
          ['travel-jo/069', 'The profile and settings in French', 'الملف الشخصي والإعدادات بالفرنسية'],
        ],
      },
    ],
  },
  {
    slug: 'wasla-kitchen',
    proof: { href: 'KITCHEN_SITE', en: 'Open the kitchens website', ar: 'افتح موقع المطابخ' },
    name: { en: 'Kitchens website with a 3D designer', ar: 'موقع مطابخ مع مصمّم ⁦3D⁩' },
    card: { en: 'A demo shop site where you design a kitchen in 3D and send it on WhatsApp.', ar: 'موقع تجريبي لمحل مطابخ، تصمّم فيه مطبخك ⁦3D⁩ وترسله على واتساب.' },
    cover: ['wasla-kitchen/designer'],
    show: ['wasla-kitchen/hero', 'wasla-kitchen/phone-hero', 'wasla-kitchen/phone-designer'],
    coverAlt: { en: 'The kitchens website: a walnut corner kitchen in 3D with two cupboards open, beside the shape, material and colour buttons', ar: 'موقع المطابخ: مطبخ زاوية بلون الجوز ⁦3D⁩ وخزانتان مفتوحتان، بجانب أزرار الشكل والمادة واللون' },
    title: { en: 'Kitchens website with a 3D designer, by Amer AL Dalaq', ar: 'موقع مطابخ مع مصمّم ⁦3D⁩، من عامر الدلق' },
    desc: {
      en: 'A demo website for a wood and aluminium kitchen shop: a 3D kitchen designer, five kitchens to pick from and orders by WhatsApp.',
      ar: 'موقع تجريبي لمحل مطابخ خشب وألمنيوم: مصمّم مطابخ ⁦3D⁩، وخمسة مطابخ للاختيار، والطلب عبر واتساب.',
    },
    h1: { en: 'A kitchens website with a 3D designer', ar: 'موقع مطابخ مع مصمّم ⁦3D⁩' },
    lead: {
      en: 'A demo website I made under my Wasla brand for shops that build wood and aluminium kitchens. Visitors design a kitchen in 3D, open its cupboards and send the design on WhatsApp.',
      ar: 'موقع تجريبي صنعته باسم وَصلة لمحلات تفصيل المطابخ من الخشب والألمنيوم. يصمّم الزائر مطبخه ⁦3D⁩، ويفتح خزائنه، ويرسل التصميم على واتساب.',
    },
    facts: [
      { en: 'Demo website, online', ar: 'موقع تجريبي منشور' },
      { en: 'In Arabic', ar: 'بالعربية' },
      { en: '3D built with three.js', ar: 'المطبخ ⁦3D⁩ مبني بـ three.js' },
    ],
    heroAlt: { en: 'The kitchens website on a computer, and two of its phone screens', ar: 'موقع المطابخ على الحاسوب، وشاشتان منه على الهاتف' },
    storyH: { en: 'From a first idea to a WhatsApp order', ar: 'من أول فكرة إلى طلب على واتساب' },
    story: [
      {
        h: { en: 'Pick a shape and a colour', ar: 'اختر الشكل واللون' },
        p: { en: 'Four layouts, wood or aluminium, and 3 to 12 metres of cupboards. The kitchen changes with every choice.', ar: 'أربعة أشكال، وخشب أو ألمنيوم، وخزائن من 3 إلى 12 متراً. يتغيّر المطبخ مع كل اختيار.' },
        pics: ['wasla-kitchen/island'],
      },
      {
        h: { en: 'Point at a kitchen you like', ar: 'أشر إلى مطبخ يعجبك' },
        p: { en: 'Each of the five kitchens opens large, with a button that asks for its price by number. The photos are stand-ins from Unsplash.', ar: 'كل مطبخ من الخمسة يفتح بحجم كبير، ومعه زر يسأل عن سعره برقمه. الصور مؤقتة من Unsplash.' },
        pics: ['wasla-kitchen/models'],
      },
      {
        h: { en: 'Wood or aluminium', ar: 'خشب أو ألمنيوم' },
        p: { en: 'How each one looks and cleans, side by side, with a button that tries it on your own design.', ar: 'شكل كل منهما وتنظيفه جنباً إلى جنب، مع زر يجرّبه على تصميمك.' },
        pics: ['wasla-kitchen/materials'],
      },
    ],
    galleries: [
      {
        h: { en: 'The 3D kitchen designer', ar: 'مصمّم المطابخ ⁦3D⁩' },
        p: { en: 'Drag to turn the kitchen, and press a cupboard to see the plates, jars and pots inside. The order writes itself under it, ready for WhatsApp.', ar: 'اسحب لتدير المطبخ، واضغط على خزانة لترى الصحون والمرطبانات والقدور داخلها. يُكتب الطلب وحده تحت المطبخ، جاهزاً لواتساب.' },
        kind: 'desktop',
        items: [
          ['wasla-kitchen/designer', 'A walnut corner kitchen with two cupboards open', 'مطبخ زاوية بلون الجوز وخزانتان مفتوحتان'],
        ],
      },
      {
        h: { en: 'The kitchens website on a phone', ar: 'موقع المطابخ على الهاتف' },
        p: { en: 'The 3D kitchen comes before the choices, and two buttons stay at the bottom: call, and design your kitchen.', ar: 'يظهر المطبخ ⁦3D⁩ قبل الاختيارات، ويبقى في الأسفل زران: اتصل، وصمّم مطبخك.' },
        kind: 'phones',
        items: [
          ['wasla-kitchen/phone-hero', 'The first screen', 'الشاشة الأولى'],
          ['wasla-kitchen/phone-designer', 'The 3D kitchen and its shapes', 'المطبخ ⁦3D⁩ وأشكاله'],
          ['wasla-kitchen/phone-models', 'The kitchens to pick from', 'المطابخ للاختيار'],
        ],
      },
    ],
  },
  {
    slug: 'wasla-wood',
    name: { en: 'Woodwork catalogue website', ar: 'موقع كتالوج أعمال خشبية' },
    card: { en: 'A demo catalogue of kitchens, doors, wardrobes and bedrooms, in Arabic and English.', ar: 'كتالوج تجريبي للمطابخ والأبواب والخزائن وغرف النوم، بالعربية والإنجليزية.' },
    cover: ['wasla-wood/hero'],
    show: ['wasla-wood/hero', 'wasla-wood/phone-hero', 'wasla-wood/phone-works'],
    coverAlt: { en: 'The woodwork catalogue: a black kitchen with an island, and the line “custom wood, made to fit” in Arabic', ar: 'كتالوج الأعمال الخشبية: مطبخ أسود بجزيرة، وعبارة «خشب تفصيل على قياس بيتك»' },
    title: { en: 'Woodwork catalogue website, by Amer AL Dalaq', ar: 'موقع كتالوج أعمال خشبية، من عامر الدلق' },
    desc: {
      en: 'A demo catalogue website for woodwork: kitchens, doors, wardrobes and bedrooms, a list of favourites sent by WhatsApp, in Arabic and English.',
      ar: 'موقع كتالوج تجريبي للأعمال الخشبية: مطابخ وأبواب وخزائن وغرف نوم، وقائمة مختارات تُرسل على واتساب، بالعربية والإنجليزية.',
    },
    h1: { en: 'A catalogue website for woodwork', ar: 'موقع كتالوج للأعمال الخشبية' },
    lead: {
      en: 'A demo catalogue I made under my Wasla brand, with the name and photos of the woodwork company Demadera. It is not the company’s official website, and the photos belong to Demadera.',
      ar: 'كتالوج تجريبي صنعته باسم وَصلة، عليه اسم شركة Demadera للأعمال الخشبية وصور أعمالها. ليس الموقع الرسمي للشركة، وحقوق الصور لها.',
    },
    facts: [
      { en: 'Demo website', ar: 'موقع تجريبي' },
      { en: 'Ten pieces in four categories', ar: 'عشرة أعمال في أربعة أقسام' },
      { en: 'Arabic and English', ar: 'بالعربية والإنجليزية' },
    ],
    heroAlt: { en: 'The woodwork catalogue on a computer, and two of its phone screens', ar: 'كتالوج الأعمال الخشبية على الحاسوب، وشاشتان منه على الهاتف' },
    storyH: { en: 'From a category to one piece', ar: 'من القسم إلى القطعة' },
    story: [
      {
        h: { en: 'Four categories', ar: 'أربعة أقسام' },
        p: { en: 'Kitchens, doors, wardrobes and bedrooms, each with a photo and the number of pieces in it.', ar: 'مطابخ وأبواب وخزائن وغرف نوم، لكل قسم صورة وعدد الأعمال فيه.' },
        pics: ['wasla-wood/kinds'],
      },
      {
        h: { en: 'A page for each piece', ar: 'صفحة لكل عمل' },
        p: { en: 'The photo opens full screen, beside the colour, the piece number and a button that asks about it on WhatsApp.', ar: 'تفتح الصورة بملء الشاشة، وبجانبها اللون ورقم العمل وزر للسؤال عنه على واتساب.' },
        pics: ['wasla-wood/piece'],
      },
      {
        h: { en: 'The drawing becomes the kitchen', ar: 'الرسمة تصبح مطبخاً' },
        p: { en: 'As the page scrolls, a drawing of the kitchen slides away and the photo of the finished one takes its place.', ar: 'مع نزول الصفحة تنزاح رسمة المطبخ، وتظهر مكانها صورته بعد التنفيذ.' },
        pics: ['wasla-wood/draw'],
      },
    ],
    galleries: [
      {
        h: { en: 'The woodwork catalogue', ar: 'كتالوج الأعمال الخشبية' },
        p: { en: 'Visitors filter by category, press the heart on the pieces they like, and send them all in one WhatsApp message.', ar: 'يختار الزائر القسم، ويضغط القلب على الأعمال التي تعجبه، ويرسلها كلها برسالة واحدة على واتساب.' },
        kind: 'desktop',
        items: [
          ['wasla-wood/works', 'The catalogue, with its categories and hearts', 'الكتالوج بأقسامه وأزرار القلب'],
        ],
      },
      {
        h: { en: 'The same catalogue in English', ar: 'الكتالوج نفسه بالإنجليزية' },
        p: { en: 'One button changes the language: two wooden doors close over the page, and open again on the other one.', ar: 'زر واحد يغيّر اللغة: يُغلق بابان من الخشب على الصفحة، ثم يُفتحان على اللغة الأخرى.' },
        kind: 'desktop',
        items: [
          ['wasla-wood/en-works', 'The catalogue in English, left to right', 'الكتالوج بالإنجليزية من اليسار إلى اليمين'],
        ],
      },
      {
        h: { en: 'The catalogue on a phone', ar: 'الكتالوج على الهاتف' },
        p: { en: 'The categories stack into wide cards, and each piece opens with its photo on top and the WhatsApp button under it.', ar: 'تصطف الأقسام بطاقات عريضة، ويفتح كل عمل وصورته في الأعلى وزر واتساب تحتها.' },
        kind: 'phones',
        items: [
          ['wasla-wood/phone-kinds', 'The four categories', 'الأقسام الأربعة'],
          ['wasla-wood/phone-works', 'The catalogue', 'الكتالوج'],
          ['wasla-wood/phone-piece', 'One piece and its details', 'عمل واحد وتفاصيله'],
        ],
      },
    ],
  },
  {
    slug: 'sufra',   // no link to the demo, and the codes in the qr picture lead to example.com: Amer does not want visitors in it
    name: { en: 'Sufra restaurant menu', ar: 'قائمة مطعم سُفرة' },
    card: { en: 'A demo menu: order from your table, and the cashier and the kitchen get it.', ar: 'قائمة تجريبية: تطلب من طاولتك، فيصل الطلب إلى الكاش والمطبخ.' },
    cover: ['sufra/phone-hero', 'sufra/phone-item', 'sufra/phone-track'],
    show: ['sufra/hero', 'sufra/phone-hero', 'sufra/phone-track'],
    coverAlt: { en: 'Three phone screens of the Sufra menu: the first screen, a mixed grill with its extras, and an order being cooked', ar: 'ثلاث شاشات هاتف من قائمة سُفرة: الشاشة الأولى، ومشاوي مشكّلة مع إضافاتها، وطلب قيد التحضير' },
    title: { en: 'Sufra restaurant menu, by Amer AL Dalaq', ar: 'قائمة مطعم سُفرة، من عامر الدلق' },
    desc: {
      en: 'A demo restaurant menu: customers scan the code on the table and order from their phone, and the order reaches the cashier and the kitchen.',
      ar: 'قائمة مطعم تجريبية: يمسح الزبون الكود الذي على الطاولة ويطلب من هاتفه، فيصل الطلب إلى الكاش والمطبخ.',
    },
    h1: { en: 'A restaurant menu with ordering from the table', ar: 'قائمة مطعم مع الطلب من الطاولة' },
    lead: {
      en: 'Sufra is a demo menu for restaurants. Customers scan the code on the table and order from their phone, and the order reaches the cashier and the kitchen. The dishes and prices are samples.',
      ar: 'سُفرة قائمة تجريبية للمطاعم. يمسح الزبون الكود الذي على الطاولة ويطلب من هاتفه، فيصل الطلب إلى الكاش والمطبخ. الأصناف والأسعار للعرض فقط.',
    },
    facts: [
      { en: 'Demo menu', ar: 'قائمة تجريبية' },
      { en: '19 dishes and drinks', ar: '19 صنفاً' },
      { en: 'Customer side in Arabic and English', ar: 'واجهة الزبون بالعربية والإنجليزية' },
    ],
    heroAlt: { en: 'The Sufra menu on a computer, and two of its phone screens', ar: 'قائمة سُفرة على الحاسوب، وشاشتان منها على الهاتف' },
    storyH: { en: 'From the table to the kitchen', ar: 'من الطاولة إلى المطبخ' },
    story: [
      {
        h: { en: 'A code for every table', ar: 'كود لكل طاولة' },
        p: { en: 'One page prints a card for each table, and the order arrives with the table number on it.', ar: 'صفحة واحدة تطبع بطاقة لكل طاولة، ويصل الطلب وعليه رقم الطاولة.' },
        pics: ['sufra/qr'],
      },
      {
        h: { en: 'The cashier’s screen', ar: 'شاشة الكاش' },
        p: { en: 'A new order rings until someone answers it. The cashier confirms or declines it, and sees which table wants the bill.', ar: 'يرنّ الطلب الجديد حتى يردّ عليه أحد. يؤكده الكاش أو يرفضه، ويرى أي طاولة تطلب الحساب.' },
        pics: ['sufra/cashier'],
      },
      {
        h: { en: 'The kitchen’s screen', ar: 'شاشة المطبخ' },
        p: { en: 'Each order moves from waiting to cooking to ready, with the customer’s notes marked in yellow.', ar: 'ينتقل كل طلب من الانتظار إلى التحضير ثم الجاهز، وملاحظات الزبون معلّمة بالأصفر.' },
        pics: ['sufra/kitchen'],
      },
    ],
    galleries: [
      {
        h: { en: 'Ordering on a phone', ar: 'الطلب من الهاتف' },
        p: { en: 'Customers pick extras, write a note for the kitchen and send the order. Then the same page shows its steps: received, confirmed, cooking and ready.', ar: 'يختار الزبون الإضافات، ويكتب ملاحظة للمطبخ، ويرسل الطلب. ثم تعرض الصفحة نفسها خطواته: وصل، تأكد، بالمطبخ، جاهز.' },
        kind: 'phones',
        items: [
          ['sufra/phone-menu', 'The grills on the menu', 'قسم المشاوي في القائمة'],
          ['sufra/phone-item', 'A mixed grill with its extras', 'مشاوي مشكّلة مع إضافاتها'],
          ['sufra/phone-cart', 'The order before it is sent', 'الطلب قبل إرساله'],
        ],
      },
      {
        h: { en: 'Switching off a sold-out dish', ar: 'إطفاء صنف نفد' },
        p: { en: 'The restaurant switches the dish off, and the menus open on the customers’ phones mark it as sold out.', ar: 'يطفئ المطعم الصنف، فتظهر عليه عبارة «خلص اليوم» في القوائم المفتوحة على هواتف الزبائن.' },
        kind: 'desktop',
        items: [
          ['sufra/stock', 'The list of dishes with lamb chops switched off', 'قائمة الأصناف وريش الغنم مطفأة'],
        ],
      },
    ],
  },
];

// ---------------------------------------------------------------- the words of each picture that is not in a gallery (those carry their own)
// read by screen readers and shown over the picture when it is open; [English, Arabic]
export const labels = {
  'sufra/hero': ['The first screen of the Sufra menu', 'الشاشة الأولى من قائمة سُفرة'],
  'sufra/phone-hero': ['The first screen on a phone at table 5', 'الشاشة الأولى على هاتف في الطاولة 5'],
  'sufra/phone-track': ['An order being cooked, step by step', 'طلب قيد التحضير خطوة بخطوة'],
  'sufra/qr': ['The cards to print, one code for each table', 'البطاقات الجاهزة للطباعة، كود لكل طاولة'],
  'sufra/cashier': ['The cashier’s screen with orders from four tables', 'شاشة الكاش وفيها طلبات من أربع طاولات'],
  'sufra/kitchen': ['The kitchen’s screen: waiting, cooking and ready', 'شاشة المطبخ: بالانتظار وقيد التحضير وجاهز'],
  'wasla-kitchen/hero': ['The first screen of the kitchens website', 'الشاشة الأولى من موقع المطابخ'],
  'wasla-kitchen/island': ['A green kitchen with an island in the 3D designer', 'مطبخ زيتي بجزيرة في المصمّم ⁦3D⁩'],
  'wasla-kitchen/models': ['The kitchens to pick from', 'المطابخ للاختيار'],
  'wasla-kitchen/materials': ['Wood and aluminium side by side', 'الخشب والألمنيوم جنباً إلى جنب'],
  'wasla-wood/hero': ['The first screen of the woodwork catalogue', 'الشاشة الأولى من كتالوج الأعمال الخشبية'],
  'wasla-wood/phone-hero': ['The first screen on a phone', 'الشاشة الأولى على الهاتف'],
  'wasla-wood/kinds': ['The four categories: kitchens, doors, wardrobes and bedrooms', 'الأقسام الأربعة: مطابخ وأبواب وخزائن وغرف نوم'],
  'wasla-wood/piece': ['A wood kitchen with a black hood and its details', 'مطبخ خشب مع شفاط أسود وتفاصيله'],
  'wasla-wood/draw': ['Half a drawing and half the finished kitchen', 'نصف رسمة ونصف المطبخ بعد التنفيذ'],
  'bug-hunter/design-system': ['The Bug Hunter 3.0 design system in Figma', 'نظام تصميم Bug Hunter 3.0 في Figma'],
  'bug-hunter/v2-home': ['Bug Hunter 2.0: home, with neon gradients', 'Bug Hunter 2.0: الرئيسية بتدرّجات النيون'],
  'bug-hunter/v2-level': ['Bug Hunter 2.0: a level', 'Bug Hunter 2.0: مرحلة'],
  'bug-hunter/code-flutter': ['Flutter code for a Bug Hunter screen, open in VS Code', 'كود Flutter لإحدى شاشات Bug Hunter مفتوح في VS Code'],
  'marketing/poster-dark': ['The dark A4 poster, with a QR code to Google Play', 'ملصق A4 الداكن مع رمز QR إلى Google Play'],
  'marketing/poster-light': ['The light A4 poster, with a QR code to Google Play', 'ملصق A4 الفاتح مع رمز QR إلى Google Play'],
  'marketing/update-post': ['The post for update 3.1.1', 'منشور تحديث 3.1.1'],
  'marketing/story': ['The story for update 3.1.1', 'قصة تحديث 3.1.1'],
  'ieee/triptych': ['The three posts joined into one wide picture, the ring running across them', 'المنشورات الثلاثة متصلة في صورة عريضة واحدة والحلقة تمتد عبرها'],
  'ieee/grid': ['The posts on the Instagram profile grid', 'المنشورات في شبكة حساب إنستغرام'],
  'video:i-plus-plus': ['The i++ quiz reel: the question', 'فيديو اختبار ⁦i++⁩: السؤال'],
  'video:i-plus-plus-b': ['The i++ quiz reel: the code', 'فيديو اختبار ⁦i++⁩: الكود'],
  'video:cpp-cheat-sheet': ['The C++ cheat sheet reel: its opening', 'فيديو ملخّص ⁦C++⁩: البداية'],
  'video:cpp-cheat-sheet-b': ['The C++ cheat sheet reel: the right division', 'فيديو ملخّص ⁦C++⁩: القسمة الصحيحة'],
  'video:cpp-in-a-minute': ['C++ in a minute: its opening', '⁦C++⁩ في دقيقة: البداية'],
  'video:cpp-in-a-minute-b': ['C++ in a minute: printing and reading', '⁦C++⁩ في دقيقة: طباعة وقراءة'],
  'video:python-in-a-minute': ['Python in a minute: its opening', 'Python في دقيقة: البداية'],
  'workplace/home': ['The Virtual Workplace home page: “Don’t just learn about the job. Do the job.”', 'الصفحة الرئيسية لـ Virtual Workplace: «لا تتعلم عن الوظيفة فقط، بل مارسها»'],
  'workplace/lab-en': ['The Help Desk lab: the back of the PC and the chat with the finance officer', 'مختبر الدعم الفني: الجهة الخلفية للحاسوب والمحادثة مع موظفة المالية'],
  'workplace/analyst': ['The business analyst lab: writing the October results summary', 'مختبر محلل الأعمال: كتابة ملخص نتائج تشرين الأول'],
  'workplace/teacher': ['The teacher’s dashboard: 11 students and the class average', 'لوحة المعلم: 11 طالباً ومعدل الصف'],
  'wasla/logo-dark': ['The Wasla logo on ink', 'شعار وَصلة على الحبر'],
  'wasla/logo-light': ['The Wasla logo on paper', 'شعار وَصلة على الورق'],
  'wasla/reel-1': ['The Wasla reel: got an idea for an app or a website?', 'فيديو وَصلة: عندك فكرة تطبيق أو موقع؟'],
  'wasla/reel-2': ['The Wasla reel: everything in one place', 'فيديو وَصلة: كل شي بمكان واحد'],
  'wasla/reel-3': ['The Wasla reel: the last project, a whole game', 'فيديو وَصلة: آخر مشروع، لعبة كاملة'],
  'masar/onboarding': ['Masar’s first questions', 'أسئلة مسار الأولى'],
  'masar/diagnostic': ['The diagnostic test with instant feedback', 'الاختبار التشخيصي مع تقييم فوري'],
  'masar/map': ['The concept map with readiness per topic', 'خريطة المفاهيم مع الجاهزية لكل موضوع'],
  'masar/profile-dark': ['The profile, dark', 'الملف الشخصي، داكن'],
  'travel-jo/board': ['The whole Travel JO board in Figma', 'لوحة Travel JO كاملة في Figma'],
};
