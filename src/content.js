// All site copy lives here, so text changes never touch layout code.

export const sections = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const person = {
  name: 'Jonadh E F',
  role: 'DevOps Engineer',
  company: 'NeST Digital',
  email: 'jonadhef@gmail.com',
  github: 'https://github.com/acexlab',
  linkedin: 'https://www.linkedin.com/in/jonadh-e-f-5047b125b',
}

export const featured = {
  title: 'DiecastVan',
  summary:
    'A storefront for limited-edition diecast models. It counts down to the next drop, keeps a wishlist you can add to from any model, switches between light and dark, and holds its layout from phone to desktop.',
  stack: 'TypeScript and Vite',
  image: '/work/diecastvan.webp',
  imageAlt:
    'DiecastVan home page: a black classic car under low studio light beside the headline “Obsession, machined to scale.”',
  live: 'https://diecast-van.vercel.app',
  source: 'https://github.com/acexlab/diecast-van',
}

export const earlier = [
  {
    title: 'SpeechWell',
    summary:
      'A web app for speech therapy and language learners, with guided voice exercises, real-time feedback, progress tracking and accessibility features. My final-year project.',
    stack: 'React, Node.js, Express, MongoDB and Python',
    source: 'https://github.com/acexlab/speechwell',
  },
  {
    title: 'Disaster Relief Camp Locator',
    summary:
      'Finds nearby relief camps on a map and manages food, shelter, clothes and medicine donations, to speed up emergency response.',
    stack: 'Vite, JavaScript, Node.js, Express, MongoDB and Leaflet',
    source: 'https://github.com/acexlab/campmanager',
  },
]

export const experience = [
  {
    role: 'DevOps Engineer',
    org: 'NeST Digital Pvt Ltd',
    place: 'Kochi',
    when: 'May 2026 – Present',
    summary:
      'Working on Azure and AWS projects: build and release pipelines, containers and cloud deployments.',
  },
  {
    role: 'Intern, front-end development',
    org: 'High Court of Kerala',
    place: 'Kochi',
    when: 'During college',
    summary:
      'Built React components with a team of experienced developers for one part of a larger project.',
  },
]

export const education = [
  {
    title: 'B.Tech in Computer Science',
    org: 'MBITS Engineering College, Kothamangalam',
    when: '2022 – 2026',
  },
  {
    title: 'Higher Secondary Education',
    org: 'HSS Arimpur, Thrissur',
    when: '2020 – 2022',
  },
]

export const skills = [
  {
    group: 'Languages',
    items: ['C', 'Python', 'Java', 'JavaScript', 'SQL'],
  },
  {
    group: 'Web',
    items: [
      'HTML and CSS',
      'React',
      'Angular',
      'Vite',
      'Node.js and Express',
      '.NET',
      'MongoDB',
    ],
  },
  {
    group: 'Cloud and DevOps',
    items: ['Microsoft Azure', 'AWS', 'Docker', 'CI/CD pipelines', 'Git and GitHub'],
  },
]

export const about = {
  paragraphs: [
    'I studied computer science at MBITS and went straight into DevOps at NeST Digital, where I work on Azure and AWS projects. Alongside that, the skills I have let me work across the full stack too, from the interface to the server and the pipeline that ships it.',
    'I like to think problems through critically and look for innovative ways to solve them, and I enjoy building things people actually use.',
    'Outside work I run a YouTube channel with eFootball content, and I spend a lot of time on fitness.',
  ],
  location: 'Thrissur, Kerala',
  languages: 'English, Malayalam and Hindi',
}
