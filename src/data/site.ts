// Osnovni podaci o studiju. Promijeni ovdje i promjena vrijedi na cijeloj stranici.
export const site = {
  // false = stranica je skrivena od Googlea (noindex). Kad je spremna za javnost, stavi true.
  isPublic: true,
  name: 'idassa.digital',
  tradeName: 'idassa digital',
  city: 'Zadar',
  email: 'hello@idassa.digital',
  phone: '+385976070998',
  phoneDisplay: '+385 97 607 0998',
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
  owner: 'Stjepan Mišulić',
  mbo: '99429543', // matični broj obrta
  address: '', // npr. 'Ulica 1, 23000 Zadar'
  oib: '',
};
