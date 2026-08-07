/* ============================================================================
   PROJECT DATA — image/video map + case-study content for the work grid & detail.
   Loaded as a classic script before router.js (shares the global scope).
   ============================================================================ */
const SIMGS = {
  smartons:         'assets/images/projects/smartons.png',
  aichat:           'assets/images/projects/aichat.png',
  'aichat-flow':    'assets/images/projects/aichat-flow.png',
  'aichat-gem':     'assets/images/projects/aichat-gem.png',
  'aichat-gemini':  'assets/images/projects/aichat-gemini.png',
  'aichat-chatflow':'assets/images/projects/aichat-chatflow.png',
  'aichat-screens': 'assets/images/projects/aichat-screens.png',
  ach:              'assets/images/projects/ach-hero.png',
  'ach-challenge':  'assets/images/projects/ach-challenge.png',
  'ach-structure':  'assets/images/projects/ach-structure.png',
  'ach-clarity':    'assets/images/projects/ach-clarity.png',
  'ach-states':     'assets/images/projects/ach-states.png',
  'ach-results':    'assets/images/projects/ach-results.png',
  loyalty:          'https://cdn.prod.website-files.com/69d55e03ef17456cdadfc3e2/69d7a9e0f4b40a7fe387a543_7f50745a-78e1-43ff-9538-856a9eb998b4.avif',
  premium:          'assets/images/projects/premium.avif',
  kb:               'assets/images/projects/kb-hero.png',
  'kb-problem':     'assets/images/projects/kb-problem.png',
  'kb-research':    'assets/images/projects/kb-research.png',
  'kb-filemanager': 'assets/images/projects/kb-filemanager.png',
  'kb-metadata':    'assets/images/projects/kb-metadata.png',
  'kb-scoping':     'assets/images/projects/kb-scoping.png',
  aisim:            'assets/images/projects/aisim-hero.png',
  'aisim-submodule':'assets/images/projects/aisim-submodule.png',
  'aisim-impact':   'assets/images/projects/aisim-impact.png',
  'smartons-before':'assets/images/projects/smartons-before.png',
  'smartons-now':   'assets/images/projects/smartons-now.svg',
  'smartons-4':     'assets/images/projects/smartons-4.png',
  'loyalty-before':    'assets/images/projects/loyalty-before.png',
  'loyalty-testing':   'assets/images/projects/loyalty-testing.png',
  'loyalty-research-1':'assets/images/projects/loyalty-research-1.png',
  'loyalty-research-2':'assets/images/projects/loyalty-research-2.png',
  'redesign-3':         'assets/images/projects/redesign-3.png',
  'redesign-4':         'assets/images/projects/redesign-4.png',
  'redesign-5':         'assets/images/projects/redesign-5.png',
  'loyalty-badges':       'assets/images/projects/loyalty-badges.png',
  'loyalty-cashback-flow':'assets/images/projects/loyalty-cashback-flow.png',
  'loyalty-journey':      'assets/images/projects/loyalty-journey.png',
  'loyalty-tour':         'assets/images/projects/loyalty-tour.png',
  'loyalty-testing-results':'assets/images/projects/loyalty-testing-results.png',
  'premium-personas':  'assets/images/projects/premium-personas.png',
  'premium-flow':      'assets/images/projects/premium-flow.avif',
  'premium-delivery':  'assets/images/projects/premium-delivery.png'
};

const SVIDS = {
  smartons:               'assets/videos/smartons-cover.mp4',
  aichat:                 'assets/videos/aichat-cover.mp4',
  'aichat-hero':          'assets/videos/aichat-cover.mp4#t=11',
  'smartons-types':       'https://res.cloudinary.com/dcvlpk7d2/video/upload/v1781626354/smartons-types_uhttmi.mov',
  loyalty:                'assets/videos/loyalty-hero.mov',
  premium:                'https://res.cloudinary.com/dcvlpk7d2/video/upload/v1781626352/premium-plans-cover_ksfgq9.mp4',
  'loyalty-roulette':     'assets/videos/loyalty-roulette.mp4',
  'redesign-1':           'https://res.cloudinary.com/dcvlpk7d2/video/upload/v1781626338/redesign-1_xy2pjd.mov',
  'aisim-problem':        'https://res.cloudinary.com/dcvlpk7d2/video/upload/v1781626359/aisim-problem_shwxfy.mov',
  'aisim-simulating':     'assets/videos/aisim-simulating.mov',
  'aisim-nondeterministic':'assets/videos/aisim-nondeterministic.mov',
  'aichat-icon':          'assets/videos/aichat-icon.mov',
  'aichat-entry':         'assets/videos/aichat-entry.mp4#t=11',
  pawsitters:             'https://res.cloudinary.com/dcvlpk7d2/video/upload/v1781626351/pawsitters-preview_erwfh5.mov',
  'loyalty-cover':        'https://res.cloudinary.com/dcvlpk7d2/video/upload/v1781626768/loyalty-cover-compressed_ypcc8f.mp4'
};

const SPDFS = {
  'puntos-de-actividad': 'assets/pdfs/puntos-de-actividad.pdf'
};
function getPdf(k){ return SPDFS[k] || null; }

const PROJECTS = {
  smartons:{
    eye:'Atomchat · 2024 · AI SaaS',
    title:'Smartons — AI agents',
    lead:'Designing an AI-powered experience that transformed complex conversational flows into intelligent, scalable agents.',
    context:'AtomChat helps businesses automate conversations across channels like WhatsApp through visual conversation flows. As customers grew, those flows became increasingly difficult to build, maintain, and scale, making automation slower instead of simpler.',
    problem:'Designing a chatbot meant anticipating every possible user response, creating dozens of branches, and maintaining increasingly complex decision trees. What started as simple automation quickly became difficult to understand, expensive to maintain, and frustrating for both creators and end users.',
    outcome:'I designed Smartons, AI agents capable of understanding user intent instead of relying on predefined branches. This reduced flow complexity, accelerated setup time, and created a more scalable way to design conversational experiences.',
    meta:[{l:'Role',v:'Lead Product Designer'},{l:'Timeline',v:'2024'},{l:'Status',v:'Shipped ✓'}],
    sections:[
      {img:'smartons-before',title:'Understanding the complexity',desc:'Before thinking about AI, I needed to understand why customers struggled with the existing Flow Builder. I mapped the experience, identified the points where complexity increased, and researched how conversational products were evolving from rule-based systems toward intent-based interactions. The goal wasn\'t to replace flows, but to simplify how people created them.',flip:false},
      {layout:'cols',title:'Designing the AI model',left:'<p>One of the biggest design challenges was making AI flexible without making it unpredictable. Instead of creating a completely open AI, we designed a dual-prompt model. The platform controlled the system behavior, while users customized each Smarton with its own purpose, tone, and knowledge. This gave businesses flexibility without compromising consistency or safety.</p>',right:'<h6>Integrating AI into the product</h6><p>The challenge wasn\'t only creating AI agents — it was integrating them naturally into an existing product. I designed how users would create, configure, and manage Smartons inside the Flow Builder while keeping the learning curve low and reusing familiar interaction patterns.</p>'},
      {layout:'full',crop:true,img:'smartons-4'},
      {layout:'cols',title:'Measuring the redesign',desc:'After launching Smartons, we measured whether the redesign successfully improved adoption and became part of builders\' daily workflows.',left:'<h6>Adoption &amp; retention</h6><div class="proj-stat"><span class="proj-stat-value">3.4×</span><p>higher long-term retention compared to Intentions.</p></div><div class="proj-stat"><span class="proj-stat-value">27% → 47%</span><p>AI feature adoption nearly doubled.</p></div>',right:'<h6>Builder productivity</h6><div class="proj-stat"><span class="proj-stat-value">+19%</span><p>more conversational flows created, indicating a more efficient creation experience with less friction.</p></div><h6>Conversation quality</h6><div class="proj-stat"><span class="proj-stat-value">+28%</span><p>improvement in the positive-to-negative conversation ratio, while sustaining a 5× increase in conversation volume.</p></div>'},
      {vid:'smartons-types',style:'vid',title:'A scalable Smarton ecosystem',desc:'To support different customer journeys without increasing complexity, I designed a modular system of Smartons. Each one shares the same interaction model while adapting its behavior, goals, and configuration to a specific business use case.',flip:true},
      {img:'smartons-now',sub:'A simpler way to build conversations.',title:'Final experience',desc:'The final experience allowed businesses to create AI-powered agents by defining their purpose, configuring their knowledge, and letting AI handle conversations naturally. Instead of building dozens of branches manually, users could focus on what the assistant should know and how it should behave.',flip:false},
      {layout:'text-only',title:'Looking back',desc:'I would invest more time measuring how builders create Smartons beyond adoption metrics. While the redesign successfully improved retention and productivity, I would like to better understand where builders still hesitate, which configurations create the most friction, and how AI could proactively assist them throughout the creation process. My next step would be evolving Smartons from a configurable component into a more collaborative AI design partner.'}
    ]
  },
  aichat:{
    eye:'n1co technologies · Product · AI',
    title:'n1co Assistant',
    // Subtitle → big description; description → context paragraph (matches the intro layout).
    lead:'Conversational experience with AI inside the fintech n1co mobile app for reducing crowded customer support channels.',
    context:'n1co is a Salvadoran fintech focused on making digital financial experiences more accessible, helping users manage their money without needing to visit a bank. As the product matured, users increasingly relied on customer support for simple questions about transactions, cashback, payment methods, and account information.',
    problem:'This exposed a problem I had already identified while working on another initiative: the transaction experience itself. At the same time, leadership wanted to explore how AI could become part of the product experience.',
    outcome:'I researched and designed the experience and interface for a conversational assistant agent and its identity, supported with AI, and trained the language model to prevent vulnerable scenarios.',
    meta:[{l:'Role',v:'Product Designer'},{l:'Timeline',v:'3 weeks'},{l:'Team',v:'Solo designer'}],
    heroVid:'aichat-hero',
    sections:[
      {layout:'process',
        desc:'<p class="proj-hmw--sm">How might we reduce support requests while creating an AI experience users could actually trust with their financial information?</p>',
        steps:[
          {n:'01',label:'Week 1',title:'Research, Design & Train the AI',desc:'I researched conversational AI patterns, defined the assistant experience, and designed the first user flows. To validate behaviors and tone of voice, I created and trained a Gemini Gem using n1co\'s business rules, brand guidelines, and sample transaction data before presenting the first concept to leadership.'},
          {n:'02',label:'Week 2',title:'Design System & MVP Scope',desc:'While engineering validated the technical feasibility, I transformed the initial concepts into reusable Design System components. Once the scope was reduced, I redesigned the experience into a realistic MVP while preserving the original vision.'},
          {n:'03',label:'Week 3',title:'Rescope, Assets & Handoff',desc:'I finalized the MVP, created the assistant\'s visual identity and motion assets, and collaborated with developers to optimize implementation. Finally, I proposed the AI entry point in the app and delivered the complete handoff for development.'}
        ]},
      {img:'aichat-chatflow',style:'contain',title:'Understanding the opportunity',flip:false,desc:'<p>I imagined an assistant capable of helping users:</p><ul><li>Schedule transfers</li><li>Program recurring payments</li><li>Recharge balances automatically</li><li>Answer questions about their finances</li><li>Execute actions directly from the conversation</li></ul><p>While designing those scenarios, I quickly realized the biggest challenge wasn\'t usability. It was permissions. Giving an AI access to financial actions without proper approval could easily become a security risk. That completely changed how I approached the experience.</p>'},
      {img:'aichat-gemini',title:'Designing for trust',flip:true,desc:'<p>To explore the experience, I built my own Gemini Gem to prototype conversations with realistic responses, focusing on information requests. I also designed multiple edge cases, including:</p><ul><li>Missing information from the user</li><li>Connection failures</li><li>Unsupported requests</li><li>Empty states</li><li>Sensitive financial questions</li><li>Questions about competitors</li><li>Out-of-context requests</li></ul>'},
      {layout:'cols',title:'From vision to MVP',left:'<p>Once leadership approved the concept, Engineering evaluated the technical feasibility. Meanwhile, I componentized the interface and documented everything in our Design System using design tokens and reusable components. When Engineering returned with their assessment, the scope had changed considerably.</p><p>The MVP could realistically support:</p><ul><li>Guided conversations</li><li>Personalized answers</li><li>Suggested questions</li><li>Financial summaries</li></ul>',right:'<p>Although it initially felt like a significant reduction, I quickly realized something. Even products like ChatGPT didn\'t launch with every capability they have today. The goal was to build something useful.</p>'},
      {img:'aichat-screens',style:'contain',title:'Redesigning the experience',flip:false,desc:'<p>I redesigned the assistant around guided interactions. Instead of allowing completely open conversations, users would begin with a welcome message followed by four suggested questions based on the information they were most likely to need.</p><p>Examples included:</p><ul><li>Weekly or monthly expenses</li><li>Spending categories</li><li>Cashback earned</li><li>Frequently asked questions</li></ul><p>The AI would still personalize every response using each user\'s financial information, while keeping conversations inside safe and predictable boundaries.</p>'},
      {vid:'aichat-icon',style:'vid',flip:true,title:'Designing beyond the conversation',desc:'<p>The assistant also needed a recognizable identity. I explored different visual directions, including icons, avatars, and animated concepts inspired by current AI products. One proposal included a breathing gradient animation created in After Effects and exported as JSON.</p><p>During implementation, developers explained that the animation was too heavy and could negatively affect performance. After discussing the constraints with the team, I simplified the animation by reducing layers and visual complexity.</p><p>Although it seemed like a small detail, this collaboration helped me better understand how motion design decisions can directly impact engineering performance.</p>'},
      {vid:'aichat',style:'vid',title:'Finding the right entry point',flip:true,desc:'<p>One final question remained: "Where should users actually find the assistant?" I explored three different approaches.</p><p>The first was a persistent floating button, but stakeholders felt it occupied too much screen space. The second introduced a dedicated AI tab in the navigation bar, although it required larger structural changes that didn\'t fit the current roadmap. The third proposal introduced a new Recent Features section on the Home screen.</p><p>Besides providing access to the assistant, this space could also be reused for future product launches, reducing the dependency on promotional banners. This became the final solution approved by Engineering and Product.</p>'},
      {layout:'text-only',title:'Looking back',desc:'I would invest more time validating the guided experience with users before expanding its capabilities. At the time, I focused heavily on designing the future vision and adapting it into a feasible MVP. Looking back, I would prioritize testing the guided conversations first, learning from real user behavior, and gradually introducing more advanced AI capabilities based on trust and adoption rather than ambition.'}
    ]
  },
  ach:{
    heroContain:true,
    eye:'Hapi app · 2024 · Fintech',
    title:'ACH deposits',
    lead:'What looked like a straightforward feature addition turned into a UX challenge about constraint, trust, and designing for a market that doesn\'t forgive ambiguity with money.',
    context:'Hapi wanted to let LATAM investors move money in and out more easily by adding ACH transfers. But infrastructure and provider limits meant it couldn\'t live inside the existing transfers module — forcing a separate, non-standard entry point in a product where trust with money is everything.',
    problem:'ACH couldn\'t be integrated into the existing transfers module — provider limitations required a separate entry point via a banner. The challenge: make a non-standard money-movement flow feel trustworthy and intentional.',
    outcome:'+38% adoption post-launch, 72% completion on initiated transfers, −25% money-movement support tickets, and +18% repeat transfers within 30 days. Clear intent, full fee breakdowns, and explicit USD codes turned a constraint into a clearer experience.',
    meta:[{l:'Role',v:'Product Designer'},{l:'Timeline',v:'2024'},{l:'Type',v:'End-to-end flow'}],
    sections:[
      {img:'ach-challenge',title:'A constraint that became the design challenge',desc:'ACH transfers couldn\'t be integrated into the existing transfers module — infrastructure and third-party provider limitations required a separate entry point. The UX implication was real: users expect all money movement in one place. Instead, ACH launched via a banner. The design challenge became making a non-standard entry point feel trustworthy and intentional in a financial context.',flip:false},
      {img:'ach-structure',title:'Structure by intent, adapted by country',desc:'The flow opens with a single decision: deposit or withdraw. This framing keeps users oriented before any complexity is introduced. From there, the UI adapts to the user\'s country — the number of available methods varies significantly across LATAM, so the interface had to work cleanly with one method or several, without breaking in either case.',flip:true},
      {img:'ach-clarity',title:'Clarity as a trust signal',desc:'In cross-border finance, ambiguity erodes trust fast. Every screen involving money showed a full fee breakdown and the exact final amount the user would receive. Currency codes (USD) replaced the "$" symbol throughout — ambiguous across Latin America where fiat, crypto, and financial assets coexist in the same product. A full review screen before execution ensured no surprises at the end.',flip:false},
      {img:'ach-states',title:'Transaction states & account management',desc:'Four clear states were defined: Initiated → In Validation → Additional Validation Required → Completed. The additional validation state handled compliance-triggered document requests without dropping users out of the flow. The feature also included a complete account management system — add, edit, and delete U.S. bank accounts, including multiple accounts at the same bank.',flip:true},
      {img:'ach-results',title:'Results',desc:'+38% adoption rate post-launch. 72% completion rate on initiated transfers. −25% reduction in support tickets related to money movement. +18% increase in repeat transfers within 30 days. The banner constraint that initially seemed like a UX problem ended up forcing clearer intent communication than a buried menu item ever would have.',flip:false}
    ]
  },
  loyalty:{
    eye:'n1co technologies · 2023 · Product Design',
    title:'Loyalty Program Redesign',
    lead:'Redesigning a loyalty economy to increase user engagement while reducing reward costs.',
    context:'n1co\'s Loyalty Program was designed to reward users for using the app through co1ns, a virtual currency that could be exchanged for products in the n1co Shop.<br><br>When I joined the company, the vision had already been defined as a gamified experience, but after working on the product and learning more about gamification principles, I realized the biggest opportunity wasn\'t improving the interface — it was redesigning the progression system itself.',
    problem:'The existing loyalty program struggled to motivate users and clearly communicate progression. Users were confused by leveling mechanics, feared spending their co1ns because they associated them with their level, and the program rewarded all users equally, making the reward model increasingly costly and unsustainable for the business.',
    outcome:'Redesigned the loyalty program into an XP-based progression system with tiered cashback, achievements, and clearer progression mechanics. The new experience improved users\' understanding and motivation while creating a more sustainable reward model aligned with engagement.',
    meta:[{l:'Role',v:'Product Designer'},{l:'Timeline',v:'6–8 weeks'},{l:'Team',v:'Product Manager · Backend Engineers · Marketing · Product Designer'}],
    heroType:'phone',
    sections:[
      {img:'loyalty-before',style:'phone',flip:false,desc:'<p class="proj-hmw--sm">How might we redesign the loyalty system to create stronger motivation for users while making the program more sustainable for the business?</p><p>This wasn\'t simply a visual redesign. It required rethinking how users progressed, how rewards were earned, and how the business invested in loyalty.</p>'},
      {layout:'cols',title:'Understanding the system',
        left:'<p>Before proposing any interface changes, I started by understanding how the existing system behaved. As I researched gamification frameworks, I realized the program mixed several concepts into a single currency:</p><ul><li>Progression</li><li>Rewards</li><li>Status</li><li>Motivation</li></ul>',
        right:'<p>Because everything depended on the same currency, users associated spending with losing progress, even though that wasn\'t actually how the system worked. The progression model also suffered from inflation. Most active users had already reached the highest levels, and user testing repeatedly revealed the same frustrations:</p><ul><li>Users weren\'t motivated to level up.</li><li>They didn\'t clearly understand how progression worked.</li><li>Fear of spending co1ns and lowering levels.</li><li>The relationship between levels, cashback and rewards wasn\'t intuitive.</li></ul>'},
      {layout:'text-only',wide:true,desc:'<div class="proj-callout"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg><p>At the same time, every reward redeemed through the loyalty shop represented a direct operational cost, while the cashback percentage stayed the same for every user regardless of engagement. The system rewarded everyone equally — but it wasn\'t encouraging long-term engagement or creating a sustainable reward economy. Instead of designing a better interface, I proposed redesigning the mechanics behind it.</p></div>'},
      {layout:'cols',title:'Redefining progression',
        left:'<p>My proposal separated progression from rewards. Instead of leveling up through accumulated co1ns, users would now earn Experience Points (XP) through their activity. This allowed each element of the system to serve a clear purpose.</p>',
        right:'<table class="proj-table"><thead><tr><th>Before</th><th>After</th></tr></thead><tbody><tr><td>co1ns determined progression</td><td>XP determined progression</td></tr><tr><td>Spending created uncertainty</td><td>Spending felt safe</td></tr><tr><td>Same cashback for everyone</td><td>Cashback based on engagement level</td></tr><tr><td>Unlimited progression</td><td>Evaluation periods maintained healthy competition</td></tr><tr><td>Rewards only</td><td>Rewards + achievements + recognition</td></tr></tbody></table>'},
      {img:'loyalty-badges',style:'contain',flip:false,desc:'<p class="proj-desc-h4">Beyond XP, I also introduced:</p><ul><li>Achievement badges</li><li>User recognition</li><li>Tier-based identities</li><li>Evaluation cycles</li><li>Dynamic cashback percentages based on engagement</li></ul><p>The goal wasn\'t simply to gamify the experience. It was to create a system that continuously motivated users while aligning better with business sustainability.</p>'},
      {img:'loyalty-cashback-flow',title:'Balancing user motivation and business goals',flip:true,desc:'<p>One of the biggest opportunities wasn\'t only improving engagement — it was redesigning how cashback worked. Previously every user received the same cashback percentage. My proposal connected cashback to engagement levels: instead of rewarding everyone equally, users unlocked better cashback as they progressed through the loyalty program.</p><p>This created:</p><ul><li>More motivation to stay active.</li><li>Clear incentives to level up.</li><li>Better control over cashback costs.</li><li>A more sustainable reward model.</li></ul>'},
      {layout:'cols',title:'Designing the new system',left:'<p>Once the mechanics were approved, I collaborated closely with Backend Engineers to define the logic behind the progression algorithm. Together we designed:</p><ul><li>XP calculations</li><li>Level-up rules</li><li>Level-down scenarios</li><li>Evaluation periods</li><li>Migration logic</li><li>User communication</li></ul>',right:'<p>While the system was being defined technically, I facilitated a User Journey Mapping workshop with the team to anticipate questions, assumptions and possible concerns before launch. Those sessions directly influenced several product decisions, including:</p><ul><li>An onboarding flow explaining the new mechanics</li><li>A dedicated FAQ section</li><li>Clear migration messaging</li><li>Updated hierarchy across the interface</li></ul>'},
      {layout:'full',crop:true,img:'loyalty-journey'},
      {img:'loyalty-tour',style:'contain',title:'Designing the experience',flip:true,desc:'<p>With the mechanics established, I redesigned the complete loyalty experience around the new mental model. The interface focused on making progression easier to understand while giving users constant visibility into:</p><ul><li>Their current rank</li><li>XP progress</li><li>Cashback benefits</li><li>Achievements</li><li>Rewards</li><li>Evaluation periods</li></ul><p>At the same time, I created the visual assets, animations and final Design System components before handing everything off to Engineering.</p>'},
      {layout:'cols',title:'Measuring the redesign',
        left:'<p>To validate the redesign, we conducted usability testing before and after. The results showed significant improvements in both comprehension and usability.</p><h4 class="proj-stat-group">Understanding the new system</h4><div class="proj-stat"><span class="proj-stat-value">90%</span><p>correctly understood cashback tiers.</p></div><div class="proj-stat"><span class="proj-stat-value">80%</span><p>understood how to level up.</p></div><div class="proj-stat"><span class="proj-stat-value">100%</span><p>located their current rank.</p></div><div class="proj-stat"><span class="proj-stat-value">0%</span><p>reported confusion about the new mechanics.</p></div>',
        right:'<h4 class="proj-stat-group">Efficiency</h4><div class="proj-stat"><span class="proj-stat-value">81%</span><p>improvement finding their rank.</p></div><div class="proj-stat"><span class="proj-stat-value">65%</span><p>improvement finding the rewards section.</p></div><h4 class="proj-stat-group">Emotional response</h4><div class="proj-stat"><span class="proj-stat-value">90%</span><p>expressed positive emotions.</p></div><div class="proj-stat"><span class="proj-stat-value">64%</span><p>reported that achievements increased their motivation.</p></div><p>Several participants compared the experience to Duolingo, highlighting that progression felt clearer and more engaging.</p>'},
      {img:'loyalty-testing-results',style:'contain',flip:true,title:'From redesign to behavioral system',desc:'<p>The most valuable outcome wasn\'t the new interface — it was helping users build the correct mental model. During testing:</p><ul><li>80% correctly reconstructed the progression system.</li><li>Users understood that activity drives progression.</li><li>Spending rewards no longer generated fear.</li><li>The mechanics became understandable without relying heavily on onboarding.</li></ul>'},
      {layout:'text-only',wide:true,title:'Looking back',desc:'<p>Before this project, I thought gamification was mostly about badges, levels and rewards. Working on this redesign completely changed that perspective. I learned that successful gamification is really about designing behavioral systems — the interface only communicates the rules; the real design challenge is creating mechanics that balance user motivation with business sustainability.</p><p>If I revisited this project today, I would validate the progression economy over a longer period after launch, measuring retention, engagement and reward redemption to continue refining the system based on real user behavior.</p>'}
    ]
  },
  premium:{
    eye:'n1co technologies · 2024 · Fintech',
    title:'Premium plans',
    lead:'Designing the upgrade path that converts free users into paying subscribers — built from scratch for two distinct audience segments.',
    context:'n1co needed an upgrade path to convert free users into paying subscribers — built from scratch for two very different audiences with different needs and price sensitivity.',
    problem:'How might we convert free users into paying subscribers across two distinct segments — Junior (18–27, first premium plan) and Plus (28–35, higher expectations) — each requiring a different conversation about value?',
    outcome:'A frictionless upgrade journey — feature discovery → plan comparison → payment → onboarding — grounded in focus-group research and competitor benchmarking, delivered to dev and marketing with post-launch conversion tracking per cohort.',
    meta:[{l:'Role',v:'UX Designer'},{l:'Timeline',v:'2024'},{l:'Team',v:'UX Lead · 2 POs'}],
    heroType:'phone',
    sections:[
      {img:'premium-personas',style:'phone',title:'Two distinct personas',desc:'Research revealed two buyer segments with different needs and price sensitivity. Junior: ages 18–27 — students, first-job holders, call center agents, and entrepreneurs looking for their first premium plan. Plus: ages 28–35 — salaried professionals with medium-high income and prior subscription experience who expect higher-value features and benefits.',flip:false},
      {layout:'text-only',title:'Research & discovery',desc:'Conducted focus groups across both age demographics in collaboration with the Product Team. Benchmarked competitor subscription models and pricing strategies to ensure the plans matched real user needs and affordability expectations. Persona definition came directly from these sessions — two distinct entry points requiring two different conversations about value.',flip:false},
      {img:'premium-flow',title:'The upgrade journey',desc:'Designed a frictionless upgrade path: feature discovery → plan comparison → payment → onboarding to premium features. The workflow served as the foundational guide through the entire acquisition system, enabling a seamless transition to high-fidelity UI delivered to the development and stakeholder teams.',flip:true},
      {img:'premium-delivery',style:'phone',title:'Design delivery & next steps',desc:'Designs and workflow documentation were delivered to the development team and presented to the marketing team. Post-launch focus shifted to performance analytics — tracking plan conversion rates across Junior and Plus cohorts to validate the segmented approach and inform the next iteration of the acquisition experience.',flip:false}
    ]
  },
  kb:{
    eye:'Atomchat · 2024 · AI Infrastructure',
    title:'Knowledge base module',
    lead:'A centralized file manager that lets multiple AI Agents (Smartons) share one source of truth — replacing fragmented, per-agent knowledge bases with a Drive-like library built for control, consistency, and easy maintenance.',
    context:'As Atomchat teams configured more Smartons, each AI agent managed its own knowledge base in isolation. The Knowledge Base module set out to give every agent one shared, Drive-like source of truth.',
    problem:'Each Smarton managed its own knowledge base, attaching files one by one — causing inconsistency between agents, no single source of truth, duplicated uploads, and fragmented updates where one document had to be edited inside every agent by hand.',
    outcome:'A centralized, Drive-like File Manager inside Settings: folders, uploads, rich metadata, and safe edit/replace/delete without breaking agent links. Scoped to a strong MVP to ship fast and validate before adding deeper agent-project relationships.',
    meta:[{l:'Role',v:'Product Designer'},{l:'Timeline',v:'2024'},{l:'Team',v:'1 PM · 1 PO · 2 Devs'}],
    sections:[
      {img:'kb-problem',title:'The problem',desc:'As teams configured more Smartons, each AI agent managed its own knowledge base in isolation, attaching files one by one — causing inconsistency between agents, no single source of truth, duplicated uploads, and fragmented updates where changing one document meant editing it inside every Smarton by hand.',flip:false},
      {img:'kb-research',title:'Research & competitive analysis',desc:'I studied how CRMs and AI-agent tools solved knowledge bases. Most embedded the KB inside each agent rather than as a reusable, central library. AtomChat users wanted folder organization — a mental model close to Google Drive or Dropbox — inside a robust, multi-module product that demanded careful navigation and consistency.',flip:true},
      {img:'kb-filemanager',title:'A Drive-like file manager',desc:'The solution: a File Manager submodule inside Settings housing the centralized Knowledge Base. A familiar drive-like interface with a clear empty state, folder creation, and uploads for documents and images — instantly understandable with no onboarding.',flip:false},
      {img:'kb-metadata',title:'Metadata & actions',desc:'Every file exposes what it needs to be managed: type (knowledge base vs. resource), status (processing / available / error), size, created and updated timestamps, and which Smartons use it. Files can be deleted, edited, replaced, and updated without breaking the links to the agents that depend on them.',flip:true},
      {img:'kb-scoping',title:'Scoping to a solid MVP',desc:'The process was highly iterative with product and engineering. A key decision was reducing scope to a strong MVP — avoiding premature complexity like deep folder hierarchies — so shipping fast could validate the direction before adding advanced agent-and-project relationships.',flip:false},
      {img:'kb-research',title:'Impact & next steps',desc:'Delivered as part of AtomChat\'s AI roadmap, it gives the AI features a centralized infrastructure to scale agents consistently and resolves the fragmentation of per-agent knowledge bases. Next: automatic file classification, richer entity relationships, and content versioning.',flip:true}
    ]
  },
  aisim:{
    eye:'Atomchat · 2024 · AI SaaS',
    title:'AI simulator',
    lead:'A feature that stress-tests conversational flows with AI before they go live — running hundreds of simulated conversations across customer profiles to surface failures, metrics, and confidence ahead of launch.',
    context:'Before launching a conversational flow in Atomchat, the only way to test it was to role-play conversations by hand inside the Flow Builder. The AI Simulator set out to stress-test flows at scale before they ever reached production.',
    problem:'The only way to test a flow was manually inside the Flow Builder — hours of hand role-playing before every launch, with no way to validate AI agents, prompt quality, or knowledge coverage at scale. Errors slipped into production and flooded support.',
    outcome:'A simulator that runs hundreds of AI conversations against a flow across customer profiles — surfacing failures, causes, and metrics. It grew across three versions into a strategic submodule inside Campaigns, giving teams confidence and data before going live.',
    meta:[{l:'Role',v:'Product Designer'},{l:'Timeline',v:'2024'},{l:'Scope',v:'3 versions · 6 sprints'}],
    sections:[
      {vid:'aisim-problem',style:'vid',title:'The problem',desc:'Before the AI Simulator, the only way to test a flow was manually inside the Flow Builder. Teams spent hours role-playing conversations by hand before every launch, with no way to validate AI agents, prompt quality, or knowledge-base coverage at scale — so errors slipped into production and flooded internal support.',flip:false},
      {vid:'aisim-simulating',style:'vid',title:'Simulating real conversations',desc:'The Simulator runs many AI conversations at once against a chosen flow. Users define the simulation — name, flow, volume, scenario type, and goal — and enrich realism with real conversation samples, customer-profile descriptions, and behavioral parameters like knowledge level, language complexity, response speed, and even emotional state.',flip:true},
      {vid:'aisim-nondeterministic',style:'vid',title:'Designing for non-deterministic AI',desc:'Key insight: when the core is AI, the interface must be flexible enough to absorb variable outputs. Results could be summaries, failure categories, causes, or shifting metrics — so I designed result components robust enough to hold variable AI output without breaking, a finding that reshaped the whole feature.',flip:false},
      {img:'aisim-submodule',title:'From feature to strategic submodule',desc:'It evolved across three versions: V1 showed success vs. failure counts, V2 added per-conversation detail, and V3 became a full submodule inside Campaigns with states, simulation loading, and an end-to-end experience. The results table even grew an actions row as interactions like edit and delete were added.',flip:true},
      {img:'aisim-impact',title:'Impact & what I\'d change',desc:'Greater confidence before going live, far less manual testing, and decisions driven by structured data over intuition. Next, I\'d rebuild the simulation setup as a visible stepper to cut cognitive load during configuration.',flip:false}
    ]
  }
};

/* URL slugs — one clean, shareable path per case study, served under /work/
   (e.g. '/work/n1co-assistant'). Edit a value here to change a project's public
   URL. Keys must match the PROJECTS keys above. SLUG_TO_PROJECT is the reverse
   lookup used on load. */
const PROJECT_SLUGS = {
  smartons: 'smartons',
  loyalty:  'loyalty-redesign',
  ach:      'ach-deposits',
  aichat:   'n1co-assistant',
  premium:  'premium-plans',
  aisim:    'ai-simulator',
  kb:       'knowledge-base'
};
const SLUG_TO_PROJECT = Object.keys(PROJECT_SLUGS).reduce(function(acc, id){
  acc[PROJECT_SLUGS[id]] = id; return acc;
}, {});

function getImg(key) {
  return SIMGS[key] || null;
}

function getVid(key) {
  return SVIDS[key] || null;
}
