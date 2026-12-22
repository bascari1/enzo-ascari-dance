// Business details used on every page and in the structured data.
// Fill in every TODO before launch. Keep name, phone and address identical
// to the Google Business Profile, The Knot and every other listing.

export const site = {
  name: 'Enzo Ascari Dance',
  person: 'Enzo Ascari',
  url: 'https://enzoascaridance.com',
  tagline: 'Ballroom, Latin & wedding dance',
  city: 'Hamilton',
  region: 'NJ',
  streetAddress: '', // TODO: studio street address (leave empty to hide it)
  postalCode: '', // TODO
  phone: '', // TODO: e.g. '(609) 555-0142' (leave empty to hide it)
  email: '', // TODO: e.g. 'enzo@enzoascaridance.com'
  istdTitle: '', // TODO: his exact Imperial Society rank, e.g. 'Fellow'. Empty shows "highest rank".
  yearsTeaching: '50+',
  istdYears: 40,
  replyTime: 'within a day',
  counties: ['Mercer', 'Monmouth', 'Ocean', 'Middlesex', 'Burlington', 'Camden'],
  social: {
    // TODO: add profile URLs once they exist; empty ones are hidden
    google: '',
    theknot: '',
    youtube: '',
    instagram: '',
    facebook: '',
  },
  partner: {
    name: 'Ascari Digital',
    url: 'https://ascaridigital.com',
    note: "wedding photo and film, Enzo's son's production company",
  },
};

export const prices = {
  essentials: { name: 'Essentials', price: 599, lessons: 5 },
  signature: { name: 'Signature', price: 699, lessons: 6 },
  private: 95,
  lessonMinutes: 45,
};

// The monthly social: second Friday of each month. Dates are worked out automatically.
export const social = {
  enabled: true,
  weekday: 5, // Friday
  nth: 2, // second
  start: '19:00',
  end: '21:30',
  timeLabel: '7 to 9:30 pm',
  capacity: 14,
  price: null, // TODO: price per person, e.g. 30. null hides the price.
  place: 'Hamilton, NJ',
};

export function istdLine() {
  return site.istdTitle
    ? `${site.istdTitle}, Imperial Society of Teachers of Dancing`
    : 'Imperial Society of Teachers of Dancing, highest rank';
}

// Next N dates of the monthly social, from today.
export function nextSocials(n = 3, from = new Date()) {
  const out = [];
  let y = from.getFullYear();
  let m = from.getMonth();
  while (out.length < n) {
    const first = new Date(y, m, 1);
    const offset = (social.weekday - first.getDay() + 7) % 7;
    const d = new Date(y, m, 1 + offset + 7 * (social.nth - 1));
    const today = new Date(from.getFullYear(), from.getMonth(), from.getDate());
    if (d >= today) out.push(d);
    m++;
    if (m > 11) { m = 0; y++; }
  }
  return out;
}

export function isoDate(d) {
  const p = (x) => String(x).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
