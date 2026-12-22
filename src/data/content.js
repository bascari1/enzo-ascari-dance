// Towns, celebration dances, videos and FAQs. Edit text here; pages update on the next deploy.

// near is the closer lesson location (Hamilton or Allenhurst); driveMin is the approximate drive to it.
// Add real local detail (venues he has taught couples for, local students) to `local` over time:
// that is what makes these pages rank.
export const towns = [
  { slug: 'hamilton-nj', name: 'Hamilton', county: 'Mercer', near: 'Hamilton', driveMin: 0, local: 'Hamilton is one of the two places Enzo teaches in person.' },
  { slug: 'trenton-nj', name: 'Trenton', county: 'Mercer', near: 'Hamilton', driveMin: 10, local: 'Trenton couples are about ten minutes from lessons in Hamilton.' },
  { slug: 'robbinsville-nj', name: 'Robbinsville', county: 'Mercer', near: 'Hamilton', driveMin: 10, local: 'Robbinsville is a short drive from lessons in Hamilton.' },
  { slug: 'lawrenceville-nj', name: 'Lawrenceville', county: 'Mercer', near: 'Hamilton', driveMin: 15, local: 'Couples in Lawrence Township are about fifteen minutes from lessons in Hamilton.' },
  { slug: 'west-windsor-nj', name: 'West Windsor', county: 'Mercer', near: 'Hamilton', driveMin: 20, local: 'West Windsor and Princeton Junction couples are around twenty minutes from Hamilton.' },
  { slug: 'princeton-nj', name: 'Princeton', county: 'Mercer', near: 'Hamilton', driveMin: 25, local: 'Princeton couples are about twenty-five minutes from lessons in Hamilton.' },
  { slug: 'allenhurst-nj', name: 'Allenhurst', county: 'Monmouth', near: 'Allenhurst', driveMin: 0, local: 'Allenhurst is one of the two places Enzo teaches in person, right at the Jersey Shore.' },
  { slug: 'asbury-park-nj', name: 'Asbury Park', county: 'Monmouth', near: 'Allenhurst', driveMin: 5, local: 'Asbury Park couples are about five minutes from lessons in Allenhurst.' },
  { slug: 'long-branch-nj', name: 'Long Branch', county: 'Monmouth', near: 'Allenhurst', driveMin: 10, local: 'Long Branch is about ten minutes from lessons in Allenhurst.' },
  { slug: 'red-bank-nj', name: 'Red Bank', county: 'Monmouth', near: 'Allenhurst', driveMin: 20, local: 'Red Bank couples are about twenty minutes from lessons in Allenhurst.' },
  { slug: 'freehold-nj', name: 'Freehold', county: 'Monmouth', near: 'Allenhurst', driveMin: 25, local: 'Freehold sits between both lesson locations, about twenty-five minutes from Allenhurst.' },
  { slug: 'brick-nj', name: 'Brick', county: 'Ocean', near: 'Allenhurst', driveMin: 25, local: 'Brick couples are about twenty-five minutes from lessons in Allenhurst.' },
  { slug: 'toms-river-nj', name: 'Toms River', county: 'Ocean', near: 'Allenhurst', driveMin: 35, local: 'Toms River is about thirty-five minutes from lessons in Allenhurst.' },
  { slug: 'moorestown-nj', name: 'Moorestown', county: 'Burlington', near: 'Hamilton', driveMin: 35, local: 'Moorestown is within Enzo\'s in-person area, about thirty-five minutes from Hamilton.' },
  { slug: 'cherry-hill-nj', name: 'Cherry Hill', county: 'Camden', near: 'Hamilton', driveMin: 40, local: 'Cherry Hill is the southern edge of where Enzo teaches in person. Couples farther south can take remote lessons on Google Meet.' },
];

export const celebrations = [
  {
    slug: 'quinceanera-vals',
    name: 'Quinceañera vals',
    short: 'The waltz for the quinceañera and her court, plus the surprise dance.',
    h1: 'Quinceañera vals and surprise dance choreography',
    intro: "The vals is a waltz, and Enzo has taught the waltz for more than 50 years. He choreographs the vals for the quinceañera and her court, and can build the surprise dance too, with salsa, bachata or pop sections.",
    points: ['Vals choreography for the quinceañera, her escort and the full court', 'Surprise dance in salsa, bachata or a pop mix', 'Father-daughter dance', 'Group rehearsals for the court, plus private sessions for the quinceañera'],
  },
  {
    slug: 'sweet-16-dances',
    name: 'Sweet 16 dances',
    short: 'Father-daughter dances and choreographed entrances.',
    h1: 'Sweet 16 dance choreography',
    intro: 'A sweet 16 often has a father-daughter dance, a choreographed entrance or a group number with friends. Enzo builds each one to the song and the dancers, whatever their experience.',
    points: ['Father-daughter dance', 'Choreographed entrance', 'Group dance with friends', 'Lessons in person or on Google Meet'],
  },
  {
    slug: 'bar-bat-mitzvah-dances',
    name: 'Bar and bat mitzvah dances',
    short: 'Parent dances and family numbers for the celebration.',
    h1: 'Bar and bat mitzvah dance lessons',
    intro: 'Parent and child dances and family numbers are a highlight of many bar and bat mitzvahs. Enzo teaches a routine that fits the song and the family, so everyone enjoys the moment instead of worrying about the steps.',
    points: ['Mother-son and father-daughter dances', 'Family or group numbers', 'Simple routines for first-time dancers', 'Lessons in person or on Google Meet'],
  },
  {
    slug: 'parent-dances',
    name: 'Father-daughter and mother-son dances',
    short: 'For weddings and celebrations, at any experience level.',
    h1: 'Father-daughter and mother-son dance lessons',
    intro: 'The parent dance is one of the most watched moments of a wedding. Enzo teaches a simple, graceful routine that suits both dancers, including a surprise mash-up if you want one.',
    points: ['Father-daughter and mother-son wedding dances', 'Slow routine with an optional upbeat surprise', 'Lessons for parents who have never danced', 'One to three lessons for most families'],
  },
];

export const films = [
  { yr: '1970s', title: 'Rehearsing for the stage', desc: 'A tribute film of archival footage: Enzo and his dance partner preparing theatrical performances in the 1970s and 1980s.', provider: 'youtube', id: '9y7zoXOvYTQ', url: 'https://youtu.be/9y7zoXOvYTQ', big: true },
  { yr: '2023', title: 'With a former student who now teaches', desc: 'Enzo dancing with one of his best students.', provider: 'youtube', id: 'qWknTI1R0zE', url: 'https://youtu.be/qWknTI1R0zE' },
  { yr: '2026', title: 'Birthday dance with a student who is 90', desc: 'It is never too late to start.', provider: 'vimeo', id: '1251532130', hash: '7b331ae109', url: 'https://vimeo.com/1251532130/7b331ae109' },
];

export const weddingFaqs = [
  ['How far ahead should we start wedding dance lessons?', 'Start two to four months before the wedding. That gives you time to learn the routine at an easy pace, with a few weeks at the end just for practice. Closer dates still work with a shorter routine.'],
  ['How many lessons do we need for a first dance?', 'Most couples need five or six 45-minute lessons for a custom routine. Couples who want a lift, a Latin section or a longer song may want one or two more.'],
  ['How much do wedding dance lessons cost?', 'First-dance packages start at $599 for five lessons with custom choreography and practice videos, or $699 for six. Single private lessons are $95.'],
  ["We've never danced. Can we still do this?", "Yes. Most of Enzo's wedding couples start with no experience. He builds the routine around your level, so it looks polished without steps you can't do comfortably."],
  ['What dance style fits our song?', "It depends on the song's rhythm. Songs that count in threes suit a waltz, slow ballads in fours suit a rumba or a sway, and swing songs suit a foxtrot. Try the song finder, or send Enzo your song."],
  ['Should we shorten our song?', 'Usually, yes. Most couples dance to about two to two and a half minutes. Signature packages include a trimmed song edit and cue notes for your DJ or band.'],
  ['Can we practice in a wedding dress?', 'Yes, and you should for at least one lesson. Bring the shoes you will wear and the dress or a long skirt, so turns and dips are planned around the gown.'],
  ['Where are lessons held?', 'In person in Hamilton or Allenhurst, anywhere in central New Jersey as far south as Cherry Hill. Couples farther away can take remote lessons on Google Meet.'],
];

export const couplesFaqs = [
  ["We've never danced together. Where do we start?", 'With one private lesson. Enzo starts with posture, connection and a basic step, so you are dancing together by the end of the first 45 minutes.'],
  ['Which dance should we learn first?', 'Most couples start with a foxtrot or rumba for slow songs and a cha-cha or salsa for faster ones. Enzo will suggest one based on the music you like.'],
  ['Can we give lessons as a gift?', 'Yes. Gift certificates for private lessons make an anniversary, holiday or Valentine\'s Day gift. Ask when you book.'],
  ['How much do private lessons cost?', 'Private lessons are $95 for 45 minutes, for a couple or a single dancer.'],
];

export const latinFaqs = [
  ['Do I need a partner to learn salsa or bachata?', 'No. Private lessons work just as well for a single dancer as for a couple.'],
  ["What's the difference between salsa and bachata?", 'Salsa is faster, with quick footwork and turns. Bachata is slower and closer, with a side-to-side basic step and a hip accent on the fourth count. Many beginners find bachata easier to start with.'],
  ['How long does it take to learn salsa?', 'Most beginners can dance a basic step with a few turns after three to five private lessons. Dancing comfortably at weddings and parties takes a few months of regular practice.'],
  ['How much are Latin dance lessons?', 'Private salsa and bachata lessons are $95 for 45 minutes.'],
];
