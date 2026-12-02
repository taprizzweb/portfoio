export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://sakshambarnela.com').replace(/\/$/, '')

export const profile = {
  name: 'Saksham Barnela',
  fatherName: 'Govind Sharma',
  city: 'Jaipur',
  region: 'Rajasthan',
  country: 'IN',
  school: 'MPS International, Jaipur',
  tagline: 'Young entrepreneur, national-level athlete, NCC best cadet and singer from Jaipur',
  summary:
    'Saksham Barnela is a young personality from Jaipur, Rajasthan, and the son of Govind Sharma. A student of MPS International since class 1, he is an entrepreneur, a national-level athlete in two sports (Taekwondo and Muay Thai), a singer, an artist, a class 10th merit holder, an NCC best cadet and an RSS volunteer, with achievements across academics, cultural activities and sports.',
  roles: ['Entrepreneur', 'National Athlete', 'NCC Best Cadet', 'Singer', 'Artist', 'RSS Volunteer']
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
      'Participated in 67th School Games district'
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
    a: 'He received the Principal’s Trophy and the Best NCC Cadet award at the 2026-27 annual function, and served as Deputy Head Boy and Sports Captain.'
  },
  {
    q: 'What are his academic results?',
    a: 'He scored 94% in the Class 10 CBSE board examinations and is a Class 10 merit holder. He is completing Class 12 in 2026-27.'
  }
]
