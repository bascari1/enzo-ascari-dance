// Business details used on every page and in the structured data.
// Fill in every TODO before launch. Keep name, phone and address identical
// to the Google Business Profile, The Knot and every other listing.

export const site = {
  name: 'Enzo Ascari Dance',
  person: 'Enzo Ascari',
  url: 'https://enzoascaridance.com',
  tagline: 'Ballroom, Latin & Wedding Dance',
  city: 'Hamilton',
  region: 'NJ',
  streetAddress: '', // TODO: studio street address (leave empty to hide it)
  postalCode: '', // TODO
  phone: '(908) 433-2274', // must match the Google Business Profile exactly
  email: 'skip234and1@gmail.com',
  istdTitle: '', // TODO: his exact Imperial Society rank, e.g. 'Fellow'. Empty shows "highest rank".
  yearsTeaching: '50+',
  istdYears: 40,
  replyTime: 'within a day',
  // Enzo travels to couples (home, venue or a studio he rents nearby). These are his regular lesson spots.
  locations: ['Hamilton', 'Allenhurst'],
  southernLimit: 'Cherry Hill',
  remote: 'Google Meet',
  counties: ['Mercer', 'Monmouth', 'Ocean', 'Middlesex', 'Burlington', 'Camden'],
  profiles: {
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

export function istdLine() {
  return site.istdTitle
    ? `${site.istdTitle}, Imperial Society of Teachers of Dancing`
    : 'Imperial Society of Teachers of Dancing, highest rank';
}


// One sentence used wherever the site says where lessons happen.
export function whereLine() {
  return `at your home, your venue or a studio near you, anywhere in central New Jersey as far south as ${site.southernLimit}, or remotely on ${site.remote}`;
}

// tel: link form of the phone number
export const telHref = () => 'tel:+1' + site.phone.replace(/\D/g, '');
