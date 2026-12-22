// Radovi u portfoliju. Novi rad dodaj kao novi objekt u popis.
// image: screenshot u public/portfolio/ (npr. '/portfolio/sole.webp'); ako ga nema, prikazuje se obojeni blok s naslovom.
export const portfolio = [
  {
    name: 'Sole Apartments',
    url: 'https://sole.rentals',
    domain: 'sole.rentals',
    type: 'Apartmani za odmor · Turanj',
    headline: 'Wake up 10 metres from the sea',
    description:
      'Stranica za tri apartmana u prvom redu do mora. Galerija, karta, recenzije gostiju, obrazac za upit i WhatsApp/Viber kontakt, na 12 jezika.',
    tags: ['12 jezika', 'Upiti gostiju', 'Galerija', 'Blog'],
    accent: '#0E8C8C',
    image: '/portfolio/sole.webp',
  },
  {
    name: 'idassa.click',
    url: 'https://idassa.click',
    domain: 'idassa.click',
    type: 'Lokalni portal · Zadar',
    headline: 'Vijesti iz Zadra i županije',
    description:
      'Agregator lokalnih vijesti koji se osvježava svakih 15 minuta, s kategorijama, RSS-om, prognozom vremena, događanjima i korisnim linkovima za trajekte i promet.',
    tags: ['Automatsko osvježavanje', 'RSS', 'Vrijeme', 'Događanja'],
    accent: '#1968B3',
    image: '/portfolio/idassa-click.webp',
  },
  {
    name: 'domacin.digital',
    url: 'https://domacin.digital',
    domain: 'domacin.digital',
    type: 'Web aplikacija · Privatni smještaj',
    headline: 'Gost skenira QR kod i sve zna na svom jeziku',
    description:
      'Digitalni vodič za goste za male iznajmljivače: Wi-Fi, check-in i check-out, kućni red, upute za uređaje i preporuke u blizini, na 20 jezika. Domaćin ga uređuje s mobitela, a QR kartica se nikad ne mora ponovno tiskati.',
    tags: ['20 jezika', 'QR kod', 'Pretplate', 'Sučelje za domaćina'],
    accent: '#1A78B4',
    image: '/portfolio/domacin.webp',
  },
  {
    name: 'Lanterna Pakoštane',
    url: 'https://lanternapakostane.hr',
    domain: 'lanternapakostane.hr',
    type: 'Restoran · Pakoštane',
    headline: 'Pizzeria i spaghetteria na rivi',
    description:
      'Stranica za pizzeriju i spaghetteriju na rivi u Pakoštanima. Jelovnik s pretragom jela i sastojaka, fotografije jela i terasa, radno vrijeme, karta i vodič kroz mjesto, na 7 jezika.',
    tags: ['7 jezika', 'Jelovnik s pretragom', 'Karta', 'Vodič kroz mjesto'],
    accent: '#1F3B5A',
    image: '/portfolio/lanterna.webp',
  },
  {
    name: 'Administracija j.d.o.o.',
    url: 'https://administracija.hr',
    domain: 'administracija.hr',
    type: 'Knjigovodstvo · Turanj',
    headline: 'Vaše knjige u redu, vi mirni',
    description:
      'Stranica za knjigovodstveni servis specijaliziran za građevinske i ugostiteljske djelatnosti. Usluge, specijalizacije, tri koraka suradnje, blog, česta pitanja i obrazac za upit, za klijente iz cijele Hrvatske.',
    tags: ['Knjigovodstvo', 'Blog', 'Česta pitanja', 'Obrazac za upit'],
    accent: '#1A1A1A',
    image: '/portfolio/administracija.webp',
  },
];
