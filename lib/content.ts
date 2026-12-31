export const fallbackProjects = [
  {
    name: 'JAL-DHARA (जल-धरा)',
    shortDescription: 'Water conservation and dam desilting to restore storage capacity.',
    slug: 'jal-dhara',
    image: '/images/water-conservation-feature.JPG',
    category: 'Water Conservation',
  },
  {
    name: 'SIES',
    shortDescription: 'Supporting Indian Education System',
    slug: 'sies',
    image: '/images/education.jpg',
    category: 'Education',
  },
  {
    name: 'SHAKTI',
    shortDescription: 'She Has Ability and Knowledge To Impress.',
    slug: 'shakti',
    category: 'Women Empowerment',
  },
  {
    name: 'HARD',
    shortDescription: 'Holistic Approach for Rural Development',
    slug: 'hard',
    category: 'Rural Development',
  },
  {
    name: 'TEP',
    shortDescription: 'Tribal Empowerment Project',
    slug: 'tep',
    category: 'Tribal Empowerment',
  },
  {
    name: 'TEFA',
    shortDescription: 'Traditional and Environment Friendly Agriculture',
    slug: 'tefa',
    image: '/images/natural-farming.jpg',
    category: 'Natural Farming',
  },
  {
    name: 'HEAL',
    shortDescription: 'Health Empowerment, Altering Lifestyle',
    slug: 'heal',
    image: '/images/health-placeholder.png',
    category: 'Health',
  },
  {
    name: 'SOS',
    shortDescription: 'Skill for Success',
    slug: 'sos',
    image: '/images/skill-development.jpg',
    category: 'Skill Development',
  },
].map((project) => ({ ...project, status: 'active' }));

export const programStories = [
  {
    slug: 'preranawari-jalsandharan-yashachi-itihasik-gatha',
    title: 'प्रेरणावारी: जलसंधारणाच्या यशाची एक ऐतिहासिक गाथा',
    category: 'Completed',
    date: '2025-08-06',
    image: '/images/program-1.jpg',
    story:
      'प्रेरणा फाउंडेशनच्या जलसंधारण कार्यातून ‘गाळमुक्त धरण, गाळयुक्त शिवार’ अभियानाच्या यशाची ही प्रेरणादायी कहाणी आहे. जलसाठ्यांचे पुनरुज्जीवन, गाळ उपसा आणि शेतकऱ्यांच्या सहभागातून पाणी उपलब्धता व ग्रामीण जीवन अधिक सक्षम करण्याचा प्रयत्न या उपक्रमाच्या केंद्रस्थानी आहे.',
  },
  {
    slug: 'manthan-multidisciplinary-approach',
    title: 'MANTHAN : Multidisciplinary Approach Nurturing Traditional Heritage and Ancient Narratives',
    category: 'Completed',
    date: '2024-10-01',
    image: '/images/program-2.jpg',
    story:
      'MANTHAN हा Indian Knowledge System, पारंपरिक वारसा आणि contemporary education यांच्यातील संवादाला चालना देणारा विचारमंच आहे. विविध विषयांतील विचारांना एकत्र आणून भारतीय ज्ञानपरंपरेचा आधुनिक शिक्षणाशी संबंध समजून घेण्याचा प्रयत्न या उपक्रमातून करण्यात आला.',
  },
  {
    slug: 'swami-govind-dev-giri-ji-maharaj',
    title: 'परम पूज्य स्वामी गोविंद देव गिरीजी महाराज',
    category: 'Program',
    date: '2024-10-01',
    image: '/images/program-3.jpg',
    story:
      'प्रेरणा फाउंडेशनच्या कार्यक्रम व विचारपरंपरेशी संबंधित हा विशेष उल्लेख आहे. समाज, संस्कार, ज्ञान आणि सकारात्मक परिवर्तन या मूल्यांना केंद्रस्थानी ठेवून प्रेरणादायी विचारांना समाजापर्यंत पोहोचविण्याचा प्रयत्न या विभागातून अधोरेखित होतो.',
  },
];

type PublicContent = {
  projects: typeof fallbackProjects;
  stats: { year?: string | number; metrics?: { label: string; value: string | number; unit?: string }[] } | null;
  programs: typeof programStories;
  partners: { _id: string; title: string; description?: string; image?: string }[];
  goals: { _id?: string; title: string }[];
};

export function publicContent(): PublicContent {
  return {
    projects: fallbackProjects,
    stats: null,
    programs: programStories,
    partners: [],
    goals: [],
  };
}
