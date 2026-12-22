// First-dance song guide. Each song gets its own page at /first-dance-songs/<slug>/.
//
// IMPORTANT: these are starting suggestions based on each song's rhythm.
// A song stays hidden from Google (noindex, left out of the sitemap) until
// Enzo has checked it and `verified` is set to true. When he reviews a song,
// correct `style`/`alternatives`, add his own words to `enzoNote`, and set verified: true.
//
// feel: 'threes' (waltz rhythm), 'fours' (most ballads), 'swing', 'latin'

export const songs = [
  { slug: 'perfect-ed-sheeran', title: 'Perfect', artist: 'Ed Sheeran', feel: 'threes', style: 'Slow waltz', alternatives: ['Simple sway with turns'], level: 'Beginner friendly', verified: false, enzoNote: '' },
  { slug: 'cant-help-falling-in-love-elvis-presley', title: "Can't Help Falling in Love", artist: 'Elvis Presley', feel: 'threes', style: 'Slow waltz', alternatives: ['Simple sway with turns'], level: 'Beginner friendly', verified: false, enzoNote: '' },
  { slug: 'a-thousand-years-christina-perri', title: 'A Thousand Years', artist: 'Christina Perri', feel: 'threes', style: 'Slow waltz', alternatives: ['Simple sway with turns'], level: 'Beginner friendly', verified: false, enzoNote: '' },
  { slug: 'moon-river', title: 'Moon River', artist: 'Andy Williams', feel: 'threes', style: 'Waltz', alternatives: ['Slow waltz'], level: 'Beginner friendly', verified: false, enzoNote: '' },
  { slug: 'could-i-have-this-dance-anne-murray', title: 'Could I Have This Dance', artist: 'Anne Murray', feel: 'threes', style: 'Waltz', alternatives: ['Country waltz'], level: 'Beginner friendly', verified: false, enzoNote: '' },
  { slug: 'lover-taylor-swift', title: 'Lover', artist: 'Taylor Swift', feel: 'threes', style: 'Slow waltz', alternatives: ['Simple sway with turns'], level: 'Beginner friendly', verified: false, enzoNote: '' },
  { slug: 'tennessee-whiskey-chris-stapleton', title: 'Tennessee Whiskey', artist: 'Chris Stapleton', feel: 'threes', style: 'Slow waltz', alternatives: ['Country two-step feel', 'Simple sway'], level: 'Beginner friendly', verified: false, enzoNote: '' },
  { slug: 'at-last-etta-james', title: 'At Last', artist: 'Etta James', feel: 'threes', style: 'Slow foxtrot', alternatives: ['Slow waltz', 'Simple sway'], level: 'Beginner friendly', verified: false, enzoNote: '' },
  { slug: 'thinking-out-loud-ed-sheeran', title: 'Thinking Out Loud', artist: 'Ed Sheeran', feel: 'fours', style: 'Rumba', alternatives: ['Slow foxtrot', 'Simple sway'], level: 'Beginner friendly', verified: false, enzoNote: '' },
  { slug: 'all-of-me-john-legend', title: 'All of Me', artist: 'John Legend', feel: 'fours', style: 'Rumba', alternatives: ['Nightclub two-step', 'Simple sway'], level: 'Beginner friendly', verified: false, enzoNote: '' },
  { slug: 'make-you-feel-my-love-adele', title: 'Make You Feel My Love', artist: 'Adele', feel: 'fours', style: 'Rumba', alternatives: ['Slow foxtrot'], level: 'Beginner friendly', verified: false, enzoNote: '' },
  { slug: 'wonderful-tonight-eric-clapton', title: 'Wonderful Tonight', artist: 'Eric Clapton', feel: 'fours', style: 'Rumba', alternatives: ['Nightclub two-step'], level: 'Beginner friendly', verified: false, enzoNote: '' },
  { slug: 'die-with-a-smile-lady-gaga-bruno-mars', title: 'Die With a Smile', artist: 'Lady Gaga & Bruno Mars', feel: 'fours', style: 'Rumba', alternatives: ['Simple sway with turns'], level: 'Beginner friendly', verified: false, enzoNote: '' },
  { slug: 'fly-me-to-the-moon-frank-sinatra', title: 'Fly Me to the Moon', artist: 'Frank Sinatra', feel: 'swing', style: 'Foxtrot', alternatives: ['Swing'], level: 'Some experience helps', verified: false, enzoNote: '' },
  { slug: 'the-way-you-look-tonight-frank-sinatra', title: 'The Way You Look Tonight', artist: 'Frank Sinatra', feel: 'swing', style: 'Foxtrot', alternatives: ['Swing'], level: 'Some experience helps', verified: false, enzoNote: '' },
  { slug: 'love-nat-king-cole', title: 'L-O-V-E', artist: 'Nat King Cole', feel: 'swing', style: 'Foxtrot', alternatives: ['East Coast swing'], level: 'Some experience helps', verified: false, enzoNote: '' },
  { slug: 'everything-michael-buble', title: 'Everything', artist: 'Michael Bublé', feel: 'swing', style: 'Foxtrot', alternatives: ['Swing'], level: 'Some experience helps', verified: false, enzoNote: '' },
  { slug: 'la-bachata-manuel-turizo', title: 'La Bachata', artist: 'Manuel Turizo', feel: 'latin', style: 'Bachata', alternatives: ['Slow sway into bachata'], level: 'Beginner friendly', verified: false, enzoNote: '' },
  { slug: 'vivir-mi-vida-marc-anthony', title: 'Vivir Mi Vida', artist: 'Marc Anthony', feel: 'latin', style: 'Salsa', alternatives: ['Cha-cha'], level: 'Some experience helps', verified: false, enzoNote: '' },
];

export const feelText = {
  threes: 'This song counts in threes (1-2-3, 1-2-3), the rhythm of a waltz. That gives it a gentle rise and fall that is easy to dance to, even for beginners.',
  fours: 'This song counts in fours at a slow, steady pace. Slow four-count ballads suit a rumba or a simple sway, with room for a few turns and a dip at the end.',
  swing: 'This song has a swing rhythm in fours, which is the natural home of the foxtrot: smooth, traveling steps around the floor.',
  latin: 'This song has a Latin rhythm, so it is danced with the steps and hip action of its own style rather than a ballroom routine.',
};
