import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Clear existing data
  await prisma.vehicle.deleteMany();
  await prisma.route.deleteMany();

  // Seed Vehicles
  await prisma.vehicle.createMany({
    data: [
      {
        slug: 'kleinbus-4-8',
        category: '4-8',
        name: 'Kleinbus / Van',
        seatsMin: 4,
        seatsMax: 8,
        description: 'Perfekt für kleine Gruppen, VIP-Transfers und Flughafenfahrten.',
        features: JSON.stringify(['Klimaanlage', 'Ledersitze', 'USB-Ladestationen', 'Großer Gepäckraum', 'Verdunkelte Scheiben']),
        image: '/images/fleet/van.jpg',
        priceFrom: 1.80,
      },
      {
        slug: 'minibus-15-18',
        category: '15-18',
        name: 'Minibus',
        seatsMin: 15,
        seatsMax: 18,
        description: 'Ideal für mittlere Gruppen, Firmenausflüge und Schulfahrten.',
        features: JSON.stringify(['Klimaanlage', 'Komfortsitze', 'Gepäckraum', 'Mikrofon', 'USB-Ladestationen']),
        image: '/images/fleet/minibus.jpg',
        priceFrom: 2.20,
      },
      {
        slug: 'reisebus-49-63',
        category: '49-63',
        name: 'Reisebus',
        seatsMin: 49,
        seatsMax: 63,
        description: 'Komfortabler Fernreisebus für große Gruppen und Vereinsfahrten.',
        features: JSON.stringify(['Klimaanlage', 'WLAN', 'WC', 'Komfortsitze', 'Steckdosen', 'Kühlschrank', 'Bildschirme']),
        image: '/images/fleet/coach.jpg',
        priceFrom: 2.80,
      },
      {
        slug: 'grossbus-65-78',
        category: '65-78',
        name: 'Großbus',
        seatsMin: 65,
        seatsMax: 78,
        description: 'Maximale Kapazität für Großveranstaltungen und Konferenzen.',
        features: JSON.stringify(['Klimaanlage', 'WLAN', 'WC', 'Premium-Sitze', 'Bordküche', 'Entertainment', 'Barrierefrei']),
        image: '/images/fleet/large-coach.jpg',
        priceFrom: 3.20,
      },
    ],
  });

  // Seed Routes
  await prisma.route.createMany({
    data: [
      { slug: 'frankfurt-heidelberg', origin: 'Frankfurt am Main', destination: 'Heidelberg', distance: 88, duration: '1h 10min', description: 'Busreise von Frankfurt nach Heidelberg — die romantische Universitätsstadt am Neckar.', highlights: JSON.stringify(['Heidelberger Schloss', 'Alte Brücke', 'Philosophenweg', 'Altstadt']) },
      { slug: 'frankfurt-stuttgart', origin: 'Frankfurt am Main', destination: 'Stuttgart', distance: 200, duration: '2h 15min', description: 'Komfortable Busreise von Frankfurt nach Stuttgart — Heimat der deutschen Automobilindustrie.', highlights: JSON.stringify(['Mercedes-Benz Museum', 'Porsche Museum', 'Schlossplatz', 'Wilhelma']) },
      { slug: 'frankfurt-koeln', origin: 'Frankfurt am Main', destination: 'Köln', distance: 190, duration: '2h 10min', description: 'Busfahrt von Frankfurt nach Köln — entdecken Sie den berühmten Kölner Dom.', highlights: JSON.stringify(['Kölner Dom', 'Rheinufer', 'Altstadt', 'Schokoladenmuseum']) },
      { slug: 'frankfurt-mainz', origin: 'Frankfurt am Main', destination: 'Mainz', distance: 42, duration: '40min', description: 'Kurzer Bustransfer von Frankfurt nach Mainz — Landeshauptstadt von Rheinland-Pfalz.', highlights: JSON.stringify(['Mainzer Dom', 'Gutenberg-Museum', 'Altstadt', 'Rheinufer']) },
      { slug: 'frankfurt-wiesbaden', origin: 'Frankfurt am Main', destination: 'Wiesbaden', distance: 38, duration: '35min', description: 'Bustransfer von Frankfurt nach Wiesbaden — die elegante Kurstadt.', highlights: JSON.stringify(['Kurhaus', 'Neroberg', 'Altstadt', 'Thermalquellen']) },
      { slug: 'frankfurt-mannheim', origin: 'Frankfurt am Main', destination: 'Mannheim', distance: 80, duration: '1h', description: 'Busfahrt von Frankfurt nach Mannheim — die Quadratestadt.', highlights: JSON.stringify(['Barockschloss', 'Wasserturm', 'Luisenpark', 'Technoseum']) },
      { slug: 'frankfurt-darmstadt', origin: 'Frankfurt am Main', destination: 'Darmstadt', distance: 33, duration: '30min', description: 'Kurze Busfahrt von Frankfurt nach Darmstadt.', highlights: JSON.stringify(['Mathildenhöhe', 'Hessisches Landesmuseum', 'Schloss', 'Botanischer Garten']) },
      { slug: 'frankfurt-wuerzburg', origin: 'Frankfurt am Main', destination: 'Würzburg', distance: 120, duration: '1h 30min', description: 'Busreise von Frankfurt nach Würzburg — UNESCO-Welterbe-Stadt.', highlights: JSON.stringify(['Residenz (UNESCO)', 'Festung Marienberg', 'Alte Mainbrücke', 'Weinberge']) },
      { slug: 'frankfurt-koblenz', origin: 'Frankfurt am Main', destination: 'Koblenz', distance: 120, duration: '1h 25min', description: 'Busfahrt von Frankfurt nach Koblenz — wo Mosel und Rhein sich treffen.', highlights: JSON.stringify(['Deutsches Eck', 'Festung Ehrenbreitstein', 'Altstadt']) },
      { slug: 'frankfurt-kassel', origin: 'Frankfurt am Main', destination: 'Kassel', distance: 193, duration: '2h 10min', description: 'Busreise von Frankfurt nach Kassel — documenta-Stadt.', highlights: JSON.stringify(['Bergpark Wilhelmshöhe (UNESCO)', 'Herkules', 'Documenta-Halle']) },
      { slug: 'frankfurt-strasbourg', origin: 'Frankfurt am Main', destination: 'Straßburg', distance: 220, duration: '2h 30min', description: 'Internationale Busreise von Frankfurt nach Straßburg.', highlights: JSON.stringify(['Münster', 'Petite France', 'Europaparlament']) },
      { slug: 'frankfurt-luxemburg', origin: 'Frankfurt am Main', destination: 'Luxemburg', distance: 260, duration: '3h', description: 'Busfahrt von Frankfurt nach Luxemburg.', highlights: JSON.stringify(['Altstadt (UNESCO)', 'Kasematten', 'Großherzoglicher Palast']) },
      { slug: 'frankfurt-nuernberg', origin: 'Frankfurt am Main', destination: 'Nürnberg', distance: 225, duration: '2h 30min', description: 'Busreise von Frankfurt nach Nürnberg.', highlights: JSON.stringify(['Kaiserburg', 'Altstadt', 'Germanisches Nationalmuseum']) },
      { slug: 'frankfurt-trier', origin: 'Frankfurt am Main', destination: 'Trier', distance: 200, duration: '2h 20min', description: 'Busfahrt von Frankfurt nach Trier — Deutschlands älteste Stadt.', highlights: JSON.stringify(['Porta Nigra', 'Dom', 'Kaiserthermen']) },
      { slug: 'frankfurt-baden-baden', origin: 'Frankfurt am Main', destination: 'Baden-Baden', distance: 175, duration: '2h', description: 'Busreise von Frankfurt nach Baden-Baden.', highlights: JSON.stringify(['Kurhaus & Casino', 'Lichtentaler Allee', 'Friedrichsbad']) },
    ],
  });

  console.log('✅ Seeding complete!');
  console.log(`  Vehicles: ${await prisma.vehicle.count()}`);
  console.log(`  Routes: ${await prisma.route.count()}`);
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
