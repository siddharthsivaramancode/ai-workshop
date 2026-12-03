// All visible copy for the site lives here. Edit text in this file; components only lay it out.
// Facts must match curriculum/ in the repo. Tool age rules must be rechecked before changing `checked`.

export type Link = { label: string; href: string };

export const checked = 'November 30, 2026';
export const checkedISO = '2026-11-30';
export const email = 'ultimateblooko@gmail.com';
export const repo = 'https://github.com/siddharthsivaramancode/ai-workshop';
// Opens Gmail's compose window in a new tab, addressed to us. (A plain mailto link does nothing without a mail app.)
export const gmail = 'https://mail.google.com/mail/?view=cm&fs=1&to=ultimateblooko%40gmail.com&su=Question%20about%20Coworkshop';
export const reach = {
  title: 'Reach out',
  line: 'Questions about the workshop? Write to us. No question is too small.',
  button: 'Write to us in Gmail',
  note: 'Opens Gmail in a new tab. No Gmail? Copy our address:',
};

export const meta = {
  name: 'Coworkshop',
  motto: 'Build it. Ship it. Question it.',
  fullTitle: 'Coworkshop: Build It. Ship It. Question It. A Teen AI Ethics Workshop',
  status: 'Proposed to the Burch Library. Pending approval.',
  dates: 'March through August 2027',
  datesNote: 'Proposed, pending library approval',
  time: '2:00–3:30 PM',
  length: 'Sessions run about 70 minutes. Demo day runs about 75.',
  place: 'Lucius E. and Elsie C. Burch, Jr. Library',
  address: '501 Poplar View Parkway, Collierville, TN 38017',
};

export const pages = [
  { path: '/', nav: 'Home', title: 'Home', blurb: 'What the workshop is, on one screen.', points: ['Three pillars', 'Five safety promises', 'Quick facts'] },
  { path: '/program', nav: 'Program', title: 'The Program', blurb: 'Six sessions, one a month.', points: ['Six sessions', 'The 4 habits', 'What “shipped” means'] },
  { path: '/safety', nav: 'Safety & Ethics', title: 'Safety & Ethics', blurb: 'Age rules, supervision, privacy and honesty, with sources.', points: ['Tool age rules', 'Adult supervision', 'Privacy rules'] },
  { path: '/families', nav: 'Families', title: 'For Families', blurb: 'What to expect if your teen joins.', points: ['Permission forms', 'Devices and accounts', 'Family questions'] },
  { path: '/library', nav: 'Library', title: 'For the Library', blurb: 'Logistics, what we need, and what we are asking.', points: ['Spec sheet', 'Co-sponsorship request', 'Contact'] },
  { path: '/about', nav: 'About', title: 'About Us', blurb: 'The two students running it, and what we believe.', points: ['Siddharth and Sai', 'Why we started', 'What we believe about AI'] },
  { path: '/faq', nav: 'FAQ', title: 'FAQ', blurb: 'Search every question.', points: ['Cost and dates', 'Safety', 'Accounts and devices'] },
] as const;

export const pageMeta: Record<string, { title: string; description: string }> = {
  '/': { title: 'Coworkshop: Build It. Ship It. Question It.', description: 'A free, six-session AI workshop for teens 13–18, led by teens and proposed to the Burch Library in Collierville, TN. Ethics first.' },
  '/program': { title: 'The Program | Coworkshop', description: 'Six sessions: how AI works, where it fails, and building one small website. Every session has an AI Checkpoint on ethics.' },
  '/safety': { title: 'Safety & Ethics | Coworkshop', description: 'Tool age rules with sources, adult supervision, what teens may build, privacy rules, and what happens if something goes wrong.' },
  '/families': { title: 'For Families | Coworkshop', description: 'What parents can expect: permission forms, devices, the accounts teens create, and answers to family questions.' },
  '/library': { title: 'For the Library | Coworkshop', description: 'Spec sheet for Burch Library staff: logistics, what we need, our co-sponsorship request and contact.' },
  '/about': { title: 'About Us | Coworkshop', description: 'Siddharth and Sai, two high-school students running a peer-led AI workshop, and what they believe about AI.' },
  '/faq': { title: 'FAQ | Coworkshop', description: 'Searchable answers about cost, dates, age rules, supervision, privacy, devices and more.' },
  '/accessibility': { title: 'Accessibility | Coworkshop', description: 'How this website supports keyboard, screen reader, low-vision and reduced-motion visitors.' },
};

export const hero = {
  lines: ['Build it.', 'Ship it.', 'Question it.'],
  quote: ['Before we build with it, we', 'question', 'it.'],
  sub: 'A free, six-session AI workshop for teens, led by teens. Ethics first.',
  facts: ['Free', 'Ages 13–18', '6 sessions', 'Spring–summer 2027 (proposed)', 'Burch Library'],
  badge: 'Ethics first ✦ Scroll ✦ Ethics first ✦ Scroll ✦ ',
  badgeLabel: 'Scroll to the three pillars',
  art: 'A marble bust and a dark robot figure face each other across a black gallery, with chrome shapes drifting between them.',
  between: ['The machine is fast.', 'Judgment is ours.'],
  every: ['Every teen leaves with one thing the AI got', 'wrong', '.'],
};

export const pillars = [
  {
    key: 'ethics', name: 'Ethics', order: 'First',
    line: 'Bias, made-up answers, deepfakes, privacy, ownership, honesty and energy use.',
    detail: ['Every session has an AI Checkpoint that takes one of these further.', 'Teens find a real example of AI being wrong and say how they caught it.', 'The rules for privacy and honesty apply from the first day.'],
    link: { label: 'Read our safety approach', href: '/safety#position' },
  },
  {
    key: 'knowledge', name: 'Knowledge', order: 'Second',
    line: 'How AI works, and testing where it fails.',
    detail: ['Session 1 walks through how a language model writes: tokens, embeddings, attention, scores, pick.', 'Teens learn how a model, a chatbot and an agent differ.', 'They test AI output instead of trusting it.'],
    link: { label: 'See the six sessions', href: '/program#session-1' },
  },
  {
    key: 'building', name: 'Building', order: 'Third',
    line: 'One small website, taken from idea to published product with AI help.',
    detail: ['Static websites only: no logins, no databases, no personal data.', 'Teens explain their code before it goes into the project.', 'Each README says what the AI did and what the teen did.'],
    link: { label: 'See what teens may build', href: '/safety#projects' },
  },
];

export const outcomes = [
  'A live website at a public URL that they built with AI help and can explain line by line.',
  'One specific example of the AI being wrong, and how they caught it.',
  'A real understanding of how AI works (tokens, embeddings, attention, training, context), how a language model differs from other AI and from chatbots and agents, and where AI can be unfair or harmful.',
];

export const promises = [
  { icon: 'age', text: 'Ages 13+ with parent permission', note: '', href: '/safety#age-rules' },
  { icon: 'adult', text: 'An adult at every session', note: 'Sponsor not yet confirmed', href: '/safety#supervision' },
  { icon: 'lock', text: 'Teens never use 18+ AI tools', note: '', href: '/safety#age-rules' },
  { icon: 'window', text: 'Websites only: no logins, no personal data', note: '', href: '/safety#projects' },
  { icon: 'lens', text: 'We teach where AI goes wrong', note: '', href: '/safety#position' },
] as const;

export const nextSteps: Link[] = [
  { label: 'See the program', href: '/program' },
  { label: 'Read our safety approach', href: '/safety' },
  { label: 'For the library', href: '/library' },
];

export const checkpoints = [
  { n: 1, title: 'How AI works + ethics overview', what: 'Bias, fact-checking a confident AI, deepfakes, privacy, ownership and energy.' },
  { n: 2, title: 'Privacy', what: 'Pairs sort cards into safe, depends and not safe, then see where chats go.' },
  { n: 3, title: 'Bug bounty', what: 'Finding planted bugs in code the “AI says works.”' },
  { n: 4, title: 'Bias', what: 'Tallying the pronouns AI picks for different jobs.' },
  { n: 5, title: 'Who owns AI work?', what: 'An agree-or-disagree walk, then what is and is not settled.' },
  { n: 6, title: 'Demo day', what: 'Every teen shows “one thing the AI got wrong.”' },
];

export const sessions = [
  {
    n: 1, name: 'Kickoff', goal: 'How AI works, where it goes wrong, and how to build with it.',
    lesson: 'What AI is. How large language models work: tokens → embeddings → attention → scores → pick. Model vs. chatbot vs. agent.',
    checkpoint: 'How AI works + ethics overview: bias, fact-checking a confident AI, deepfakes, privacy, ownership and energy.',
    lab: 'How the web works. Everyone goes live with a starter page.',
    able: 'Say what happens when someone opens their link.',
  },
  {
    n: 2, name: 'Idea and scope', goal: 'Big idea, small start.',
    lesson: 'Write a one-sentence pitch, pick 3 features and build the first one.',
    checkpoint: 'Privacy: where your words go, and what never belongs in a prompt or on your site.',
    lab: 'HTML + CSS: structure first, then style.',
    able: 'Add a link and an image by hand, and restyle the page. Images are never photos of people.',
  },
  {
    n: 3, name: 'Build', goal: 'Make it work, then prove it.',
    lesson: 'Get the core feature working. Change AI-written code by hand before asking for more.',
    checkpoint: 'Bug bounty: find the planted bugs in AI-written code. Code can look right and still be wrong.',
    lab: 'JavaScript: find something, wait for an event, change the page.',
    able: 'Make a button change the page, by hand.',
  },
  {
    n: 4, name: 'Build and debug', goal: 'Break it, fix it, question it.',
    lesson: 'Read the error, guess the cause, then ask the AI.',
    checkpoint: 'Bias: see it in AI output and trace where it comes from. The image demo uses a leader’s hand only, never a teen’s hand or face.',
    lab: 'The browser console and Git history.',
    able: 'Trace a bug, and undo a bad change.',
  },
  {
    n: 5, name: 'Polish and test', goal: 'Hand it over, watch closely.',
    lesson: 'Silent peer testing, a phone check, and a README with AI credits.',
    checkpoint: 'Who owns it? Teens take a side on ownership, artists, homework honesty and energy. Not legal advice.',
    lab: 'Phones and accessibility.',
    able: 'Run an accessibility check and fix one issue.',
  },
  {
    n: 6, name: 'Demo day', goal: 'Show it to families and library staff.',
    lesson: 'Each teen gives a demo of about 3 minutes to families and library staff.',
    checkpoint: 'Every demo includes one thing the AI got wrong.',
    lab: 'A take-home “keep building” sheet.',
    able: 'Pick the next thing to learn, with a free resource for it.',
  },
];

export const rhythm = [
  ['5 min', 'Check-in'],
  ['12–15 min', 'AI Checkpoint'],
  ['5–10 min', 'Skill lesson'],
  ['20–25 min', 'Paired building'],
  ['10 min', 'Build Lab: one new piece of web tech'],
  ['7–8 min', 'Save, check on a phone, journal'],
];

export const habits = [
  { name: 'Explain-back', text: 'No AI code goes in until you can explain it out loud.' },
  { name: 'Tutor mode', text: 'Ask for hints first, full code second.' },
  { name: 'Pair up', text: 'Partners review each other’s work. Leaders never take over a teen’s keyboard.' },
  { name: 'Prompt journal', text: 'Each session, write what you asked, what came back and what broke.' },
];

export const shipped = [
  'A public URL that loads on a phone.',
  'At least one interactive feature that works.',
  'A README saying what the AI did and what the teen did.',
];

export const program = {
  h1: 'Six sessions, one website, a lot of questions',
  intro: 'Session 1 teaches the ideas in depth. Every later session reuses them. Press 1–6 to switch sessions.',
  switcherLabel: 'Sessions',
  fields: { lesson: 'Main lesson', checkpoint: 'AI Checkpoint', lab: 'Build Lab', able: 'You’ll leave able to' },
  rhythmTitle: 'How sessions 2–5 run',
  rhythmNote: 'Session 1 is mostly teaching plus a guided build. Session 6 is demo day.',
  habitsTitle: 'The 4 habits',
  shippedTitle: 'What “shipped” means',
  leaveTitle: 'What teens leave with',
};

export type AgeRow = { tool: string; use: string; rule: string; sources: Link[] };

export const ageRows: AgeRow[] = [
  { tool: 'ChatGPT, including Study mode', use: 'Default AI helper. Study mode coaches with questions and hints.', rule: '13+. Under 18 needs a parent or guardian’s permission.', sources: [{ label: 'OpenAI Terms of Use', href: 'https://openai.com/policies/terms-of-use/' }, { label: 'Study mode FAQ', href: 'https://help.openai.com/en/articles/11780217-chatgpt-study-mode-faq' }] },
  { tool: 'Gemini, including Guided Learning', use: 'A teen-eligible alternative AI helper and learning mode.', rule: '13+ (or the age set by your country) with a personal or school Google Account. School accounts depend on the school’s settings.', sources: [{ label: 'Google: signing in to Gemini', href: 'https://support.google.com/gemini/answer/13278668' }] },
  { tool: 'CS50 Duck (cs50.ai)', use: 'A learning-mode tutor that guides instead of handing over answers.', rule: 'We found no age rule on CS50’s pages. Our curriculum notes it signs in with GitHub (13+).', sources: [{ label: 'CS50.ai documentation', href: 'https://cs50.readthedocs.io/cs50.ai/' }] },
  { tool: 'GitHub and GitHub Pages', use: 'Storing code and publishing each teen’s website.', rule: '13+.', sources: [{ label: 'GitHub Terms of Service', href: 'https://docs.github.com/en/site-policy/github-terms/github-terms-of-service' }] },
  { tool: 'OpenAI Codex', use: 'Optional stretch for advanced teens: it can edit a project on its own.', rule: 'Used with a ChatGPT account, so the same rule: 13+ with permission under 18.', sources: [{ label: 'OpenAI Terms of Use', href: 'https://openai.com/policies/terms-of-use/' }] },
  { tool: 'Claude and Claude Code', use: 'Teens do not use these. Only the adult sponsor demonstrates them on the projector.', rule: '18+. Teens never log in.', sources: [{ label: 'Anthropic Consumer Terms', href: 'https://www.anthropic.com/legal/consumer-terms' }, { label: 'Age assurance on Claude', href: 'https://support.claude.com/en/articles/15171100-age-assurance-on-claude' }] },
  { tool: 'Lovable', use: 'Not a workshop tool. Demonstrated by leaders only, if at all, and only by someone who meets the tool’s age rule.', rule: 'Terms say 18+ or the age of majority, and mention parent permission for anyone under 18. Teens do not sign up.', sources: [{ label: 'Lovable Terms', href: 'https://lovable.dev/terms' }] },
  { tool: 'Replit', use: 'Not a workshop tool. Demonstrated by leaders only, if at all, and only by someone who meets the tool’s age rule.', rule: '13+, with parent or guardian permission under 18. Teens do not sign up for the workshop.', sources: [{ label: 'Replit Terms of Service', href: 'https://replit.com/terms-of-service' }] },
];

export const safety = {
  h1: 'Ethics is the first pillar, not a footnote',
  intro: 'What we teach, which tools teens may use, who is in the room, and what happens when something goes wrong. Each tool rule links to its source.',
  tabsLabel: 'Safety topics',
  sections: [
    { id: 'position', tab: 'Our position', title: 'Our position' },
    { id: 'age-rules', tab: 'Age rules', title: 'Age rules for each tool' },
    { id: 'supervision', tab: 'Supervision', title: 'Adult supervision' },
    { id: 'projects', tab: 'What teens build', title: 'What teens build' },
    { id: 'privacy', tab: 'Privacy', title: 'Protecting teens’ privacy' },
    { id: 'honesty', tab: 'Honesty', title: 'Honesty and learning' },
    { id: 'if-something-goes-wrong', tab: 'If something goes wrong', title: 'If something goes wrong' },
    { id: 'what-we-are-not', tab: 'What we’re not', title: 'What we are not' },
  ],
  position: {
    lead: 'We teach AI critically: how it works, where it fails, and when not to trust it.',
    text: 'Ethics comes before knowledge and building. Every session has an AI Checkpoint that goes deeper on one ethics or reliability topic, hands-on.',
    rowTitle: 'The six AI Checkpoints',
  },
  ages: {
    lead: 'Teens only use tools whose terms allow their age, and only with a signed parent permission form.',
    head: ['Tool', 'What teens use it for', 'Age rule', 'Source', 'Last checked'],
    note: 'These rules can change. We recheck them before each session.',
  },
  supervision: {
    lead: 'An adult sponsor will be at every session, following the library’s requirements.',
    status: 'The sponsor is not confirmed yet. We are working with the library on it.',
    points: [
      ['Runs the 18+ tools', 'Only the sponsor operates Claude or Claude Code, on the projector. Teens watch and suggest.'],
      ['Is the first call', 'Teens and leaders bring harmful AI output or broken rules to the sponsor right away.'],
      ['Follows library rules', 'We will follow whatever the library requires for adults supervising a youth program.'],
    ],
  },
  projects: {
    lead: 'Simple static websites only. No logins, no databases, no API keys, and no collecting anyone’s information.',
    menuTitle: 'The reviewed project menu',
    menu: ['Portfolio or about-me page', 'Fan page', 'Quiz', 'Flashcards', 'Calculator or converter', 'Choose-your-own-adventure story'],
    stretchTitle: 'Stretch, for teens who are ready',
    stretch: ['Browser game', 'To-do or habit tracker saved only in the visitor’s own browser'],
    notTitle: 'Not allowed',
    not: ['Logins or accounts', 'Databases', 'API keys', 'Forms or anything that collects personal information', 'Photos of people'],
  },
  privacy: {
    lead: 'Small details add up. A first name, a city and a photo of a street can together point to one person.',
    points: [
      ['Parent permission', 'Required before a teen takes part. A photo release is a separate form.'],
      ['First names only', 'Teens never use their real name as a GitHub username, and keep their email address private on GitHub.'],
      ['Public means public', 'A teen’s website and its code are visible to anyone with the link, so we keep personal details off both.'],
      ['This website', 'No photos of teens, and no teen is ever named here. No cookies, analytics, trackers, forms or third-party embeds. Your browser remembers, for this visit only, that you have seen the intro and the keyboard tip; nothing is sent anywhere.'],
    ],
    neverTitle: 'Never put this in a prompt',
    never: ['Passwords', 'Home addresses', 'Phone numbers', 'School names', 'Photos of people', 'Other people’s private information'],
    thinkTitle: 'Think twice',
    think: ['Your first name', 'Your pet’s name', 'Your city'],
    sortNote: 'The Session 2 Checkpoint has teens sort details like these into safe, depends and not safe. Details that seem harmless alone can identify someone when combined.',
  },
  honesty: {
    lead: 'Using AI is fine here. Hiding it, or shipping code you do not understand, is not.',
    creditsTitle: 'The “AI credits” section',
    credits: 'Every teen’s README records which tools they used, what the AI did, what they did, and one thing the AI got wrong.',
  },
  wrong: {
    lead: 'If a teen sees harmful AI output, or someone breaks a rule:',
    steps: [
      ['Stop', 'Close or step away from the chat. Do not pass the content around.'],
      ['Tell the adult sponsor', 'Right away. A teen will never be in trouble for reporting.'],
      ['Tell the family', 'The sponsor and leaders let the teen’s family know what happened.'],
      ['Follow library policy', 'We follow the library’s incident and conduct rules.'],
    ],
    contact: 'Families and library staff can also email us at',
  },
  not: {
    lead: 'So nobody is surprised:',
    points: [
      ['Not certified teachers', 'We are high-school students running a peer-led program.'],
      ['No school credit or grades', 'Nothing here counts toward school. Demo scores kept for program data are never shared as grades.'],
      ['Not affiliated with any AI company', 'No company named on this site sponsors or endorses the workshop.'],
      ['Not a promise that AI is right', 'AI output can be wrong. Catching it is a skill we teach.'],
    ],
  },
};

export const families = {
  h1: 'If your teen wants to join',
  intro: 'Free, for ages 13–18, beginners welcome. Registration is not open: the program is still proposed.',
  tabsLabel: 'Family topics',
  tabs: [
    { id: 'expect', label: 'What to expect' },
    { id: 'forms', label: 'Forms and devices' },
    { id: 'accounts', label: 'Accounts' },
    { id: 'family-faq', label: 'Questions' },
  ],
  expectTitle: 'What to expect',
  expect: [
    ['Six sessions', `${meta.dates}, ${meta.time}, once a month. Proposed, pending library approval.`],
    ['A small group', '10 to 15 teens, working side by side in pairs, each on their own website.'],
    ['Demo day', 'Families are invited to the last session, where each teen shows their site.'],
    ['Homework', 'Short: finish a feature or write a journal entry. In session 1, teens finish their first page at home.'],
  ],
  formsTitle: 'Permission forms',
  forms: [
    ['Parent permission', 'Required. It names the tools your teen will use: GitHub, GitHub Pages and ChatGPT.'],
    ['Photo release', 'A separate form. Photos are only taken of teens whose families signed it.'],
  ],
  formsNote: 'The forms are not ready yet. We are asking the library to help hold them.',
  devicesTitle: 'Devices',
  devices: ['Bring a charged personal laptop if you can.', 'School-managed Chromebooks often block the tools we need.', 'We are asking the library about loaner laptops. They are not confirmed.', 'Nothing gets installed. Everything runs in the web browser.'],
  accountsTitle: 'Accounts your teen creates, before session 1',
  accounts: [
    ['GitHub (13+)', 'Pick a username that is not their real name, because it becomes part of their public web address. Turn on “Keep my email addresses private.”'],
    ['ChatGPT (13+, your permission under 18)', 'The default AI helper. A Gemini teen account can be used for learning instead if that suits your family.'],
  ],
  faqTitle: 'Family questions',
};

export const library = {
  h1: 'Spec sheet for Burch Library staff',
  intro: 'A free, peer-led program we are proposing for spring and summer 2027. No fee requested.',
  specTitle: 'The program',
  spec: [
    ['Title', meta.fullTitle],
    ['Status', meta.status],
    ['Cost to teens', 'Free'],
    ['Fee requested', 'None'],
    ['Who', 'Teens 13–18 (middle and high school). Beginners welcome.'],
    ['Group size', 'Minimum 10, maximum 15'],
    ['When (proposed)', `${meta.dates}, ${meta.time}, once a month. Pending library approval.`],
    ['Length', `6 monthly sessions. ${meta.length}`],
    ['Where', `Burch Library, ${meta.address}`],
    ['Leaders', 'Siddharth and Sai, high-school students'],
    ['Adult sponsor', 'Not chosen yet. We ask for the library’s guidance.'],
  ],
  needTitle: 'What we need from the library',
  need: [
    'A meeting room with tables, power and a projector.',
    'Wi-Fi that allows GitHub, ChatGPT and browser developer tools.',
    'Loaner laptops if available. School-managed Chromebooks often block the tools.',
    'Help with the program listing and registration.',
    'Help holding parent permission and photo-release forms.',
    'Guidance on the adult-sponsor requirement.',
  ],
  askTitle: 'Our request: co-sponsorship',
  ask: 'We have no budget for room fees, so we ask the library to consider co-sponsoring the program.',
  proposal: { ready: 'Download the proposal (PDF)', soon: 'Proposal PDF: coming soon' },
  contactTitle: 'Contact',
  contact: 'Email only:',
  print: 'Print this page',
};

export const about = {
  h1: 'Two students who think teens should question AI, not just use it',
  leaders: [
    {
      name: 'Siddharth', role: 'Co-founder. Frontend designer.',
      detail: [
        'Builds websites and interface tools, and shares them on GitHub.',
        'Designs how the workshop looks and feels, from the slides to this website.',
        'Cares most about pages that work for everyone: on a phone, with a keyboard, and for readers with low vision.',
      ],
    },
    {
      name: 'Sai', role: 'Co-founder. Tool builder, conducting research in AI geolocation.',
      detail: [
        'Builds tools, and shares them on GitHub.',
        'AI geolocation asks how AI can work out where a photo was taken, so Sai knows first-hand how much a picture can give away.',
      ],
    },
  ],
  whyTitle: 'Why we started this',
  why: [
    'We want students to use AI better, starting with teens here in Collierville at the Burch Library.',
    'Success for the first run means two things: every teen ships something real they can show people, and every teen understands AI critically, including how it works, where it fails, and when not to trust it.',
  ],
  backgroundTitle: 'The background',
  backgroundLead: 'AI can help beginners write code. The risk is shipping code they do not understand, so our habits are built around that risk.',
  background: [
    { title: 'AI help can raise what beginners finish', text: 'In an experiment with 69 learners aged 10–17, those with an AI code generator completed more Python tasks and scored higher, and did no worse at changing code by hand during the study.', source: 'Kazemitabaar and others, 2023', href: 'https://arxiv.org/abs/2302.07427' },
    { title: 'Not everyone benefits the same way', text: 'A small study of 21 university beginners saw some students move ahead with AI while others kept struggling, sometimes with new kinds of confusion.', source: 'Prather and others, 2024', href: 'https://arxiv.org/html/2405.17739v1' },
    { title: 'A short lesson can change behavior', text: 'In a French study of 116 students in grades 8–9, those who first took a two-hour AI literacy workshop did modestly better on science problems two days later and followed up more when an AI answer fell short. Only short-term effects were measured.', source: 'Clerc and others, 2026', href: 'https://arxiv.org/html/2604.01955' },
  ],
  backgroundLimits: 'These are limited studies. None tested a teen-led library program, and we do not claim they prove ours will work.',
  backgroundLink: 'See the habits this led to',
  believeTitle: 'What we believe about AI',
  beliefs: [
    ['It can be wrong while sounding sure', 'So checking is part of the work, not an extra.'],
    ['You should understand what you ship', 'If you cannot explain a line, it is not ready to go in.'],
    ['Say what the AI did', 'Honest credit matters more than looking impressive.'],
    ['Privacy comes before convenience', 'Nothing about a person is worth pasting into a chat to get a better answer.'],
    ['Age rules are real rules', 'If a tool is for adults, teens do not use it.'],
  ],
  open: 'The whole curriculum is public, so anyone can read exactly what we plan to teach.',
  openLink: 'Read it on GitHub',
};

export const faqPage = { h1: 'Questions, answered', intro: 'Search, then follow the link for the full detail.', search: 'Search questions', empty: 'No answer matches that. Try another word, or email us at', more: 'Full detail' };

export type Faq = { q: string; a: string; href: string; family?: boolean };

export const faqs: Faq[] = [
  { q: 'How much does it cost?', a: 'Nothing. The workshop is free and we request no fee.', href: '/library', family: true },
  { q: 'When and where is it?', a: `Proposed: ${meta.dates}, ${meta.time}, once a month, at the Burch Library, ${meta.address}. Pending library approval.`, href: '/library' },
  { q: 'Is it approved?', a: 'No. It is proposed to the Burch Library and pending approval. Dates and details may change.', href: '/library' },
  { q: 'Who can join?', a: 'Teens 13–18, middle and high school. Beginners are welcome. We need at least 10 and take at most 15.', href: '/families', family: true },
  { q: 'Is there an adult in the room?', a: 'An adult sponsor will be at every session, following library requirements. The sponsor is not confirmed yet; we are working with the library on it.', href: '/safety#supervision', family: true },
  { q: 'Which AI tools will my teen use?', a: 'ChatGPT (13+, parent permission under 18) or a Gemini teen account, in learning modes where possible, plus GitHub and GitHub Pages (13+).', href: '/safety#age-rules', family: true },
  { q: 'Do teens use Claude?', a: 'No. Claude and Claude Code are 18+. Teens never log in; only the adult sponsor demonstrates them on the projector.', href: '/safety#age-rules', family: true },
  { q: 'What if the AI shows something harmful?', a: 'The teen stops, tells the adult sponsor, and the family is told. Teens are never in trouble for reporting.', href: '/safety#if-something-goes-wrong', family: true },
  { q: 'What personal information is shared?', a: 'Teens use first names only, never use a real name as a GitHub username, and learn a list of things never to put in a prompt.', href: '/safety#privacy', family: true },
  { q: 'Will my teen be photographed?', a: 'Only with a signed photo release, which is separate from the permission form. This website shows no photos of teens.', href: '/safety#privacy', family: true },
  { q: 'Is their website public?', a: 'Yes. The website and its code are visible to anyone with the link. That is why projects collect nothing and carry no personal details.', href: '/safety#privacy', family: true },
  { q: 'Does my teen need a laptop?', a: 'A personal laptop is best. School-managed Chromebooks often block the tools. We are asking the library about loaners.', href: '/families', family: true },
  { q: 'Does my teen need coding experience?', a: 'No. Beginners are welcome, and most of the group is expected to be new to it.', href: '/program' },
  { q: 'What will they build?', a: 'One small static website: a portfolio, fan page, quiz, flashcards, calculator or story, with a game or tracker as a stretch.', href: '/safety#projects' },
  { q: 'Isn’t this just letting AI do the work?', a: 'No AI code goes in until the teen can explain it out loud, and every README says what the AI did and what the teen did.', href: '/safety#honesty' },
  { q: 'Is there school credit?', a: 'No credit and no grades. We are not certified teachers.', href: '/safety#what-we-are-not' },
  { q: 'Are you connected to an AI company?', a: 'No. Coworkshop is independent and student-led, with no affiliation or endorsement.', href: '/safety#what-we-are-not' },
  { q: 'What does this website collect?', a: 'Nothing. No cookies, analytics, trackers or forms.', href: '/safety#privacy' },
];

export const footer = {
  disclaimers: [
    'Coworkshop is an independent, student-led program, not affiliated with or endorsed by OpenAI, Google, GitHub, Anthropic, or any company named on this site. Trademarks belong to their owners.',
    'The program is proposed to the Burch Library and pending approval. Dates and details may change.',
    `Tool age rules were checked on ${checked} and can change. We recheck them before each session.`,
    'AI tools can produce wrong or biased output. Teaching teens to catch it is part of the course.',
    'This site uses no cookies, analytics, or trackers, and collects no information.',
  ],
  promiseTitle: 'Our safety promise',
  credits: 'Marble bust: “marble_bust_01” from Poly Haven (CC0). 3D scenes (the robot figure, the little robot, the data pipeline, the AI chip and the Earth): from the Spline Community, shown here recoloured and cropped. The files do not name their creators. They play with Spline’s runtime and four open-licensed fonts (Roboto, Inter, Rubik, Manrope), all served from this site. Built with Astro, three.js and Lenis (MIT). Type: Bebas Neue, Instrument Serif, Inter and IBM Plex Mono (SIL Open Font License). AI tools helped write this site’s code and draft its text.',
  accessibility: 'Accessibility statement',
  contact: 'Contact',
  source: 'Source on GitHub',
};

export const accessibility = {
  h1: 'Accessibility statement',
  intro: 'We aim to meet WCAG 2.2 level AA. If something does not work for you, email us and we will fix it.',
  points: [
    ['Keyboard', 'Every control can be reached and used by keyboard, with a visible focus ring. Single-key shortcuts can be turned off in the menu.'],
    ['Motion', 'If your device asks for reduced motion, the intro, custom cursor, 3D movement and page transitions are switched off.'],
    ['Sound', 'The site is silent unless you turn sound on.'],
    ['Without scripts', 'All text stays readable with JavaScript turned off.'],
    ['Limits', 'The 3D scene is decoration with a text description. We have not yet tested with every screen reader.'],
  ],
};

export const ui = {
  skip: 'Skip to content',
  menu: 'Menu',
  close: 'Close',
  search: 'Search',
  searchPlaceholder: 'Search pages, sessions and questions',
  searchEmpty: 'Nothing matches. Try “age”, “sponsor” or “cost”.',
  soundOn: 'Turn ambient sound on',
  soundOff: 'Turn ambient sound off',
  shortcuts: 'Single-key shortcuts',
  shortcutsHelp: 'Arrow keys change page. Number keys switch sessions on the Program page.',
  tip: 'Tip: ← → change page, ⌘K searches.',
  prev: 'Previous',
  next: 'Next',
  notFound: 'That page is not here. Use the navigation above, or search.',
};

// One model per page: who is on which page, and what they say.
export const models = {
  bust: { alt: 'A marble bust, turned toward the cursor, standing for human judgment.' },
  nexbot: { alt: 'NEXBOT, a friendly dark robot with LED eyes and a dotted smile.', say: 'Hello, families! I help teens build. A human always checks my work.' },
  cute: { alt: 'A small robot with two round eyes that follows your cursor.', say: 'Still stuck? Ask us. No question is too small.', touch: 'Email us in Gmail' },
};

// The Spline scenes the owner supplied, each on its own page.
export const scenes = {
  'data-flow': {
    title: 'How an AI learns from data',
    alt: 'An interactive scene: a small white creature in rippling rings, with a button and a draggable handle.',
    caption: 'Drag it. Click it. Data goes in and patterns come out. In Session 1, teens see how a model learns from examples, and why that can go wrong.',
    hint: 'Interactive and optional: drag or click inside the frame.',
  },
  'earth-globe': {
    title: 'Where it starts',
    alt: 'A grey globe of the Earth, slowly turning.',
    caption: 'We start at Burch Library in Collierville. Other libraries may come later, if this goes well.',
    hint: '',
  },
  'earth-clouds': {
    title: 'Open the box',
    alt: 'A glowing grey AI chip on a circuit board.',
    caption: 'AI is hardware, data and human choices. We open it up and question each part.',
    hint: '',
  },
} as const;
