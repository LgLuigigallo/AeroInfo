/**
 * Drinking water fountains, airport by airport.
 *
 * Every entry must come from a page that states where the fountains are. Never write
 * a location without a source: when none exists, use `area` (the airport says it has
 * fountains but not where), `none` (reported as absent) or `unknown`.
 * tests/water-points.test.mjs fails when an airport in the catalogue has no entry.
 */

export type WaterZone = 'airside' | 'landside' | 'arrivals';
export type WaterStatus = 'exact' | 'area' | 'none' | 'unknown';
export type WaterSourceType = 'official' | 'community' | 'press';

export interface WaterPoint {
  zone: WaterZone;
  it: string;
  en: string;
}

export interface WaterSource {
  name: string;
  url: string;
  type: WaterSourceType;
}

export interface WaterInfo {
  status: WaterStatus;
  points: WaterPoint[];
  note?: { it: string; en: string };
  /** Missing only when the status is `unknown`. */
  source?: WaterSource;
  /** Day the source was read, YYYY-MM-DD. */
  checkedOn: string;
}

const CHECKED = '2026-12-23';

const airside = (it: string, en: string): WaterPoint => ({ zone: 'airside', it, en });
const landside = (it: string, en: string): WaterPoint => ({ zone: 'landside', it, en });
const arrivals = (it: string, en: string): WaterPoint => ({ zone: 'arrivals', it, en });

type Note = { it: string; en: string };

const official = (name: string, url: string): WaterSource => ({ name, url, type: 'official' });
const press = (name: string, url: string): WaterSource => ({ name, url, type: 'press' });
const community = (topic: string): WaterSource => ({
  name: 'Water at Airports',
  url: `https://www.wateratairports.com/topic/${topic}/`,
  type: 'community'
});

const exact = (source: WaterSource, points: WaterPoint[], note?: Note): WaterInfo => ({
  status: 'exact', points, note, source, checkedOn: CHECKED
});
const without = (status: 'area' | 'none', source: WaterSource, note: Note): WaterInfo => ({
  status, points: [], note, source, checkedOn: CHECKED
});

/** Researched on the CHECKED day, but no page says anything about fountains. */
const unknown = (): WaterInfo => ({ status: 'unknown', points: [], checkedOn: CHECKED });

const WATER_INFO: Record<string, WaterInfo> = {
  // Italy
  FCO: exact(community('leonardo-da-vinci-international-rome-fiumicino-airport-fco'), [
    airside('Area A, all\'ingresso dei bagni vicino ai gate A26-A27', 'Area A, at the restroom entrance near gates A26-A27'),
    airside('Area A, accanto ai bagni del gate A61', 'Area A, beside the restrooms at gate A61'),
    airside('Area E, accanto al gate E14, dietro il duty free Aelia', 'Area E, next to gate E14, behind the Aelia duty free'),
    airside('Area E, zona del gate E44', 'Area E, around gate E44')
  ], {
    it: 'Punti segnalati dai viaggiatori tra settembre 2024 e settembre 2026. Il sito dell\'aeroporto non pubblica un elenco.',
    en: 'Spots reported by travellers between September 2024 and September 2026. The airport website publishes no list.'
  }),
  MXP: exact(official('Milano Malpensa', 'https://milanomalpensa-airport.com/en/airport/other-services'), [
    airside('T1, vicino all\'ufficio Dogana A', 'T1, near Customs Office A'),
    airside('T1, sala d\'attesa imbarchi A, sulla sinistra', 'T1, boarding area A waiting room, on the left'),
    airside('T1, dopo il controllo passaporti verso i gate B50-B59', 'T1, after passport control towards gates B50-B59'),
    airside('T1, dopo il controllo passaporti verso i gate B71-B83', 'T1, after passport control towards gates B71-B83'),
    airside('T2, dopo i controlli, vicino ai bagni', 'T2, after security, near the restrooms'),
    airside('T2, gate D09, vicino ai bagni', 'T2, gate D09, near the restrooms'),
    arrivals('T1, prima del controllo passaporti ai satelliti Centrale e Nord, vicino ai bagni', 'T1, before passport control at the Central and North satellites, near the restrooms'),
    arrivals('T1, ritiro bagagli B (nastri 6 e 7) e A (nastro 5), vicino ai bagni', 'T1, baggage reclaim B (belts 6 and 7) and A (belt 5), near the restrooms'),
    arrivals('T2, prima del ritiro bagagli', 'T2, before baggage reclaim')
  ]),
  LIN: exact(official('Milano Linate', 'https://milanolinate-airport.com/en/airport/other-services'), [
    airside('Vicino ai bagni del gate A05', 'Near the restrooms at gate A05'),
    airside('Vicino ai bagni del gate A19', 'Near the restrooms at gate A19'),
    airside('Vicino ai bagni dei gate B', 'Near the restrooms at the B gates'),
    arrivals('Ritiro bagagli, vicino ai bagni', 'Baggage reclaim, near the restrooms')
  ]),
  BGY: exact(official('Milan Bergamo Airport', 'https://milanbergamoairport.it/en/water_station/'), [
    airside('Area imbarchi Schengen, tra i gate A12 e A13', 'Schengen boarding area, between gates A12 and A13')
  ]),
  PMO: exact(press('BlogSicilia, 17/10/2025', 'https://www.blogsicilia.it/palermo/palermo-aeroporto-sette-distributori-acqua-gratuiti-ridurre-plastica/1190356/'), [
    airside('Terzo livello, gate A19', 'Third level, gate A19'),
    airside('Secondo livello, di fronte ai gate B5-B6', 'Second level, opposite gates B5-B6'),
    airside('Sala imbarchi extra-Schengen', 'Non-Schengen departure lounge'),
    landside('Check-in, zona A', 'Check-in, zone A'),
    landside('Terzo livello prima dei controlli, zona bagni e farmacia', 'Third level before security, by the restrooms and pharmacy'),
    arrivals('Sala ritiro bagagli', 'Baggage reclaim hall'),
    arrivals('Piano arrivi, zona ascensori', 'Arrivals floor, lift area')
  ]),
  CAG: exact(official('Carta dei Servizi SOGAER 2025', 'https://www.sogaer.it/sites/default/files/CARTA_GUIDA_SERVIZI_2025-aprile_2025.pdf'), [
    airside('Partenze, due erogatori dopo i controlli', 'Departures, two dispensers after security'),
    airside('Gate remoti nazionali (7, 8, 10, 12, 14, 16, 18)', 'Domestic remote gates (7, 8, 10, 12, 14, 16, 18)'),
    landside('Partenze, prima dei controlli', 'Departures, before security'),
    arrivals('Arrivi, area internazionale', 'Arrivals, international area')
  ]),
  VCE: exact(community('venice-marco-polo-airport-vce'), [
    airside('Piano terra, accanto al gate 8, vicino ai distributori automatici (scendi verso i gate 1-8)', 'Ground floor, next to gate 8, by the vending machines (go down towards gates 1-8)'),
    airside('Piano inferiore, zona gate 42-49, vicino al gate 43', 'Lower floor, gates 42-49 area, near gate 43')
  ], {
    it: 'Punti segnalati tra novembre 2022 e settembre 2023. La Carta dei Servizi conferma erogatori gratuiti in partenze e arrivi, con la posizione solo sulla mappa.',
    en: 'Spots reported between November 2022 and September 2023. The Service Charter confirms free dispensers in departures and arrivals, positioned only on its map.'
  }),
  NAP: exact(community('naples-international-airport-nap'), [
    airside('Subito fuori dal duty free, a sinistra, accanto ai bagni', 'Just outside the duty free, on the left, next to the toilets'),
    airside('Dal lato opposto della sala, accanto agli altri bagni', 'On the opposite side of the hall, next to the other toilets'),
    airside('Di fronte al gate C18, vicino ai bagni', 'Opposite gate C18, near the toilets')
  ], {
    it: 'Punti segnalati tra maggio 2025 e maggio 2026. Quella di fronte al gate B15 risultava fuori servizio a ottobre 2024.',
    en: 'Spots reported between May 2025 and May 2026. The one opposite gate B15 was out of order in October 2024.'
  }),
  BLQ: exact(community('aeroporto-di-bologna-blq'), [
    airside('Bagni vicino ai gate 6 e 7', 'Toilets near gates 6 and 7'),
    airside('Tra il negozio Macron e i bagni, di fronte al gate 9', 'Between the Macron store and the toilets, opposite gate 9'),
    airside('Gate internazionali 17-24, a sinistra subito dopo il duty free', 'International gates 17-24, on the left right after the duty free'),
    airside('Gate 22, accanto ai bagni', 'Gate 22, next to the toilets')
  ], {
    it: 'Punti segnalati tra maggio 2024 e febbraio 2025. Le segnalazioni non concordano: a ottobre 2024 un viaggiatore ha trovato attiva solo quella del gate 6.',
    en: 'Spots reported between May 2024 and February 2025. Reports disagree: in October 2024 one traveller found only the gate 6 one working.'
  }),
  FLR: exact(community('florence-airport-flr'), [
    airside('Dopo i controlli, di fronte al gate 3', 'After security, in front of gate 3'),
    landside('Prima dei controlli di sicurezza', 'Before the security checks')
  ], { it: 'Punti segnalati a febbraio 2026.', en: 'Spots reported in February 2026.' }),
  PSA: without('none', community('pisa-airport-psa'), {
    it: 'I viaggiatori non segnalano fontanelle. I lavandini dei bagni vicino ai gate sono indicati come acqua potabile (luglio 2024).',
    en: 'Travellers report no fountains. The sinks in the toilets near the gates are marked as drinking water (July 2024).'
  }),
  CTA: without('none', community('catania-fontanarossa-airport-cta'), {
    it: 'Ad aprile 2026 un viaggiatore ha trovato tutte le fontanelle fuori servizio. In passato ce n\'era una vicino al gate 1.',
    en: 'In April 2026 a traveller found every fountain out of order. There used to be one near gate 1.'
  }),
  BRI: without('none', official('Carta dei Servizi Bari 2026', 'https://www.enac.gov.it/app/uploads/2026/06/Carta_dei_Servizi_2026-bari.pdf'), {
    it: 'La Carta dei Servizi 2026 indica "non applicabile" alla voce sugli erogatori gratuiti di acqua. Nel 2021 l\'aeroporto aveva dichiarato di non avere fontanelle in partenza.',
    en: 'The 2026 Service Charter marks the free water dispenser indicator as "not applicable". In 2021 the airport said it had no fountains in departures.'
  }),
  SUF: exact(official('Carta dei Servizi Lamezia Terme 2026', 'https://sacal.it/wp-content/uploads/2026/05/CdSGuida_LT_2026.pdf'), [
    landside('Sala Amica, area check-in, prima dei controlli', 'Sala Amica, check-in area, before security')
  ], {
    it: 'La sala è dedicata ai passeggeri con assistenza. La Carta dei Servizi non indica altri erogatori.',
    en: 'This room is for passengers with assistance. The Service Charter lists no other dispenser.'
  }),
  GOA: without('area', official('Carta dei Servizi Genova 2023', 'https://assaeroporti.com/wp-content/uploads/2025/01/Genova_Carta_dei_Servizi_2023.pdf'), {
    it: 'La mappa segna una fontanella al piano terra (arrivi) e una al primo piano (partenze), senza indicare il gate. I lavori al terminal possono averle spostate.',
    en: 'The map marks one fountain on the ground floor (arrivals) and one on the first floor (departures), without a gate. Terminal works may have moved them.'
  }),
  AHO: without('area', official('Carta dei Servizi Alghero 2025', 'https://aeroportodialghero.it/public/Sogeaal/Carta_dei_servizi/Service_Charter_2025.pdf'), {
    it: 'La pianta del terminal riporta il simbolo degli erogatori d\'acqua, ma la posizione non è descritta a parole.',
    en: 'The terminal plan shows the water dispenser symbol, but the position is not described in words.'
  }),
  CIA: without('none', community('ciampino-airport-cia'), {
    it: 'Nessuna fontanella segnalata. I rubinetti dei bagni sono indicati come acqua potabile (marzo 2025).',
    en: 'No fountain reported. The toilet taps are marked as drinking water (March 2025).'
  }),
  TRN: exact(community('turin-airport-trn'), [
    airside('Di fronte al gate 1', 'In front of gate 1'),
    airside('Gate 2', 'Gate 2'),
    airside('Antibagno dopo il gate 22', 'Restroom anteroom past gate 22')
  ], {
    it: 'Punti segnalati tra gennaio 2023 e agosto 2024. A marzo 2025 un viaggiatore non ne ha trovate dopo il controllo di frontiera.',
    en: 'Spots reported between January 2023 and August 2024. In March 2025 a traveller found none past border control.'
  }),
  VRN: without('none', community('verona-aeroporto-vrn'), {
    it: 'L\'unica segnalazione disponibile, del 2020, dice che non c\'erano fontanelle. Verifica al banco informazioni.',
    en: 'The only report available, from 2020, says there were no fountains. Check at the information desk.'
  }),
  TSF: exact(community('treviso-airport-tsf'), [
    airside('Un piano sotto i controlli, verso i gate 7-8 e 9-11, vicino ai distributori automatici', 'One floor below security, towards gates 7-8 and 9-11, near the vending machines'),
    airside('Accanto al gate 4', 'Next to gate 4')
  ], {
    it: 'Punti segnalati tra marzo 2023 e maggio 2025. La Carta dei Servizi conferma cinque erogatori.',
    en: 'Spots reported between March 2023 and May 2025. The Service Charter confirms five dispensers.'
  }),
  TRS: exact(community('trieste-airport-trs'), [
    airside('Bagno degli uomini del gate 5', 'Men\'s restroom at gate 5')
  ], {
    it: 'Punto segnalato a settembre 2026.',
    en: 'Spot reported in September 2026.'
  }),
  BDS: without('none', official('ENAC, Carte dei Servizi', 'https://www.enac.gov.it/aeroporti/carte-dei-servizi-dei-gestori-aeroportuali/archivio-carte-dei-servizi-dei-gestori-aeroportuali/'), {
    it: 'La Carta dei Servizi 2026 indica "non applicabile" alla voce sugli erogatori gratuiti di acqua.',
    en: 'The 2026 Service Charter marks the free water dispenser indicator as "not applicable".'
  }),
  QUR: unknown(),

  // Germany, Austria, Switzerland
  MUC: exact(community('munich-international-muc-airport'), [
    airside('Terminal 1, di fronte al gate C09', 'Terminal 1, opposite gate C09'),
    airside('Terminal 2, tra i gate G35 e G36', 'Terminal 2, between gates G35 and G36'),
    airside('Terminal 2, gate H15', 'Terminal 2, gate H15'),
    airside('Terminal 2, gate H35', 'Terminal 2, gate H35'),
    airside('Satellite T2, gate K10', 'T2 satellite, gate K10'),
    airside('Satellite T2, tra i gate L9 e L10', 'T2 satellite, between gates L9 and L10')
  ], {
    it: 'Punti segnalati tra gennaio 2023 e novembre 2025. L\'aeroporto aveva indicato erogatori anche ai gate G15, K24 e L24.',
    en: 'Spots reported between January 2023 and November 2025. The airport had also listed dispensers at gates G15, K24 and L24.'
  }),
  BER: exact(official('Berlin Brandenburg Airport', 'https://ber.berlin-airport.de/en/cafes-shops-service/aktionen/trinkwasserspender.html'), [
    airside('T1, livello E1, sei punti nelle aree partenze', 'T1, level E1, six points in the departure areas'),
    airside('T1, livello E2, quattro punti nelle aree partenze', 'T1, level E2, four points in the departure areas'),
    airside('T2, partenze, dopo il controllo passaporti', 'T2, departures, after passport control'),
    arrivals('T1, ritiro bagagli A1-A4 e B1-B4', 'T1, baggage claim A1-A4 and B1-B4'),
    arrivals('T2, prima del controllo passaporti e al ritiro bagagli', 'T2, before passport control and at baggage claim')
  ]),
  HAM: exact(official('Hamburg Airport', 'https://www.hamburg-airport.de/en/plan-book/services-aufenthalt-93874'), [
    airside('Gate C09-C14, livello 0', 'Gates C09-C14, level 0'),
    airside('Gate C07, livello 1', 'Gate C07, level 1'),
    airside('Gate B52-B53, livello 1, prima e dopo il controllo passaporti', 'Gates B52-B53, level 1, before and after passport control')
  ]),
  STR: exact(official('Stuttgart Airport', 'https://www.stuttgart-airport.com/en/travellers-visitors/services-support/services'), [
    airside('Terminal 3, vicino al gate 337', 'Terminal 3, near gate 337'),
    landside('Terminal 3, partenze', 'Terminal 3, departures'),
    arrivals('Terminal 1, arrivi', 'Terminal 1, arrivals')
  ]),
  GVA: exact(official('Genève Aéroport', 'https://www.gva.ch/en/passengers/travel-preparation/services/our-services/water-fountains'), [
    airside('Due fontanelle vicino al gate A8, accanto all\'area giochi', 'Two fountains near gate A8, by the children\'s play area'),
    airside('Due fontanelle sul mezzanino, accanto al centro medico', 'Two fountains on the mezzanine, next to the medical centre')
  ]),

  VIE: exact(community('vienna-international-airport-vie'), [
    airside('Vicino al gate D21', 'Near gate D21'),
    airside('Di fronte ai gate C34-C36', 'Opposite gates C34-C36'),
    airside('Area commerciale davanti al gate C41', 'Commercial area in front of gate C41'),
    airside('Terminal 3, gate F16', 'Terminal 3, gate F16'),
    airside('Terminal 3, a sinistra poco prima del gate G16', 'Terminal 3, on the left just before gate G16')
  ], {
    it: 'Punti segnalati tra luglio e dicembre 2025. Molti non hanno cartelli.',
    en: 'Spots reported between July and December 2025. Many are not signposted.'
  }),
  FRA: exact(community('frankfurt-am-main-international-fra-airport'), [
    airside('Terminal 1, tra i gate A18 e A20, sul lato destro', 'Terminal 1, between gates A18 and A20, on the right-hand side'),
    airside('Terminal 1, bagni di fronte al gate A64', 'Terminal 1, toilets across from gate A64'),
    airside('Terminal 1, accanto al gate B24', 'Terminal 1, next to gate B24'),
    airside('Terminal 1, gate B44, accanto al bagno delle donne', 'Terminal 1, gate B44, next to the ladies\' restroom'),
    airside('Terminal 1, a sinistra del gate Z20', 'Terminal 1, left of gate Z20'),
    airside('Terminal 1, bagni di fronte ai gate Z54 e Z64', 'Terminal 1, restrooms across from gates Z54 and Z64'),
    airside('Terminal 2, verso il gate D27', 'Terminal 2, on the way to gate D27'),
    airside('Terminal 2, bagni vicino al gate E4', 'Terminal 2, restrooms near gate E4')
  ], {
    it: 'Punti segnalati tra settembre 2022 e luglio 2025. L\'aeroporto dichiara oltre 30 fontanelle nei Terminal 1 e 2, dopo i controlli e al ritiro bagagli.',
    en: 'Spots reported between September 2022 and July 2025. The airport states over 30 fountains in Terminals 1 and 2, past security and at baggage claim.'
  }),
  DUS: without('none', community('dusseldorf-airport-dus'), {
    it: 'I viaggiatori non segnalano fontanelle dopo i controlli. Una guida indica un solo erogatore agli arrivi, prima del controllo passaporti, ma un commento di aprile 2026 lo smentisce.',
    en: 'Travellers report no fountains after security. One guide lists a single dispenser in arrivals before passport control, but an April 2026 comment denies it.'
  }),
  ZRH: exact(community('zurich-airport-zrh'), [
    airside('Gate A65', 'Near gate A65'),
    airside('A sinistra del gate A72', 'Left of gate A72'),
    airside('Tra i gate A82 e A83', 'Between gates A82 and A83'),
    airside('Gate B36 e B38, vicino all\'area bambini', 'Gates B36 and B38, near the kids\' corner'),
    airside('Colonna al gate D54', 'Pillar at gate D54'),
    airside('Terminal E, gate E44', 'Terminal E, gate E44')
  ], {
    it: 'Punti segnalati tra giugno 2024 e gennaio 2026.',
    en: 'Spots reported between June 2024 and January 2026.'
  }),
  BSL: exact(community('euroairport-basel-mulhouse-freiburg-airport-mlh-bsl-eap'), [
    airside('Sotto le scale dei gate 35-39', 'Under the stairs at gates 35-39'),
    airside('Piano terra, sotto il gate 24, tra i bagni (gate 25-29)', 'Ground floor, below gate 24, between the toilets (gates 25-29)'),
    airside('Di fronte al gate 78, dietro il distributore automatico', 'Across from gate 78, behind the vending machine')
  ], {
    it: 'Punti segnalati tra febbraio 2024 e ottobre 2025.',
    en: 'Spots reported between February 2024 and October 2025.'
  }),

  // Central and Eastern Europe, Balkans, Türkiye
  PRG: exact(community('prague-vaclav-havel-airport-prg'), [
    airside('Terminal 2, piano inferiore, di fronte al gate C12', 'Terminal 2, lower floor, opposite gate C12'),
    airside('Terminal 2, tra i gate C7 e C10', 'Terminal 2, between gates C7 and C10'),
    landside('Terminal 1, bagni vicino al gate A2', 'Terminal 1, restrooms near gate A2'),
    landside('Terminal 1, bagni dopo il gate B2', 'Terminal 1, restrooms after gate B2')
  ], {
    it: 'Al Terminal 1 i controlli sono al singolo gate, quindi l\'acqua presa qui passa ancora dai controlli. Punti segnalati tra 2019 e 2025. Il sito ufficiale parla di 21 fontanelle segnalate da cartelli nei due terminal.',
    en: 'Terminal 1 screens at each gate, so liquids filled here still go through security. Spots reported between 2019 and 2025. The official site counts 21 signposted fountains across both terminals.'
  }),
  KRK: without('area', official('Kraków Airport', 'https://krakowairport.pl/en/passenger/travel/in-the-terminal/services-and-amenities'), {
    it: 'Fontanelle nell\'area riservata, accanto a tutti i bagni. L\'aeroporto non elenca i gate.',
    en: 'Fountains in the restricted area, next to all restrooms. The airport does not list gates.'
  }),
  IST: exact(official('İstanbul Airport', 'https://www.istairport.com/en/flights/airport-guides/transfer-passenger-guide/services/complimentary-services/free-of-charge-water-dispenser'), [
    airside('Accanto ai banchi transfer', 'Next to the transfer desks'),
    airside('Di fronte al gate A2', 'Across from gate A2'),
    airside('Molo B, accanto alla Fresh Air Terrace', 'Pier B, next to the Fresh Air Terrace'),
    airside('Accanto al gate D2', 'Next to gate D2'),
    airside('Di fronte al gate F1 e in zona F accanto a Ecco', 'Opposite gate F1, and in zone F by Ecco'),
    airside('Di fronte al gate G2 (voli nazionali)', 'Opposite gate G2 (domestic flights)'),
    airside('Zona A-B, accanto a Yotel Airside', 'Zone A-B, next to Yotel Airside'),
    landside('Ingresso 6', 'Entrance gate 6'),
    landside('Biglietteria 3', 'Ticket sales office 3'),
    arrivals('Ritiro bagagli, nastro 20A', 'Baggage claim 20A')
  ], { it: 'L\'aeroporto dichiara 21 punti in totale.', en: 'The airport states 21 points in total.' }),
  TIA: without('none', press('Sleeping in Airports', 'https://www.sleepinginairports.net/guides/tirana-airport-guide.htm'), {
    it: 'Un viaggiatore segnala che non c\'è acqua potabile gratuita: va comprata.',
    en: 'A traveller reports there is no free drinking water: it has to be bought.'
  }),
  ATH: exact(official('Athens International Airport', 'https://www.aia.gr/traveler/shopping-centre/services'), [
    airside('Schengen, di fronte a Swatch', 'Schengen, opposite Swatch'),
    airside('Schengen, gate B17 e B21', 'Schengen, gates B17 and B21'),
    airside('Extra-Schengen, corridoio dietro Candyfair', 'Non-Schengen, corridor behind Candyfair'),
    airside('Extra-Schengen, corridoio di fronte al gate A15', 'Non-Schengen, corridor opposite gate A15'),
    airside('Satellite, tunnel accanto al tapis roulant 5', 'Satellite, tunnel by moving walkway 5'),
    airside('Satellite, prima dei gate C27-C32 e C37-C40', 'Satellite, just before gates C27-C32 and C37-C40'),
    landside('Partenze, di fronte ai banchi check-in 21 e 155 e a WHSmith', 'Departures, opposite check-in counters 21 and 155 and WHSmith'),
    arrivals('Ritiro bagagli, di fronte al nastro 1, tra i nastri 5 e 6, di fronte al nastro 12', 'Baggage reclaim, opposite belt 1, between belts 5 and 6, opposite belt 12'),
    arrivals('Arrivi extra-Schengen, prima del controllo passaporti', 'Non-Schengen arrivals, before passport control'),
    arrivals('Sala arrivi, vicino alle uscite 1 e 5', 'Arrivals hall, near exits 1 and 5')
  ]),
  MLA: exact(official('Malta International Airport', 'https://help.maltairport.com/hc/en-us/articles/360021017299-Are-water-fountains-available-at-the-airport'), [
    airside('Schengen, di fronte al gate 10', 'Schengen, opposite gate 10'),
    airside('Extra-Schengen, di fronte al gate 17', 'Non-Schengen, opposite gate 17'),
    arrivals('Ritiro bagagli, accanto a Dufry', 'Baggage reclaim, next to Dufry')
  ]),
  WAW: exact(community('warsaw-chopin-airport-waw'), [
    airside('Schengen, vicino ai controlli della zona AB', 'Schengen, close to the AB zone security check'),
    airside('Schengen, di fronte ai gate 38-39, fuori dai bagni', 'Schengen, across from gates 38-39, outside the restrooms'),
    airside('Extra-Schengen, bagni vicino ai gate 21-22', 'Non-Schengen, toilets near gates 21-22')
  ], {
    it: 'Elenco fornito dall\'aeroporto nel 2018. I viaggiatori hanno confermato i punti dei gate 38-39 e 21-22 nell\'autunno 2023.',
    en: 'List supplied by the airport in 2018. Travellers confirmed the gate 38-39 and 21-22 spots in autumn 2023.'
  }),
  BUD: exact(community('budapest-airport-bud'), [
    airside('Area ristoranti al piano superiore, fuori dal bagno delle donne', 'Upstairs food court, outside the ladies\' toilets'),
    airside('Terminal 2A, davanti al corridoio dei gate A1-A3', 'Terminal 2A, in front of the corridor to gates A1-A3'),
    airside('Terminal 2A, vicino ai gate A12 e A19', 'Terminal 2A, near gates A12 and A19'),
    airside('Terminal 2B, tra il gate B14 e i bagni', 'Terminal 2B, between gate B14 and the toilets')
  ], {
    it: 'Punti segnalati tra giugno 2023 e settembre 2024.',
    en: 'Spots reported between June 2023 and September 2024.'
  }),
  HER: without('none', community('heraklion-kazantzakis-airport-her-airport'), {
    it: 'L\'unica segnalazione disponibile, senza data, dice che non ci sono punti per riempire la borraccia.',
    en: 'The only report available, undated, says there are no bottle filling facilities.'
  }),
  AYT: without('none', community('antalya-airport-ayt'), {
    it: 'I viaggiatori non hanno trovato fontanelle, nemmeno a novembre 2025. Alcuni si sono fatti riempire la borraccia da Starbucks.',
    en: 'Travellers found no fountains, as recently as November 2025. Some had their bottle filled at Starbucks.'
  }),

  // Benelux and France
  BRU: exact(official('Brussels Airport', 'https://www.brusselsairport.be/en/passengers/at-the-airport/services/overview/drinking-water'), [
    airside('Gate A, da WHSmith oppure subito dopo i controlli verso il molo A', 'A gates, at WHSmith or right after security towards pier A'),
    airside('Gate B, poco prima dei gate', 'B gates, just before the gates'),
    airside('Tra i gate B07 e B09', 'Between gates B07 and B09'),
    landside('Sala partenze, da EXKi', 'Departures hall, at EXKi')
  ]),
  AMS: exact(community('schiphol-airport-ams'), [
    airside('Piano superiore tra i gate F e G, accanto ai bagni vicino a McDonald\'s', 'Upper floor between the F and G gates, by the bathrooms next to McDonald\'s'),
    airside('Ingresso dei bagni del gate D12', 'Outside the toilets by gate D12')
  ], {
    it: 'Punti segnalati tra ottobre 2023 e luglio 2024. Schiphol parla di circa 90 punti gratuiti, in genere vicino ai bagni, senza pubblicare un elenco.',
    en: 'Spots reported between October 2023 and July 2024. Schiphol counts about 90 free taps, usually near the toilets, but publishes no list.'
  }),
  CDG: exact(community('charles-de-gaulle-international-cdg-airport'), [
    airside('Terminal 2B, livello 0, all\'ingresso dei bagni sotto il gate B12', 'Terminal 2B, level 0, at the restroom entrance below gate B12'),
    airside('Terminal 2D, bagni di fronte al gate D52', 'Terminal 2D, restrooms opposite gate D52'),
    airside('Terminal 2E, molo K, di fronte ai gate K37 e K45', 'Terminal 2E, hall K, across from gates K37 and K45'),
    airside('Terminal 2F, di fronte al gate F56', 'Terminal 2F, in front of gate F56'),
    airside('Terminal 2F, al piano inferiore vicino ai bagni del gate F24', 'Terminal 2F, downstairs by the washrooms near gate F24'),
    arrivals('Terminal 1, dietro il nastro bagagli 5', 'Terminal 1, behind baggage carousel 5')
  ], {
    it: 'Punti segnalati tra gennaio 2023 e maggio 2025. Al 2F ci sono stati lavori: quello ai gate F29-F30 non c\'è più.',
    en: 'Spots reported between January 2023 and May 2025. Terminal 2F has had works: the one at gates F29-F30 is gone.'
  }),
  NCE: exact(community('nice-cote-dazure-airport-nce'), [
    airside('Terminal 2, due fontanelle al gate B24', 'Terminal 2, two fountains at gate B24'),
    airside('Terminal 2, bagni del gate B25', 'Terminal 2, toilets at gate B25'),
    airside('Terminal 2, davanti ai bagni vicino ai gate A11 e A14', 'Terminal 2, in front of the bathrooms near gates A11 and A14'),
    airside('Terminal 1, zona A, fuori dai bagni dell\'area principale', 'Terminal 1, zone A, outside the toilets in the main area')
  ], {
    it: 'Punti del Terminal 2 segnalati tra maggio 2023 e aprile 2026. Quello del Terminal 1 risale al 2019.',
    en: 'Terminal 2 spots reported between May 2023 and April 2026. The Terminal 1 one dates from 2019.'
  }),
  ORY: exact(community('paris-orly-airport-ory'), [
    airside('Orly 1, dopo i controlli, scale verso i gate A01-A05, accanto alla Premium Lounge', 'Orly 1, after security, stairs down towards gates A01-A05, beside the Premium lounge'),
    airside('Orly 2, area B, a destra del gate 21', 'Orly 2, area B, to the right of gate 21'),
    airside('Orly 3, tra i gate 11 e 13', 'Orly 3, between gates 11 and 13'),
    airside('Orly 3, zona E, tra i gate E10 ed E12', 'Orly 3, zone E, between gates E10 and E12'),
    airside('Orly 4, in fondo alle scale dei gate F15-F19', 'Orly 4, down the stairs by gates F15-F19')
  ], {
    it: 'Punti segnalati tra gennaio 2024 e giugno 2026.',
    en: 'Spots reported between January 2024 and June 2026.'
  }),
  CRL: without('none', community('charleroi-airport-crl'), {
    it: 'Nessuna fontanella, come confermato dai viaggiatori a dicembre 2025 e dall\'aeroporto nel 2020.',
    en: 'No fountains, as confirmed by travellers in December 2025 and by the airport in 2020.'
  }),
  LYS: exact(community('lyon-saint-exupery-airport-lys'), [
    airside('Terminal 1, bagni sotto il cartello dei gate B03-B12, vicino a Brioche Dorée ed Exki', 'Terminal 1, toilets under the B03-B12 sign, near Brioche Dorée and Exki')
  ], {
    it: 'Funzionava a giugno 2024, ma a maggio 2025 un viaggiatore ha segnalato una fontanella fuori servizio.',
    en: 'Working in June 2024, but in May 2025 a traveller reported a fountain out of order.'
  }),
  MRS: exact(community('marseille-provence-airport-mrs'), [
    airside('Gate 16', 'Gate 16')
  ], {
    it: 'Installata nell\'estate 2024, secondo la risposta dell\'aeroporto a una viaggiatrice. Era la prima dello scalo.',
    en: 'Installed in summer 2024, according to the airport\'s reply to a traveller. It was the airport\'s first.'
  }),

  // United Kingdom and Ireland
  LHR: exact(community('london-heathrow-lhr'), [
    airside('Di fronte al gate A7, dietro l\'angolo dei bagni', 'Opposite gate A7, around the corner from the toilets'),
    airside('Bagni di fronte ai gate A13-A14', 'Bathrooms across from gates A13-A14'),
    airside('Piano terra, accanto a Watches of Switzerland', 'Ground floor, near Watches of Switzerland'),
    airside('Vicino ai bagni del gate C65', 'Near the toilets at gate C65')
  ], {
    it: 'I punti elencati riguardano il Terminal 5 e sono stati segnalati tra ottobre 2023 e dicembre 2024. L\'aeroporto dichiara oltre 100 punti nei Terminal 2, 3, 4 e 5, di solito vicino ai bagni, visibili sulla sua mappa interattiva.',
    en: 'The listed spots are in Terminal 5 and were reported between October 2023 and December 2024. The airport states over 100 points across Terminals 2, 3, 4 and 5, usually near the toilets, shown on its interactive map.'
  }),
  BHX: exact(official('Birmingham Airport', 'https://www.birminghamairport.co.uk/at-the-airport/airport-facilities/water-fountains/'), [
    airside('Sala partenze, vicino al banco assistenza', 'Main departure lounge, near the Assisted Travel desk'),
    airside('Gate 1-20, a destra dell\'ingresso', 'Gates 1-20, to the right of the entrance'),
    airside('Molo internazionale, sala bus gate 49, vicino ai bagni', 'International Pier, gate 49 bussing lounge, near the toilets'),
    landside('Piano terra, di fronte a Spar', 'Ground floor, opposite Spar'),
    arrivals('Ritiro bagagli Nord', 'North baggage reclaim')
  ]),
  EDI: exact(official('Edinburgh Airport', 'https://edinburghairport.com/prepare/services-and-facilities'), [
    airside('Otto erogatori lungo il muro all\'uscita del World Duty Free', 'Eight stations along the wall just outside the World Duty Free exit'),
    airside('Vicino al gate 5', 'Close to gate 5'),
    airside('Vicino al gate 12', 'Near gate 12')
  ]),
  BRS: exact(official('Bristol Airport', 'https://www.bristolairport.co.uk/at-the-airport/water-refill-stations/'), [
    airside('Sala partenze, di fronte all\'uscita del World Duty Free', 'Departure lounge, opposite the World Duty Free exit'),
    airside('Mezzanino, accanto a SOHO Coffee, verso i gate 7-16', 'Mezzanine, next to SOHO Coffee, on the way to gates 7-16'),
    landside('Transport Interchange, accanto a M&S Food', 'Transport Interchange, by M&S Food'),
    arrivals('Lungo il percorso verso il controllo passaporti', 'On the way to immigration'),
    arrivals('Di fronte al nastro 5', 'Opposite carousel 5'),
    arrivals('Arrivi, piano terra, accanto a WHSmith', 'Arrivals, ground floor, by WHSmith')
  ]),
  DUB: exact(community('dublin-airport-dub'), [
    airside('Terminal 1, di fronte ai gate 301-302, accanto alla macchina del caffè', 'Terminal 1, opposite gates 301-302, next to a coffee machine'),
    airside('Gate 104 (poca pressione) e gate 109', 'Gate 104 (low pressure) and gate 109'),
    airside('Terminal 1, di fronte all\'area controlli', 'Terminal 1, opposite the security area')
  ], {
    it: 'Punti segnalati tra maggio 2022 e maggio 2026. L\'aeroporto dichiara 27 punti nei due terminal, prima e dopo i controlli, visibili sulla sua mappa interattiva.',
    en: 'Spots reported between May 2022 and May 2026. The airport states 27 stations across both terminals, before and after security, shown on its interactive map.'
  }),
  LGW: exact(community('london-gatwick-lgw'), [
    airside('North Terminal, primo piano, tra Black Sheep Coffee e Wagamama', 'North Terminal, first floor, between Black Sheep Coffee and Wagamama'),
    airside('North Terminal, a destra dopo i controlli, prima del duty free', 'North Terminal, on the right after security, before the duty free'),
    airside('North Terminal, a sinistra verso i gate 45-55 e 101-113', 'North Terminal, on the left towards gates 45-55 and 101-113'),
    airside('South Terminal, piano inferiore, bagni accanto a Harrods', 'South Terminal, lower level, toilets next to Harrods'),
    arrivals('South Terminal, ritiro bagagli, dopo i bagni in fondo alla sala', 'South Terminal, baggage reclaim, past the toilets at the end of the hall')
  ], {
    it: 'Punti segnalati tra settembre 2023 e aprile 2026. Quello accanto a Harrods viene dall\'elenco dell\'aeroporto del 2018.',
    en: 'Spots reported between September 2023 and April 2026. The one next to Harrods comes from the airport\'s 2018 list.'
  }),
  STN: exact(community('london-stansted-airport'), [
    airside('Bagni vicino ai gate 46-48', 'Toilets near gates 46-48'),
    airside('Gate 1-19', 'Gates 1-19'),
    airside('Zona gate 40-59', 'Around gates 40-59')
  ], {
    it: 'Il punto dei gate 46-48 è stato segnalato a maggio 2023. Gli altri vengono dall\'elenco dell\'aeroporto del 2019.',
    en: 'The gate 46-48 spot was reported in May 2023. The others come from the airport\'s 2019 list.'
  }),
  LTN: exact(community('london-luton-airport-ltn'), [
    airside('Di fronte a Starbucks, tra WHSmith e lo sportello di cambio', 'Opposite Starbucks, between WHSmith and the cash desk'),
    airside('Subito dopo i controlli, accanto agli ascensori per la sala partenze', 'Just after security, beside the lifts to the departure lounge')
  ], {
    it: 'Il primo punto è stato segnalato a luglio 2023. Il secondo viene dall\'elenco dell\'aeroporto del 2019.',
    en: 'The first spot was reported in July 2023. The second comes from the airport\'s 2019 list.'
  }),
  MAN: exact(community('manchester-airport-man'), [
    airside('Terminal 1, corridoio dei bagni poco prima di WHSmith, dopo i controlli', 'Terminal 1, corridor to the toilets just before WHSmith, after security'),
    airside('Terminal 2, area centrale e bagni del molo A', 'Terminal 2, main concourse and toilets on the A gate pier'),
    airside('Terminal 3, bagni di fronte al gate 54', 'Terminal 3, toilets opposite gate 54')
  ], {
    it: 'Punti segnalati tra gennaio 2022 e agosto 2023. I lavori ai terminal possono averli spostati.',
    en: 'Spots reported between January 2022 and August 2023. Terminal works may have moved them.'
  }),

  // Spain
  MAD: exact(community('madrid-barajas-international-mad-airport'), [
    airside('Terminal 1, bagni di fronte al duty free, gate A7', 'Terminal 1, toilets across from the duty free, gate A7'),
    airside('Terminal 1, accanto al controllo passaporti extra-Schengen', 'Terminal 1, next to the non-Schengen passport check'),
    airside('Terminal 2, di fronte al gate 59', 'Terminal 2, opposite gate 59'),
    airside('Terminal 2, di fronte al gate D163', 'Terminal 2, across from gate D163'),
    airside('Di fronte ai gate C39-C42', 'Opposite gates C39-C42'),
    airside('Terminal 4, molo H, accanto a ogni bagno', 'Terminal 4, wing H, next to every toilet'),
    airside('Terminal 4S, tra i gate S26 e S29', 'Terminal 4S, between gates S26 and S29'),
    airside('Terminal 4S, accanto al gate S35', 'Terminal 4S, next to gate S35')
  ], {
    it: 'Punti segnalati tra gennaio 2023 e marzo 2025. Aena conferma fontanelle in tutti i terminal e rimanda alla mappa.',
    en: 'Spots reported between January 2023 and March 2025. Aena confirms fountains in every terminal and points to its map.'
  }),
  BCN: exact(community('barcelona-international-bcn-airport'), [
    airside('Terminal 1, bagni di fronte al gate E70', 'Terminal 1, between the bathrooms across from gate E70'),
    airside('Terminal 1, bagni prima del gate B24', 'Terminal 1, toilets before gate B24'),
    airside('Terminal 1, bagni tra McDonald\'s e il gate C70', 'Terminal 1, toilets between McDonald\'s and gate C70'),
    airside('Terminal 2, bagni accanto a McDonald\'s, di fronte ai gate S', 'Terminal 2, washrooms next to McDonald\'s, across from the S gates'),
    airside('Terminal 2C, bagni degli uomini, gate M01-M08', 'Terminal 2C, men\'s toilets, gates M01-M08')
  ], {
    it: 'Punti segnalati tra marzo 2024 e ottobre 2025. Aena conferma fontanelle vicino alla maggior parte dei bagni.',
    en: 'Spots reported between March 2024 and October 2025. Aena confirms fountains near most restrooms.'
  }),
  AGP: exact(community('malaga-agp-airport'), [
    airside('All\'uscita del duty free, sulla destra subito dopo i bagni', 'After the duty free exit, on the right just past the toilets'),
    airside('Bagni tra i gate B14 e B16', 'Toilets between gates B14 and B16'),
    airside('Gate C33', 'Gate C33'),
    airside('Di fronte al gate D47', 'Opposite gate D47'),
    landside('Partenze, dietro i banchi check-in 364-367', 'Departures, behind check-in desks 364-367')
  ], {
    it: 'Punti segnalati tra marzo 2023 e ottobre 2026. Aena conferma le fontanelle ma rimanda alla mappa.',
    en: 'Spots reported between March 2023 and October 2026. Aena confirms the fountains but points to its map.'
  }),
  ALC: exact(community('alicante-airport-alc'), [
    airside('Subito dopo il controllo bagagli, prima dell\'ingresso del duty free', 'Right after bag search, before the duty free entrance'),
    airside('Sulla destra dopo le casse principali del duty free (cartello verde "Free Water")', 'On the right after the main duty free tills (green "Free Water" sign)'),
    airside('Bagni del gate B26', 'Toilets by gate B26')
  ], {
    it: 'Punti segnalati tra ottobre 2023 e giugno 2024.',
    en: 'Spots reported between October 2023 and June 2024.'
  }),
  SVQ: exact(official('Aena, nota stampa 10/05/2024', 'https://www.aena.es/doc/detalleprensa/20240510-svq-ft-fuentes-contador.pdf'), [
    airside('Bagni del gate C23', 'Restrooms at gate C23')
  ], {
    it: 'La nota parla di più fontanelle nell\'area imbarchi, ma indica solo questa posizione.',
    en: 'The release mentions several fountains in the boarding area but gives only this position.'
  }),
  FUE: exact(official('Aena, Fuerteventura', 'https://www.aena.es/es/fuerteventura/servicios-del-aeropuerto/categorias-fue/otros-servicios-fue.html'), [
    airside('Primo piano, gate 5-6', 'Floor 1, gates 5-6'),
    airside('Primo piano, gate 9-10', 'Floor 1, gates 9-10'),
    airside('Primo piano, gate 15-16', 'Floor 1, gates 15-16'),
    airside('Primo piano, terrazza esterna imbarchi', 'Floor 1, outdoor boarding terrace')
  ]),
  TFS: exact(official('Aena, Tenerife Sur', 'https://www.aena.es/en/tenerife-sur/servicios-del-aeropuerto/categorias/other-services.html'), [
    airside('Primo piano, gate 7-10', 'Floor 1, gates 7-10'),
    airside('Primo piano, gate 15-18', 'Floor 1, gates 15-18'),
    airside('Primo piano, gate 23-26', 'Floor 1, gates 23-26')
  ]),

  LIS: exact(community('humberto-delgado-airport-lisbon-lis'), [
    airside('Terminal 1, vicino al gate S11', 'Terminal 1, near gate S11'),
    airside('Terminal 2, subito dopo i controlli', 'Terminal 2, right after security')
  ], {
    it: 'Risultavano in funzione a luglio 2026 (Terminal 1) e a marzo 2025 (Terminal 2). Nell\'estate 2024 erano fuori servizio.',
    en: 'Reported working in July 2026 (Terminal 1) and March 2025 (Terminal 2). They were out of order in summer 2024.'
  }),
  PMI: exact(community('palma-airport-pmi'), [
    airside('Area A, bagni subito dopo il gate A10', 'Area A, toilets just past gate A10'),
    airside('Area C, bagni dei gate C45-C46, accanto all\'Hard Rock Cafe', 'Area C, toilets at gates C45-C46, next to the Hard Rock Cafe'),
    airside('Area C, gate C53-C56', 'Area C, gates C53-C56'),
    airside('Area C, bagno degli uomini di fronte ai gate C71-C72', 'Area C, men\'s toilets opposite gates C71-C72'),
    airside('Area D, bagni di fronte al gate D82 e gate D84', 'Area D, toilets opposite gate D82, and gate D84'),
    airside('Area D, gate D90', 'Area D, gate D90')
  ], {
    it: 'Punti segnalati tra febbraio 2024 e dicembre 2026. Aena conferma le fontanelle ma rimanda alla mappa.',
    en: 'Spots reported between February 2024 and December 2026. Aena confirms the fountains but points to its map.'
  }),
  IBZ: exact(community('ibiza-airport-ibz'), [
    airside('Accanto al gate 9, sul lato destro', 'Beside gate 9, on the right-hand side'),
    airside('Bagni di fronte ai gate 11-13', 'Toilets opposite gates 11-13')
  ], {
    it: 'Entrambe funzionanti a novembre 2025.',
    en: 'Both working in November 2025.'
  }),
  VLC: exact(community('valencia-airport-vlc'), [
    airside('Primo piano, bagni dei gate 12-13, accanto ai distributori automatici', 'First floor, toilets at gates 12-13, beside the vending machines'),
    airside('Bagni del gate 1', 'Toilets at gate 1')
  ], {
    it: 'Punti segnalati tra novembre 2019 e giugno 2022. Aena conferma due fontanelle al piano terra e tre al primo piano.',
    en: 'Spots reported between November 2019 and June 2022. Aena confirms two fountains on floor 0 and three on floor 1.'
  }),
  LPA: exact(community('gran-canaria-lpa'), [
    airside('Bagni del gate C12', 'Toilets at gate C12'),
    airside('Bagni tra i gate C21 e C22', 'Toilets between gates C21 and C22'),
    airside('Bagni tra i gate B14 e B15', 'Toilets between gates B14 and B15'),
    airside('Gate D34', 'Gate D34')
  ], {
    it: 'Punti segnalati tra marzo 2023 e marzo 2025.',
    en: 'Spots reported between March 2023 and March 2025.'
  }),
  OPO: exact(community('oporto-airport-opo'), [
    airside('Due erogatori a sinistra subito dopo i controlli', 'Two dispensers on the left right after security')
  ], {
    it: 'Confermati a dicembre 2025. Dopo il controllo passaporti (gate 1-13) non ce ne sono: riempi la borraccia prima.',
    en: 'Confirmed in December 2025. There are none after passport control (gates 1-13), so fill up before.'
  }),

  // Nordic countries
  OSL: exact(official('Avinor', 'https://avinor.no/en/airport/oslo-airport/plan-your-trip/pafylling-av-vann'), [
    airside('Due punti subito dopo i controlli', 'Two stations right after security'),
    airside('Voli nazionali, vicino ai gate A10, B2 e C4', 'Domestic, near gates A10, B2 and C4'),
    airside('Voli internazionali, vicino ai gate D4 ed E12', 'International, near gates D4 and E12'),
    airside('Extra-Schengen, tra i gate F17 e F19', 'Non-Schengen, between gates F17 and F19'),
    airside('Extra-Schengen, prima e dopo il gate F26', 'Non-Schengen, before and after gate F26'),
    arrivals('Arrivi internazionali, sala bagagli, vicino alla dogana', 'International arrivals, baggage hall, by Customs'),
    arrivals('Arrivi nazionali, tra Wagamama e il chiosco WHSmith', 'Domestic arrivals hall, between Wagamama and the WHSmith kiosk')
  ]),
  HEL: exact(official('Finavia', 'https://www.finavia.fi/en/airports/helsinki-airport/airport/services-facilities/hot-and-cold-drinking-water'), [
    airside('Gate 1-36, vicino ai controlli', 'Gates 1-36, near security'),
    airside('Accanto al Transfer Service', 'Next to the Transfer Service'),
    airside('Gate 20-21', 'Gates 20-21'),
    airside('Gate 37-60, erogatori di acqua calda e fredda nelle sale d\'attesa', 'Gates 37-60, hot and cold dispensers in the waiting areas'),
    landside('Sala partenze, vicino agli ingressi dei bagni', 'Departures hall, near the toilet entrances'),
    arrivals('Sala arrivi, vicino agli ingressi dei bagni', 'Arrivals hall, near the toilet entrances')
  ]),
  BGO: exact(community('bergen-airport-flesland-bgo'), [
    airside('Gate B20', 'Around gate B20')
  ], {
    it: 'Punto segnalato a settembre 2024.',
    en: 'Spot reported in September 2024.'
  }),
  ARN: exact(community('stockholm-arlanda-airport-arn'), [
    airside('Terminal 5, tra i gate C37 e C38', 'Terminal 5, between gates C37 and C38'),
    airside('Terminal 5, tra i gate D14 e D16', 'Terminal 5, between gates D14 and D16'),
    airside('Terminal 5, gate E3', 'Terminal 5, gate E3'),
    airside('Terminal 5, gate F29', 'Terminal 5, near gate F29')
  ], {
    it: 'Punti segnalati tra aprile 2023 e gennaio 2024.',
    en: 'Spots reported between April 2023 and January 2024.'
  }),
  CPH: without('none', community('copenhagen-airport-cph'), {
    it: 'Non ci sono fontanelle dedicate. In molti bagni un lavandino ha il rubinetto di acqua fredda potabile, segnalato da un cartello, per esempio vicino a Gasoline Grill e al Transfer Center (luglio 2023).',
    en: 'There are no dedicated fountains. Many restrooms have one sink with a signposted cold drinking water tap, for example near Gasoline Grill and the Transfer Center (July 2023).'
  }),

  // Rest of the world
  HND: exact(official('Haneda Airport', 'https://tokyo-haneda.com/en/service/facilities/drinking_fountains.html'), [
    airside('Terminal 1, piano 2F, cinque punti', 'Terminal 1, 2F, five points'),
    airside('Terminal 2, piano 1F, tre punti più due nella sala bus', 'Terminal 2, 1F, three points plus two in the bus lounge'),
    airside('Terminal 2, piano 2F, dieci punti più due dopo il controllo passaporti', 'Terminal 2, 2F, ten points plus two after departure formalities'),
    airside('Terminal 3, piano 3F, sedici punti dopo le formalità di partenza', 'Terminal 3, 3F, sixteen points after departure formalities'),
    landside('Terminal 1, B1F (2), 1F (4), 2F (4)', 'Terminal 1, B1F (2), 1F (4), 2F (4)'),
    landside('Terminal 2, B1F (2), 1F (4), 2F (5), 4F (1)', 'Terminal 2, B1F (2), 1F (4), 2F (5), 4F (1)'),
    landside('Terminal 3, 1F (2), 3F (2)', 'Terminal 3, 1F (2), 3F (2)'),
    arrivals('Terminal 3, piano 2F, due punti in sala arrivi', 'Terminal 3, 2F, two points in the arrival lobby')
  ], {
    it: 'L\'aeroporto indica i piani; la posizione esatta è sulle mappe dei terminal.',
    en: 'The airport lists floors; exact positions are on its terminal maps.'
  }),
  JFK: exact(community('new-york-jfk'), [
    airside('Terminal 1, bagni di fronte al gate 4', 'Terminal 1, restrooms opposite gate 4'),
    airside('Terminal 5, di fronte al gate 22', 'Terminal 5, in front of gate 22'),
    airside('Terminal 7, bagni accanto all\'area ristoranti', 'Terminal 7, restrooms by the food court'),
    airside('Terminal 8, di fronte al gate 12, accanto ai bagni e a Hudson', 'Terminal 8, opposite gate 12, by the restrooms near Hudson')
  ], {
    it: 'Il punto del Terminal 1 è stato confermato a marzo 2023, gli altri non hanno data. I lavori in corso ai terminal possono averli spostati.',
    en: 'The Terminal 1 spot was confirmed in March 2023; the others are undated. Ongoing terminal works may have moved them.'
  }),
  DXB: exact(community('dubai-dxb-airport'), [
    airside('Terminal 3, bagni vicino al gate A23, anche acqua calda', 'Terminal 3, restrooms near gate A23, hot water too'),
    airside('Terminal 3, bagni tra i gate A1 e A2', 'Terminal 3, toilets between gates A1 and A2'),
    airside('Bagni vicino al gate B19', 'Toilets outside gate B19')
  ], {
    it: 'Punti segnalati tra febbraio 2022 e maggio 2026. Di solito ce n\'è una vicino a ogni gruppo di bagni.',
    en: 'Spots reported between February 2022 and May 2026. There is usually one near each set of toilets.'
  }),
  SIN: without('area', community('changi-airport-sin'), {
    it: 'I viaggiatori segnalano fontanelle fuori da tutti i bagni, prima e dopo i controlli, e alcuni erogatori di acqua calda. L\'aeroporto non elenca i gate.',
    en: 'Travellers report fountains outside all toilets, before and after security, plus some hot water machines. The airport does not list gates.'
  }),
  ZTH: unknown(),
  NAS: unknown(),
  DJG: unknown(),
  HKG: exact(press('Sleeping in Airports', 'https://www.sleepinginairports.net/asia/hongkong.htm'), [
    airside('Terminal 1, vicino al gate 23', 'Terminal 1, near gate 23'),
    airside('Terminal 1, vicino al gate 60', 'Terminal 1, near gate 60'),
    airside('Midfield Concourse, vicino al gate 201', 'Midfield Concourse, near gate 201'),
    arrivals('Livello 5, vicino ai bagni degli Arrivi B', 'Level 5, near the Arrivals B restroom')
  ]),
  DOH: exact(press('Sleeping in Airports', 'https://sleepinginairports.net/guides/doha-airport-guide.htm'), [
    airside('Molo A, vicino al gate A5', 'Concourse A, near gate A5'),
    airside('Molo B, vicino al gate B3', 'Concourse B, near gate B3'),
    airside('Molo C, vicino al gate C10', 'Concourse C, near gate C10'),
    airside('Molo D, vicino al gate D7', 'Concourse D, near gate D7'),
    airside('Molo E, vicino al gate E4', 'Concourse E, near gate E4'),
    landside('Vicino ai bagni della South Plaza', 'Near the South Plaza restrooms')
  ]),
  RAK: without('none', press('Cestee', 'https://www.cestee.com/airport/marrakech-rak/services'), {
    it: 'Un viaggiatore segnala che dopo i controlli non ci sono fontanelle.',
    en: 'A traveller reports there is no drinking fountain after security.'
  })
};

export function getWaterInfo(iata: string): WaterInfo | undefined {
  return WATER_INFO[iata.trim().toUpperCase()];
}

export const WATER_INFO_IATAS = Object.keys(WATER_INFO);
