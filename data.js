// Společná data pro návrhy portfolia (výběr z index.html a maps.js; odkazy vedou do stávajícího vieweru a map)
(() => {
  const BASE = 'https://jongold83.github.io/JonGaussianSplatts/';   // splatový web (viewer, mapy, modely)
  const enc = encodeURIComponent;
  const viewer = (file, title, o = {}) => {
    let u = `${BASE}viewer2/?content=${enc('../' + file)}&title=${enc(title)}`;
    if (o.interior) u += `&settings=${enc('../' + o.interior)}&collision=${enc('../' + o.collision)}&interior&radius=1`;
    else {
      if (o.settings) u += `&settings=${enc('../' + o.settings)}`;
      u += `&minpitch=${o.nadir ? 55 : 15}`;
    }
    return u + '&lang=cs';
  };
  const map = (id, title) => `${BASE}map.html?id=${id}&title=${enc(title + ' – ortofotomapa')}&lang=cs`;

  // kat: pamatky | stavby | rezidence | interiery | infrastruktura | komerce
  window.PF = {
    autor: 'InterVideoPro',
    role: 'Letecká 3D dokumentace · fotogrammetrie · ortofotomapy',
    kategorie: {
      pamatky: 'Památky', stavby: 'Stavby', rezidence: 'Rezidence',
      interiery: 'Interiéry', infrastruktura: 'Infrastruktura', komerce: 'Komerční objekty',
    },
    projekty: [
      { slug: 'kostel-levy-hradec', nazev: 'Kostel sv. Klimenta', podtitul: 'Levý Hradec', kat: 'pamatky', datum: '2026-11',
        popis: 'Kompletní 3D záznam kostela a hřbitova na místě raně středověkého hradiště, včetně střech a okolního terénu.',
        vystupy: ['3D model'], gauss: '4,6 M', modely: 6, featured: true,
        img: 'kostel-levy-hradec', model: viewer('Kostel_Levy_Hradec_319cam_4,6M_SH1_30k-iter.sog', 'Kostel sv. Klimenta') },
      { slug: 'suchdol', nazev: 'Kaple Suchdol', podtitul: 'Praha-Suchdol', kat: 'pamatky', datum: '2026-11-07',
        popis: 'Hřbitovní kaple s ohradní zdí a okolím. 3D model doplněný ortofotomapou a výškovým modelem celého areálu hřbitova.',
        vystupy: ['3D model', 'Ortofoto', 'Výškový model'], gauss: '3,9 M', modely: 8, featured: true,
        img: 'suchdol-kaple-b', model: viewer('Kaple_Suchdol_3,9M_SH1_30k-iter.sog', 'Kaple Suchdol'),
        mapa: map('45df1cb7cd784b9292ca7ad0213223df', 'Hřbitov a kaple Suchdol') },
      { slug: 'rotunda-budec', nazev: 'Rotunda Budeč', podtitul: 'Rotunda sv. Petra a Pavla', kat: 'pamatky', datum: '2026-12',
        popis: 'Dokumentace rotundy na hradišti Budeč včetně přilehlého hřbitova a ohradní zdi. Podklad pro evidenci stavu a péči o památku.',
        vystupy: ['3D model'], gauss: '5,9 M', modely: 2,
        img: 'rotunda-budec', model: viewer('Rotunda_Budec_5,9M_SH1_30k-iter.sog', 'Rotunda Budeč', { settings: 'Rotunda_Budec_5,9M_SH1_30k-iter.settings.json' }) },
      { slug: 'garaz', nazev: 'Podzemní garáž', podtitul: 'Interiér s režimem chůze', kat: 'interiery', datum: '2026-12',
        popis: 'Podzemní prostor zaměřený 360° kamerou. Model lze procházet v režimu chůze s detekcí kolizí.',
        vystupy: ['3D model', 'Chůze', 'Kolize'], gauss: '6 M', modely: 3, featured: true,
        img: 'garaz', model: viewer('Garaz_Walk_C_6,0M_SH2_30k-iter.sog', 'Garáž', { interior: 'Garaz_Walk_C_6,0M_SH2_30k-iter.settings.json', collision: 'Garaz_Walk_C_6,0M_SH2_30k-iter.voxel.json' }) },
      { slug: 'stavba-klecany', nazev: 'Stavba rezidenčního areálu', podtitul: 'Časosběrná dokumentace · 9 zaměření', kat: 'stavby', datum: '2025-04 – 2026-10',
        popis: 'Průběžná dokumentace výstavby z devíti zaměření (duben 2025 – říjen 2026). Časová osa a porovnání stavů. Výšková mapa lokality. Možnosti anotace a měření přímo v mapě.',
        vystupy: ['Ortofoto', 'Časové snímky', 'Výškový model', '3D model'], gauss: '4,2 M', modely: 2, featured: true, mapFirst: true, snimky: 9,
        img: 'stavba-klecany', model: viewer('Stavba_Klecany11_4,2M_SH1_30k-iter.sog', 'Stavba rezidenčního areálu', { nadir: true }),
        mapa: map('828fc4cd71794d6c8a243f5caae8e67f', 'Stavba rezidenčního areálu') },
      { slug: 'stavba-skoly', nazev: 'Stavba školy', podtitul: 'Časová řada výstavby', kat: 'stavby', datum: '2025-05 – 2026-10',
        popis: 'Průběžná dokumentace výstavby školy pravidelnými zaměřeními. Ortofota srovnaná na RTK zaměření umožňují přímé porovnání jednotlivých etap.',
        vystupy: ['Ortofoto', 'Časové snímky', 'Výškový model', '3D model'], gauss: '4 M', modely: 2, snimky: 2,
        img: 'stavba-skoly', model: viewer('Stavba_Skola_4,0M_SH1_30k-iter.sog', 'Stavba školy', { nadir: true }),
        mapa: map('e78b94481c674eccaa7dfe36e43a0d92', 'Stavba školy') },
      { slug: 'deponie', nazev: 'Deponie Horoměřice', podtitul: 'Deponie materiálu', kat: 'stavby', datum: '2026',
        popis: 'Dokumentace deponie materiálu jako podklad pro stanovení kubatur a kontrolu terénu.',
        vystupy: ['3D model'], gauss: '4,5 M', modely: 2,
        img: 'deponie', model: viewer('Hromady_Horomerice_4,5M_SH1_30k-iter.sog', 'Deponie Horoměřice') },
      { slug: 'domy-vltava', nazev: 'Bytový komplex', podtitul: 'Rezidenční projekt', kat: 'rezidence', datum: '2026-07 – 2026-11',
        popis: 'Bytový komplex dokumentovaný v létě a na podzim: 3D modely ze šikmých snímků a ortofotomapy pro sledování stavu budov a areálu.',
        vystupy: ['3D model', 'Ortofoto', 'Časové snímky', 'Výškový model'], gauss: '4,9 M', modely: 6, featured: true, snimky: 4,
        img: 'domy-vltava', model: viewer('Domy_nad_Vltavskym_udolim_4,9M_SH1_30k-iter.sog', 'Bytový komplex'),
        mapa: map('bdb905a21de94953ace9fd020ca048e5', 'Bytový komplex') },
      { slug: 'rodinne-domy', nazev: 'Rodinné domy', podtitul: 'Soubor tří objektů', kat: 'rezidence', datum: '2026',
        popis: 'Tři rodinné domy včetně pozemků. Podklad pro rekonstrukci, projekční práce nebo realitní prezentaci.',
        vystupy: ['3D model'], gauss: '4,4 M', modely: 6,
        img: 'rodinne-domy', model: viewer('Karel_Dum_4,4M_SH1_30k-iter.sog', 'Rodinné domy') },
      { slug: 'vestec', nazev: 'Administrativní budova', podtitul: 'Vestec', kat: 'komerce', datum: '2026-07',
        popis: 'Komerční budova a její areál. 3D model a ortofotomapa pro správu objektu a plánování úprav.',
        vystupy: ['3D model', 'Ortofoto'], gauss: '4,2 M', modely: 2,
        img: 'vestec', model: viewer('Cendis_Budova_Vestec_4,2M_SH1_30k-iter.sog', 'Administrativní budova'),
        mapa: map('6f4aca40033446a3becee834b376bb07', 'Administrativní budova') },
      { slug: 'vysilac-bts', nazev: 'Vysílač BTS', podtitul: 'Telekomunikační stožár', kat: 'infrastruktura', datum: '2026',
        popis: 'Stožár s anténními systémy. Model umožňuje prohlížet konstrukci a technologii bez výstupu na stožár.',
        vystupy: ['3D model'], gauss: '3,5 M', modely: 2,
        img: 'vysilac-bts', model: viewer('Vysilac_BTS_3,5M_SH1_30k-iter.sog', 'Vysílač BTS') },
      { slug: 'stozar-zlatniky', nazev: 'Anténní stožár mobilního operátora', podtitul: 'Telekomunikační infrastruktura', kat: 'infrastruktura', datum: '2026-08-28',
        popis: 'Telekomunikační stožár v otevřeném terénu. Dokumentace stavu konstrukce.',
        vystupy: ['3D model'], gauss: '3,5 M', modely: 2,
        img: 'stozar-zlatniky', model: viewer('Stozar_BTS_Zlatniky_3,5M_SH1_30k-iter.sog', 'Anténní stožár mobilního operátora') },
      { slug: 'liblice', nazev: 'Vysílač Liblice', podtitul: 'Dokumentace před demolicí', kat: 'infrastruktura', datum: '2026-10-07',
        popis: 'Dokumentace stožárů bezprostředně před demolicí. Digitální záznam stavby, která již nestojí.',
        vystupy: ['3D model'], gauss: '3,3 M', modely: 2, featured: true,
        img: 'liblice', model: viewer('Liblice_3,3M_SH1_30k-iter.sog', 'Vysílač Liblice') },
    ],
    // cílové skupiny zákazníků
    zakaznici: [
      { nazev: 'Developeři a investoři', text: 'Přehled o postupu výstavby bez nutnosti jezdit na stavbu.',
        vice: [['Reporting bez dohadů', 'Časové snímky a srovnání etap pro kontrolní dny, jednání s dodavateli i prezentaci investorům.'],
               ['Kontrola materiálu', 'Přesný přehled o množství a stavu zásob na staveništi ke konkrétnímu datu.'],
               ['Měření od stolu', 'Kontrolní měření vzdáleností a výměr s vysokou přesností přímo v 3D modelu a ortofotomapě.']] },
      { nazev: 'Stavbyvedoucí a technický dozor', text: 'Aktuální ortofotomapa a výškový model staveniště vždy po ruce.',
        vice: [['Rychlé kubatury', 'Okamžité měření vzdáleností, ploch a objemů výkopů, násypů či skládek materiálu.'],
               ['Průkazný stav stavby', 'Přesný záznam k datu zaměření, ke kterému se kdykoli vrátíte a porovnáte ho s dalším postupem.'],
               ['Podklad pro přejímky a spory', 'Spolehlivá fotodokumentace a 3D záznam provedených prací před zakrytím konstrukcí.']] },
      { nazev: 'Památková péče a správci objektů', text: 'Bezdotyková 3D dokumentace památek včetně střech a nepřístupných míst.',
        vice: [['Podklad pro obnovu', 'Detailní evidence pro pasportizaci, plánování oprav a dlouhodobé sledování stavu objektu.'],
               ['Měření bez lešení', 'Odečítání rozměrů a ploch přímo v modelu, bez nákladného stavění lešení a zásahů do konstrukce.'],
               ['Stav před a po', 'Přehledné porovnání před zásahem a po něm v podobě, kterou otevře kdokoli v běžném prohlížeči.']] },
      { nazev: 'Správci infrastruktury', text: 'Inspekce stožárů, technologických celků a areálů bez rizika práce ve výškách.',
        vice: [['Bezpečné revize', 'Pravidelné i preventivní prohlídky špatně dostupných míst ze země, bez odstávek a lezení na konstrukce.'],
               ['Digitální inventarizace', 'Přehled technologií, prvků a jejich přesného rozmístění v celém areálu na jedné mapě.'],
               ['Historie zásahů', 'Srovnatelný digitální záznam stavu před servisem a po něm pro snadnou kontrolu mezi revizemi.']] },
    ],
    sluzby: [
      { ikona: 'cube', nazev: '3D modely staveb', text: 'Fotorealistické 3D modely staveb, areálů a památek. Zákazník je otevře v běžném prohlížeči, na počítači i mobilu, bez instalace softwaru.' },
      { ikona: 'map', nazev: 'Ortofotomapy a výškové modely', text: 'Georeferencované ortofoto, model povrchu a terénu. Měření vzdáleností, ploch a výšek přímo v mapě.' },
      { ikona: 'timeline', nazev: 'Monitoring výstavby', text: 'Pravidelná zaměření zarovnaná na společné kontrolní body. Časová osa a porovnání stavů před/po dokládají postup prací.' },
      { ikona: 'walk', nazev: 'Interiéry a prostorová dokumentace', text: 'Prostory snímané 360° kamerou. Model lze procházet v režimu chůze s detekcí kolizí.' },
    ],
    technologie: ['DJI Mavic 3E RTK', 'DJI Air 2S', 'Osmo 360', 'RealityScan', 'LichtFeld Studio', 'Spirula Studio', 'WebODM', 'Maps Made Easy', 'SuperSplat Viewer', 'Leaflet'],
    odkazy: { vsechnyModely: BASE, github: 'https://github.com/JonGold83/JonGaussianSplatts' },
  };
  const P = window.PF.projekty;
  window.PF.stat = {
    projekty: P.length,
    modely: P.reduce((s, p) => s + (p.modely || 0), 0),
    mapy: P.filter(p => p.mapa).length,
    snimky: P.reduce((s, p) => s + (p.snimky || (p.mapa ? 1 : 0)), 0),
  };
})();
