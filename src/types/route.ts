export interface RouteData {
  id: number;
  slug: string;
  origin: string;
  destination: string;
  distance: number;
  duration: string;
  description: string;
  highlights: string[];
  image?: string;
}

export const POPULAR_ROUTES: Omit<RouteData, 'id'>[] = [
  {
    slug: 'frankfurt-heidelberg',
    origin: 'Frankfurt am Main',
    destination: 'Heidelberg',
    distance: 88,
    duration: '1h 10min',
    description: 'Busreise von Frankfurt nach Heidelberg — die romantische Universitätsstadt am Neckar. Besuchen Sie das berühmte Heidelberger Schloss und die malerische Altstadt.',
    highlights: ['Heidelberger Schloss', 'Alte Brücke', 'Philosophenweg', 'Altstadt'],
  },
  {
    slug: 'frankfurt-stuttgart',
    origin: 'Frankfurt am Main',
    destination: 'Stuttgart',
    distance: 200,
    duration: '2h 15min',
    description: 'Komfortable Busreise von Frankfurt nach Stuttgart — Hauptstadt von Baden-Württemberg und Heimat der deutschen Automobilindustrie.',
    highlights: ['Mercedes-Benz Museum', 'Porsche Museum', 'Schlossplatz', 'Wilhelma'],
  },
  {
    slug: 'frankfurt-koeln',
    origin: 'Frankfurt am Main',
    destination: 'Köln',
    distance: 190,
    duration: '2h 10min',
    description: 'Busfahrt von Frankfurt nach Köln — entdecken Sie den berühmten Kölner Dom und die lebhafte Rheinmetropole.',
    highlights: ['Kölner Dom', 'Rheinufer', 'Altstadt', 'Schokoladenmuseum'],
  },
  {
    slug: 'frankfurt-mainz',
    origin: 'Frankfurt am Main',
    destination: 'Mainz',
    distance: 42,
    duration: '40min',
    description: 'Kurzer Bustransfer von Frankfurt nach Mainz — Landeshauptstadt von Rheinland-Pfalz und Gutenberg-Stadt.',
    highlights: ['Mainzer Dom', 'Gutenberg-Museum', 'Altstadt', 'Rheinufer'],
  },
  {
    slug: 'frankfurt-wiesbaden',
    origin: 'Frankfurt am Main',
    destination: 'Wiesbaden',
    distance: 38,
    duration: '35min',
    description: 'Bustransfer von Frankfurt nach Wiesbaden — die elegante Kurstadt und Landeshauptstadt Hessens.',
    highlights: ['Kurhaus', 'Neroberg', 'Altstadt', 'Thermalquellen'],
  },
  {
    slug: 'frankfurt-mannheim',
    origin: 'Frankfurt am Main',
    destination: 'Mannheim',
    distance: 80,
    duration: '1h',
    description: 'Busfahrt von Frankfurt nach Mannheim — die Quadratestadt an Rhein und Neckar.',
    highlights: ['Barockschloss', 'Wasserturm', 'Luisenpark', 'Technoseum'],
  },
  {
    slug: 'frankfurt-darmstadt',
    origin: 'Frankfurt am Main',
    destination: 'Darmstadt',
    distance: 33,
    duration: '30min',
    description: 'Kurze Busfahrt von Frankfurt nach Darmstadt — Wissenschaftsstadt mit Jugendstil-Architektur.',
    highlights: ['Mathildenhöhe', 'Hessisches Landesmuseum', 'Schloss', 'Botanischer Garten'],
  },
  {
    slug: 'frankfurt-wuerzburg',
    origin: 'Frankfurt am Main',
    destination: 'Würzburg',
    distance: 120,
    duration: '1h 30min',
    description: 'Busreise von Frankfurt nach Würzburg — UNESCO-Welterbe-Stadt an der fränkischen Weinstraße.',
    highlights: ['Residenz (UNESCO)', 'Festung Marienberg', 'Alte Mainbrücke', 'Weinberge'],
  },
  {
    slug: 'frankfurt-koblenz',
    origin: 'Frankfurt am Main',
    destination: 'Koblenz',
    distance: 120,
    duration: '1h 25min',
    description: 'Busfahrt von Frankfurt nach Koblenz — wo Mosel und Rhein sich treffen. Das Deutsche Eck erwartet Sie.',
    highlights: ['Deutsches Eck', 'Festung Ehrenbreitstein', 'Altstadt', 'Rhein-Mosel-Mündung'],
  },
  {
    slug: 'frankfurt-kassel',
    origin: 'Frankfurt am Main',
    destination: 'Kassel',
    distance: 193,
    duration: '2h 10min',
    description: 'Busreise von Frankfurt nach Kassel — documenta-Stadt mit dem einzigartigen Bergpark Wilhelmshöhe.',
    highlights: ['Bergpark Wilhelmshöhe (UNESCO)', 'Herkules', 'Documenta-Halle', 'Brüder-Grimm-Museum'],
  },
  {
    slug: 'frankfurt-strasbourg',
    origin: 'Frankfurt am Main',
    destination: 'Straßburg',
    distance: 220,
    duration: '2h 30min',
    description: 'Internationale Busreise von Frankfurt nach Straßburg — Hauptstadt des Elsass und Sitz des Europäischen Parlaments.',
    highlights: ['Münster', 'Petite France', 'Europaparlament', 'Elsässische Küche'],
  },
  {
    slug: 'frankfurt-luxemburg',
    origin: 'Frankfurt am Main',
    destination: 'Luxemburg',
    distance: 260,
    duration: '3h',
    description: 'Busfahrt von Frankfurt nach Luxemburg — europäische Hauptstadt und UNESCO-Welterbe.',
    highlights: ['Altstadt (UNESCO)', 'Kasematten', 'Großherzoglicher Palast', 'Kirchberg-Plateau'],
  },
  {
    slug: 'frankfurt-nuernberg',
    origin: 'Frankfurt am Main',
    destination: 'Nürnberg',
    distance: 225,
    duration: '2h 30min',
    description: 'Busreise von Frankfurt nach Nürnberg — die fränkische Metropole mit mittelalterlichem Charme.',
    highlights: ['Kaiserburg', 'Altstadt', 'Germanisches Nationalmuseum', 'Christkindlesmarkt'],
  },
  {
    slug: 'frankfurt-trier',
    origin: 'Frankfurt am Main',
    destination: 'Trier',
    distance: 200,
    duration: '2h 20min',
    description: 'Busfahrt von Frankfurt nach Trier — Deutschlands älteste Stadt mit römischem Erbe.',
    highlights: ['Porta Nigra', 'Dom', 'Kaiserthermen', 'Amphitheater'],
  },
  {
    slug: 'frankfurt-baden-baden',
    origin: 'Frankfurt am Main',
    destination: 'Baden-Baden',
    distance: 175,
    duration: '2h',
    description: 'Busreise von Frankfurt nach Baden-Baden — die elegante Kurstadt im Schwarzwald.',
    highlights: ['Kurhaus & Casino', 'Lichtentaler Allee', 'Friedrichsbad', 'Schwarzwald'],
  },
];
