import pi4DeskSetupImg from '../assets/images/pi4_desk_setup_1796353747306.jpg';

export type ProjectCategory = '3D' | 'Coding' | 'Hardware';

export interface ProjectPhoto {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectGalleryEntry {
  projectId: string;
  photoIndex: number;
  photo: ProjectPhoto;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  tools: string[];
  year: string;
  summary: string;
  image: string;
  imageAlt: string;
  gallery?: ProjectPhoto[];
  photoLabelPrefix?: string;
  whatIDid: string[];
  whatILearned: string;
  honestNote: string;
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
}

export interface SpCourse {
  code: string;
  name: string;
  elr2b2Range: string;
  plannedIntake: number;
  officialOverview: string;
  whyItFits: string;
}

export interface PiNoteTab {
  id: string;
  label: string;
  heading: string;
  points: string[];
  commandExample: string;
}

const PHONE_HOLDER_PHOTOS: ProjectPhoto[] = [
  {
    src: './assets/aistudio/WhatsApp_Image_2026-12-04_at_11.13.56_AM_c466046b.jpeg',
    alt: '3D-printed black phone holder front three-quarter view showing angled backrest and charging cable slot',
    caption: 'Phone holder — front angle showing backrest and charging cable hole',
  },
  {
    src: './assets/aistudio/WhatsApp_Image_2026-12-04_at_11.13.55_AM_98e64725.jpeg',
    alt: '3D-printed black phone holder left side profile showing tilt angle and base',
    caption: 'Phone holder — left profile showing support angle',
  },
  {
    src: './assets/aistudio/WhatsApp_Image_2026-12-04_at_11.13.57_AM__1__344ff883.jpeg',
    alt: '3D-printed black phone holder right side profile showing printed layer texture',
    caption: 'Phone holder — right profile showing base footprint and layer finish',
  },
];

const SHOWER_HOLDER_PHOTOS: ProjectPhoto[] = [
  {
    src: './assets/aistudio/WhatsApp_Image_2026-12-05_at_9.35.57_AM__1__e89e8d92.jpeg',
    alt: '3D-printed black shower shampoo tray holding three pump bottles in the shower room',
    caption: 'Shower shampoo holder — holding three full pump bottles on the rail',
  },
  {
    src: './assets/aistudio/WhatsApp_Image_2026-12-05_at_9.35.57_AM__2__8b329c00.jpeg',
    alt: '3D-printed black shower shampoo tray front view showing two square drainage grids and center hole',
    caption: 'Shower shampoo holder — drainage grid layout and center opening',
  },
];

const TOILET_FLUSH_PHOTOS: ProjectPhoto[] = [
  {
    src: './assets/aistudio/WhatsApp_Image_2026-12-05_at_9.35.57_AM_e651568d.jpeg',
    alt: '3D-printed grey toilet flush button installed inside the chrome cistern ring',
    caption: 'Toilet flush button — printed cap installed inside the chrome bezel',
  },
  {
    src: './assets/aistudio/WhatsApp_Image_2026-12-05_at_9.35.56_AM_f10add10.jpeg',
    alt: 'Underside of the 3D-printed grey toilet flush button showing the stem sleeve next to the cistern pin',
    caption: 'Toilet flush button — hollow stem underside next to the cistern pin',
  },
];

export const VALEBOUND_SCREENSHOTS: ProjectPhoto[] = [
  {
    src: './assets/valebound/valebound_title.png',
    alt: 'Valebound title screen showing Vesper the Lantern Nomad, Start Adventure, and Select Stage 1/10',
    caption: 'Title screen — Vesper the Lantern Nomad and 10-shrine stage selector',
  },
  {
    src: './assets/valebound/valebound_gameplay_1.png',
    alt: 'Valebound gameplay in Stage 1 Whispering Meadow showing player HUD, hearts, bolts, and slime combat',
    caption: 'Stage 1: Whispering Meadow — live combat, HP hearts, and bolt ammo HUD',
  },
  {
    src: './assets/valebound/valebound_gameplay_2.png',
    alt: 'Valebound gameplay showing +12 XP gained, gold counter, and firing a yellow Lantern Bolt projectile',
    caption: 'Progression & combat — gaining XP, collecting gold, and firing Lantern Bolts',
  },
];

const THREE_HVIA_SCREENSHOTS: ProjectPhoto[] = [
  {
    src: './assets/projects/3hvia_hub.png',
    alt: '3H VIA Biodiversity and Ecosystems Explorer information hub showing species cards',
    caption: '3H VIA — Ecosystem & Species Information Hub (Sec 3 VIA)',
  },
  {
    src: './assets/projects/3hvia_quiz.png',
    alt: '3H VIA Ecosystem Knowledge Challenge quiz tab with multiple choice options',
    caption: '3H VIA — Interactive Ecosystem Knowledge Challenge mini-game',
  },
];

const ECOCYCLE_SCREENSHOTS: ProjectPhoto[] = [
  {
    src: './assets/projects/ecocycle_study.png',
    alt: 'EcoCycle SG Study Zone showing Blue Commingled Bin and Contamination Red Flags',
    caption: 'EcoCycle SG — Recycle Right Knowledge Hub (Sec 3 CID)',
  },
  {
    src: './assets/projects/ecocycle_arcade.png',
    alt: 'EcoCycle SG Arcade Arena showing 5 recycling game pipelines and Blue Bin sorter',
    caption: 'EcoCycle SG — 5-pipeline recycling sorting game arena',
  },
];

export const CLASS_PROJECT_SCREENSHOTS: ProjectGalleryEntry[] = [
  { projectId: '3h-via', photoIndex: 0, photo: THREE_HVIA_SCREENSHOTS[0] },
  { projectId: '3h-via', photoIndex: 1, photo: THREE_HVIA_SCREENSHOTS[1] },
  { projectId: 'ecocycle-sg', photoIndex: 0, photo: ECOCYCLE_SCREENSHOTS[0] },
  { projectId: 'ecocycle-sg', photoIndex: 1, photo: ECOCYCLE_SCREENSHOTS[1] },
];

export const PRINT_GALLERY: ProjectGalleryEntry[] = [
  ...PHONE_HOLDER_PHOTOS.map((photo, photoIndex) => ({
    projectId: '3d-phone-holder',
    photoIndex,
    photo,
  })),
  ...SHOWER_HOLDER_PHOTOS.map((photo, photoIndex) => ({
    projectId: '3d-shower-holder',
    photoIndex,
    photo,
  })),
  ...TOILET_FLUSH_PHOTOS.map((photo, photoIndex) => ({
    projectId: '3d-toilet-flush',
    photoIndex,
    photo,
  })),
];

export const PROFILE = {
  brandTitle: 'Portfolio',
  fullName: 'Tan Yuan Jie',
  school: 'River Valley High School',
  kicker: 'Tan Yuan Jie · River Valley High School · SP EAE',
  headline: 'Building things in 3D, code, and Linux systems.',
  intro:
    'I am Tan Yuan Jie, a student from River Valley High School applying to Singapore Polytechnic through EAE. Outside school, I 3D-print practical parts and repairs at home, build web apps and games—including Valebound, 3H VIA, and EcoCycle SG—and run a local monerod node and P2Pool mini server on my Raspberry Pi 4.',
  email: 'tan_yuan_jie@students.edu.sg',
  githubUrl: 'https://github.com/yuanjietan2011-creator',
  heroImage: pi4DeskSetupImg,
  heroImageAlt: 'Raspberry Pi 4 with heatsink and fan connected on a wooden study desk',
  heroCaption: 'Raspberry Pi 4 desk setup running monerod and a P2Pool mini server for my other PCs.',
};

export const FOCUS_AREAS = [
  {
    index: '01.',
    title: '3D Design & Printing',
    description:
      'Modeling practical parts and household fixes—like a desk phone stand, shower shampoo tray, and replacement toilet flush button.',
  },
  {
    index: '02.',
    title: 'Coding & Class Projects',
    description:
      'Building Valebound in TypeScript/Canvas alongside Sec 3 class sites (3H VIA) and CID apps (EcoCycle SG) on GitHub Pages.',
  },
  {
    index: '03.',
    title: 'Raspberry Pi 4 Server',
    description:
      'Running monerod and a P2Pool mini server on headless Linux so my other PCs can connect over LAN to mine.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'valebound-app',
    title: 'Valebound: The Ten Shrines',
    category: 'Coding',
    tools: ['React', 'TypeScript', 'HTML5 Canvas', 'Web Audio'],
    year: '2026',
    photoLabelPrefix: 'Screen',
    summary:
      'A 2D side-scrolling RPG platformer where you guide Vesper the Lantern Nomad across 10 procedural shrine stages, fighting guardians, leveling up, and collecting relics.',
    image: VALEBOUND_SCREENSHOTS[0].src,
    imageAlt: VALEBOUND_SCREENSHOTS[0].alt,
    gallery: VALEBOUND_SCREENSHOTS,
    whatIDid: [
      'Built a custom HTML5 Canvas 2D renderer, tile physics engine, and procedural stage generator covering 10 themed biomes from Whispering Meadow to Citadel of the Ash King.',
      'Implemented RPG mechanics including XP leveling, gold, healing potions (Q), 5-shot Lantern Bolt firing (F) with reload timing (C), and passive relics like Windstrider Boots and Sunstone Sigil.',
      'Added procedural Web Audio API background music and 14 synthesized sound effects, mobile touch controls, and localStorage stage progress saving.',
    ],
    whatILearned:
      'Splitting physics, level generation, RPG stat math, and Canvas rendering into separate TypeScript modules made the game much easier to debug and tune.',
    honestNote:
      'All graphics and sound effects are generated directly in TypeScript and Canvas code rather than external sprite sheets, keeping the build lightweight on GitHub Pages.',
    liveUrl: 'https://yuanjietan2011-creator.github.io/Valebound/',
    liveLabel: 'Play Valebound Live',
    repoUrl: 'https://github.com/yuanjietan2011-creator/Valebound',
  },
  {
    id: '3h-via',
    title: '3H VIA — Biodiversity Explorer',
    category: 'Coding',
    tools: ['HTML', 'CSS', 'JavaScript', 'Sec 3 VIA'],
    year: '2026',
    photoLabelPrefix: 'Screen',
    summary:
      'Built for my Sec 3 Class 3H Values-in-Action (VIA) project—an interactive website exploring biodiversity, species adaptations, and an ecosystem quiz.',
    image: THREE_HVIA_SCREENSHOTS[0].src,
    imageAlt: THREE_HVIA_SCREENSHOTS[0].alt,
    gallery: THREE_HVIA_SCREENSHOTS,
    whatIDid: [
      'Built a three-tab layout featuring an Information Hub with 6 species profiles (Mangroves, Black Pacu, Madagascan Ocotillo, Moss & Mycorrhizal Fungi, Grass Trees, and Lithops).',
      'Added a Photo Gallery tab displaying field images of the featured organisms.',
      'Programmed an interactive Ecosystem Knowledge Challenge mini-game with a progress bar, instant feedback, and final score screen.',
    ],
    whatILearned:
      'Structuring educational content into tabbed sections and handling quiz state in vanilla JavaScript helped make our class VIA project easier for visitors to explore.',
    honestNote:
      'Written in plain HTML, CSS, and JavaScript without any external frameworks so it loads quickly and stays easy to maintain on GitHub Pages.',
    liveUrl: 'https://yuanjietan2011-creator.github.io/3H-VIA/',
    liveLabel: 'Open 3H VIA Site',
    repoUrl: 'https://github.com/yuanjietan2011-creator/3H-VIA',
  },
  {
    id: 'ecocycle-sg',
    title: 'EcoCycle SG (Sec 3 CID)',
    category: 'Coding',
    tools: ['HTML', 'CSS', 'JavaScript', 'Sec 3 CID'],
    year: '2026',
    photoLabelPrefix: 'Screen',
    summary:
      'Built for my Sec 3 CID project—an interactive Singapore recycling study hub and 5-mode sorting game covering Blue Bins, rinsing, EPR returns, and e-waste.',
    image: ECOCYCLE_SCREENSHOTS[0].src,
    imageAlt: ECOCYCLE_SCREENSHOTS[0].alt,
    gallery: ECOCYCLE_SCREENSHOTS,
    whatIDid: [
      'Built a Study Zone summarizing Singapore’s Blue Commingled Bin guidelines and common contamination red flags.',
      'Created an Arcade Arena with 5 sorting games (Blue Bin, Rinse & Dry, EPR Container Return / Reverse Vending Machines, Hazard Rejection, and E-Waste) containing 15 items each.',
      'Added Training and 30-second Live Time-Trial modes, streak multipliers, and an XP progress bar in JavaScript.',
    ],
    whatILearned:
      'Managing randomized item queues, countdown timers, and streak logic across five distinct rule sets gave me solid practice structuring JavaScript game state.',
    honestNote:
      'Designed for my Sec 3 CID project to turn Recycle Right guidelines into something classmates could actively test themselves on.',
    liveUrl: 'https://yuanjietan2011-creator.github.io/ecocycle-sg/',
    liveLabel: 'Play EcoCycle SG',
    repoUrl: 'https://github.com/yuanjietan2011-creator/ecocycle-sg',
  },
  {
    id: '3d-phone-holder',
    title: '3D-Printed Desk Phone Holder',
    category: '3D',
    tools: ['3D Modeling', '3D Printing', 'Functional Design'],
    year: '2026',
    photoLabelPrefix: 'Angle',
    summary:
      'A solid desk stand I modeled and printed with an angled backrest, front lip, and a cutout hole for a charging cable.',
    image: PHONE_HOLDER_PHOTOS[0].src,
    imageAlt: PHONE_HOLDER_PHOTOS[0].alt,
    gallery: PHONE_HOLDER_PHOTOS,
    whatIDid: [
      'Designed a tilted backrest and base footprint so a phone stays upright without tipping.',
      'Added a front retaining ledge with a centered cable pass-through hole so the phone can charge while resting on the stand.',
      'Printed the part in black filament and checked all three angles for balance, lip height, and surface finish.',
    ],
    whatILearned:
      'Practical 3D design is mostly about clearance and geometry—making sure the angle feels comfortable to look at while keeping the center of gravity over the base.',
    honestNote:
      'The top layer lines on the base are visible up close, which showed me how print orientation and infill settings affect both strength and surface look.',
  },
  {
    id: '3d-shower-holder',
    title: '3D-Printed Shower Shampoo Holder',
    category: '3D',
    tools: ['3D Modeling', '3D Printing', 'Measurement'],
    year: '2026',
    photoLabelPrefix: 'Photo',
    summary:
      'A two-section shower tray with a square drainage grid and center circular slot, sized to fit onto a bathroom rail and hold multiple shampoo bottles.',
    image: SHOWER_HOLDER_PHOTOS[0].src,
    imageAlt: SHOWER_HOLDER_PHOTOS[0].alt,
    gallery: SHOWER_HOLDER_PHOTOS,
    whatIDid: [
      'Measured the existing metal shower rail so the tray could sit securely above the hanging cleaning brushes.',
      'Built two recessed compartments with square drainage holes so water drains cleanly under full-sized shampoo and body foam bottles.',
      'Included a circular cutout in the middle bridge and tested it in daily use holding three pump bottles.',
    ],
    whatILearned:
      'Designing for a wet bathroom environment requires thinking about load weight, drainage cutouts, and fitting around hardware that already exists.',
    honestNote:
      'Testing it loaded with heavy pump bottles proved the rail mount and tray walls were rigid enough for everyday use.',
  },
  {
    id: '3d-toilet-flush',
    title: '3D-Printed Toilet Flush Button',
    category: '3D',
    tools: ['3D Modeling', '3D Printing', 'Functional Repair'],
    year: '2026',
    photoLabelPrefix: 'Photo',
    summary:
      'A replacement circular flush button modeled and 3D-printed with an inner hollow stem sleeve to fit directly onto the cistern actuator rod.',
    image: TOILET_FLUSH_PHOTOS[0].src,
    imageAlt: TOILET_FLUSH_PHOTOS[0].alt,
    gallery: TOILET_FLUSH_PHOTOS,
    whatIDid: [
      'Measured the chrome bezel opening and the diameter of the exposed white plastic actuator rod.',
      'Modeled a circular cap with a hollow cylindrical sleeve on the underside so it slides onto the rod without wobbling.',
      'Printed the part in grey filament and fitted it smoothly into the chrome ring.',
    ],
    whatILearned:
      'Printing functional household repairs depends on getting tight mechanical tolerances right—just a fraction of a millimeter decides whether the button slides freely or binds.',
    honestNote:
      'A simple 3D-printed replacement part fixed the cistern button directly instead of replacing the entire flush assembly.',
  },
  {
    id: 'pi4-p2pool-server',
    title: 'Raspberry Pi 4 Monerod & P2Pool Mini Server',
    category: 'Hardware',
    tools: ['Raspberry Pi 4', 'monerod', 'P2Pool Mini', 'Linux / SSH'],
    year: '2026',
    summary:
      'Running monerod and a P2Pool mini server on a headless Raspberry Pi 4 so my other PCs can connect over LAN to mine without centralized pools.',
    image: pi4DeskSetupImg,
    imageAlt: 'Raspberry Pi 4 connected via Ethernet and USB-C power on a study desk',
    whatIDid: [
      'Set up 64-bit Raspberry Pi OS Lite with wired Ethernet and headless SSH access so the board runs quietly on my local network.',
      'Configured monerod to sync blockchain data locally and paired it with a P2Pool mini server.',
      'Pointed miners on my other PCs to the Raspberry Pi 4 over LAN, while keeping the Pi cooled with a heatsink and 5V fan.',
    ],
    whatILearned:
      'Hosting my own node and pool server taught me how peer-to-peer syncing, local network ports, Linux background services, and SSH administration work in practice.',
    honestNote:
      'The Raspberry Pi 4 itself does not mine—its ARM CPU stays dedicated to serving monerod and P2Pool mini while my other PCs handle the mining work.',
  },
];

export const PI_NOTES: PiNoteTab[] = [
  {
    id: 'node-pool',
    label: 'Node & P2Pool Mini',
    heading: 'Hosting monerod and P2Pool mini at home',
    points: [
      'My Raspberry Pi 4 runs monerod (the Monero daemon) locally so blockchain verification stays on my own hardware instead of relying on a remote node.',
      'Alongside monerod, it runs a P2Pool mini server so my other desktop PCs can connect over the local network to mine.',
      'Wired Ethernet keeps block syncing and share propagation stable without Wi-Fi drops.',
    ],
    commandExample: 'ss -tulpn | grep -E "18081|3333"  # verify monerod RPC & P2Pool mini ports',
  },
  {
    id: 'linux',
    label: 'Linux & Cooling',
    heading: 'Keeping an always-on headless server stable',
    points: [
      'Installed 64-bit Raspberry Pi OS Lite without a desktop environment to leave more RAM available for monerod and P2Pool.',
      'Managed everything remotely from my main PC over SSH rather than keeping a monitor and keyboard attached.',
      'Added an aluminum heatsink and 5V fan on the GPIO pins so sustained syncing and disk I/O stay cool.',
    ],
    commandExample: 'vcgencmd measure_temp  # check SoC temperature remotely over SSH',
  },
  {
    id: 'purpose',
    label: 'Why Run It?',
    heading: 'Learning networking and decentralized systems',
    points: [
      'The Pi 4 is not doing the mining itself—it acts as a low-power server that coordinates jobs and shares for my other PCs.',
      'Setting up monerod and P2Pool mini taught me how peer-to-peer networks, local IP routing, ports, and Linux processes interact.',
      'That hands-on troubleshooting is what pushed me toward cybersecurity, AI systems, and electronics engineering at SP.',
    ],
    commandExample: 'htop  # monitor CPU and memory load of monerod and p2pool live',
  },
];

export const SP_COURSES: SpCourse[] = [
  {
    code: 'S30',
    name: 'Diploma in Applied AI & Analytics',
    elr2b2Range: '5 to 8',
    plannedIntake: 80,
    officialOverview:
      'Uses programmes to analyze data and create intelligent solutions, teaching AI, data science, and machine learning fundamentals.',
    whyItFits:
      'I want to build on my coding interest to understand how data models and machine learning systems are actually trained and evaluated.',
  },
  {
    code: 'S54',
    name: 'Diploma in Cybersecurity & Digital Forensics',
    elr2b2Range: '5 to 11',
    plannedIntake: 100,
    officialOverview:
      'Focuses on protecting data and systems from cyber threats, defending against attacks, and solving technical security problems.',
    whyItFits:
      'Running monerod and P2Pool mini on Linux over SSH and managing local network ports made me want to study system and network security properly.',
  },
  {
    code: 'S99',
    name: 'Diploma in Electrical & Electronic Engineering',
    elr2b2Range: '5 to 15',
    plannedIntake: 185,
    officialOverview:
      'Combines programming and electrical engineering skills to develop intelligent systems, IoT devices, and energy solutions.',
    whyItFits:
      'Tinkering with Raspberry Pi 4 hardware, cooling, power draw, and 3D-printed functional parts connects directly to hands-on electronics and embedded code.',
  },
];
