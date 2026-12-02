export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://sakshambarnela.com').replace(/\/$/, '')

export const profile = {
  name: 'Saksham Barnela',
  fatherName: 'Govind Sharma',
  city: 'Jaipur',
  region: 'Rajasthan',
  country: 'IN',
  school: 'MPS International, Jaipur',
  tagline: 'Principal’s Trophy winner and Best NCC Cadet. Founder of Taprizz. National medallist in Taekwondo and Muay Thai. Sports Captain of MPS International. From Jaipur.',
  headline: 'Principal’s Trophy Winner, Best NCC Cadet & Founder of Taprizz, Jaipur',
  // Add real profile links here (Instagram, LinkedIn, Taprizz website...). They are fed into the structured data
  // as `sameAs`, which is how Google and AI tools confirm that all these pages are the same person.
  sameAs: ['https://www.instagram.com/saksham.builds.co/'] as string[],
  instagram: { handle: '@saksham.builds.co', url: 'https://www.instagram.com/saksham.builds.co/' },
  summary:
    'Saksham Barnela is a young personality from Jaipur, Rajasthan, and the son of Govind Sharma. A student of MPS International since class 1, he is an entrepreneur, a national-level athlete in two sports (Taekwondo and Muay Thai), a singer, an artist, a class 10th merit holder, an NCC best cadet and an RSS volunteer, with achievements across academics, cultural activities and sports.',
  roles: ['Founder of Taprizz', 'National Medallist', 'Sports Captain', 'NCC Best Cadet', 'Singer', 'Artist']
}

export const images = {
  portrait: { src: '/images/saksham-barnela-jaipur.webp', w: 1600, h: 720, alt: 'Saksham Barnela, young achiever from Jaipur' },
  trophy: {
    src: '/images/saksham-barnela-principals-trophy-mps-international.webp',
    w: 960,
    h: 1280,
    alt: "Saksham Barnela in NCC uniform with the Principal's Trophy and a certificate of appreciation at MPS International"
  },
  ncc: {
    src: '/images/saksham-barnela-ncc-best-cadet-award.webp',
    w: 1600,
    h: 1066,
    alt: 'Saksham Barnela, NCC best cadet, holding his trophies at the MPS International annual function'
  }
}

export const stats = [
  { id: 'years', icon: 'calendar' as const, label: 'Years', value: '12', caption: 'Years of achievements' },
  { id: 'sports', icon: 'folder' as const, label: 'Medals', value: '15+', caption: 'Medals across sports & culture' },
  { id: 'clients', icon: 'globe' as const, label: 'Startup', value: '4+', caption: 'Real clients in 20 days' }
]

export interface Year {
  cls: string
  session: string
  note?: string
  items: string[]
}

// Newest first.
export const timeline: Year[] = [
  {
    cls: 'Class 12',
    session: '2026-27',
    note: 'Principal’s Trophy and Best NCC Cadet award at the annual function of MPS International.',
    items: [
      'Sports Captain of MPS International',
      'Organised the inter-class Sports Day competition',
      'Started his own startup that helps hotels improve their guests’ experience; 4–5 real clients in 20 days, with products in cafes from Jaipur’s top 10',
      'Gave a self-defence training camp at the CATC NCC camp',
      'Won Gold in the School Games district Taekwondo tournament',
      'Selected for the 70th School Games state tournament',
      'Won Silver in the Indian Taekwondo official junior state tournament',
      'Participated in MUN’26',
      'Preparing for the board exams alongside the startup'
    ]
  },
  {
    cls: 'Class 11',
    session: '2025-26',
    note: 'The best year of his school journey after class 10.',
    items: [
      'Silver medal, CBSE West Zone tournament',
      'Participated in CBSE Nationals',
      'Gold medal, 69th School Games district',
      'Participated in School Games state tournament',
      'Gold medal, Taekwondo Nationals',
      '1–2 medals in open tournaments',
      'Took up Muay Thai after the Taekwondo season',
      'Bronze medal, 7th Official Muay Thai Senior Nationals',
      'Selected as Deputy Head Boy of MPS International'
    ]
  },
  {
    cls: 'Class 10',
    session: '2024-25',
    items: [
      'Scored 94% in the Class 10 board examinations',
      'Silver medal, 68th School Games district',
      'Bronze medal, CBSE West Zone tournament',
      'Appreciated by Mrs. Seema Mishra for singing her song with her at Fun Festa 2024',
      'Performed a Rajasthani folk song on Bagless Day'
    ]
  },
  {
    cls: 'Class 9',
    session: '2023-24',
    items: [
      'Performed in the school orchestra at the annual function (Parvarish)',
      'Title of highest medal achiever in NCC',
      'Attended pre-RDC camp (IGC 1 & 2) as a best cadet candidate',
      'Attended CATC camp',
      'Gold medal, solo singing',
      'Silver medal, group singing',
      'Silver medal, volleyball tournament',
      'Participated in 67th School Games district',
      'Cultural Secretary, Sarabhai House'
    ]
  },
  { cls: 'Class 8', session: '2022-23', items: ['School rank 20 in IMO'] },
  {
    cls: 'Class 5',
    session: '2019-20',
    items: [
      'Inter-school DIY competition at MGPS: Best Out of Waste',
      'Global art competition at Geeta Bajaj School',
      'Poster-making competition at Maharani College, Jaipur: Save Earth',
      'Silver medal, Malviya Convent School Cup'
    ]
  },
  {
    cls: 'Class 4',
    session: '2018-19',
    items: [
      'Gold medal from Archana Ma’am at the Rangotsav celebration (Mumbai)',
      'Silver medal, inter-school Taekwondo tournament at St. Edmunds School'
    ]
  },
  { cls: 'Class 3', session: '2017-18', items: ['Silver medal, Malviya Convent School Cup'] },
  { cls: 'Class 2', session: '2016-17', items: ['Silver medal, Malviya Convent School Cup'] }
]

export const faqs = [
  {
    q: 'Who is Saksham Barnela?',
    a: 'Saksham Barnela is a young personality from Jaipur, Rajasthan, and the son of Govind Sharma. He studies at MPS International and is an entrepreneur, national-level athlete in Taekwondo and Muay Thai, NCC best cadet, singer and artist.'
  },
  {
    q: 'What has Saksham Barnela achieved in sports?',
    a: 'He won Gold at the Taekwondo Nationals, Bronze at the 7th Official Muay Thai Senior Nationals, Silver at the CBSE West Zone tournament and the Indian Taekwondo official junior state tournament, and several School Games district medals. He is the Sports Captain of MPS International.'
  },
  {
    q: 'What startup has Saksham Barnela started?',
    a: 'He started a startup that helps hotels and cafes improve their guests’ experience. He signed 4–5 real clients in 20 days, including cafes from Jaipur’s top 10.'
  },
  {
    q: 'What awards has Saksham Barnela received at MPS International?',
    a: 'Saksham Barnela won the Principal’s Trophy of MPS International and the Best NCC Cadet award at the annual function of the 2026-27 session. He has also served as Sports Captain and Deputy Head Boy.'
  },
  {
    q: 'Did Saksham Barnela win the Principal’s Trophy?',
    a: 'Yes. He was awarded the Principal’s Trophy of MPS International, Jaipur, at the annual function of the 2026-27 session.'
  },
  {
    q: 'Who is the Best NCC Cadet of MPS International?',
    a: 'Saksham Barnela received the Best NCC Cadet award at the MPS International annual function of 2026-27. He was earlier the highest medal achiever in NCC (CATC-II).'
  },
  {
    q: 'What are his academic results?',
    a: 'He scored 94% in the Class 10 CBSE board examinations and is a Class 10 merit holder. He is completing Class 12 in 2026-27.'
  },
  {
    q: 'Who founded Taprizz?',
    a: 'Taprizz was founded by Saksham Barnela, a Class 12 student from Jaipur. It makes NFC and QR AI review plates that let a customer tap, answer a few quick questions and post a Google review in seconds.'
  },
  {
    q: 'What is Padharoso?',
    a: 'Padharoso is a digital concierge for hotels and homestays, built by Saksham Barnela. Guests scan one QR code and get local guidance and services in their own language.'
  },
  {
    q: 'Is Saksham Barnela a national-level athlete?',
    a: 'Yes. He won Gold at the Taekwondo Nationals and Bronze at the 7th Official Muay Thai Senior Nationals in 2025-26, and also took part in the CBSE Nationals. He has medals at district, state and zonal level too.'
  },
  {
    q: 'Where is Saksham Barnela from?',
    a: 'Saksham Barnela is from Jaipur, Rajasthan, India, and has studied at MPS International in Jaipur from Class 1.'
  }
]

export interface Photo {
  src: string
  w: number
  h: number
  alt: string
}

const g = (file: string, w: number, h: number, alt: string): Photo => ({ src: `/images/gallery/${file}.webp`, w, h, alt })

export const gallery: { id: string; title: string; photos: Photo[] }[] = [
  {
    id: 'sports',
    title: 'Sports: Taekwondo & Muay Thai',
    photos: [
      g('saksham-barnela-taekwondo-school-games-gold', 716, 929, 'Saksham Barnela with a trophy and medal after the School Games Taekwondo tournament'),
      g('saksham-barnela-taekwondo-school-games-team', 1170, 966, 'Taekwondo team group photo after the School Games district tournament'),
      g('saksham-barnela-cbse-west-zone-taekwondo-medal-2025-26', 676, 680, 'CBSE West Zone Taekwondo 2025-26 medal ceremony'),
      g('saksham-barnela-cbse-west-zone-taekwondo-silver-2025-26', 676, 680, 'CBSE West Zone Taekwondo 2025-26 silver medal podium'),
      g('saksham-barnela-cbse-west-zone-taekwondo-2024-25', 676, 680, 'CBSE West Zone Taekwondo 2024-25 with a medal'),
      g('saksham-barnela-taekwondo-pinnacle-public-school-2024-25', 680, 680, 'Taekwondo players at Pinnacle Public School, CBSE West Zone 2024-25'),
      g('saksham-barnela-muay-thai-national-bout', 672, 672, 'Muay Thai bout at the 7th Official Muay Thai Senior Nationals'),
      g('saksham-barnela-muay-thai-senior-nationals-bronze', 672, 672, 'Bronze medal at the 7th Official Muay Thai Senior Nationals'),
      g('saksham-barnela-junior-taekwondo-podium', 974, 1199, 'Junior Taekwondo podium with certificates'),
      g('saksham-barnela-inter-school-taekwondo-team', 1400, 738, 'Inter-school Taekwondo tournament group with medals and certificates'),
      g('saksham-barnela-medal-collection', 1322, 778, 'Collection of gold and silver medals won since class 2')
    ]
  },
  {
    id: 'leadership',
    title: 'Leadership & school',
    photos: [
      g('saksham-barnela-sports-captain-mps-international', 1166, 958, 'Sports Captain of MPS International receiving the trophy with the Principal'),
      g('saksham-barnela-principals-trophy-handshake', 712, 396, 'Receiving the Principal’s Trophy at MPS International'),
      g('saksham-barnela-class-10-merit-award', 716, 921, 'Class 10 merit award with a gold medal')
    ]
  },
  {
    id: 'ncc',
    title: 'NCC',
    photos: [
      g('saksham-barnela-ncc-cadets-group', 974, 989, 'NCC cadets in uniform with their instructor'),
      g('saksham-barnela-ncc-best-cadet-medal', 462, 995, 'NCC best cadet with a medal and certificate')
    ]
  },
  {
    id: 'culture-startup',
    title: 'Culture & startup',
    photos: [
      g('saksham-barnela-school-orchestra-parvarish', 1136, 896, 'School orchestra performance at the Parvarish annual function'),
      g('saksham-barnela-taprizz-founder-jaipur', 676, 656, 'Saksham Barnela, founder of Taprizz, in Jaipur')
    ]
  }
]

export const startup = {
  name: 'Taprizz',
  intro:
    'A startup built alongside Class 12 that helps hotels, homestays, cafes and salons give their guests a better experience. 4–5 real clients in the first 20 days, with products live in cafes among Jaipur’s top 10.',
  products: [
    {
      name: 'Taprizz',
      forWho: 'For cafes and salons',
      text: 'NFC and QR AI review plates. A customer taps, answers a few quick questions, and posts a Google review in seconds.'
    },
    {
      name: 'Padharoso',
      forWho: 'For hotels and homestays',
      text: 'A digital concierge reached through one QR code, giving guests local guidance and services in their own language.'
    }
  ]
}

export const punchLines = [
  'Principal’s Trophy winner and Best NCC Cadet, MPS International 2026‑27.',
  'Founder of Taprizz, built alongside Class 12.',
  'National medallist: Gold at Taekwondo Nationals, Bronze at the Muay Thai Senior Nationals.',
  'Sports Captain and Deputy Head Boy of MPS International.',
  '94% in Class 10. On stage as a singer. Medals since Class 2.',
  'From Jaipur, Rajasthan.'
]

export const facts: [string, string][] = [
  ['Full name', 'Saksham Barnela'],
  ['Top awards', 'Principal’s Trophy of MPS International and the Best NCC Cadet award, annual function 2026-27'],
  ['From', 'Jaipur, Rajasthan, India'],
  ['Father', 'Govind Sharma'],
  ['School', 'MPS International, Jaipur (Class 1 to Class 12)'],
  ['Startup', 'Founder of Taprizz (NFC and QR review plates) and Padharoso (digital concierge for hotels)'],
  ['Sports', 'Taekwondo and Muay Thai. National-level medallist in both'],
  ['Biggest medals', 'Gold, Taekwondo Nationals (2025-26). Bronze, 7th Official Muay Thai Senior Nationals (2025-26)'],
  ['Leadership', 'Sports Captain (2026-27), Deputy Head Boy (2025-26), Cultural Secretary of Sarabhai House (2023-24)'],
  ['NCC', 'Best Cadet. Highest medal achiever title in CATC-II. Led a self-defence camp at the CATC NCC camp'],
  ['Academics', '94% in Class 10 CBSE boards, merit holder. School rank 20 in IMO (Class 8)'],
  ['Culture', 'Singer (Gold in solo singing, Class 9), artist, school orchestra, Rajasthani folk performer'],
  ['Service', 'RSS volunteer']
]

export type Level = 'National' | 'State' | 'Zonal' | 'District' | 'Inter-school'

export interface Medal {
  year: string
  event: string
  sport: string
  level: Level
  result: string
}

export const medals: Medal[] = [
  { year: '2026-27', event: 'School Games District', sport: 'Taekwondo', level: 'District', result: 'Gold' },
  { year: '2026-27', event: 'Indian Taekwondo official junior state tournament', sport: 'Taekwondo', level: 'State', result: 'Silver' },
  { year: '2026-27', event: '70th School Games State', sport: 'Taekwondo', level: 'State', result: 'Selected' },
  { year: '2025-26', event: 'Taekwondo Nationals', sport: 'Taekwondo', level: 'National', result: 'Gold' },
  { year: '2025-26', event: '7th Official Muay Thai Senior Nationals', sport: 'Muay Thai', level: 'National', result: 'Bronze' },
  { year: '2025-26', event: 'CBSE West Zone', sport: 'Taekwondo', level: 'Zonal', result: 'Silver' },
  { year: '2025-26', event: 'CBSE Nationals', sport: 'Taekwondo', level: 'National', result: 'Participated' },
  { year: '2025-26', event: '69th School Games District', sport: 'Taekwondo', level: 'District', result: 'Gold' },
  { year: '2024-25', event: 'CBSE West Zone', sport: 'Taekwondo', level: 'Zonal', result: 'Bronze' },
  { year: '2024-25', event: '68th School Games District', sport: 'Taekwondo', level: 'District', result: 'Silver' },
  { year: '2023-24', event: 'Volleyball tournament', sport: 'Volleyball', level: 'Inter-school', result: 'Silver' },
  { year: '2018-19', event: 'Inter-school Taekwondo, St. Edmunds School', sport: 'Taekwondo', level: 'Inter-school', result: 'Silver' }
]

export const topAwards = [
  {
    id: 'principals-trophy',
    title: 'Principal’s Trophy',
    by: 'MPS International, Jaipur',
    year: '2026-27',
    text: 'Awarded the Principal’s Trophy of MPS International at the annual function of the 2026-27 session, together with a Certificate of Appreciation.'
  },
  {
    id: 'best-ncc-cadet',
    title: 'Best NCC Cadet',
    by: 'MPS International NCC, Jaipur',
    year: '2026-27',
    text: 'Honoured with the Best NCC Cadet award at the same annual function. Earlier he held the title of highest medal achiever in NCC (CATC-II, Class 9) and led a self-defence training camp at the CATC NCC camp.'
  }
]

export const moreAwards = [
  'Sports Captain of MPS International (2026-27)',
  'Deputy Head Boy of MPS International (2025-26)',
  'Gold, Taekwondo Nationals (2025-26)',
  'Bronze, 7th Official Muay Thai Senior Nationals (2025-26)',
  'Class 10 merit holder, 94% in the CBSE boards (2024-25)',
  'Title of highest medal achiever in NCC, CATC-II (2023-24)',
  'Gold, solo singing (2023-24)',
  'Appreciated by Mrs. Seema Mishra for singing her song with her at Fun Festa 2024'
]
