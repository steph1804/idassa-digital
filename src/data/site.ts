// Osnovni podaci o studiju. Promijeni ovdje i promjena vrijedi na cijeloj stranici.
export const site = {
  // false = stranica je skrivena od Googlea (noindex). Kad je spremna za javnost, stavi true.
  isPublic: true,
  name: 'idassa.digital',
  tradeName: 'idassa digital',
  city: 'Zadar',
  email: 'hello@idassa.digital',
  phone: '+385959011390',
  phoneDisplay: '+385 95 9011 390',
  year: 2026,
  // Google tag (Analytics): ID iz Google Analyticsa, G-XXXXXXXXXX ili GTM-XXXXXXX. Prazno = bez analitike i bez trake za kolačiće.
  gaId: 'GTM-T3ZGRZ6D',
  // Fotografija u parallax zaglavlju (datoteka u public/), npr. '/hero/zadar.webp'. Prazno = bez fotografije.
  heroImage: '/hero/zadar-2000.webp',
  heroImageSmall: '/hero/zadar-1000.webp',
  // Fotografija: Nazrin Babashova, Unsplash (besplatna licenca)
  // Podaci o obrtu (prikazuju se u podnožju, politici privatnosti i strukturiranim podacima).
  legalName: 'IDASSA.DIGITAL',
  legalForm: 'obrt za računalno programiranje',
  owner: '', // vlasnik se ne prikazuje na stranici (Stipe, 2. 12. 2026.)
  mbo: '99429543', // matični broj obrta
  address: 'Obala dr. F. Tuđmana 25, Turanj, Sveti Filip i Jakov, HR',
  oib: '',
  // Profili na društvenim mrežama i Googleu (podnožje + JSON-LD sameAs). Prazno = ne prikazuje se.
  social: {
    facebook: 'https://www.facebook.com/idassa.digital',
    instagram: 'https://www.instagram.com/idassa.digital/',
    google: '',
  },
};
