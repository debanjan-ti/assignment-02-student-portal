function createAvatarDataUri({ initials, bgStart, bgEnd, accent, hairStyle }) {
  const hairPath =
    hairStyle === 'long'
      ? `<path d="M52 54 C52 28, 108 28, 108 54 L112 92 C106 86, 101 80, 99 68 C95 54, 65 54, 61 68 C59 80, 54 86, 48 92 Z" fill="${accent}" opacity="0.28"/>`
      : `<path d="M54 50 C54 29, 106 29, 106 50 C98 40, 62 40, 54 50 Z" fill="${accent}" opacity="0.28"/>`;

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="160" height="160">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bgStart}" />
          <stop offset="100%" stop-color="${bgEnd}" />
        </linearGradient>
      </defs>
      <rect width="160" height="160" rx="12" fill="url(#bg)" />
      <circle cx="80" cy="80" r="68" fill="none" stroke="#ffffff" stroke-opacity="0.2" stroke-width="1.5" />
      ${hairPath}
      <circle cx="80" cy="60" r="24" fill="#ffffff" fill-opacity="0.22" />
      <path d="M36 146 C38 110, 60 94, 80 94 C100 94, 122 110, 124 146 Z" fill="#ffffff" fill-opacity="0.2" />
      <text
        x="80"
        y="69"
        text-anchor="middle"
        font-family="Georgia, 'Times New Roman', serif"
        font-size="22"
        font-weight="700"
        letter-spacing="1.5"
        fill="#ffffff"
      >${initials}</text>
      <rect x="48" y="122" width="64" height="20" rx="10" fill="${accent}" fill-opacity="0.55" />
      <text
        x="80"
        y="135.5"
        text-anchor="middle"
        font-family="Arial, sans-serif"
        font-size="9.5"
        font-weight="600"
        letter-spacing="1.2"
        fill="#ffffff"
      >STUDENT</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export const PORTAL_INFO = {
  university: 'Techno India University, West Bengal',
  shortName: 'Techno India University',
  location: 'EM-4, Sector-V, Salt Lake, Kolkata – 700091, West Bengal',
  website: 'https://www.technoindiauniversity.ac.in',
  websiteLabel: 'www.technoindiauniversity.ac.in',
  email: 'info@technoindiauniversity.ac.in',
  phone: '+91 9836544419',
  logoUrl: `${import.meta.env.BASE_URL}images/tiu-logo.png`,
  title: 'Student Information Portal',
  subtitle: 'Department of Computer Applications & Allied Disciplines',
  session: 'Academic Session 2023–2027',
  sectionNote: 'Student Directory · BCA (H) & Allied Departments',
  footerNote: 'Developed for academic coursework using React Props.',
};

export const STUDENTS_DATA = [
  {
    id: 1,
    name: 'Debanjan Das',
    rollNumber: '231001102372',
    department: 'BCA (H)',
    section: '4C',
    semester: 6,
    cgpa: 8.42,
    photo: createAvatarDataUri({
      initials: 'DD',
      bgStart: '#163252',
      bgEnd: '#284f7a',
      accent: '#0d1f35',
      hairStyle: 'short',
    }),
  },
  {
    id: 2,
    name: 'Ananya Banerjee',
    rollNumber: '231001102341',
    department: 'BCA (H)',
    section: '4C',
    semester: 6,
    cgpa: 9.18,
    photo: createAvatarDataUri({
      initials: 'AB',
      bgStart: '#6e2c3b',
      bgEnd: '#8c4252',
      accent: '#3e1620',
      hairStyle: 'long',
    }),
  },
  {
    id: 3,
    name: 'Ritwik Chatterjee',
    rollNumber: '231001102358',
    department: 'BCA (H)',
    section: '4C',
    semester: 6,
    cgpa: 8.76,
    photo: createAvatarDataUri({
      initials: 'RC',
      bgStart: '#1f4d4b',
      bgEnd: '#2e6b68',
      accent: '#102b2a',
      hairStyle: 'short',
    }),
  },
  {
    id: 4,
    name: 'Srijani Mukherjee',
    rollNumber: '231001102364',
    department: 'B.Tech CSE',
    section: '4A',
    semester: 6,
    cgpa: 9.04,
    photo: createAvatarDataUri({
      initials: 'SM',
      bgStart: '#3d345c',
      bgEnd: '#564b7a',
      accent: '#231d36',
      hairStyle: 'long',
    }),
  },
  {
    id: 5,
    name: 'Argha Ghosh',
    rollNumber: '231001102319',
    department: 'BCA (H)',
    section: '4C',
    semester: 6,
    cgpa: 7.85,
    photo: createAvatarDataUri({
      initials: 'AG',
      bgStart: '#3f4f63',
      bgEnd: '#56687f',
      accent: '#222d3a',
      hairStyle: 'short',
    }),
  },
  {
    id: 6,
    name: 'Pritha Sen',
    rollNumber: '231001102381',
    department: 'B.Sc Data Science',
    section: '4B',
    semester: 6,
    cgpa: 8.63,
    photo: createAvatarDataUri({
      initials: 'PS',
      bgStart: '#70512a',
      bgEnd: '#8c693b',
      accent: '#3e2b14',
      hairStyle: 'long',
    }),
  },
  {
    id: 7,
    name: 'Sourav Dutta',
    rollNumber: '231001102347',
    department: 'B.Tech CSE',
    section: '4A',
    semester: 6,
    cgpa: 7.54,
    photo: createAvatarDataUri({
      initials: 'SD',
      bgStart: '#2f4558',
      bgEnd: '#466178',
      accent: '#182530',
      hairStyle: 'short',
    }),
  },
  {
    id: 8,
    name: 'Megha Roy',
    rollNumber: '231001102329',
    department: 'BCA (H)',
    section: '4C',
    semester: 6,
    cgpa: 8.91,
    photo: createAvatarDataUri({
      initials: 'MR',
      bgStart: '#284a3d',
      bgEnd: '#3b6656',
      accent: '#14261f',
      hairStyle: 'long',
    }),
  },
];
