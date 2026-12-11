const swahili = {
  metaDescription: 'Portfolio ya Tyson Mayenze Lusato, msanidi programu nchini Tanzania anayetengeneza programu za wavuti na simu.',
  pageTitle: 'Tyson Mayenze Lusato | Msanidi Programu',
  skipToContent: 'Ruka hadi kwenye maudhui',
  navAbout: 'Kuhusu',
  navSkills: 'Ujuzi',
  navProjects: 'Miradi',
  navContact: 'Wasiliana',
  menuOpen: 'Fungua menyu',
  menuClose: 'Funga menyu',
  languageLabel: 'Chagua lugha',
  switchEnglish: 'Badili lugha iwe Kiingereza',
  switchSwahili: 'Badili lugha iwe Kiswahili',
  heroEyebrow: 'Msanidi programu \u2022 Tanzania',
  heroTitleStart: 'Ninatengeneza programu',
  heroTitleAccent: 'zinazogeuza mawazo kuwa suluhisho.',
  heroDescription: 'Mimi ni Tyson Mayenze Lusato. Natengeneza programu za wavuti na simu zinazorahisisha shughuli za kila siku kwa kuunganisha ubunifu makini na uhandisi unaotegemeka.',
  viewWork: 'Tazama kazi zangu',
  githubProfile: 'Wasifu wa GitHub',
  openToOpportunities: 'Niko tayari kwa fursa',
  softwareDeveloper: 'Msanidi Programu',
  web: 'Wavuti',
  backend: 'Seva',
  aboutEyebrow: 'Kuhusu',
  aboutHeading: 'Nifahamu zaidi',
  aboutParagraphOne: 'Mimi ni msanidi programu ninayependa kutengeneza suluhisho za kidijitali zenye manufaa na rahisi kutumia. Natumia Java, JavaScript na teknolojia za kisasa za wavuti na simu kubadilisha mawazo kuwa uhalisia.',
  aboutParagraphTwo: 'Napenda kujifunza kupitia utengenezaji wa miradi — kuanzia mifumo ya kuagiza usafiri hadi programu za simu za kusoma misimbo. Daima natafuta njia bora za kuandika msimbo safi na kuunda bidhaa zenye manufaa kwa watu.',
  publicRepositories: 'Repositori za umma',
  webMobile: 'Wavuti na simu',
  focusAreas: 'Maeneo ya kazi',
  alwaysLearning: 'Ninaendelea kujifunza',
  mindset: 'Mwelekeo',
  skillsEyebrow: 'Ujuzi',
  skillsHeading: 'Zana na teknolojia',
  skillsLead: 'Teknolojia ninazotumia kubuni, kujenga na kukamilisha miradi.',
  languages: 'Lugha za programu',
  frameworksBackend: 'Mifumo na upande wa seva',
  dataTools: 'Data na zana',
  mobile: 'Simu',
  projectsEyebrow: 'Miradi',
  projectsHeading: 'Miradi yote',
  projectsLead: 'Miradi yangu yote ya umma kwenye GitHub — kutoka programu za wavuti na simu hadi mifumo ya seva na miradi ya pamoja.',
  viewOnGithub: 'Tazama kwenye GitHub →',
  featuredProject: 'Mradi ulioangaziwa',
  inProgress: 'Unaendelea',
  viewRepository: 'Tazama mradi kwenye GitHub',
  androidApp: 'Programu ya Android',
  taxyDescription: 'Mradi wa kuagiza usafiri unaochunguza uundaji wa wavuti, simu, seva na hifadhidata. Unalenga kuwaunganisha abiria na madereva kupitia mfumo kamili.',
  scannerDescription: 'Programu ya Android ya kusoma misimbo ya QR na misimbo pau, yenye vitendo vya haraka vya kufungua au kunakili matokeo.',
  webPlatform: 'Jukwaa la wavuti',
  marketplaceDescription: 'Wazo la jukwaa linalowaunganisha wafanyakazi huru na wateja, likijikita katika njia rahisi za kubadilishana huduma.',
  webApp: 'Programu ya wavuti',
  groceryDescription: 'Mradi wa ununuzi mtandaoni unaolenga kurahisisha kutafuta na kuagiza bidhaa za dukani.',
  managementSystem: 'Mfumo wa usimamizi',
  hospitalDescription: 'Programu ya Java ya kusimamia rekodi na shughuli za hospitali.',
  healthApp: 'Programu ya afya',
  healthwiseDescription: 'Mradi wa Java unaolenga huduma na taarifa zinazohusu afya.',
  communityFinance: 'Fedha za jamii',
  vicobaDescription: 'Mradi wa JavaScript unaohusu shughuli za kuweka akiba na kukopeshana katika vikundi vya VICOBA.',
  javaApp: 'Programu ya Java',
  genericJavaDescription: 'Mradi wa programu ya Java. Tembelea hazina ya GitHub kuona msimbo na maelezo zaidi.',
  groupAssignment: 'Mradi wa kikundi',
  trackingDescription: 'Mfumo wa wavuti wa kusajili, kufuatilia na kusimamia miradi ya programu. Ulitengenezwa kama kazi ya kikundi kwa kutumia PHP na MySQL.',
  contactEyebrow: 'Mawasiliano',
  contactHeading: 'Tuungane',
  contactLead: 'Ungependa kushirikiana, una nafasi ya kazi, au ungependa kujua zaidi kuhusu kazi zangu? Unaweza kuwasiliana nami kupitia GitHub au WhatsApp.',
  visitGithub: 'Tembelea GitHub yangu',
  whatsappMessage: 'Nitumie ujumbe WhatsApp',
  professionalProfile: 'Wasifu wa kitaalamu',
  profileNote: 'Tazama wasifu, miradi na shughuli',
  locationLabel: 'Mahali',
  locationValue: 'Dodoma, Tanzania',
  focusLabel: 'Mwelekeo',
  webMobileDevelopment: 'Utengenezaji wa wavuti na simu',
  whatsappLabel: 'WhatsApp',
  allRightsReserved: 'Haki zote zimehifadhiwa.',
  backToTop: 'Rudi juu ↑'
};

const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
const languageButtons = document.querySelectorAll('.language-option');
const textElements = document.querySelectorAll('[data-i18n]');
const ariaElements = document.querySelectorAll('[data-i18n-aria-label]');
const contentElements = document.querySelectorAll('[data-i18n-content]');
const englishText = new Map(Array.from(textElements, element => [
  element,
  element.textContent.trim().replace(/\s+/g, ' ')
]));
const englishAria = new Map(Array.from(ariaElements, element => [
  element,
  element.getAttribute('aria-label')
]));
const englishContent = new Map(Array.from(contentElements, element => [
  element,
  element.getAttribute('content')
]));
let currentLanguage = 'en';

function updateMenuLabel(isOpen) {
  const labelKey = isOpen ? 'menuClose' : 'menuOpen';
  const englishLabel = isOpen ? 'Close menu' : 'Open menu';
  toggle.setAttribute('aria-label', currentLanguage === 'sw' ? swahili[labelKey] : englishLabel);
}

function setLanguage(language) {
  if (language !== 'en' && language !== 'sw') {
    throw new RangeError(`Unsupported language: ${language}`);
  }

  const isSwahili = language === 'sw';
  document.documentElement.lang = language;

  textElements.forEach(element => {
    const key = element.dataset.i18n;
    const translation = isSwahili ? swahili[key] : englishText.get(element);
    if (typeof translation !== 'string') {
      throw new Error(`Missing ${language} translation for "${key}"`);
    }
    element.textContent = translation;
  });

  ariaElements.forEach(element => {
    const key = element.dataset.i18nAriaLabel;
    const translation = isSwahili ? swahili[key] : englishAria.get(element);
    if (typeof translation !== 'string') {
      throw new Error(`Missing ${language} accessibility label for "${key}"`);
    }
    element.setAttribute('aria-label', translation);
  });

  contentElements.forEach(element => {
    const key = element.dataset.i18nContent;
    const translation = isSwahili ? swahili[key] : englishContent.get(element);
    if (typeof translation !== 'string') {
      throw new Error(`Missing ${language} metadata translation for "${key}"`);
    }
    element.setAttribute('content', translation);
  });

  languageButtons.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  });
  currentLanguage = language;
  updateMenuLabel(toggle.getAttribute('aria-expanded') === 'true');
}

languageButtons.forEach(button => {
  button.addEventListener('click', () => setLanguage(button.dataset.language));
});

toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
  updateMenuLabel(open);
});
links.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    updateMenuLabel(false);
  });
});

setLanguage('en');
document.getElementById('year').textContent = new Date().getFullYear();
