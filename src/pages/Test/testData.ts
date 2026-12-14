export interface Question {
  q: string;
  a: string[];
}

export interface Section {
  id: string;
  name: string;
  result: string;
  qs: Question[];
}

export const testSections: Section[] = [
  {
    id: 'origins',
    name: 'Origins',
    result: 'Metals, minerals and chemical compounds are extracted from the earth, refined, and shipped through global supply chains. These origins stay present in every device, though they may feel seamless.',
    qs: [
      { q: 'How many personal digital devices have you had in your life?', a: ['A few, replaced over time', 'Hundreds', 'Thousands'] },
      { q: 'Your phone contains dozens of elements. How many could you name?', a: ['None of them', 'A few', 'Probably all of them'] },
      { q: 'How often do you think about the people who mine the materials in your devices?', a: ['Often', 'Sometimes', 'Rarely', 'This is the first time'] },
    ],
  },
  {
    id: 'data',
    name: 'Data',
    result: 'All digital information leaves traces in physical systems, flowing through servers, cables, data centers and transfer stations. This infrastructure is kept running by unclean energy and constant maintenance.',
    qs: [
      { q: 'When you send a photo, where do you picture it going?', a: ['Only to the receiver', 'Into "the cloud"', 'To a building full of servers'] },
      { q: 'How much do you trust the companies that hold your data?', a: ['Completely', 'Enough to keep using them', 'Very little'] },
      { q: 'What powers your digital life?', a: ['Mostly fossil fuels', 'A mix of sources', 'Mostly renewables', "I'd have to look it up"] },
    ],
  },
  {
    id: 'afterlives',
    name: 'Afterlives',
    result: 'Replaced devices live on as electronic waste. Some are dismantled and recycled, often far from where they were used, and many pile up and leach into soil and water. Their timelines stretch long past the brief moments of use.',
    qs: [
      { q: 'Where is the last device you stopped using?', a: ['In a drawer', 'Recycled', 'Sold or given away', "I've lost track of it"] },
      { q: 'When a device starts to slow down, you…', a: ['Repair it', 'Replace it', 'Keep using it'] },
      { q: 'Where do you picture old electronics ending up?', a: ['A recycling plant', 'A landfill', 'Overseas', "I've never pictured it"] },
    ],
  },
  {
    id: 'media',
    name: 'Media',
    result: 'Images, platforms, videos and streams shape how attention moves and how culture forms. Taking part in media means taking part in the infrastructure that carries it.',
    qs: [
      { q: 'How much of your day happens on a screen?', a: ['Less than the average person', 'About what my screen-time report says', "More than I'd like to admit"] },
      { q: 'Have you ever imagined going viral?', a: ['Yes, I have something to share', "I'd rather stay unseen", 'Only if it paid well'] },
      { q: 'When you hear the word "cyborg," what comes to mind?', a: ['Science fiction', 'Something to aspire to', 'Something we already are', 'Something uncertain'] },
    ],
  },
];

export const qid = (sec: number, i: number) => `${testSections[sec].id}-${i}`;
