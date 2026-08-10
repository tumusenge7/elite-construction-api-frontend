export const DIVISIONS = {
  construction: {
    key: 'construction',
    name: 'Construction',
    title: 'Construction Division',
    tagline: 'Residential, commercial, renovation, and civil engineering projects built to the highest standards.',
  },
  design: {
    key: 'design',
    name: 'Design & Planning',
    title: 'Design & Planning Division',
    tagline: 'Architecture, interiors, and landscaping crafted to inspire and perform.',
  },
  management: {
    key: 'management',
    name: 'Project Management',
    title: 'Project Management Division',
    tagline: 'Experienced oversight that keeps projects on time, on budget, and on spec.',
  },
};

export const DIVISION_ORDER = ['construction', 'design', 'management'];

export const divisionFor = (service) =>
  DIVISIONS[service.category] || DIVISIONS.construction;
