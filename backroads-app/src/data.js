import tour1 from './images/tour-1.jpeg';
import tour2 from './images/tour-2.jpeg';
import tour3 from './images/tour-3.jpeg';
import tour4 from './images/tour-4.jpeg';

export const pageLinks = [
  { id: 1, href: '#home', text: 'home' },
  { id: 2, href: '#about', text: 'about' },
  { id: 3, href: '#services', text: 'services' },
  { id: 4, href: '#tours', text: 'tours' },
];
export const socialLinks = [
  { id: 1, href: 'https://www.facebook.com/', icon: 'fab fa-facebook' },
  { id: 2, href: 'https://www.twitter.com', icon: 'fab fa-twitter' },
  { id: 3, href: 'https://www.squarespace.com/websites-start?channel=pbr&subchannel=go&campaign=pbr-go-row_other-multi-core_squarespacealone-mix&subcampaign=(squarespacealone-en_squarespace_e)&gclsrc=aw.ds&gad_source=1&gad_campaignid=23337823410&gbraid=0AAAAADxS_FLDx4WV6IT9aF04w8m8YplRT&gclid=Cj0KCQiA8KTNBhD_ARIsAOvp6DKClJNJuVgE_txxAdl43_yJRyD5i81H6vlpGZ-C1rC0pt1XD01-muYaAv4oEALw_wcB', icon: 'fab fa-squarespace' },
];

export const services = [
  {
    id: 1,
    icon: 'fas fa-wallet fa-fw',
    title: 'saving money',
    text: 'Saving money requires earning more than you spend by budgeting, tracking expenses, and reducing discretionary spending. Key strategies include setting clear goals.',
  },
  {
    id: 2,
    icon: 'fas fa-tree fa-fw',
    title: 'endless hiking',
    text: 'long-distance, multi-day, or continuous thru-hiking adventures that, in some cases, resemble an infinity loop or span thousands of miles.',
  },
  {
    id: 3,
    icon: 'fas fa-socks fa-fw',
    title: 'amazing comfort',
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit Asperiores, officia.',
  },
];

export const tours = [
  {
    id: 1,
    image: tour1,
    date: 'august 26th, 2020',
    title: 'Tibet Adventure',
    info: ` In the "Roof of the World", the unique topography creates a rich variety of adventure experiences: from hiking Mount Everest and challenging the summit, to road trips across the grasslands and Gobi, or cycling trips over the passes of the plateau, everything is available.`,
    location: 'china',
    duration: 6,
    cost: 2100,
  },
  {
    id: 2,
    image: tour2,
    date: 'october 1th, 2020',
    title: 'best of java',
    info: `The best of Java in 2026 includes its robust, mature ecosystem, with Java 17 and 21 (LTS) leading in performance and security for enterprise, cloud, and big data applications.`,
    location: 'indonesia',
    duration: 11,
    cost: 1400,
  },
  {
    id: 3,
    image: tour3,
    date: 'september 15th, 2020',
    title: 'explore hong kong',
    info: `Hong Kong is a vibrant, dense metropolis blending towering skyscrapers with lush green mountains and deep cultural roots. Key experiences include taking the Peak Tram to Victoria Peak.`,
    location: 'hong kong',
    duration: 8,
    cost: 5000,
  },
  {
    id: 4,
    image: tour4,
    date: 'december 5th, 2019',
    title: 'kenya highlights',
    info: ` a premier African safari experience, featuring the iconic Masai Mara’s Great Migration, vast elephant herds in Amboseli, and the scenic Great Rift Valley lakes like Nakuru.`,
    location: 'kenya',
    duration: 20,
    cost: 3300,
  },
];
