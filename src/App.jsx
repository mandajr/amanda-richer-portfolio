import { useState, useEffect, useRef } from 'react';
import {
  X, ExternalLink, ChevronDown, Mail, Phone, Download,
  PenTool, Mic, GraduationCap, Smartphone, HeartPulse, Landmark, Palette,
  Handshake, Camera, CalendarDays, ArrowRight,
} from 'lucide-react';
import { pages } from './pages.js';

export default function App({ initialTab }) {
  // Each tab has its own real address (e.g. /work), so a post can link straight
  // to a page and search tools can read it. Older links like /#work still work.
  const tabIds = Object.keys(pages);
  const tabFromUrl = () => {
    const hash = window.location.hash.slice(1).toLowerCase();
    const path = window.location.pathname.replace(/\/$/, '').slice(1).toLowerCase();
    return tabIds.includes(hash) ? hash : tabIds.includes(path) ? path : 'nexus';
  };
  const [activeTab, setActiveTab] = useState(() => initialTab || tabFromUrl());
  const firstRun = useRef(true);
  useEffect(() => {
    const { path, title } = pages[activeTab];
    if (window.location.pathname !== path || window.location.hash) {
      window.history[firstRun.current ? 'replaceState' : 'pushState'](null, '', path);
    }
    firstRun.current = false;
    document.title = title;
  }, [activeTab]);
  useEffect(() => {
    const onNav = () => setActiveTab(tabFromUrl());
    window.addEventListener('popstate', onNav);
    return () => window.removeEventListener('popstate', onNav);
  }, []);
  // Menu items are real links, so search tools can follow them. A plain click
  // stays on the page and just switches tabs.
  const goToTab = (e, id) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    setActiveTab(id);
  };
  const [selectedNode, setSelectedNode] = useState(null);
  const [selectedThread, setSelectedThread] = useState(null);
  const [coursePath, setCoursePath] = useState(null);   // Courses tab: which level the visitor picked
  const [openCourse, setOpenCourse] = useState(null);   // Courses tab: which course shows "What's inside"
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  // Newest Substack posts, read through /api/substack (functions/api/substack.js),
  // so the Writing tab stays current without editing the site.
  const [latestPosts, setLatestPosts] = useState([]);
  useEffect(() => {
    fetch('/api/substack')
      .then(r => (r.ok ? r.json() : { posts: [] }))
      .then(d => setLatestPosts(Array.isArray(d.posts) ? d.posts : []))
      .catch(() => setLatestPosts([]));
  }, []);

  // ─────────────────────────────────────────────
  // PALETTE  ·  watercolor + cream
  // ─────────────────────────────────────────────
  // "Bold artist, softened" (Manda, 2026-10-08: brighter, "a tiny bit dialed
  // down with softer colors", last name in bluish teal, menu periwinkle). Warm cream pages, periwinkle
  // menu, sunshine yellow highlights, rose, sage green and teal. Accent tones
  // are deep enough to read as text on cream.
  const c = {
    cream: '#FBF6EE',      // content area / card / node fill (warm cream)
    creamDeep: '#EEF0FA',  // raised panel (soft periwinkle tint)
    creamShade: '#DFE2F3', // tile gradient / subtle borders
    coral: '#C7693F',      // terracotta
    hotpink: '#BF4F75',    // soft raspberry rose
    magenta: '#7D58A6',    // soft violet
    teal: '#1F7A8C',       // bluish teal (also the last name)
    gold: '#A97A14',       // warm mustard: accent text, borders, buttons
    indigo: '#4A6CAD',     // soft cornflower
    sage: '#3F805F',       // sage green
    ink: '#2E2240',        // primary text (deep plum ink)
    inkSoft: '#4F4560',    // secondary text
    inkLight: '#6E647D',   // muted labels
    line: '#DCDFF0',       // hairline on cream
    sidebarBg: '#6670C4',  // periwinkle menu
    sidebarText: 'rgba(255,255,255,0.82)',
    sidebarActive: '#F2C94C', // sunshine yellow
    sun: '#F2C94C',        // button fill (plum text on it reads clearly)
    frame: '#E9EBF8',
    nameTeal: '#2399B0',      // last name on cream: bright bluish teal
    nameTealLight: '#9DE3EF', // same hue, lighter, for the periwinkle menu      // page frame around the app on wide screens
  };

  // ─────────────────────────────────────────────
  // ECOMAP DATA
  // ─────────────────────────────────────────────
  const nodes = [
    {
      id: 'writing', short: 'Writing', full: 'Writing & Journalism',
      angle: -90 + 2 * (360 / 7), color: c.coral, tabLink: 'writing', Icon: PenTool,
      what: 'Long-form essays, policy analysis, and reported journalism that translate systems-level patterns into public argument.',
      why: 'Writing makes structural harm visible to people who would never sit through a policy briefing.',
      where: 'Substack · Runta News (guest reporter) · op-eds · white papers',
      threads: ['ai', 'knowledge'],
      proof: [
        '"Served with a Side of Propaganda": HUD\'s Housing First reversal',
        '"Historical Déjà Vu": recycled mechanisms of oppression',
        'Guest reporting for Runta News (Somali & Muslim communities)',
      ],
      links: [
        { label: 'Read on Substack', url: 'https://amandaricher.substack.com' },
        { label: 'Runta News', url: 'https://runtanews.com' },
      ],
    },
    {
      id: 'speaking', short: 'Speaking', full: 'Public Speaking',
      angle: -90 + 3 * (360 / 7), color: c.hotpink, tabLink: 'governance', Icon: Mic,
      what: 'Plenaries, panels, and subject-matter-expert testimony at international, national, and local convenings, bringing frontline expertise into rooms that often exclude it.',
      why: 'Decisions about displaced people happen in rooms most never enter. I enter them, then bring the framing back.',
      where: 'UN · NHCHC · UNITAR · CSW70 · NAEH',
      threads: ['knowledge', 'climate', 'harmreduction', 'disability'],
      proof: [
        'UN Commission on the Status of Women (CSW70), 2026 · UNITAR',
        'USICH federal webinar "19 Strategies to Reduce Encampments": about 2,000 registrants',
      ],
    },
    {
      id: 'teaching', short: 'Teaching', full: 'Training & Education',
      angle: -90 + 5 * (360 / 7), color: c.magenta, tabLink: 'courses', Icon: GraduationCap,
      what: 'Courses, workshops, and one-on-one mentorship for people new to advocacy, NGO staff, students, and researchers.',
      why: 'Knowledge transfer is how this work survives me. Mentorship is how it grows.',
      where: 'Free Rights-Based Practice courses · workshops · NAEH Advocacy Cohort · ShelterApp volunteers',
      threads: ['ai', 'knowledge', 'disability'],
      proof: [
        'Trainings for UW medical residents on serving displaced patients',
        'Rights World: a gamified human-rights learning platform (UDHR, SDGs, UN system)',
        'Eleven free, self-paced Rights-Based Practice courses for advocates, practitioners, and systems leaders',
      ],
    },
    {
      id: 'tech', short: 'Tech', full: 'Tech for Good',
      angle: -90 + 6 * (360 / 7), color: c.teal, tabLink: 'tech', Icon: Smartphone,
      what: 'Co-creating tools and resource systems that reach people who fall outside the reach of conventional services.',
      why: 'Tools built without frontline expertise repeat the failures of the systems they try to fix.',
      where: 'ShelterApp / OutreachApp (co-founder) · national resource database (US and parts of Canada)',
      threads: ['ai', 'animals', 'harmreduction'],
      proof: [
        'Co-founder, ShelterApp / OutreachApp',
        'Designed the find, enter, and audit program behind ShelterApp’s 72,000+ resources (Nov 2026)',
        'Rights World human-rights education app',
      ],
      links: [
        { label: 'Visit ShelterApp', url: 'https://www.shelterapp.org' },
      ],
    },
    {
      id: 'onehealth', short: 'One Health', full: 'One Health',
      angle: -90, color: c.sage, tabLink: 'nexus', Icon: HeartPulse,
      what: 'Consultation and research support at the intersection of human, animal, and environmental health, including co-sheltering for people and their animals.',
      why: 'Health is shared. People, their animals, and their environments cannot be separated in policy without causing harm.',
      where: 'UW Center for One Health Research · One Health Clinic · PNW Co-Sheltering Working Group',
      threads: ['climate', 'animals', 'harmreduction'],
      proof: [
        'Co-author, peer-reviewed study of the One Health Clinic (J. Primary Care & Community Health, 2025)',
        'Consultant, UW Center for One Health Research',
        'PNW Co-Sheltering Working Group',
      ],
      links: [
        { label: 'Read the peer-reviewed paper', url: 'https://doi.org/10.1177/21501319251345973' },
      ],
    },
    {
      id: 'governance', short: 'Governance', full: 'Governance & Leadership',
      angle: -90 + (360 / 7), color: c.indigo, tabLink: 'governance', Icon: Landmark,
      what: 'Board, council, and committee leadership shaping policy and program direction across systems serving displaced and unhoused communities.',
      why: 'Governance is where direction gets set. Showing up there with frontline expertise is non-negotiable.',
      where: 'UN NGO Working Group to End Homelessness (Executive Committee; former Chair, Member State Outreach) · NHCHC Board · Chair, SPU Consumer Review Panel · Housing Narrative Lab',
      threads: ['climate', 'animals', 'disability'],
      proof: [
        'Executive Committee, UN NGO Working Group to End Homelessness (ECOSOC-accredited)',
        'Authored outreach to UN Permanent Missions toward the High-Level Political Forum 2026',
        'Board Member, National Health Care for the Homeless Council (NHCHC)',
        'Chair, Seattle Public Utilities Consumer Review Panel',
      ],
    },
    {
      id: 'art', short: 'Art', full: 'Visual Practice',
      angle: -90 + 4 * (360 / 7), color: c.gold, tabLink: 'art', Icon: Palette,
      what: 'Photography and painting: documentary street work alongside fine-art landscape and wildlife.',
      why: 'Image makes legible what argument cannot. The visual practice and the policy practice are the same orientation, in different languages.',
      where: 'Documentary photography · paintings · commissions',
      threads: ['knowledge'],
      proof: [
        'Documentary photography of people experiencing homelessness and their animals',
        'Fine-art landscape, macro, and original painting, with prints and originals available',
      ],
    },
  ];

  // Each thread carries a one-line "throughline" — the argument that these
  // separate-looking practices are one orientation. Surfaced when a thread is tapped.
  const threads = [
    { id: 'ai',            label: 'AI',                             color: c.magenta,
      line: 'AI is a tool I command across the work: building resource platforms and learning games, and accelerating research, analysis, and content.' },
    { id: 'knowledge',     label: 'Knowledge Transfer',            color: c.gold,
      line: 'None of this survives if it stays with me. Knowledge transfer runs through the teaching, speaking, writing, and visual work.' },
    { id: 'climate',       label: 'Climate & Environment',         color: c.sage,
      line: 'Displacement, health, and the environment are one system. Climate, contaminants, and disasters shape who ends up unhoused and who recovers.' },
    { id: 'animals',       label: 'Animals & Co-Sheltering',       color: c.teal,
      line: 'People and their animals are inseparable, so the work is too, from One Health research to the tools and governance that make pet-inclusive shelter real.' },
    { id: 'harmreduction', label: 'Harm Reduction',                color: c.hotpink,
      line: 'Meeting people where they are, without conditions. Harm reduction runs through the health work, the policy, and the tools I build.' },
    { id: 'disability',    label: 'Disability Advocacy & Education', color: c.indigo,
      line: 'Disability, including brain injury, is everywhere in homelessness and rarely designed for. I teach it, speak it, and push governance to accommodate it.' },
  ];

  // ─────────────────────────────────────────────
  // TAB CONFIG
  // ─────────────────────────────────────────────
  const tabs = [
    { id: 'nexus',      label: 'Nexus',      color: c.teal },
    { id: 'governance', label: 'Governance', color: c.indigo },
    { id: 'writing',    label: 'Writing',    color: c.magenta },
    { id: 'newsletter', label: 'Leadership Newsletter', short: 'News', color: c.magenta },
    { id: 'art',       label: 'Art',        color: c.gold },
    { id: 'courses',    label: 'Courses',    color: c.sage },
    { id: 'tech',       label: 'Tech',       color: c.coral },
    { id: 'about',      label: 'About',      color: c.hotpink },
  ];

  // ─────────────────────────────────────────────
  // CONTENT DATA
  // ─────────────────────────────────────────────
  const currentlyItems = [
    'ShelterApp national resource database: 72,000+ resources and growing (US and parts of Canada)',
    'TBI & Homelessness research package: governance-ready deliverables',
  ];

  // ─────────────────────────────────────────────
  // WORK WITH ME
  // Four clear offers, one action each. Each button opens an email with the
  // subject and a few prompts pre-filled, so nobody has to guess what to write.
  // ─────────────────────────────────────────────
  // Paste the Google Calendar appointment-page link here to turn on the
  // "Book a call" button. Empty = the button emails instead.
  const bookingUrl = 'https://calendar.app.google/GA5DcrqpTW5ybU5w5';

  const mailto = (subject, prompts) =>
    `mailto:amanda@amandaricher.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(prompts.map(q => `${q}: `).join('\n') + '\n\n')}`;

  const nominateUrl = mailto('Full Circle Leadership nomination', ['Who I am nominating', 'How to reach them', 'Why they should be featured']);
  const onNewsletter = activeTab === 'newsletter';
  const primaryAction = () => { if (onNewsletter) window.location.href = nominateUrl; else setActiveTab('work'); };
  const primaryLabel = onNewsletter ? 'Nominate a Leader' : 'Work With Me';

  // Recommendations from LinkedIn, quoted word for word (Manda approved Nov 3, 2026).
  const testimonials = [
    {
      quote: "Amanda is the colleague with the perfect combination of integrity, knowledge and experience. Amanda isn't afraid to speak truth to power, or to be told the truth when she IS the power.",
      name: 'Ann Oliva',
      role: 'CEO, National Alliance to End Homelessness',
    },
    {
      quote: 'What sets Amanda apart is her rare combination of technical intelligence and deep human empathy. Her ability to design scalable, user-centric AI systems made a tangible difference in how efficiently critical resources were cataloged and delivered.',
      name: 'Raj Lanka',
      role: 'Founder, ShelterApp',
    },
  ];

  const offerings = [
    {
      id: 'speaking', Icon: Mic, color: c.hotpink,
      title: 'Speaking & Testimony',
      bestFor: 'Conferences, UN and government convenings, webinars, and panels.',
      includes: [
        'Keynotes, plenaries, and panel discussions',
        'Subject-matter-expert testimony',
        'Virtual or in person',
      ],
      proof: 'CSW70 · UNITAR · NAEH · a USICH federal webinar with about 2,000 registrants',
      cta: 'Invite me to speak',
      href: mailto('Speaking invitation', ['Organization', 'Event and date(s)', 'Audience', 'In person or virtual']),
    },
    {
      id: 'consulting', Icon: Handshake, color: c.gold,
      title: 'Consulting & Research',
      bestFor: 'Research teams, agencies, NGOs, and people building tools for the field.',
      includes: [
        'Research design and review of materials for displaced populations',
        'Policy and program advising',
        'Reviewing apps and services meant for people experiencing homelessness',
      ],
      proof: 'UW Center for One Health Research since 2018 · USICH · NAEH · Urban Institute · City of Seattle',
      cta: 'Start a consulting inquiry',
      href: mailto('Consulting inquiry', ['Organization', 'What you are working on', 'Timeline']),
    },
    {
      id: 'training', Icon: GraduationCap, color: c.sage,
      title: 'Training & Workshops',
      bestFor: 'Health care teams, NGO staff, students, and volunteers.',
      includes: [
        'Trauma-informed care and rights-based practice',
        'One Health and co-sheltering people with their animals',
        'Serving displaced patients and clients well',
      ],
      proof: 'Trainings for UW medical residents · NHCHC and NAEH conference sessions',
      cta: 'Request a training',
      href: mailto('Training request', ['Organization', 'Who the training is for', 'Topic', 'Preferred date(s)']),
    },
    {
      id: 'photography', Icon: Camera, color: c.teal,
      title: 'Photography',
      bestFor: 'Collectors, organizations, and people with their animals.',
      includes: [
        'Prints and select original paintings',
        'Short portrait and pet sessions',
      ],
      proof: 'See the Art page for the work',
      cta: 'Ask about photography',
      href: mailto('Photography inquiry', ['Print, original, or session', 'Details']),
    },
  ];

  // Consultant positions — surfaced in the Nexus intro (all of Amanda's
  // current work is consultancy, so it lives with the introduction).
  const consultantPositions = [
    {
      id: 'uw',
      title: 'UW Center for One Health Research · One Health Clinic',
      role: 'Displacement Consultant',
      years: '2018 to Present',
      what: 'Guide researchers working with displaced populations, review materials designed for unhoused communities, and build pathways between UW and King County service providers. Displacement consultant to the One Health Clinic, which cares for young adults experiencing homelessness and their companion animals.',
    },
    {
      id: 'shelterapp',
      title: 'ShelterApp / OutreachApp',
      role: 'Co-Founder',
      years: '2018 to Present',
      what: 'Co-founded a national website and app that removes barriers to resources; continue to guide platform strategy and the Washington State resource database.',
    },
    {
      id: 'spu',
      title: 'Seattle Public Utilities: Consumer Review Panel',
      role: 'Chair (formerly Co-Chair)',
      years: 'Present',
      what: 'Chair the panel that advises the utility’s work and its presence within the communities it serves.',
    },
  ];

  // ─────────────────────────────────────────────
  // TECH & DIGITAL PRACTICE
  // Proof of proficiency directing AI tools to ship real software.
  // ─────────────────────────────────────────────
  const techTools = [
    'Claude · Claude Code', 'Base44', 'React + Vite',
    'Firebase', 'Cloudflare Pages', 'Netlify', 'Stripe', 'Playwright',
  ];

  // Verified projects come first; the three `draft` entries below need Amanda's
  // details (exact names, one-line descriptions, links) before publishing.
  const techProjects = [
    {
      kind: 'Web App',
      title: 'This site: portfolio & interactive ecomap',
      blurb: 'A React single-page app I directed and shipped end-to-end: the interactive ecomap that argues the through-line of my work, deployed live.',
      tools: ['Claude Code', 'React + Vite', 'Cloudflare Pages'],
      proof: [
        'Designed the interactive "one orientation, seven practices" ecomap',
        'Built, tested, and deployed live to Cloudflare Pages',
      ],
      link: { label: 'You’re looking at it', url: 'https://amandaricher.com' },
    },
    {
      kind: 'Automation Agent',
      title: 'ShelterApp: national resource database & audit agent',
      blurb: 'A local automation program I built that scans public data, adds missing resources, and audits existing listings across a national homeless-services directory, sharply increasing how many services the team can add and verify.',
      tools: ['Claude Code', 'Python', 'Playwright'],
      proof: [
        'Dramatically increased the team’s capacity to add and verify services',
        'Add + audit across 72,000+ national resources (Nov 2026), and growing, with duplicate-safety',
        'Fuzzy entity-matching + geocoding over open data (HRSA, OpenStreetMap)',
        'Designed the platform’s early empathetic chatbot (2019), with empathy built into the response logic, not just the wording',
      ],
      link: { label: 'Visit ShelterApp', url: 'https://www.shelterapp.org' },
    },
    {
      kind: 'Learning Platform',
      title: 'Rights-Based Practice course platform',
      blurb: 'A full self-paced course platform: eleven rights-based courses, all free, each with check-in quizzes and a downloadable completion certificate.',
      tools: ['Claude Code', 'Netlify'],
      proof: [
        'Eleven courses across three tiers, all free to take',
        'Built and deployed end-to-end, live on Netlify',
      ],
    },
    {
      kind: 'Learning Platform',
      badge: 'Base44 · Do Good Initiative',
      title: 'Rights World',
      blurb: 'A gamified platform for mastering the Universal Declaration of Human Rights and the UN Sustainable Development Goals through trivia, simulations, and matching games. Selected for the Base44 Do Good Initiative.',
      tools: ['Base44'],
      link: { label: 'Open Rights World', url: 'https://rights-world.base44.app' },
    },
    {
      kind: 'Policy Modeling Tool',
      title: 'Kent WA Harm Reduction Ban Simulation',
      blurb: 'A policy-impact model projecting the public-health, economic, and population effects of a hypothetical 24-month harm-reduction services ban in Kent, WA. Users adjust parameters (naloxone access, treatment expansion, and more) to see effects on overdose deaths, new HIV/HCV cases, and community costs.',
      tools: ['Claude Code', 'Netlify'],
      proof: [
        'Built on King County baseline data + peer-reviewed harm-reduction literature',
        'Models outcomes for both the drug-using population and broader community (EMS, child welfare, workforce)',
      ],
      link: { label: 'Open the simulation', url: 'https://kentharm.netlify.app/' },
    },
  ];

  // All 11 courses, live on courses.amandaricher.com. Titles, blurbs and "inside" lists are
  // copied from the course site itself (Nov 6 2026). Minutes = word count / 200, rounded up to 5.
  const courseBase = 'https://courses.amandaricher.com/courses/';
  const courseLevels = [
    {
      id: 'foundations', label: 'Foundations', color: c.sage,
      who: 'New to advocacy, or speaking up for yourself',
      courses: [
        { slug: 'lived-experience-to-advocacy', title: 'Lived Experience to Effective Advocacy', blurb: 'Turn what you already know into change. Housing is a right, not a report card.', mins: 20,
          inside: ['Housing is a right, not a report card', 'Naming what you already know', 'How the system is supposed to work, and where it breaks', 'Speaking up: from frustration to advocacy', 'You’re not the first, and you’re not alone'] },
        { slug: 'trauma-informed-care', title: 'Trauma-Informed Care, In Everyday Life', blurb: 'What trauma actually does, and how to treat people, including yourself, with that in mind.', mins: 15,
          inside: ['What trauma actually does, not just what it is', 'Trauma-informed isn’t just clinical: it’s how you already treat people you love', 'Where good intentions still cause harm', 'Practicing it: scripts and small shifts', 'You don’t need a degree to do this well'] },
        { slug: 'being-valued', title: 'Being Valued, Not Just Visible', blurb: 'The difference between being included and being used, and what fair value looks like.', mins: 15,
          inside: ['The difference between being included and being used', 'What fair value actually looks like', 'The harm in exploitation', 'Asking to be paid for your work, in practice', 'Remote work and accessibility: when “we welcome everyone” doesn’t mean it','You get to set the terms of your own participation'] },
        { slug: 'speaking-up-for-yourself', title: 'Speaking Up for Yourself, Without Fighting Your Own Body', blurb: 'Self-advocacy that works with your nervous system, not against it.', mins: 10,
          inside: ['What’s happening in your body when you try to speak up', 'Small moves that work in the moment', 'Advocating for yourself as an ongoing practice'] },
      ],
    },
    {
      id: 'intermediate', label: 'Intermediate', color: c.teal,
      who: 'Frontline workers, peers, and program staff',
      courses: [
        { slug: 'research-literacy', title: 'Research Literacy: Finding and Judging Trustworthy Sources', blurb: 'Find, judge, and responsibly use research, statistics, and sources, so the case you make rests on ground that holds.', mins: 15,
          inside: ['Why the source matters before the number does', 'What makes a source trustworthy', 'Spotting bias, funding conflicts, and advocacy dressed as research', 'Reading statistics without being fooled', 'A practitioner’s quick-evaluation method'] },
        { slug: 'intersections', title: 'Intersections: Climate, Disability, Race, Immigration, Aging, and Housing', blurb: 'Recognize how housing instability compounds with disability, race, immigration, aging, and climate, and adjust your practice.', mins: 15,
          inside: ['Why single-issue case management keeps failing', 'Disability, as both cause and consequence', 'Race and immigration: structural barriers and chilling effects', 'Aging and climate: slower drivers, sharper edges', 'Practicing at the intersection'] },
        { slug: 'peer-advocacy', title: 'Peer Advocacy and Supporting Others', blurb: 'Support others through systems and crisis while respecting their autonomy and protecting your own boundaries.', mins: 15,
          inside: ['What peer advocacy is, and what it is not', 'Boundaries that protect both of you', 'Navigating systems alongside someone', 'Crisis support without overstepping', 'Sustaining yourself so you can keep showing up'] },
        { slug: 'media-testimony', title: 'Communicating with Media, Public Comment, and Testimony', blurb: 'Represent a program to media, public comment, and testimony with accuracy, message discipline, and consent.', mins: 15,
          inside: ['Speaking for an organization is not speaking for yourself', 'Message discipline is not spin', 'Working with journalists', 'Public comment and testimony', 'Telling stories ethically'] },
      ],
    },
    {
      id: 'expert', label: 'Expert', color: c.magenta,
      who: 'Organization and systems leaders, and trainers',
      courses: [
        { slug: 'coalition-building', title: 'Building or Joining a Coalition', blurb: 'Build and govern cross-organization coalitions for sustained, equitable, structural change.', mins: 15,
          inside: ['What a coalition is for, and when not to build one', 'Governance and decision-making', 'Power, equity, and who actually holds the table', 'Sustained strategy and the campaign trap', 'Conflict, exit, and keeping it alive'] },
        { slug: 'policy-analysis', title: 'Policy Analysis Through a Rights Lens', blurb: 'Read, critique, and act on housing and homelessness policy through a structural, rights-based lens.', mins: 15,
          inside: ['Reading what a policy does, not what it promises', 'The rights lens', 'Who bears the cost, and who holds the discretion', 'Evidence, claims, and hidden assumptions', 'From analysis to leverage'] },
        { slug: 'training-the-trainer', title: 'Facilitation and Capacity Building', blurb: 'Deliver this curriculum to a room and build the capacity of others to carry the work forward.', mins: 15,
          inside: ['From knowing it to teaching it', 'The pedagogy behind this curriculum', 'Reading and holding a room', 'Teaching hard and contested material', 'Adapting, assessing, and handing it on'] },
      ],
    },
  ];
  const courseCount = courseLevels.reduce((n, l) => n + l.courses.length, 0);

  const educationItems = [
    { kind: 'Resources', text: 'Plain-language explainers on federal policy (OBBBA, FY27 budget, Medicaid changes) accessible to mixed audiences: advocates, frontline workers, and directly impacted people.' },
    { kind: 'Trainings', text: 'Workshops and presentations at UW, NHCHC and NAEH conferences, UNITAR. Topics include displacement systems, One Health framing, and research led by people with frontline expertise.' },
    { kind: 'Mentorship', text: 'One-on-one mentorship for ShelterApp volunteers, NAEH Advocacy Cohort members, and people new to advocacy grounded in frontline expertise.' },
  ];

  // Full Circle Leadership newsletter, newest first. Each issue is hosted here: export its
  // pages (JPG) and PDF from Canva into public/newsletters/, then add it at the top.
  const newsletterIssues = [
    { label: 'Issue 2, October 2026', slug: 'issue-2', pages: 4, featuring: 'Hanoi "Cici" Rojas Pérez' },
    { label: 'Issue 1, September 2026', slug: 'issue-1', pages: 4, featuring: 'Mrs. Kennetha Patterson and Hussein Ugas' },
  ];

  const proseItems = [
    {
      id: 'wildfire',
      title: 'The Burning Distraction',
      kind: 'Essay series',
      blurb: 'Washington’s wildfires, in two parts: the policy decisions behind the burning, then fire on the Colville Reservation in "Scorched Earth and Silence."',
      status: 'Parts 1 & 2',
      link: 'https://amandaricher.substack.com/p/the-burning-distraction',
    },
    {
      id: 'propaganda',
      title: 'Served with a Side of Propaganda',
      kind: 'Policy analysis',
      blurb: 'Reading the rhetoric behind HUD’s $4.04 billion reversal of Housing First.',
      status: 'Substack',
      link: 'https://amandaricher.substack.com/p/served-with-a-side-of-propaganda',
    },
    {
      id: 'cruelty',
      title: 'Celebration of Cruelty',
      kind: 'Analysis',
      blurb: 'How the Point-in-Time count’s narrative diverges from the reality of homelessness.',
      status: 'Substack',
      link: 'https://amandaricher.substack.com/p/celebration-of-cruelty',
    },
    {
      id: 'dejavu',
      title: 'Historical Déjà Vu',
      kind: 'Essay series',
      blurb: 'Recycled history, homelessness, and poverty: the refurbished mechanisms of oppression. (Two parts.)',
      status: 'Parts 1 & 2',
      link: 'https://amandaricher.substack.com/p/historical-deja-vu',
    },
    {
      id: 'sharedhealth',
      title: 'When Health Is Shared',
      kind: 'Essay',
      blurb: 'One Health, homelessness, and the animals who come with: the human-animal bond on the street.',
      status: 'Substack',
      link: 'https://amandaricher.substack.com/p/when-health-is-shared',
    },
    {
      id: 'inbetween',
      title: 'The In-Between',
      kind: 'Essay',
      blurb: 'Reclaiming human worth in the rising age of automation.',
      status: 'Substack',
      link: 'https://amandaricher.substack.com/p/the-in-between',
    },
    {
      id: 'runta',
      title: 'Runta News reporting',
      kind: 'Journalism',
      blurb: 'Reporting at the intersection of displacement, community health, and human rights for a multimedia outlet serving Somali and Muslim communities.',
      status: 'Ongoing',
      link: 'https://runtanews.com',
    },
  ];

  const aboutEngagements = [
    'CSW70: UN Commission on the Status of Women (presenter)',
    'UNITAR: United Nations Institute for Training and Research (presenter)',
    'NHCHC Annual Conference (presenter)',
    'NAEH National Conference on Ending Homelessness (presenter)',
    'University of Washington research presentations',
  ];

  const governanceRoles = [
    {
      org: 'UN NGO Working Group to End Homelessness',
      role: 'Executive Committee · Former Chair, Member State Outreach',
      years: '2022 to Present',
      note: 'Serve on the Executive, Advocacy, and VNR sub-committees of a ~30-org ECOSOC-accredited coalition; authored outreach to UN Permanent Missions toward HLPF 2026.',
    },
    {
      org: 'National Health Care for the Homeless Council',
      role: 'Board Member · NCAB Steering Committee',
      years: '2025 to Present',
      note: 'National board governance and policy guidance on health care for people experiencing homelessness.',
    },
    {
      org: 'Seattle Public Utilities',
      role: 'Chair, Consumer Review Panel',
      years: 'Present',
      note: 'Chair the panel advising the utility’s work and presence within communities.',
    },
    {
      org: 'Housing Narrative Lab',
      role: 'Advisory Board',
      years: 'Present',
      note: 'Advise on narrative strategies to end homelessness.',
    },
    {
      org: 'Seattle/King County Health Care for the Homeless Network',
      role: 'Former Chair, Governance Council',
      years: '2022 to 2023',
      note: 'Chaired the governance council for the regional Health Care for the Homeless network.',
    },
  ];

  // Art tab. Hero portrait opens the human–animal theme personally; the
  // documentary series carries it into the field; then sellable prints and
  // original paintings. Files live in public/photos/.
  const heroPhoto = { src: '/photos/son-cat.jpg', title: 'Companion', meta: 'Street portrait · Seattle', pos: 'center 20%' };

  // The Rage and Positivity site. Set rageAndPositivityShopOpen to true when the store opens,
  // so the button reads "Visit the shop" instead of "Visit the site".
  const rageAndPositivityUrl = 'https://rageandpositivity.com';
  const rageAndPositivityShopOpen = true;
  // First drop, from the shop (rageandpositivity.com, checkout open Oct 18 2026). Prices must
  // match the store. Photos are the store's Printful mockups. The latte mug ($18) waits for a
  // front-facing photo (the store's only mockup shows the design cut off at the edge).
  const rageAndPositivityProducts = [
    { name: 'Soft Hoodie', price: 'From $60', img: '/photos/rap-soft-hoodie.jpg',
      alt: 'Dusty rose hoodie with the Rage + Positivity wordmark above the fire and flower characters holding hands',
      url: 'https://rageandpositivity.com/product/rage-positivity-soft-hoodie-light-colors/' },
    { name: 'Cropped Hoodie', price: 'From $55', img: '/photos/rap-cropped-hoodie.jpg',
      alt: 'Black cropped hoodie with the wordmark in red, green and yellow above the fire and flower characters',
      url: 'https://rageandpositivity.com/product/rage-positivity-cropped-hoodie-black-storm-color-print/' },
    { name: 'Characters Beanie', price: '$32', img: '/photos/rap-characters-beanie.jpg',
      alt: 'Black cuffed beanie with the fire and flower characters embroidered in full color',
      url: 'https://rageandpositivity.com/product/rage-positivity-characters-beanie-embroidered-full-color/' },
    { name: 'Wordmark Beanie', price: '$28', img: '/photos/rap-wordmark-beanie.jpg',
      alt: 'Grey cuffed beanie with the Rage + Positivity wordmark embroidered in black',
      url: 'https://rageandpositivity.com/product/rage-positivity-embroidered-beanie/' },
  ];

  const artSections = [
    {
      id: 'series',
      eyebrow: 'Documentary Series',
      title: 'The Ones Who Stay',
      statement: 'An ongoing series on the people I work among and the animals who stay beside them through homelessness, with the same refusal to look away that drives the policy work. Not for sale.',
      photos: [
        { src: '/photos/seeking-kindness.jpg', title: 'Seeking Kindness', meta: 'Seattle' },
        { src: '/photos/woman-dog.jpg',        title: 'Shared Bowl',      meta: 'Seattle' },
        { src: '/photos/underpass.jpg',        title: 'Homeward',         meta: 'Seattle' },
      ],
    },
    {
      id: 'prints',
      eyebrow: 'Prints Available',
      title: 'Landscape & Nature',
      statement: 'Macro, landscape, and wildlife, available as prints.',
      photos: [
        { src: '/photos/lavender.jpg',    title: 'Lavender & Bee', meta: 'Macro' },
        { src: '/photos/arizona.jpg',     title: 'Desert Bloom', meta: 'Arizona' },
        { src: '/photos/glacier-bay.jpg', title: 'Glacier Bay',  meta: 'Alaska' },
        { src: '/photos/wood-duck.jpg',   title: 'Still Water',  meta: 'Reflection' },
      ],
    },
    {
      id: 'paintings',
      eyebrow: 'Original Work',
      title: 'Paintings',
      statement: 'Original paintings on canvas.',
      photos: [
        { src: '/photos/painting-pockets.jpg', title: 'Pockets',        meta: 'Original painting' },
        { src: '/photos/painting-field.jpg',   title: 'Harvest Light',  meta: 'Original painting' },
        { src: '/photos/painting-cherry.jpg',  title: 'First Bloom',    meta: 'Original painting' },
      ],
    },
  ];

  // ─────────────────────────────────────────────
  // FONTS + GLOBAL STYLE
  // ─────────────────────────────────────────────
  const fontStack = `
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,400&family=Spectral:ital,wght@0,300;0,400;0,500;0,600;1,400&family=IBM+Plex+Mono:wght@300;400;500&display=swap');

    *, *::before, *::after { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; overflow-x: hidden; width: 100%; background: ${c.frame}; }

    .font-display { font-family: 'Fraunces', Georgia, serif; font-optical-sizing: auto; }
    .font-body    { font-family: 'Spectral', Georgia, serif; }
    .font-mono    { font-family: 'IBM Plex Mono', monospace; letter-spacing: 0.14em; }

    .grain {
      position: absolute; inset: 0; pointer-events: none;
      background-image:
        radial-gradient(circle at 18% 14%, rgba(102,112,196,0.08), transparent 38%),
        radial-gradient(circle at 82% 22%, rgba(242,201,76,0.12), transparent 42%),
        radial-gradient(circle at 24% 78%, rgba(31,122,140,0.07), transparent 44%),
        radial-gradient(circle at 78% 80%, rgba(191,79,117,0.06), transparent 40%);
      mix-blend-mode: multiply;
      display: none;               /* flat design: no glow */
    }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(8px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .anim-in { animation: fadeUp 0.5s ease forwards; }

    @keyframes sheetUp {
      from { opacity: 0; transform: translateY(100%); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .anim-sheet { animation: sheetUp 0.32s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }

    @keyframes ringPulse {
      0%        { transform: scale(1);   opacity: 0.45; }
      70%, 100% { transform: scale(1.3); opacity: 0;    }
    }

    button { -webkit-tap-highlight-color: transparent; }
    a { color: inherit; }
  `;

  // ─────────────────────────────────────────────
  // ECOMAP RENDERER
  // ─────────────────────────────────────────────
  const Ecomap = () => {
    const cx = 200, cy = 230;
    const r = 150;          // orbit radius
    const nodeR = 50;       // node circle radius — sized so nodes never touch

    const sel = selectedNode ? nodes.find(n => n.id === selectedNode) : null;
    const selThread = selectedThread ? threads.find(t => t.id === selectedThread) : null;
    const idle = !sel && !selThread;
    const activeThreadIds = selThread ? [selThread.id] : (sel ? sel.threads : []);
    const nodeOn = (n) => selThread ? n.threads.includes(selThread.id) : (sel ? sel.id === n.id : true);

    return (
      <div style={{ position: 'relative', width: '100%' }}>
        <svg viewBox="-30 -6 460 474" style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* watercolor halo behind everything */}
          <defs>
            <radialGradient id="centerHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%"  stopColor={c.cream} stopOpacity="1" />
              <stop offset="60%" stopColor={c.creamDeep} stopOpacity="0.6" />
              <stop offset="100%" stopColor={c.creamDeep} stopOpacity="0" />
            </radialGradient>
            {nodes.map(n => (
              <radialGradient key={`g-${n.id}`} id={`halo-${n.id}`} cx="50%" cy="50%" r="50%">
                <stop offset="0%"  stopColor={n.color} stopOpacity="0.28" />
                <stop offset="65%" stopColor={n.color} stopOpacity="0.08" />
                <stop offset="100%" stopColor={n.color} stopOpacity="0" />
              </radialGradient>
            ))}
          </defs>

          {/* center halo */}

          {/* spokes from center to each node, faint */}
          {nodes.map(n => {
            const rad = (n.angle * Math.PI) / 180;
            const x = cx + r * Math.cos(rad);
            const y = cy + r * Math.sin(rad);
            const on = nodeOn(n);
            const strokeColor = selThread ? selThread.color : n.color;
            let op = 0.32, w = 1, dash = '2 4';
            if (selThread) { op = on ? 0.8 : 0.06; w = on ? 2 : 1; dash = on ? 'none' : '2 4'; }
            else if (sel) { op = sel.id === n.id ? 0.55 : 0.1; w = sel.id === n.id ? 2 : 1; dash = sel.id === n.id ? 'none' : '2 4'; }
            return (
              <line key={`spoke-${n.id}`}
                x1={cx} y1={cy} x2={x} y2={y}
                stroke={strokeColor} strokeWidth={w} strokeOpacity={op}
                strokeDasharray={dash}
                style={{ transition: 'stroke-opacity 0.35s ease, stroke-width 0.35s ease' }} />
            );
          })}

          {/* center node */}
          <circle cx={cx} cy={cy} r={58} fill={c.sidebarBg} />
          <text x={cx} y={cy - 4} textAnchor="middle"
            className="font-display"
            style={{ fontSize: 17, fill: '#FFFFFF', fontWeight: 500, fontStyle: 'italic' }}>
            Human
          </text>
          <text x={cx} y={cy + 14} textAnchor="middle"
            className="font-display"
            style={{ fontSize: 17, fill: '#FFFFFF', fontWeight: 500, fontStyle: 'italic' }}>
            Rights
          </text>

          {/* nodes */}
          {nodes.map((n, i) => {
            const rad = (n.angle * Math.PI) / 180;
            const x = cx + r * Math.cos(rad);
            const y = cy + r * Math.sin(rad);
            const on = nodeOn(n);
            const isSelected = sel && sel.id === n.id;
            const dim = !idle && !on;
            const op = dim ? 0.2 : 1;
            const NodeIcon = n.Icon;
            const labelSize = n.short.length > 9 ? 11 : 13;
            return (
              <g key={n.id}
                onClick={() => { setSelectedNode(n.id); setSelectedThread(null); }}
                style={{ cursor: 'pointer' }}>
                {idle && (
                  <circle cx={x} cy={y} r={nodeR} fill="none" stroke={n.color} strokeWidth="2"
                    style={{ transformOrigin: `${x}px ${y}px`, animation: `ringPulse 2.8s ease-out ${i * 0.3}s infinite`, pointerEvents: 'none' }} />
                )}
                {selThread && on && (
                  <circle cx={x} cy={y} r={nodeR + 7} fill="none"
                    stroke={selThread.color} strokeWidth="2" strokeOpacity="0.9"
                    style={{ pointerEvents: 'none' }} />
                )}
                <circle cx={x} cy={y} r={nodeR}
                  fill={isSelected ? `${n.color}40` : '#FFFFFF'}
                  stroke={n.color}
                  strokeWidth={isSelected ? 3 : 2.5}
                  opacity={op}
                  style={{ transition: 'opacity 0.35s ease' }}
                />
                {/* symbol above the label */}
                <foreignObject x={x - 14} y={y - 30} width={28} height={28}
                  style={{ overflow: 'visible', pointerEvents: 'none', opacity: op, transition: 'opacity 0.35s ease' }}>
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <NodeIcon size={22} color={n.color} strokeWidth={1.75} />
                  </div>
                </foreignObject>
                <text x={x} y={y + 22} textAnchor="middle"
                  style={{ fontSize: labelSize, fontFamily: 'Spectral, Georgia, serif', fontStyle: 'italic', fontWeight: 600, pointerEvents: 'none', transition: 'opacity 0.35s ease' }}
                  fill={n.color}
                  opacity={op}>
                  {n.short}
                </text>
              </g>
            );
          })}
        </svg>

        {/* foundation caption — clean, replaces the old dashed arc */}
        <div className="font-mono" style={{
          textAlign: 'center', fontSize: 12, color: c.inkLight,
          letterSpacing: '0.22em', textTransform: 'uppercase',
          margin: '2px 0 14px',
        }}>
          Foundation · Frontline Expertise
        </div>

        {/* threads chips */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: 6,
          padding: '4px 16px 0', justifyContent: 'center',
        }}>
          {threads.map(t => {
            const active = activeThreadIds.includes(t.id);
            return (
              <button key={t.id} className="font-mono"
                onClick={() => { setSelectedThread(selectedThread === t.id ? null : t.id); setSelectedNode(null); }}
                style={{
                  fontSize: 12,
                  textTransform: 'uppercase',
                  padding: '5px 10px',
                  minHeight: 26,
                  borderRadius: 999,
                  cursor: 'pointer',
                  background: active ? t.color : '#FFFFFF',
                  color: active ? '#FFFFFF' : c.inkSoft,
                  border: 'none',
                  transition: 'all 0.25s ease',
                  letterSpacing: '0.18em',
                  fontWeight: active ? 600 : 400,
                }}>
                {t.label}
              </button>
            );
          })}
        </div>

        {/* throughline narrative when a thread is selected */}
        {selThread && (
          <div style={{
            marginTop: 14, maxWidth: 440, marginLeft: 'auto', marginRight: 'auto',
            padding: '14px 18px', background: `${selThread.color}1F`, borderRadius: 18,
          }}>
            <div className="font-mono" style={{
              fontSize: 12, color: selThread.color, textTransform: 'uppercase',
              letterSpacing: '0.2em', marginBottom: 6,
            }}>
              {selThread.label} · the through-line
            </div>
            <div className="font-body" style={{ fontSize: 14, color: c.ink, lineHeight: 1.5, fontStyle: 'italic' }}>
              {selThread.line}
            </div>
          </div>
        )}

        {/* hint when nothing selected */}
        {idle && (
          <div style={{ textAlign: 'center', marginTop: 16 }}>
            <span className="font-mono" style={{
              display: 'inline-block',
              fontSize: 12, color: c.ink, background: c.sun,
              padding: '7px 15px', borderRadius: 999,
              letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 600,
            }}>
              Tap a practice, or a thread to trace it
            </span>
          </div>
        )}
      </div>
    );
  };

  // ─────────────────────────────────────────────
  // BOTTOM SHEET (ecomap node detail)
  // ─────────────────────────────────────────────
  const NodeSheet = () => {
    if (!selectedNode) return null;
    const n = nodes.find(x => x.id === selectedNode);
    if (!n) return null;

    return (
      <div
        onClick={() => setSelectedNode(null)}
        style={{
          position: 'fixed', inset: 0,
          background: 'rgba(44,40,37,0.32)',
          backdropFilter: 'blur(2px)',
          zIndex: 50,
          display: 'flex', alignItems: 'flex-end',
        }}>
        <div
          onClick={(e) => e.stopPropagation()}
          className="anim-sheet"
          style={{
            width: '100%',
            background: c.cream,
            borderTopLeftRadius: 24, borderTopRightRadius: 24,
            padding: '20px 22px 92px',
            maxHeight: '78vh', overflowY: 'auto',
            boxShadow: '0 -20px 60px rgba(44,40,37,0.18)',
            position: 'relative',
          }}>
          {/* handle */}
          <div style={{
            width: 44, height: 4, borderRadius: 4,
            background: c.line, margin: '0 auto 16px',
          }} />

          {/* close */}
          <button onClick={() => setSelectedNode(null)}
            style={{
              position: 'absolute', top: 14, right: 14,
              background: 'transparent', border: 'none', cursor: 'pointer',
              color: c.inkSoft,
            }}>
            <X size={20} />
          </button>

          {/* header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
            <div style={{
              width: 44, height: 44, borderRadius: '50%',
              background: c.creamDeep,
              border: `2px solid ${n.color}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: n.color, fontFamily: 'Spectral, serif', fontStyle: 'italic', fontSize: 13,
            }}>
              {n.short.slice(0,2)}
            </div>
            <div>
              <div className="font-mono" style={{ fontSize: 12, color: c.inkLight, textTransform: 'uppercase', letterSpacing: '0.2em' }}>
                Practice
              </div>
              <div className="font-display" style={{ fontSize: 22, fontWeight: 500, color: c.ink, fontStyle: 'italic', lineHeight: 1.1 }}>
                {n.full}
              </div>
            </div>
          </div>

          {/* sections */}
          <Section c={c} label="What" body={n.what} accent={n.color} />
          <Section c={c} label="Why"  body={n.why}  accent={n.color} />
          <Section c={c} label="Where it lives" body={n.where} accent={n.color} />

          {/* proof */}
          {n.proof && (
            <div style={{ marginTop: 18 }}>
              <div className="font-mono" style={{ fontSize: 12, color: c.inkLight, marginBottom: 8, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                Proof
              </div>
              {n.proof.map((p, i) => (
                <div key={i} style={{ display: 'flex', gap: 9, marginBottom: 7 }}>
                  <span style={{ flexShrink: 0, marginTop: 7, width: 5, height: 5, borderRadius: '50%', background: n.color }} />
                  <span className="font-body" style={{ fontSize: 13.5, color: c.ink, lineHeight: 1.45 }}>{p}</span>
                </div>
              ))}
            </div>
          )}

          {/* threads */}
          <div className="font-mono" style={{ fontSize: 12, color: c.inkLight, marginTop: 18, marginBottom: 8, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
            Connected Threads
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {n.threads.map(tid => {
              const t = threads.find(x => x.id === tid);
              if (!t) return null;
              return (
                <span key={tid} className="font-body"
                  style={{
                    fontSize: 12, color: c.ink,
                    padding: '4px 10px',
                    border: `1px solid ${t.color}`,
                    borderRadius: 999, background: c.cream,
                  }}>
                  {t.label}
                </span>
              );
            })}
          </div>

          {/* find out more — external links */}
          {n.links && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 20 }}>
              {n.links.map((l, i) => (
                <a key={i} href={l.url} target="_blank" rel="noopener noreferrer" className="font-mono"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase',
                    color: n.color, textDecoration: 'none',
                    border: `1px solid ${n.color}`, borderRadius: 999, padding: '8px 14px',
                  }}>
                  {l.label}
                  <ExternalLink size={12} />
                </a>
              ))}
            </div>
          )}

          {/* deep link */}
          {n.tabLink && (
            <button
              onClick={() => { setActiveTab(n.tabLink); setSelectedNode(null); }}
              className="font-mono"
              style={{
                marginTop: 22,
                width: '100%',
                background: n.color,
                color: c.cream,
                border: 'none',
                padding: '14px 16px',
                borderRadius: 12,
                fontSize: 12,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              }}>
              Open {tabs.find(t => t.id === n.tabLink)?.label || ''}
              <ChevronDown size={14} style={{ transform: 'rotate(-90deg)' }} />
            </button>
          )}
        </div>
      </div>
    );
  };

  // ─────────────────────────────────────────────
  // NEXUS TAB
  // ─────────────────────────────────────────────
  // Flat, colorful home (Manda, 2026-10-08: "I love the eco map... I don't want it
  // looking like a resume"). The ecomap is the centerpiece; everything else is soft
  // color blocks with no rules or side borders.
  const tint = (hex, a = '1F') => `${hex}${a}`;   // 6-digit hex + alpha

  const NexusTab = () => (
    <div className="anim-in" style={{ padding: '28px 22px 110px', maxWidth: 760, margin: '0 auto' }}>
      {/* HERO: name, then straight into the ecomap */}
      <div style={{ position: 'relative', textAlign: 'center' }}>
        <h1 className="font-display" style={{
          position: 'relative', margin: 0, fontSize: 46, lineHeight: 1.02, fontWeight: 400,
          color: c.ink, letterSpacing: '-0.01em',
        }}>
          Amanda J. <span style={{ fontStyle: 'italic', color: c.nameTeal }}>Richer</span>
        </h1>
        <p className="font-body" style={{ position: 'relative', margin: '10px 0 0', fontSize: 17, color: c.inkSoft, lineHeight: 1.5 }}>
          {['Displacement Consultant', 'Human Rights Advocate', 'Artist'].map((t, i) => (
            <span key={t}>{i > 0 && ' · '}<span style={{ whiteSpace: 'nowrap' }}>{t}</span></span>
          ))}
        </p>
        {/* who hires me, in Manda's words (chosen Nov 3, 2026) */}
        <p className="font-body" style={{ position: 'relative', margin: '14px auto 0', maxWidth: 520, fontSize: 18, color: c.ink, lineHeight: 1.5 }}>
          I help health systems, researchers, and nonprofits build <span style={{ whiteSpace: 'nowrap' }}>rights-based</span> practice: work that honors the human rights of the people they serve.
        </p>
      </div>

      {/* ECOMAP — the centerpiece */}
      <div style={{
        position: 'relative', overflow: 'hidden', marginTop: 22,
        background: tint(c.sidebarBg, '14'), borderRadius: 28, padding: '22px 12px 22px',
      }}>
        <div className="font-display" style={{
          position: 'relative', fontSize: 22, color: c.ink, fontStyle: 'italic',
          textAlign: 'center', marginBottom: 4, fontWeight: 400,
        }}>
          One orientation, seven practices.
        </div>
        <div style={{ position: 'relative', maxWidth: 560, margin: '0 auto' }}>
          <Ecomap />
        </div>
      </div>

      {/* WHAT I DO — a flat sunny block */}
      <div style={{ marginTop: 22, background: tint(c.sun, '40'), borderRadius: 24, padding: '22px 22px' }}>
        <div className="font-mono" style={{ fontSize: 12, color: c.ink, letterSpacing: '0.28em', textTransform: 'uppercase', marginBottom: 8, fontWeight: 600 }}>
          What I do
        </div>
        <p className="font-display" style={{ margin: 0, fontSize: 23, lineHeight: 1.3, color: c.ink, fontWeight: 400 }}>
          I see everything as interconnected, whatever the organization or subject.
        </p>
        <p className="font-body" style={{ margin: '12px 0 0', fontSize: 16, lineHeight: 1.6, color: c.inkSoft }}>
          Each part of my work is like light coming off the facet of a jewel: all part of the whole, but
          also bright on its own. Research, governance, writing, teaching, tools, and art are the facets.{' '}
          <span style={{ color: c.ink, fontStyle: 'italic' }}>Universal human rights is the jewel.</span>
        </p>
        <p className="font-body" style={{ margin: '10px 0 0', fontSize: 16, lineHeight: 1.6, color: c.inkSoft }}>
          It's the same way One Health sees the world: nothing stands alone.
        </p>
        <button onClick={() => { setActiveTab('work'); window.scrollTo(0, 0); }}
          className="font-mono"
          style={{
            marginTop: 16, display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer',
            fontSize: 12, letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 600,
            color: '#FFFFFF', background: c.sidebarBg, border: 'none', padding: '13px 20px', borderRadius: 999,
          }}>
          Work With Me <ArrowRight size={14} />
        </button>
      </div>

      {/* CURRENT ENGAGEMENTS — flat color tiles */}
      <div className="font-display" style={{ fontSize: 22, color: c.ink, fontStyle: 'italic', margin: '34px 0 12px' }}>
        Current engagements
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
        {consultantPositions.map((p, i) => {
          const col = [c.teal, c.hotpink, c.indigo, c.sage, c.coral][i % 5];
          return (
            <div key={p.id} style={{ background: tint(col, '1C'), borderRadius: 20, padding: '18px' }}>
              <div className="font-mono" style={{ fontSize: 12, color: col, textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 600 }}>
                {p.role} · {p.years}
              </div>
              <div className="font-display" style={{ fontSize: 17, color: c.ink, fontWeight: 500, lineHeight: 1.2, marginTop: 6 }}>
                {p.title}
              </div>
              <p className="font-body" style={{ fontSize: 13.5, color: c.inkSoft, lineHeight: 1.5, margin: '6px 0 0' }}>
                {p.what}
              </p>
            </div>
          );
        })}
      </div>

      {/* CURRENTLY — soft chips */}
      <div className="font-display" style={{ fontSize: 22, color: c.ink, fontStyle: 'italic', margin: '34px 0 12px' }}>
        Currently
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {currentlyItems.map((item, i) => (
          <div key={i} className="font-body" style={{
            fontSize: 14.5, color: c.ink, lineHeight: 1.45, padding: '12px 16px',
            background: tint([c.sun, c.teal, c.sidebarBg, c.hotpink][i % 4], i % 4 === 0 ? '38' : '17'),
            borderRadius: 16,
          }}>
            {item}
          </div>
        ))}
      </div>

      {/* COURSES — a flat green block */}
      <a
        href="https://courses.amandaricher.com"
        target="_blank" rel="noopener noreferrer"
        style={{
          position: 'relative', overflow: 'hidden',
          display: 'block', width: '100%', textAlign: 'left', cursor: 'pointer',
          marginTop: 34, textDecoration: 'none',
          background: tint(c.sage, '22'), borderRadius: 24, padding: '22px 22px',
        }}>
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
          <GraduationCap size={26} color={c.sage} strokeWidth={1.75} style={{ flexShrink: 0 }} />
          <div className="font-mono" style={{ fontSize: 12, color: c.sage, textTransform: 'uppercase', letterSpacing: '0.22em', fontWeight: 600 }}>
            Teaching &amp; Courses
          </div>
        </div>
        <div className="font-display" style={{ position: 'relative', fontSize: 21, color: c.ink, fontWeight: 500, fontStyle: 'italic', lineHeight: 1.15 }}>
          Learning built for advocates: free, and beyond.
        </div>
        <div className="font-body" style={{ position: 'relative', fontSize: 14, color: c.inkSoft, marginTop: 6, lineHeight: 1.5 }}>
          Eleven free, self-paced Rights-Based Practice courses across three levels, each with quizzes and a certificate, plus Rights World, my gamified human-rights learning app.
        </div>
        <div className="font-mono" style={{ position: 'relative', fontSize: 12, color: c.sage, textTransform: 'uppercase', letterSpacing: '0.18em', marginTop: 14, display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600 }}>
          Visit the course platform <ExternalLink size={13} />
        </div>
      </a>
    </div>
  );

  // ─────────────────────────────────────────────
  // WORK WITH ME TAB
  // Built to be easy to take in: three steps, four choices, one button each.
  // ─────────────────────────────────────────────
  const WorkTab = () => (
    <div className="anim-in" style={{ padding: '32px 22px 110px', maxWidth: 700, margin: '0 auto' }}>
      <TabHeader c={c} label="Work With Me" tagline="Four ways to work together. Pick the one that fits, and send a short note." color={c.gold} />

      {/* how it works */}
      <ol style={{
        listStyle: 'none', padding: 0, margin: '24px 0 0',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 10,
      }}>
        {[
          ['Choose', 'Pick what you need below.'],
          ['Send a note', 'The button opens an email with a few questions filled in.'],
          ['I reply', 'I answer personally to talk through details.'],
        ].map(([head, text], i) => (
          <li key={head} style={{
            background: c.creamDeep, border: `1px solid ${c.line}`, borderRadius: 12,
            padding: '14px 16px', display: 'flex', gap: 12, alignItems: 'flex-start',
          }}>
            <span className="font-display" style={{
              width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
              background: c.sun, color: c.ink,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 15, fontWeight: 600,
            }}>{i + 1}</span>
            <span>
              <span className="font-body" style={{ display: 'block', fontSize: 15, color: c.ink, fontWeight: 600 }}>{head}</span>
              <span className="font-body" style={{ display: 'block', fontSize: 13.5, color: c.inkSoft, lineHeight: 1.45, marginTop: 2 }}>{text}</span>
            </span>
          </li>
        ))}
      </ol>

      {/* offerings */}
      <div style={{ marginTop: 28, display: 'grid', gap: 14 }}>
        {offerings.map(o => (
          <section key={o.id} aria-labelledby={`offer-${o.id}`} style={{
            background: c.cream, border: `1px solid ${c.line}`, borderTop: `3px solid ${o.color}`,
            borderRadius: 14, padding: '20px 20px 18px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{
                width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                background: `${o.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <o.Icon size={21} color={o.color} strokeWidth={1.75} />
              </span>
              <h2 id={`offer-${o.id}`} className="font-display" style={{ margin: 0, fontSize: 21, color: c.ink, fontWeight: 500, lineHeight: 1.2 }}>
                {o.title}
              </h2>
            </div>

            <p className="font-body" style={{ fontSize: 14.5, color: c.ink, lineHeight: 1.5, margin: '14px 0 0' }}>
              <span className="font-mono" style={{ fontSize: 12, color: o.color, textTransform: 'uppercase', letterSpacing: '0.2em', marginRight: 8 }}>Best for</span>
              {o.bestFor}
            </p>

            <ul style={{ listStyle: 'none', padding: 0, margin: '12px 0 0' }}>
              {o.includes.map(item => (
                <li key={item} className="font-body" style={{ fontSize: 14, color: c.inkSoft, lineHeight: 1.45, padding: '4px 0', display: 'flex', gap: 10 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: o.color, marginTop: 8, flexShrink: 0 }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="font-body" style={{ fontSize: 13, color: c.inkLight, lineHeight: 1.45, marginTop: 10, fontStyle: 'italic' }}>
              {o.proof}
            </div>

            <a href={o.href} className="font-mono" style={{
              marginTop: 16, display: 'inline-flex', alignItems: 'center', gap: 8,
              fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 600,
              color: '#FFFFFF', background: o.color, padding: '12px 18px', borderRadius: 999,
              textDecoration: 'none',
            }}>
              {o.cta} <ArrowRight size={14} />
            </a>
          </section>
        ))}
      </div>

      {/* what colleagues say */}
      <section aria-labelledby="colleagues-say" style={{ marginTop: 30 }}>
        <h2 id="colleagues-say" className="font-mono" style={{ margin: '0 0 12px', fontSize: 12, color: c.inkLight, letterSpacing: '0.28em', textTransform: 'uppercase', fontWeight: 400 }}>
          What colleagues say
        </h2>
        <div style={{ display: 'grid', gap: 12 }}>
          {testimonials.map(t => (
            <figure key={t.name} style={{
              margin: 0, background: c.creamDeep, borderLeft: `3px solid ${c.gold}`,
              borderRadius: 12, padding: '18px 20px',
            }}>
              <blockquote className="font-display" style={{ margin: 0, fontSize: 17, color: c.ink, fontStyle: 'italic', lineHeight: 1.45 }}>
                "{t.quote}"
              </blockquote>
              <figcaption className="font-body" style={{ fontSize: 14, color: c.inkSoft, marginTop: 10, lineHeight: 1.4 }}>
                <span style={{ color: c.ink, fontWeight: 600 }}>{t.name}</span>, {t.role}
              </figcaption>
            </figure>
          ))}
        </div>
        <a href="https://linkedin.com/in/amandaricher/details/recommendations/" target="_blank" rel="noopener noreferrer"
          className="font-body" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, minHeight: 28, marginTop: 10, fontSize: 14, color: c.indigo }}>
          Read the full recommendations on LinkedIn <ExternalLink size={13} />
        </a>
      </section>

      {/* intro call */}
      <div style={{
        marginTop: 22, padding: '20px 22px', borderRadius: 16,
        background: `linear-gradient(135deg, ${c.creamDeep}, ${c.cream})`,
        border: `1.5px solid ${c.gold}`,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap',
      }}>
        <div style={{ flex: '1 1 260px', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <CalendarDays size={24} color={c.gold} strokeWidth={1.75} style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <div className="font-display" style={{ fontSize: 19, color: c.ink, fontStyle: 'italic', lineHeight: 1.2 }}>
              Not sure which fits?
            </div>
            <div className="font-body" style={{ fontSize: 14, color: c.inkSoft, lineHeight: 1.5, marginTop: 4 }}>
              {bookingUrl ? 'Book a free 20-minute intro call and we can figure it out together.' : 'Send a quick note and we can set up a free 20-minute intro call.'}
            </div>
          </div>
        </div>
        <a href={bookingUrl || mailto('Intro call', ['Your name and organization', 'What you would like to talk about', 'A few times that work for you'])}
          {...(bookingUrl ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="font-mono" style={{
            flexShrink: 0, fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 600,
            color: c.ink, background: c.sun, padding: '12px 18px', borderRadius: 999, textDecoration: 'none',
          }}>
          {bookingUrl ? 'Book a call' : 'Request a call'}
        </a>
      </div>
    </div>
  );

  // ─────────────────────────────────────────────
  // GOVERNANCE & LEADERSHIP TAB
  // ─────────────────────────────────────────────
  const GovernanceTab = () => (
    <div className="anim-in" style={{ padding: '32px 22px 110px', maxWidth: 700, margin: '0 auto' }}>
      <TabHeader c={c} label="Governance & Leadership" tagline="Board, council, and committee leadership shaping how systems serve displaced and unhoused communities." color={c.indigo} />

      <div style={{ marginTop: 28 }}>
        {governanceRoles.map((g, i) => (
          <div key={i} style={{
            background: `${c.indigo}17`, borderRadius: 20,
            padding: '18px', marginBottom: 12,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
              <div className="font-mono" style={{ fontSize: 12, color: c.indigo, textTransform: 'uppercase', letterSpacing: '0.2em' }}>
                {g.role}
              </div>
              <div className="font-mono" style={{ fontSize: 12, color: c.inkLight, letterSpacing: '0.12em', flexShrink: 0 }}>
                {g.years}
              </div>
            </div>
            <div className="font-display" style={{ fontSize: 17, color: c.ink, fontWeight: 500, lineHeight: 1.2, marginTop: 4 }}>
              {g.org}
            </div>
            <p className="font-body" style={{ fontSize: 13.5, color: c.inkSoft, lineHeight: 1.5, margin: '6px 0 0' }}>
              {g.note}
            </p>
          </div>
        ))}
      </div>

      {/* Selected Engagements */}
      <div style={{ marginTop: 38 }}>
        <div className="font-mono" style={{ fontSize: 12, color: c.inkLight, letterSpacing: '0.28em', textTransform: 'uppercase', marginBottom: 12 }}>
          Selected Engagements
        </div>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {aboutEngagements.map((e, i) => (
            <li key={i} className="font-body" style={{
              fontSize: 14, color: c.ink, lineHeight: 1.45,
              padding: '10px 0',
              borderBottom: i < aboutEngagements.length - 1 ? `1px solid ${c.line}` : 'none',
              display: 'flex', gap: 12,
            }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: c.indigo, marginTop: 9, flexShrink: 0 }} />
              <span>{e}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  // ─────────────────────────────────────────────
  // COURSES & RESOURCES TAB
  // ─────────────────────────────────────────────
  const CoursesTab = () => {
    const shown = coursePath ? courseLevels.filter(l => l.id === coursePath) : courseLevels;
    const facts = [
      { big: String(courseCount), small: 'free courses', color: c.sage },
      { big: '$0', small: 'no sign-up, no catch', color: c.teal },
      { big: '10–20', small: 'minutes each, at your pace', color: c.magenta },
      { big: '1', small: 'certificate for each course', color: c.gold },
    ];
    let n = 0; // running course number across levels
    return (
    <div className="anim-in" style={{ padding: '32px 22px 110px', maxWidth: 700, margin: '0 auto' }}>
      <TabHeader c={c} label="Courses & Resources" tagline="Rights-based practice, taught from the frontline. Eleven free courses, from first steps to leading systems change." color={c.sage} />

      {/* At a glance: four color blocks */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 10, marginTop: 22 }}>
        {facts.map(f => (
          <div key={f.small} style={{ background: tint(f.color, '17'), borderRadius: 14, padding: '14px 14px 12px' }}>
            <div className="font-display" style={{ fontSize: 28, color: f.color, fontWeight: 500, lineHeight: 1 }}>{f.big}</div>
            <div className="font-body" style={{ fontSize: 13, color: c.ink, lineHeight: 1.35, marginTop: 6 }}>{f.small}</div>
          </div>
        ))}
      </div>
      <p className="font-body" style={{ fontSize: 13, color: c.inkSoft, lineHeight: 1.5, margin: '10px 2px 0' }}>
        Every course has larger-text and dyslexia-friendly reading options, short check-in quizzes, and a certificate you can download at the end.
      </p>

      {/* Where should I start? */}
      <div style={{ marginTop: 30 }}>
        <h3 className="font-display" style={{ fontSize: 22, color: c.ink, fontWeight: 500, fontStyle: 'italic', margin: 0 }}>
          Where should I start?
        </h3>
        <p className="font-body" style={{ fontSize: 14, color: c.inkSoft, margin: '6px 0 12px' }}>
          Pick the one that sounds most like you.
        </p>
        <div style={{ display: 'grid', gap: 8 }}>
          {courseLevels.map(l => {
            const on = coursePath === l.id;
            return (
              <button key={l.id} type="button" aria-pressed={on}
                onClick={() => { setCoursePath(on ? null : l.id); setOpenCourse(null); }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12, width: '100%', textAlign: 'left',
                  background: on ? l.color : c.cream, color: on ? '#fff' : c.ink,
                  border: `1.5px solid ${l.color}`, borderRadius: 12, padding: '12px 14px',
                  cursor: 'pointer', minHeight: 48,
                }}>
                <span style={{ flex: 1 }}>
                  <span className="font-body" style={{ display: 'block', fontSize: 15, fontWeight: 600, lineHeight: 1.3 }}>{l.who}</span>
                  <span className="font-mono" style={{ display: 'block', fontSize: 12, letterSpacing: '0.16em', textTransform: 'uppercase', marginTop: 3, color: on ? 'rgba(255,255,255,0.9)' : l.color }}>
                    {l.label} · {l.courses.length} courses
                  </span>
                </span>
                <ArrowRight size={18} color={on ? '#fff' : l.color} style={{ flexShrink: 0, transform: on ? 'rotate(90deg)' : 'none', transition: 'transform .2s' }} />
              </button>
            );
          })}
        </div>
        {coursePath && (
          <button type="button" onClick={() => { setCoursePath(null); setOpenCourse(null); }}
            className="font-body"
            style={{ marginTop: 10, background: 'none', border: 'none', color: c.teal, fontSize: 14, textDecoration: 'underline', cursor: 'pointer', padding: '4px 2px', minHeight: 28 }}>
            Show all {courseCount} courses
          </button>
        )}
      </div>

      {/* The courses, by level */}
      {courseLevels.map(level => {
        const start = n; n += level.courses.length;
        if (!shown.includes(level)) return null;
        return (
          <section key={level.id} style={{ marginTop: 30 }} aria-labelledby={`lvl-${level.id}`}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}>
              <h3 id={`lvl-${level.id}`} className="font-display" style={{ fontSize: 22, color: level.color, fontWeight: 500, fontStyle: 'italic', margin: 0 }}>
                {level.label}
              </h3>
              <span className="font-body" style={{ fontSize: 13, color: c.inkSoft }}>for {level.who.charAt(0).toLowerCase() + level.who.slice(1)}</span>
            </div>
            {level.courses.map((course, i) => {
              const open = openCourse === course.slug;
              const url = `${courseBase}${course.slug}.html`;
              return (
                <article key={course.slug} style={{
                  background: c.cream, border: `1px solid ${c.line}`, borderRadius: 14,
                  padding: '16px', marginBottom: 10,
                }}>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <span className="font-display" aria-hidden="true" style={{
                      flexShrink: 0, width: 34, height: 34, borderRadius: '50%', background: tint(level.color, '22'),
                      color: level.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 600,
                    }}>{start + i + 1}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <a href={url} target="_blank" rel="noopener noreferrer" className="font-display"
                        style={{ display: 'block', fontSize: 18, color: c.ink, fontWeight: 500, lineHeight: 1.25, fontStyle: 'italic', textDecoration: 'none', padding: '3px 0' }}>
                        {course.title}
                      </a>
                      <p className="font-body" style={{ fontSize: 14, color: c.inkSoft, lineHeight: 1.5, margin: '6px 0 0' }}>
                        {course.blurb}
                      </p>
                      <div className="font-mono" style={{ fontSize: 12, color: c.inkLight, letterSpacing: '0.08em', marginTop: 8 }}>
                        {course.inside.length} parts · about {course.mins} min · certificate
                      </div>
                    </div>
                  </div>

                  {open && (
                    <ol className="font-body" style={{ margin: '12px 0 0 46px', padding: '0 0 0 18px', fontSize: 14, color: c.ink, lineHeight: 1.55 }}>
                      {course.inside.map(s => <li key={s} style={{ marginBottom: 2 }}>{s}</li>)}
                    </ol>
                  )}

                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12, marginLeft: 46 }}>
                    <a href={url} target="_blank" rel="noopener noreferrer" className="font-body"
                      style={{
                        display: 'inline-flex', alignItems: 'center', gap: 6, background: c.sun, color: c.ink,
                        borderRadius: 999, padding: '7px 14px', fontSize: 14, fontWeight: 600, textDecoration: 'none', minHeight: 32,
                      }}>
                      Start the course <ExternalLink size={14} />
                    </a>
                    <button type="button" aria-expanded={open}
                      onClick={() => setOpenCourse(open ? null : course.slug)}
                      className="font-body"
                      style={{
                        display: 'inline-flex', alignItems: 'center', gap: 4, background: 'none', color: c.teal,
                        border: `1px solid ${c.line}`, borderRadius: 999, padding: '7px 12px', fontSize: 14, cursor: 'pointer', minHeight: 32,
                      }}>
                      {open ? 'Hide' : 'What’s inside'}
                      <ChevronDown size={14} style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }} />
                    </button>
                  </div>
                </article>
              );
            })}
          </section>
        );
      })}

      {/* The whole course site */}
      <a href="https://courses.amandaricher.com" target="_blank" rel="noopener noreferrer"
        style={{
          display: 'flex', alignItems: 'center', gap: 12, marginTop: 26,
          background: tint(c.sage, '17'), borderRadius: 14, padding: '16px 18px', textDecoration: 'none',
        }}>
        <GraduationCap size={24} color={c.sage} strokeWidth={1.75} style={{ flexShrink: 0 }} />
        <div style={{ flex: 1 }}>
          <div className="font-display" style={{ fontSize: 17, color: c.ink, fontWeight: 500, fontStyle: 'italic', lineHeight: 1.15 }}>
            Rights-Based Practice: the course site
          </div>
          <div className="font-body" style={{ fontSize: 13, color: c.inkSoft, marginTop: 2 }}>
            All {courseCount} courses in one place. Share it with your team or your coalition.
          </div>
        </div>
        <ExternalLink size={16} color={c.sage} style={{ flexShrink: 0 }} />
      </a>
      <p className="font-body" style={{ fontSize: 12, color: c.inkLight, lineHeight: 1.5, margin: '10px 2px 0' }}>
        These are independent courses. Certificates show you completed the course; they are not accredited and do not carry continuing education credit.
      </p>

      {/* Beyond the courses */}
      <div style={{ marginTop: 38 }}>
        <div className="font-mono" style={{ fontSize: 12, color: c.inkLight, letterSpacing: '0.28em', textTransform: 'uppercase', marginBottom: 14 }}>
          Workshops & Mentorship
        </div>
        {educationItems.map((e, i) => (
          <div key={i} style={{
            background: `${c.sage}1C`, padding: '16px 18px', borderRadius: 20,
            marginBottom: 12,
          }}>
            <div className="font-mono" style={{ fontSize: 12, color: c.sage, textTransform: 'uppercase', letterSpacing: '0.22em', marginBottom: 6 }}>
              {e.kind}
            </div>
            <div className="font-body" style={{ fontSize: 14, color: c.ink, lineHeight: 1.5 }}>
              {e.text}
            </div>
          </div>
        ))}
        <a href="/work" onClick={(e) => goToTab(e, 'work')} className="font-body"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 4, background: c.sun, color: c.ink,
            borderRadius: 999, padding: '9px 16px', fontSize: 14, fontWeight: 600, textDecoration: 'none', minHeight: 36,
          }}>
          Book a workshop for your team <ArrowRight size={15} />
        </a>
      </div>
    </div>
    );
  };

  // ─────────────────────────────────────────────
  // VISUAL TAB
  // ─────────────────────────────────────────────
  const ArtTab = () => (
    <div className="anim-in" style={{ padding: '32px 22px 110px', maxWidth: 700, margin: '0 auto' }}>
      <TabHeader c={c} label="Art" tagline="Original photography and painting." color={c.gold} />

      <p className="font-body" style={{
        fontSize: 15, color: c.inkSoft, lineHeight: 1.55, marginTop: 18,
      }}>
        Documentary work alongside fine-art landscape, macro, and original painting, the same
        orientation as the policy practice, in a different language: attention turned toward the
        people and places the frame usually leaves out.
      </p>

      {/* hero portrait */}
      <figure style={{
        margin: '26px 0 0', borderRadius: 14, overflow: 'hidden',
        border: `1px solid ${c.line}`, background: c.creamDeep, position: 'relative',
      }}>
        <img src={heroPhoto.src} alt={heroPhoto.title} loading="lazy"
          style={{ display: 'block', width: '100%', height: 360, objectFit: 'cover', objectPosition: heroPhoto.pos || 'center' }} />
        <figcaption style={{
          position: 'absolute', left: 0, right: 0, bottom: 0, padding: '30px 16px 12px',
          background: 'linear-gradient(to top, rgba(8,12,20,0.85), transparent)',
        }}>
          <div className="font-display" style={{ fontSize: 19, color: '#F2EFE9', fontStyle: 'italic', lineHeight: 1.1 }}>
            {heroPhoto.title}
          </div>
          <div className="font-mono" style={{ fontSize: 12, color: 'rgba(242,239,233,0.82)', textTransform: 'uppercase', letterSpacing: '0.16em', marginTop: 4 }}>
            {heroPhoto.meta}
          </div>
        </figcaption>
      </figure>

      {/* sections: series · prints · paintings */}
      {artSections.map((section) => (
        <div key={section.id} style={{ marginTop: 34 }}>
          <div className="font-mono" style={{ fontSize: 12, color: c.gold, textTransform: 'uppercase', letterSpacing: '0.24em', marginBottom: 6 }}>
            {section.eyebrow}
          </div>
          <div className="font-display" style={{ fontSize: 23, color: c.ink, fontStyle: 'italic', fontWeight: 500, lineHeight: 1.12 }}>
            {section.title}
          </div>
          <p className="font-body" style={{ fontSize: 13.5, color: c.inkSoft, lineHeight: 1.55, margin: '8px 0 0', maxWidth: 520 }}>
            {section.statement}
          </p>
          <div style={{ marginTop: 14, columnCount: 2, columnGap: 12 }}>
            {section.photos.map((p) => (
              <figure key={p.src} style={{
                margin: '0 0 12px', breakInside: 'avoid', borderRadius: 12, overflow: 'hidden',
                border: `1px solid ${c.line}`, background: c.creamDeep, position: 'relative',
              }}>
                <img src={p.src} alt={p.title} loading="lazy"
                  style={{ display: 'block', width: '100%', height: 'auto' }} />
                <figcaption style={{
                  position: 'absolute', left: 0, right: 0, bottom: 0, padding: '20px 12px 9px',
                  background: 'linear-gradient(to top, rgba(8,12,20,0.82), transparent)',
                }}>
                  <div className="font-display" style={{ fontSize: 15, color: '#F2EFE9', fontStyle: 'italic', lineHeight: 1.1 }}>
                    {p.title}
                  </div>
                  <div className="font-mono" style={{ fontSize: 12, color: 'rgba(242,239,233,0.8)', textTransform: 'uppercase', letterSpacing: '0.16em', marginTop: 3 }}>
                    {p.meta}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      ))}

      {/* Clothing: Rage and Positivity */}
      <div style={{ marginTop: 34 }}>
        <div className="font-mono" style={{ fontSize: 12, color: c.coral, textTransform: 'uppercase', letterSpacing: '0.24em', marginBottom: 6, fontWeight: 600 }}>
          Clothing
        </div>
        <div className="font-display" style={{ fontSize: 23, color: c.ink, fontStyle: 'italic', fontWeight: 500, lineHeight: 1.12 }}>
          Rage and Positivity
        </div>
        <p className="font-body" style={{ fontSize: 13.5, color: c.inkSoft, lineHeight: 1.55, margin: '8px 0 0', maxWidth: 520 }}>
          Rage moves us to action. Positivity keeps us moving. The fire and flower characters and
          the wordmark, on hoodies, tees, glasses, backpacks and more, each made to order.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, marginTop: 16 }}>
          {rageAndPositivityProducts.map(prod => (
            <a key={prod.name} href={prod.url} target="_blank" rel="noopener noreferrer"
              style={{ display: 'block', textDecoration: 'none', background: `${c.coral}14`, borderRadius: 20, overflow: 'hidden' }}>
              <img src={prod.img} alt={prod.alt} loading="lazy"
                style={{ width: '100%', aspectRatio: '1 / 1', objectFit: 'cover', display: 'block' }} />
              <div style={{ padding: '12px 16px 16px' }}>
                <div className="font-display" style={{ fontSize: 17, color: c.ink, fontWeight: 500 }}>{prod.name}</div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8, gap: 8 }}>
                  <span className="font-body" style={{ fontSize: 15, color: c.ink }}>{prod.price}</span>
                  <span className="font-mono" style={{
                    fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 600,
                    padding: '7px 12px', borderRadius: 999,
                    background: rageAndPositivityShopOpen ? c.sun : '#FFFFFF', color: c.ink,
                  }}>
                    {rageAndPositivityShopOpen ? 'Buy now' : 'Coming soon'}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
        <a href={rageAndPositivityUrl} target="_blank" rel="noopener noreferrer"
          className="font-mono"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 14, minHeight: 28,
            fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 600,
            color: c.coral, textDecoration: 'none',
          }}>
          {rageAndPositivityShopOpen ? 'See the whole shop' : 'Visit Rage and Positivity (shop opening soon)'} <ExternalLink size={13} />
        </a>
      </div>
      {/* portfolio + inquiry */}
      <div style={{
        marginTop: 36, padding: '18px 20px',
        background: c.creamDeep, border: `1px solid ${c.line}`, borderRadius: 14,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        gap: 16, flexWrap: 'wrap',
      }}>
        <div style={{ flex: '1 1 240px' }}>
          <div className="font-mono" style={{ fontSize: 12, color: c.gold, textTransform: 'uppercase', letterSpacing: '0.22em', marginBottom: 5 }}>
            Prints, Originals & Sessions
          </div>
          <div className="font-body" style={{ fontSize: 14, color: c.inkSoft, lineHeight: 1.5 }}>
            A portfolio of original photography and painting. Prints and select originals are available,
            and I take a small number of quick portrait and pet sessions. Reach out to buy a piece or book a shoot.
          </div>
        </div>
        <a href="mailto:amanda@amandaricher.com?subject=Photography%20%E2%80%94%20print%2C%20commission%20or%20session"
          className="font-mono"
          style={{
            flexShrink: 0, fontSize: 12, letterSpacing: '0.16em', textTransform: 'uppercase',
            color: c.ink, background: c.sun, padding: '11px 18px', borderRadius: 999,
            textDecoration: 'none', fontWeight: 600,
          }}>
          Inquire / Book
        </a>
      </div>
    </div>
  );

  // ─────────────────────────────────────────────
  // NEWSLETTER TAB
  // ─────────────────────────────────────────────
  const NewsletterTab = () => (
    <div className="anim-in" style={{ padding: '32px 22px 110px', maxWidth: 960, margin: '0 auto' }}>
      <TabHeader c={c} label="Leadership Newsletter" tagline="Full Circle Leadership: Leading With Purpose. Changing the world after survival, told by the people doing it." color={c.magenta} />
      {newsletterIssues.map((n) => (
        <section key={n.slug} style={{ marginTop: 30 }}>
          <div className="font-body" style={{ fontSize: 18, color: c.ink, fontWeight: 600 }}>{n.label}</div>
          <div className="font-body" style={{ fontSize: 14, color: c.inkSoft, margin: '2px 0 8px' }}>Featuring {n.featuring}</div>
          <a href={`/newsletters/full-circle-leadership-${n.slug}.pdf`} target="_blank" rel="noopener noreferrer"
            className="font-body" style={{ fontSize: 14, color: c.magenta, display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 12, minHeight: 28 }}>
            Download PDF <ExternalLink size={13} color={c.magenta} />
          </a>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(340px, 100%), 1fr))', gap: 16 }}>
            {Array.from({ length: n.pages }, (_, i) => (
              <img key={i}
                src={`/newsletters/${n.slug}-page-${i + 1}.jpg`}
                alt={`Full Circle Leadership, ${n.label}, page ${i + 1} of ${n.pages}, featuring ${n.featuring}. The PDF has the full text.`}
                loading="lazy"
                style={{ display: 'block', width: '100%', height: 'auto', borderRadius: 12, border: `1px solid ${c.line}` }} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );

  // ─────────────────────────────────────────────
  // PROSE TAB
  // ─────────────────────────────────────────────
  const WritingTab = () => (
    <div className="anim-in" style={{ padding: '32px 22px 110px', maxWidth: 700, margin: '0 auto' }}>
      <TabHeader c={c} label="Writing" tagline="Long-form essays, white papers, and reported journalism." color={c.magenta} />

      {/* Everything, one tap away */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 22 }}>
        <a href="https://amandaricher.substack.com/archive" target="_blank" rel="noopener noreferrer"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 10, padding: '13px 20px',
            background: c.magenta, border: `1px solid ${c.magenta}`, borderRadius: 12,
            textDecoration: 'none', color: c.cream,
          }}>
          <PenTool size={17} color={c.cream} />
          <span className="font-body" style={{ fontSize: 14 }}>Read all my writing</span>
        </a>
        <a href="https://amandaricher.substack.com/subscribe" target="_blank" rel="noopener noreferrer"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 10, padding: '13px 20px',
            background: 'transparent', border: `1px solid ${c.magenta}`, borderRadius: 12,
            textDecoration: 'none', color: c.magenta,
          }}>
          <Mail size={17} color={c.magenta} />
          <span className="font-body" style={{ fontSize: 14 }}>Subscribe free</span>
        </a>
      </div>

      {/* Latest: filled automatically from Substack */}
      {latestPosts.length > 0 && (
        <div style={{ marginTop: 28 }}>
          <div className="font-mono" style={{ fontSize: 12, color: c.inkLight, letterSpacing: '0.28em', textTransform: 'uppercase', marginBottom: 12 }}>
            Latest on Substack
          </div>
          {latestPosts.map(p => (
            <a key={p.link} href={p.link} target="_blank" rel="noopener noreferrer"
              style={{
                display: 'block', padding: '12px 2px', borderBottom: `1px solid ${c.line}`, textDecoration: 'none',
              }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                <span className="font-display" style={{ fontSize: 18, color: c.ink, fontStyle: 'italic', lineHeight: 1.25 }}>{p.title}</span>
                <span className="font-mono" style={{ fontSize: 12, color: c.inkLight, whiteSpace: 'nowrap' }}>
                  {new Date(p.date + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
              </div>
              {p.subtitle && (
                <div className="font-body" style={{ fontSize: 14, color: c.inkSoft, marginTop: 3, lineHeight: 1.45 }}>{p.subtitle}</div>
              )}
            </a>
          ))}
        </div>
      )}

      <div className="font-mono" style={{ fontSize: 12, color: c.inkLight, letterSpacing: '0.28em', textTransform: 'uppercase', marginTop: 30 }}>
        Selected essays and reporting
      </div>
      <div style={{ marginTop: 12 }}>
        {proseItems.map((p, i) => (
          <a key={p.id}
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'block',
              background: c.cream,
              border: `1px solid ${c.line}`,
              borderRadius: 14,
              padding: '16px',
              marginBottom: 10,
              textDecoration: 'none',
            }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
              <div className="font-mono" style={{ fontSize: 12, color: c.magenta, textTransform: 'uppercase', letterSpacing: '0.22em' }}>
                {p.kind} · {p.status}
              </div>
              <ExternalLink size={14} color={c.inkLight} />
            </div>
            <div className="font-display" style={{ fontSize: 19, color: c.ink, fontWeight: 500, lineHeight: 1.2, marginTop: 6, fontStyle: 'italic' }}>
              {p.title}
            </div>
            <p className="font-body" style={{ fontSize: 14, color: c.inkSoft, lineHeight: 1.5, marginTop: 6, marginBottom: 0 }}>
              {p.blurb}
            </p>
          </a>
        ))}
      </div>
    </div>
  );

  // ─────────────────────────────────────────────
  // ABOUT TAB
  // ─────────────────────────────────────────────
  const AboutTab = () => (
    <div className="anim-in" style={{ padding: '32px 22px 110px', maxWidth: 700, margin: '0 auto' }}>
      <TabHeader c={c} label="About" tagline="Background, working standards, and how to reach me." color={c.indigo} />

      {/* Bio */}
      <div style={{ marginTop: 22 }}>
        <p className="font-body" style={{ fontSize: 15.5, color: c.ink, lineHeight: 1.65 }}>
          Amanda J. Richer is a human rights advocate and displacement consultant. Her work starts from one idea:
          human rights are interconnected, and so are the systems that protect or deny them. Housing, health,
          disability, climate, migration, and the bond between people and their animals all meet in the same
          lives. Homelessness is where she knows those connections most deeply, and where she has seen what
          happens when rights fail.
        </p>
        <p className="font-body" style={{ fontSize: 15.5, color: c.ink, lineHeight: 1.65 }}>
          She helps health systems, researchers, and nonprofits build rights-based practice: work that honors the
          human rights of the people they serve. She is a displacement consultant to the UW Center for One Health
          Research and the One Health Clinic, a co-author of peer-reviewed research, and a board member of the
          National Health Care for the Homeless Council. With the UN NGO Working Group to End Homelessness, she
          serves on the Executive Committee, and she has presented at CSW70 and for UNITAR.
        </p>
        <p className="font-body" style={{ fontSize: 15.5, color: c.ink, lineHeight: 1.65 }}>
          Her expertise comes from roughly a decade of frontline work (outreach, supply distribution, and harm
          reduction) and from her own experience of street homelessness. Her writing, teaching, tools, and art are
          not separate disciplines. They are facets of the same work, in different languages.
        </p>
      </div>

      {/* Curriculum Vitae */}
      <div style={{ marginTop: 30 }}>
        <div className="font-mono" style={{ fontSize: 12, color: c.inkLight, letterSpacing: '0.28em', textTransform: 'uppercase', marginBottom: 12 }}>
          Curriculum Vitae
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <a href="/amanda-richer-cv.pdf" target="_blank" rel="noopener noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              padding: '13px 20px',
              background: c.indigo, border: `1px solid ${c.indigo}`, borderRadius: 12,
              textDecoration: 'none', color: c.cream,
            }}>
            <Download size={17} color={c.cream} />
            <span className="font-body" style={{ fontSize: 14 }}>Download CV (PDF)</span>
          </a>
          <a href="/cv.html" target="_blank" rel="noopener noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              padding: '13px 20px',
              background: 'transparent', border: `1px solid ${c.indigo}`, borderRadius: 12,
              textDecoration: 'none', color: c.indigo,
            }}>
            <ExternalLink size={17} color={c.indigo} />
            <span className="font-body" style={{ fontSize: 14 }}>View online</span>
          </a>
        </div>
      </div>

      {/* AI Working Standards */}
      <div style={{
        marginTop: 30,
        background: `${c.magenta}17`,
        padding: '18px 20px',
        borderRadius: 20,
      }}>
        <div className="font-mono" style={{ fontSize: 12, color: c.magenta, textTransform: 'uppercase', letterSpacing: '0.22em', marginBottom: 8 }}>
          AI &amp; Technology
        </div>
        <p className="font-body" style={{ fontSize: 14, color: c.ink, lineHeight: 1.55, margin: 0 }}>
          I build and direct AI-powered tools (resource platforms, a human-rights learning game, and field
          simulations) and use AI fluently across research, analysis, and communications. Final judgment, voice,
          and accountability are my own.
        </p>
      </div>

      {/* Contact */}
      <div style={{ marginTop: 30 }}>
        <div className="font-mono" style={{ fontSize: 12, color: c.inkLight, letterSpacing: '0.28em', textTransform: 'uppercase', marginBottom: 12 }}>
          Contact
        </div>
        <a href="mailto:amanda@amandaricher.com"
          style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '14px 16px',
            background: c.cream,
            border: `1px solid ${c.line}`,
            borderRadius: 12,
            textDecoration: 'none', color: c.ink,
            marginBottom: 8,
          }}>
          <Mail size={18} color={c.indigo} />
          <span className="font-body" style={{ fontSize: 14 }}>
            amanda@amandaricher.com
          </span>
        </a>
        <a href="tel:+12063767859"
          style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '14px 16px',
            background: c.cream,
            border: `1px solid ${c.line}`,
            borderRadius: 12,
            textDecoration: 'none', color: c.ink,
            marginBottom: 8,
          }}>
          <Phone size={18} color={c.indigo} />
          <span className="font-body" style={{ fontSize: 14 }}>
            (206) 376-7859
          </span>
        </a>
        <a href="https://linkedin.com/in/amandaricher" target="_blank" rel="noopener noreferrer"
          style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '14px 16px',
            background: c.cream,
            border: `1px solid ${c.line}`,
            borderRadius: 12,
            textDecoration: 'none', color: c.ink,
          }}>
          <ExternalLink size={18} color={c.indigo} />
          <span className="font-body" style={{ fontSize: 14 }}>
            linkedin.com/in/amandaricher
          </span>
        </a>
      </div>
    </div>
  );

  // ─────────────────────────────────────────────
  // TECH & DIGITAL PRACTICE TAB
  // ─────────────────────────────────────────────
  const TechTab = () => (
    <div className="anim-in" style={{ padding: '32px 22px 110px', maxWidth: 700, margin: '0 auto' }}>
      <TabHeader c={c} label="Tech & Digital Practice" tagline="Working software I direct, test, and ship using AI tools: deployed tools for the field, not prototypes." color={c.coral} />

      {/* framing */}
      <p className="font-body" style={{ marginTop: 20, fontSize: 15, color: c.ink, lineHeight: 1.6 }}>
        I build real applications by directing AI tools, making the design and product
        calls, testing, debugging, and deploying. The result is a growing set of working
        tools that serve displaced and unhoused communities and the people who advocate
        alongside them.
      </p>

      {/* tools I work with */}
      <div style={{ marginTop: 20 }}>
        <div className="font-mono" style={{ fontSize: 12, color: c.inkLight, letterSpacing: '0.22em', textTransform: 'uppercase', marginBottom: 8 }}>
          Tools I work with
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {techTools.map((t, i) => (
            <span key={i} className="font-body" style={{
              fontSize: 12, color: c.ink, padding: '4px 10px',
              border: `1px solid ${c.coral}`, borderRadius: 999, background: c.cream,
            }}>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* projects */}
      <div style={{ marginTop: 28 }}>
        {techProjects.map((p, i) => (
          <div key={i} style={{
            background: `${p.draft ? c.sun : c.coral}${p.draft ? '33' : '17'}`, borderRadius: 20,
            padding: '18px', marginBottom: 12,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
              <div className="font-mono" style={{ fontSize: 12, color: c.coral, textTransform: 'uppercase', letterSpacing: '0.22em' }}>
                {p.kind}
              </div>
              {p.badge && (
                <span className="font-mono" style={{
                  fontSize: 12, color: c.gold, textTransform: 'uppercase', letterSpacing: '0.16em',
                  border: `1px solid ${c.gold}`, borderRadius: 999, padding: '3px 8px', flexShrink: 0,
                }}>
                  {p.badge}
                </span>
              )}
            </div>
            <div className="font-display" style={{ fontSize: 19, color: c.ink, fontWeight: 500, lineHeight: 1.2, marginTop: 6, fontStyle: 'italic' }}>
              {p.title}
            </div>
            <p className="font-body" style={{ fontSize: 14, color: c.inkSoft, lineHeight: 1.5, margin: '6px 0 0' }}>
              {p.blurb}
            </p>

            {p.proof && (
              <div style={{ marginTop: 10 }}>
                {p.proof.map((x, j) => (
                  <div key={j} style={{ display: 'flex', gap: 9, marginBottom: 6 }}>
                    <span style={{ flexShrink: 0, marginTop: 7, width: 5, height: 5, borderRadius: '50%', background: c.coral }} />
                    <span className="font-body" style={{ fontSize: 13, color: c.ink, lineHeight: 1.45 }}>{x}</span>
                  </div>
                ))}
              </div>
            )}

            {p.tools && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
                {p.tools.map((t, j) => (
                  <span key={j} className="font-mono" style={{
                    fontSize: 12, color: c.inkLight, textTransform: 'uppercase', letterSpacing: '0.12em',
                    border: `1px solid ${c.line}`, borderRadius: 6, padding: '4px 8px',
                  }}>
                    {t}
                  </span>
                ))}
              </div>
            )}

            {p.link && (
              <a href={p.link.url} target="_blank" rel="noopener noreferrer" className="font-mono" style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase',
                color: c.coral, textDecoration: 'none',
                border: `1px solid ${c.coral}`, borderRadius: 999, padding: '8px 14px', marginTop: 12,
              }}>
                {p.link.label}
                <ExternalLink size={12} />
              </a>
            )}

            {p.draft && (
              <div className="font-mono" style={{ fontSize: 12, color: c.gold, letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: 12 }}>
                Draft · details to confirm
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  // ─────────────────────────────────────────────
  // RENDER
  // ─────────────────────────────────────────────
  const renderTab = () => {
    switch (activeTab) {
      case 'nexus':      return <NexusTab />;
      case 'governance': return <GovernanceTab />;
      case 'writing':    return <WritingTab />;
      case 'newsletter': return <NewsletterTab />;
      case 'art':        return <ArtTab />;
      case 'courses':    return <CoursesTab />;
      case 'tech':       return <TechTab />;
      case 'about':      return <AboutTab />;
      case 'work':       return <WorkTab />;
      default:           return <NexusTab />;
    }
  };

  return (
    <div style={{ background: c.frame, minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      <style dangerouslySetInnerHTML={{ __html: fontStack }} />
      <div className="grain" />

      {/* desktop layout wrapper */}
      <div className="app-shell" style={{
        position: 'relative', zIndex: 2,
        display: 'flex',
        minHeight: '100vh',
        opacity: mounted ? 1 : 0,
        transition: 'opacity 0.4s ease',
      }}>
        {/* desktop side nav */}
        <style>{`
          @media (min-width: 700px) {
            .mobile-bottom-nav { display: none !important; }
            .desktop-side-nav { display: flex !important; }
            .main-content { max-width: none !important; padding-bottom: 60px !important; }
          }
          @media (max-width: 699px) {
            .desktop-side-nav { display: none !important; }
          }
        `}</style>

        <div className="desktop-side-nav" style={{
          display: 'none',
          flexDirection: 'column',
          width: 220,
          flexShrink: 0,
          position: 'sticky',
          top: 0,
          height: '100vh',
          background: c.sidebarBg,
          padding: '40px 24px',
          justifyContent: 'space-between',
        }}>
          <div>
            <div className="font-display" style={{ fontSize: 19, color: 'rgba(244,240,234,0.9)', fontStyle: 'italic', fontWeight: 500, marginBottom: 2 }}>
              Amanda J.
            </div>
            <div className="font-display" style={{ fontSize: 19, color: c.nameTealLight, fontStyle: 'italic', fontWeight: 500, marginBottom: 36 }}>
              Richer
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {tabs.filter(t => t.id !== 'courses').map(t => {
                const active = activeTab === t.id;
                return (
                  <a key={t.id}
                    href={pages[t.id].path}
                    onClick={e => goToTab(e, t.id)}
                    style={{
                      background: active ? 'rgba(199,162,74,0.16)' : 'transparent',
                      border: 'none', cursor: 'pointer',
                      textAlign: 'left', textDecoration: 'none', font: '13.3333px Arial',
                      padding: '11px 14px',
                      borderRadius: 6,
                      borderLeft: active ? `3px solid ${c.sidebarActive}` : '3px solid transparent',
                      color: active ? c.sidebarActive : c.sidebarText,
                      transition: 'all 0.18s ease',
                    }}>
                    <span className="font-mono" style={{
                      fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.18em',
                      fontWeight: active ? 600 : 400,
                    }}>
                      {t.label}
                    </span>
                  </a>
                );
              })}
            </div>
            {/* Work With Me — the one solid-gold item, so it reads as the primary action */}
            <a href={onNewsletter ? nominateUrl : pages.work.path}
              onClick={e => { if (!onNewsletter) goToTab(e, 'work'); }}
              style={{
                marginTop: 20, width: '100%', cursor: 'pointer',
                background: c.sun, border: `1px solid ${c.sun}`,
                textAlign: 'left', padding: '11px 14px', borderRadius: 8, textDecoration: 'none',
                color: c.ink, display: 'flex', alignItems: 'center', gap: 8,
                boxShadow: activeTab === 'work' ? `0 0 0 2px ${c.sidebarBg}, 0 0 0 4px ${c.sun}` : 'none',
              }}>
              <Handshake size={14} color={c.ink} strokeWidth={2} style={{ flexShrink: 0 }} />
              <span className="font-mono" style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.18em', fontWeight: 700, flex: 1 }}>
                {primaryLabel}
              </span>
            </a>
            {/* Courses — set apart below the other tabs, links to the course platform */}
            <a
              href="https://courses.amandaricher.com"
              target="_blank" rel="noopener noreferrer"
              style={{
                marginTop: 10, width: '100%',
                background: 'rgba(255,255,255,0.16)',
                border: '1px solid rgba(255,255,255,0.85)', cursor: 'pointer',
                textAlign: 'left', padding: '11px 14px', borderRadius: 8,
                color: '#FFFFFF', transition: 'all 0.18s ease', textDecoration: 'none',
                display: 'flex', alignItems: 'center', gap: 8,
              }}>
              <GraduationCap size={14} color="#FFFFFF" strokeWidth={2} style={{ flexShrink: 0 }} />
              <span className="font-mono" style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.18em', fontWeight: 600, flex: 1 }}>
                Courses
              </span>
              <ExternalLink size={12} color="#FFFFFF" style={{ flexShrink: 0 }} />
            </a>
          </div>
          <div className="font-mono" style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', letterSpacing: '0.14em', lineHeight: 1.8, textTransform: 'uppercase' }}>
            Seattle, WA<br />
            She / Her
          </div>
        </div>

        {/* main scroll area */}
        <div className="main-content" style={{ flex: 1, background: c.cream, minHeight: '100vh' }}>
          {renderTab()}
        </div>
      </div>

      {/* bottom sheet for ecomap */}
      <NodeSheet />

      {/* Work With Me — floating button on mobile, so it's reachable from every tab */}
      {activeTab !== 'work' && (
        <button className="mobile-bottom-nav" onClick={primaryAction}
          aria-label={primaryLabel}
          style={{
            position: 'fixed', right: 14, bottom: 78, zIndex: 41,
            background: c.sun, border: 'none', borderRadius: 999, cursor: 'pointer',
            padding: '10px 16px', color: c.ink,
            display: 'flex', alignItems: 'center', gap: 7,
            boxShadow: '0 4px 14px rgba(0,0,0,0.18)',
          }}>
          <Handshake size={15} color={c.ink} strokeWidth={2} />
          <span className="font-mono" style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.16em', fontWeight: 700 }}>
            {primaryLabel}
          </span>
        </button>
      )}

      {/* bottom nav — mobile only */}
      <div className="mobile-bottom-nav" style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        background: `${c.cream}f5`,
        backdropFilter: 'blur(12px)',
        borderTop: `1px solid ${c.line}`,
        zIndex: 40,
      }}>
        <div style={{
          maxWidth: 560, margin: '0 auto',
          display: 'flex', flexWrap: 'wrap', justifyContent: 'center', rowGap: 4,
          padding: '8px 4px 14px',
        }}>
          {tabs.map(t => {
            const active = activeTab === t.id;
            return (
              <a key={t.id}
                href={pages[t.id].path}
                onClick={e => goToTab(e, t.id)}
                style={{
                  background: 'transparent', border: 'none', cursor: 'pointer', textDecoration: 'none',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
                  flex: '0 0 25%', padding: '4px 3px',
                  color: active ? t.color : c.inkLight,
                  transition: 'color 0.2s ease',
                }}>
                <div style={{
                  width: 8, height: 8, borderRadius: '50%',
                  background: active ? t.color : 'transparent',
                  border: active ? 'none' : `1px solid ${c.inkLight}`,
                  transition: 'all 0.2s ease',
                }} />
                <span className="font-mono" style={{
                  fontSize: 12, textTransform: 'uppercase',
                  letterSpacing: '0.04em', fontWeight: active ? 500 : 400,
                }}>
                  {t.short || t.label}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────
function Section({ c, label, body, accent }) {
  return (
    <div style={{ marginTop: 14 }}>
      <div className="font-mono" style={{ fontSize: 12, color: c.inkLight, textTransform: 'uppercase', letterSpacing: '0.22em', marginBottom: 6 }}>
        {label}
      </div>
      <div className="font-body" style={{ fontSize: 14.5, color: c.ink, lineHeight: 1.55, padding: '10px 14px', background: `${accent}1A`, borderRadius: 14 }}>
        {body}
      </div>
    </div>
  );
}

function TabHeader({ c, label, tagline, color }) {
  return (
    <div style={{ position: 'relative' }}>
      <div className="font-mono" style={{ position: 'relative', fontSize: 12, color: c.inkLight, letterSpacing: '0.28em', textTransform: 'uppercase', marginBottom: 10 }}>
        Section · {label}
      </div>
      <h2 className="font-display" style={{
        position: 'relative', margin: 0, fontSize: 36, fontWeight: 400, color: c.ink, letterSpacing: '-0.01em',
        fontStyle: 'italic',
      }}>
        {label}
      </h2>
      <div style={{ height: 14 }} />
      <p className="font-body" style={{ position: 'relative', fontSize: 15, color: c.inkSoft, lineHeight: 1.55, margin: 0, maxWidth: 360 }}>
        {tagline}
      </p>
    </div>
  );
}
