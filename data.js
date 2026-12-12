// Společná data pro návrhy portfolia (výběr z index.html a maps.js; odkazy vedou do stávajícího vieweru a map)
// ---------- ÚDAJE O PROVOZOVATELI (vyplnit před ostrým nasazením) ----------
// Testovací verze: zástupné údaje. Po vyplnění se samy propíšou do patičky, do kontaktu a do stránky privacy.html.
// email: prázdný = v kontaktu se ukáže zástupný text bez odkazu; po vyplnění vznikne odkaz mailto: i tlačítko Poptat zaměření.
window.COMPANY = {
  name: 'Název firmy s.r.o.',
  address: 'Ulice 1, 100 00 Město',
  ico: '00000000',
  dic: 'CZ00000000',          // neplátce DPH: nechat prázdné
  register: 'Zapsáno v obchodním rejstříku vedeném Městským soudem v Praze, oddíl C, vložka 000000',
  registerEn: 'Registered in the Commercial Register kept by the Municipal Court in Prague, section C, file 000000',
  email: '',                  // např. 'info@vase-domena.cz'
  emailDemo: 'info@vase-domena.cz',
  domain: '',                 // finální doména, např. 'www.vase-domena.cz'
};
(() => {
  const BASE = 'https://jongold83.github.io/JonGaussianSplatts/';   // splatový web (viewer, mapy, modely)
  const enc = encodeURIComponent;
  // jazyk: ?lang= → uložená volba (stejný klíč 'lang' jako viewer a mapy) → jazyk prohlížeče (cs/sk = čeština, jinak angličtina)
  const LANG = (() => {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'cs' || q === 'en') return q;
    try { const s = localStorage.getItem('lang'); if (s === 'cs' || s === 'en') return s; } catch (e) {}
    return (navigator.languages || [navigator.language || '']).some(l => /^(cs|sk)/i.test(l)) ? 'cs' : 'en';
  })();
  window.LANG = LANG;
  const t = (cs, en) => LANG === 'en' ? en : cs;
  window.t = t;
  const viewer = (file, title, o = {}) => {
    let u = `${BASE}viewer2/?content=${enc('../' + file)}&title=${enc(title)}`;
    if (o.interior) u += `&settings=${enc('../' + o.interior)}&collision=${enc('../' + o.collision)}&interior&radius=1`;
    else {
      if (o.settings) u += `&settings=${enc('../' + o.settings)}`;
      u += `&minpitch=${o.nadir ? 55 : 15}`;
    }
    return u + '&lang=' + LANG;
  };
  const map = (id, title) => `${BASE}map.html?id=${id}&title=${enc(title + t(' – ortofotomapa', ' – orthophoto map'))}&lang=${LANG}`;

  // výstupy: česky → anglicky
  const VYS = { '3D model': '3D model', 'Ortofotomapa': 'Orthophoto map', 'Výškový model': 'Elevation model', 'Časové snímky': 'Time series', 'Chůze': 'Walk mode', 'Kolize': 'Collisions' };
  const vy = a => a.map(x => ({ cs: x, en: VYS[x] || x, hl: /Časové|Chůze/.test(x) }));

  // kat: pamatky | stavby | rezidence | interiery | infrastruktura | komerce
  window.PF = {
    autor: 'InterVideoPro',
    role: t('Letecká 3D dokumentace · fotogrammetrie · ortofotomapy', 'Aerial 3D documentation · photogrammetry · orthophoto maps'),
    kategorie: {
      pamatky: t('Památky', 'Heritage'), stavby: t('Stavby', 'Construction'), rezidence: t('Rezidence', 'Residential'),
      interiery: t('Interiéry', 'Interiors'), infrastruktura: t('Infrastruktura', 'Infrastructure'), komerce: t('Komerční objekty', 'Commercial buildings'),
    },
    projekty: [
      { slug: 'kostel-levy-hradec', nazev: t('Kostel sv. Klimenta', 'Church of St. Clement'), podtitul: 'Levý Hradec', kat: 'pamatky', datum: '2026-11',
        popis: t('Kompletní 3D záznam kostela a hřbitova na místě raně středověkého hradiště včetně střech a okolního terénu.',
                 'Complete 3D documentation of the church and cemetery located on the site of an early medieval hillfort, including the roofs and surrounding terrain.'),
        vystupy: vy(['3D model']), gauss: '4,6 M', modely: 6, scen: 1, featured: true,
        img: 'kostel-levy-hradec', model: viewer('Kostel_Levy_Hradec_319cam_4,6M_SH1_30k-iter.sog', t('Kostel sv. Klimenta', 'Church of St. Clement')) },
      { slug: 'suchdol', nazev: t('Kaple Suchdol', 'Suchdol Chapel'), podtitul: t('Praha-Suchdol', 'Prague-Suchdol'), kat: 'pamatky', datum: '2026-11',
        popis: t('Hřbitovní kaple s ohradní zdí a okolím. 3D model doplněný ortofotomapou a výškovým modelem celého areálu hřbitova.',
                 'Cemetery chapel with its boundary wall and surroundings. A 3D model complemented by an orthophoto map and elevation model of the whole cemetery.'),
        vystupy: vy(['3D model', 'Ortofotomapa', 'Výškový model']), gauss: '3,9 M', modely: 8, scen: 2, featured: true,
        img: 'suchdol-kaple-b', model: viewer('Kaple_Suchdol_3,9M_SH1_30k-iter.sog', t('Kaple Suchdol', 'Suchdol Chapel')),
        mapa: map('45df1cb7cd784b9292ca7ad0213223df', t('Hřbitov a kaple Suchdol', 'Suchdol cemetery and chapel')) },
      { slug: 'rotunda-budec', nazev: t('Rotunda Budeč', 'Budeč Rotunda'), podtitul: 'Zákolany', kat: 'pamatky', datum: '2026-12',
        popis: t('Dokumentace rotundy na hradišti Budeč včetně přilehlého hřbitova a ohradní zdi. Podklad pro evidenci stavu a péči o památku.',
                 'Documentation of the rotunda at the Budeč hillfort, including the adjacent cemetery and boundary wall. A basis for condition records and heritage care.'),
        vystupy: vy(['3D model']), gauss: '5,9 M', modely: 2, scen: 1,
        img: 'rotunda-budec', model: viewer('Rotunda_Budec_5,9M_SH1_30k-iter.sog', t('Rotunda Budeč', 'Budeč Rotunda'), { settings: 'Rotunda_Budec_5,9M_SH1_30k-iter.settings.json' }) },
      { slug: 'garaz', nazev: t('Podzemní garáž', 'Underground car park'), podtitul: t('Interiér s režimem chůze', 'Interior with walk mode'), kat: 'interiery', datum: '2026-11',
        popis: t('Podzemní prostor zaměřený 360° kamerou. Model lze procházet v režimu chůze s detekcí kolizí.',
                 'Underground space surveyed with a 360° camera. The model can be explored in walk mode with collision detection.'),
        vystupy: vy(['3D model', 'Chůze', 'Kolize']), gauss: '6 M', modely: 3, scen: 1, featured: true,
        img: 'garaz', model: viewer('Garaz_Walk_C_6,0M_SH2_30k-iter.sog', t('Garáž', 'Car park'), { interior: 'Garaz_Walk_C_6,0M_SH2_30k-iter.settings.json', collision: 'Garaz_Walk_C_6,0M_SH2_30k-iter.voxel.json' }) },
      { slug: 'stavba-klecany', nazev: t('Stavba rezidenčního areálu', 'Residential complex under construction'), podtitul: t('Časosběrná dokumentace · 9 zaměření', 'Time-lapse documentation · 9 surveys'), kat: 'stavby', datum: '2025-04 – 2026-10',
        popis: t('Průběžná dokumentace výstavby z devíti zaměření (duben 2025 – říjen 2026). Časová osa a porovnání stavů, výškový model lokality, anotace a měření přímo v mapě.',
                 'Ongoing construction documentation from nine surveys (April 2025 – October 2026). Timeline and comparison of states, elevation model of the site, annotation and measuring directly in the map.'),
        vystupy: vy(['Ortofotomapa', 'Časové snímky', 'Výškový model', '3D model']), gauss: '4,2 M', modely: 2, scen: 1, featured: true, mapFirst: true, snimky: 9,
        img: 'stavba-klecany', model: viewer('Stavba_Klecany11_4,2M_SH1_30k-iter.sog', t('Stavba rezidenčního areálu', 'Residential complex under construction'), { nadir: true }),
        mapa: map('828fc4cd71794d6c8a243f5caae8e67f', t('Stavba rezidenčního areálu', 'Residential complex under construction')) },
      { slug: 'stavba-skoly', nazev: t('Stavba školy', 'School construction'), podtitul: t('Časosběrná dokumentace · 8 zaměření', 'Time-lapse documentation · 8 surveys'), kat: 'stavby', datum: '2025-05 – 2026-10',
        popis: t('Průběžná dokumentace výstavby školy pravidelnými zaměřeními. Ortofota srovnaná na RTK zaměření umožňují přímé porovnání jednotlivých etap.',
                 'Ongoing documentation of school construction through regular surveys. Orthophotos aligned to the RTK survey allow direct comparison of individual stages.'),
        vystupy: vy(['Ortofotomapa', 'Časové snímky', 'Výškový model', '3D model']), gauss: '4 M', modely: 2, scen: 1, snimky: 8,
        img: 'stavba-skoly', model: viewer('Stavba_Skola_4,0M_SH1_30k-iter.sog', t('Stavba školy', 'School construction'), { nadir: true }),
        mapa: map('e78b94481c674eccaa7dfe36e43a0d92', t('Stavba školy', 'School construction')) },
      { slug: 'deponie', nazev: t('Deponie Horoměřice', 'Horoměřice Stockpile'), podtitul: t('Měření kubatur', 'Volume measurement'), kat: 'stavby', datum: '2026-11',
        popis: t('Dokumentace deponie materiálu jako podklad pro stanovení kubatur a kontrolu terénu.',
                 'Documentation of a material stockpile as a basis for volume calculations and terrain checks.'),
        vystupy: vy(['3D model']), gauss: '4,5 M', modely: 2, scen: 1,
        img: 'deponie', model: viewer('Hromady_Horomerice_4,5M_SH1_30k-iter.sog', t('Deponie Horoměřice', 'Horoměřice Stockpile')) },
      { slug: 'domy-vltava', nazev: t('Bytový komplex', 'Apartment complex'), podtitul: t('Časosběrná dokumentace · 2 zaměření', 'Time-lapse documentation · 2 surveys'), kat: 'rezidence', datum: '2026-07 – 2026-11',
        popis: t('Bytový komplex dokumentovaný v létě a na podzim: 3D modely ze šikmých snímků a ortofotomapy pro sledování stavu budov a areálu.',
                 'An apartment complex documented in summer and autumn: 3D models from oblique imagery and orthophoto maps for monitoring the condition of buildings and the site.'),
        vystupy: vy(['3D model', 'Ortofotomapa', 'Časové snímky', 'Výškový model']), gauss: '4,9 M', modely: 6, scen: 2, featured: true, snimky: 2,
        img: 'domy-vltava', model: viewer('Domy_nad_Vltavskym_udolim_4,9M_SH1_30k-iter.sog', t('Bytový komplex', 'Apartment complex')),
        mapa: map('bdb905a21de94953ace9fd020ca048e5', t('Bytový komplex', 'Apartment complex')) },
      { slug: 'rodinne-domy', nazev: t('Rodinné domy', 'Family houses'), podtitul: t('Soubor tří objektů', 'Set of three buildings'), kat: 'rezidence', datum: '2026-11',
        popis: t('Tři rodinné domy včetně pozemků. Podklad pro rekonstrukci, projekční práce nebo realitní prezentaci.',
                 'Three family houses including their plots. A basis for renovation, design work or real estate presentation.'),
        vystupy: vy(['3D model']), gauss: '4,4 M', modely: 6, scen: 3,
        img: 'rodinne-domy', model: viewer('Karel_Dum_4,4M_SH1_30k-iter.sog', t('Rodinné domy', 'Family houses')) },
      { slug: 'vestec', nazev: t('Administrativní budova', 'Office building'), podtitul: 'Vestec', kat: 'komerce', datum: '2026-07 – 2026-11',
        popis: t('Komerční budova a její areál. 3D model a ortofotomapa pro správu objektu a plánování úprav.',
                 'A commercial building and its grounds. A 3D model and orthophoto map for facility management and planning of alterations.'),
        vystupy: vy(['3D model', 'Ortofotomapa']), gauss: '4,2 M', modely: 2, scen: 1,
        img: 'vestec', model: viewer('Cendis_Budova_Vestec_4,2M_SH1_30k-iter.sog', t('Administrativní budova', 'Office building')),
        mapa: map('6f4aca40033446a3becee834b376bb07', t('Administrativní budova', 'Office building')) },
      { slug: 'vysilac-bts', nazev: t('Vysílač BTS', 'Cell tower'), podtitul: t('Inspekce stožáru a antén', 'Tower and antenna inspection'), kat: 'infrastruktura', datum: '2026-08',
        popis: t('Stožár s anténními systémy. Model umožňuje prohlížet konstrukci a technologii bez výstupu na stožár.',
                 'A tower with antenna systems. The model allows the structure and equipment to be inspected without climbing the tower.'),
        vystupy: vy(['3D model']), gauss: '3,5 M', modely: 2, scen: 1,
        img: 'vysilac-bts', model: viewer('Vysilac_BTS_3,5M_SH1_30k-iter.sog', t('Vysílač BTS', 'Cell tower')) },
      { slug: 'stozar-zlatniky', nazev: t('Anténní stožár mobilního operátora', 'Mobile operator cell tower'), podtitul: t('Dokumentace stavu konstrukce', 'Structural condition documentation'), kat: 'infrastruktura', datum: '2026-08',
        popis: t('Telekomunikační stožár ve volném terénu. Podrobný záznam jeho technického stavu.',
                 'A telecommunications tower in open terrain. A detailed record of its technical condition.'),
        vystupy: vy(['3D model']), gauss: '3,5 M', modely: 2, scen: 1,
        img: 'stozar-zlatniky', model: viewer('Stozar_BTS_Zlatniky_3,5M_SH1_30k-iter.sog', t('Anténní stožár mobilního operátora', 'Mobile operator cell tower')) },
      { slug: 'liblice', nazev: t('Vysílač Liblice', 'Liblice Transmitter'), podtitul: t('Dokumentace před demolicí', 'Documentation before demolition'), kat: 'infrastruktura', datum: '2026-10',
        popis: t('Dokumentace stožárů bezprostředně před demolicí. Digitální záznam stavby, která už neexistuje.',
                 'Documentation of the transmitter masts shortly before demolition. A digital record of a structure that no longer stands.'),
        vystupy: vy(['3D model']), gauss: '3,3 M', modely: 2, scen: 1, featured: true,
        img: 'liblice', model: viewer('Liblice_3,3M_SH1_30k-iter.sog', t('Vysílač Liblice', 'Liblice Transmitter')) },
    ],
    // cílové skupiny zákazníků
    zakaznici: [
      { nazev: t('Developeři a investoři', 'Developers and investors'), text: t('Přehled o postupu výstavby bez nutnosti jezdit na stavbu.', 'A clear overview of construction progress without the need for site visits.'),
        vice: [[t('Reporting bez dohadů', 'Reporting without disputes'), t('Časové snímky a srovnání etap pro kontrolní dny, jednání s dodavateli i prezentaci investorům.', 'Time-lapse images and stage comparisons for progress meetings, talks with contractors and investor presentations.')],
               [t('Kontrola materiálu', 'Material control'), t('Přesný přehled o množství a stavu zásob na staveništi ke konkrétnímu datu.', 'An exact overview of the quantity and condition of stock on site for a specific date.')],
               [t('Měření od stolu', 'Measuring from the desk'), t('Kontrolní měření vzdáleností a výměr s vysokou přesností přímo v 3D modelu a ortofotomapě.', 'Check measurements of distances and areas with high accuracy directly in the 3D model and orthophoto map.')]] },
      { nazev: t('Stavbyvedoucí a technický dozor', 'Site managers and technical supervision'), text: t('Aktuální ortofotomapa a výškový model staveniště vždy po ruce.', 'An up-to-date orthophoto map and elevation model of the site always at hand.'),
        vice: [[t('Rychlé kubatury', 'Quick measurements'), t('Okamžité měření vzdáleností, ploch a objemů výkopů, násypů či skládek materiálu.', 'Instantly measure distances, areas, and volumes of excavations, embankments, and material stockpiles.')],
               [t('Průkazný stav stavby', 'Verifiable site condition'), t('Přesný záznam k datu zaměření, ke kterému se kdykoli vrátíte a porovnáte ho s dalším postupem.', 'An exact record for the survey date that you can return to at any time and compare with later progress.')],
               [t('Podklad pro přejímky a spory', 'Basis for acceptance and disputes'), t('Spolehlivá fotodokumentace a 3D záznam provedených prací před zakrytím konstrukcí.', 'Reliable photo documentation and a 3D record of completed work before structures are covered.')]] },
      { nazev: t('Památková péče a správci objektů', 'Heritage conservation and property managers'), text: t('Neinvazivní 3D dokumentace památek včetně střech a obtížně přístupných míst.', 'Non-invasive 3D documentation of heritage buildings, including roofs and other hard-to-access areas.'),
        vice: [[t('Podklad pro obnovu', 'Basis for restoration'), t('Detailní podklady pro pasportizaci, plánování oprav a dlouhodobé sledování stavu objektu.', 'Detailed records for condition surveys, repair planning and long-term monitoring of the structure.')],
               [t('Měření bez lešení', 'Measuring without scaffolding'), t('Odečítání rozměrů a ploch přímo v modelu, bez nákladného stavění lešení a zásahů do konstrukce.', 'Reading dimensions and areas directly in the model, without costly scaffolding or interventions in the structure.')],
               [t('Stav před a po', 'Before and after'), t('Přehledné porovnání stavu před zásahem a po něm, dostupné v běžném webovém prohlížeči.', 'A clear before-and-after comparison, in a form anyone can open in an ordinary browser.')]] },
      { nazev: t('Správci infrastruktury', 'Infrastructure operators'), text: t('Inspekce stožárů, technologických celků a areálů bez rizika práce ve výškách.', 'Inspection of masts, technology units and sites without the risk of working at height.'),
        vice: [[t('Bezpečné kontroly a inspekce', 'Safe checks and inspections'), t('Pravidelné i preventivní prohlídky špatně dostupných míst ze země, bez odstávek a lezení na konstrukce.', 'Regular and preventive inspections of hard-to-reach places from the ground, without shutdowns or climbing structures.')],
               [t('Digitální inventarizace', 'Digital inventory'), t('Přehled technologií, prvků a jejich přesného rozmístění v celém areálu na jedné mapě.', 'A complete overview of equipment, components, and their exact locations across the site in a single map.')],
               [t('Historie zásahů', 'Service history'), t('Srovnatelný digitální záznam stavu před servisem a po něm pro snadnou kontrolu mezi revizemi.', 'A comparable digital record of the condition before and after servicing, for easy checks between inspections.')]] },
    ],
    sluzby: [
      { ikona: 'cube', nazev: t('3D modely staveb', '3D models of structures'), text: t('Fotorealistické 3D modely staveb, areálů a památek. Otevřete je v běžném prohlížeči na počítači i mobilu.', 'Photorealistic 3D models of buildings, sites and heritage monuments. Open them in an ordinary browser on desktop or mobile.') },
      { ikona: 'map', nazev: t('Ortofotomapy a výškové modely', 'Orthophoto maps and elevation models'), text: t('Georeferencované ortofotomapy a digitální model povrchu (DSM). Měření vzdáleností, ploch, výšek i objemů přímo v mapě.', 'Georeferenced orthophoto maps and a digital surface model (DSM). Measure distances, areas, heights and volumes directly in the map.') },
      { ikona: 'timeline', nazev: t('Monitoring výstavby', 'Construction monitoring'), text: t('Zaměření stejného místa v různých termínech. Časová osa a srovnání stavů před a po dokládají postup prací a ukazují, co se změnilo.', 'Surveys of the same site at different times. The timeline and before-and-after comparison document the progress of the work and show what has changed.') },
      { ikona: 'walk', nazev: t('Interiéry a prostorová dokumentace', 'Interiors and spatial documentation'), text: t('Vnitřní prostory snímané 360° kamerou. Model lze procházet v režimu chůze, kdy kamera respektuje stěny a podlahu.', 'Interiors captured with a 360° camera. The model can be explored in walk mode, where the camera respects walls and floors.') },
    ],
    technologie: ['DJI Mavic 3E RTK', 'DJI Air 2S', 'Osmo 360', 'RealityScan', 'LichtFeld Studio', 'Spirula Studio', 'WebODM', 'Maps Made Easy', 'SuperSplat Viewer', 'Leaflet'],
    odkazy: { vsechnyModely: BASE, github: 'https://github.com/JonGold83/JonGaussianSplatts' },
  };
  const P = window.PF.projekty;
  window.PF.stat = {
    projekty: P.length,
    modely: P.reduce((s, p) => s + (p.scen || 0), 0),   // různé scény; p.modely = počet souborů včetně variant (low density apod.)
    mapy: P.filter(p => p.mapa).length,
    snimky: P.reduce((s, p) => s + (p.snimky || (p.mapa ? 1 : 0)), 0),
  };
})();
