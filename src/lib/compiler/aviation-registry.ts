import { Airport } from '@/types/airport';

/**
 * Curated aviation registry of frequently requested European and Mediterranean airports.
 * Each entry provides certified information on terminals, security scanners, baggage, food, and transport.
 */
export const AVIATION_REGISTRY: Record<string, Airport> = {
  // 🇮🇹 NAPOLI (NAP) - Aeroporto Internazionale di Napoli-Capodichino
  NAP: {
    id: 'nap',
    iata: 'NAP',
    icao: 'LIRN',
    name_it: 'Aeroporto Internazionale di Napoli-Capodichino',
    name_en: 'Naples International Airport',
    city_it: 'Napoli',
    city_en: 'Naples',
    country_it: 'Italia',
    country_en: 'Italy',
    countryCode: 'IT',
    officialWebsite: 'https://www.aeroportodinapoli.it',
    coordinates: { lat: 40.886, lng: 14.2908 },
    difficultyRating: 2,
    difficultyLabel_it: 'Compatto con picchi stagionali',
    difficultyLabel_en: 'Compact with seasonal peaks',
    averageSecurityWaitMin: 18,
    recommendedArrivalHours: { domestic: 2, international: 2.5 },
    navigationAdvice_it: 'Terminal unico disposto su due livelli. I controlli di sicurezza si trovano al primo piano. La sala imbarchi è concentrata e facile da percorrere a piedi in 5-10 minuti.',
    navigationAdvice_en: 'Single terminal on two floors. Security checkpoints are on the first floor. Departure gates are easily walkable within 5-10 minutes.',
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: 'Scanner radiogeni convenzionali. Obbligatorio estrarre liquidi ed elettronica.',
      scannersNote_en: 'Standard X-ray scanners. Liquids and electronics must be placed in separate trays.',
      liquidsAllowance_it: 'Massimo 100ml per contenitore in sacchetto trasparente da 1 litro',
      liquidsAllowance_en: 'Max 100ml per container in a 1-litre clear resealable plastic bag',
      liquidsMustBeRemoved: true,
      liquidsNote_it: 'I contenitori superiori a 100ml non sono ammessi salvo alimenti per neonati o farmaci.',
      liquidsNote_en: 'Containers larger than 100ml not permitted except baby food and medications.',
      electronicsInBag: false,
      electronicsNote_it: 'Laptop e tablet devono essere estratti e posti in vaschetta separata.',
      electronicsNote_en: 'Laptops and tablets must be placed in separate trays.',
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: 'Ammesso in cabina se le batterie LiPo non superano i 100Wh.',
      dronePolicy_en: 'Allowed in cabin luggage if LiPo batteries are within 100Wh.',
      maxPowerbankWh: 100,
      powerbankPolicy_it: 'Ammessi solo nel bagaglio a mano fino a 100Wh (max 2 pezzi per passeggero).',
      powerbankPolicy_en: 'Permitted in cabin luggage only, up to 100Wh (max 2 per person).',
      officialSourceUrl: 'https://www.aeroportodinapoli.it/it/controlli-di-sicurezza',
      lastVerifiedDate: '2026-10-21'
    },
    terminals: [
      {
        id: 't1',
        name: 'Terminal 1',
        transferInfo_it: 'Terminal principale passeggeri per tutte le partenze e gli arrivi.',
        transferInfo_en: 'Main passenger terminal handling all commercial flights.'
      }
    ],
    airlines: [
      { airlineName: 'Ryanair', iataCode: 'FR', terminal: 'Terminal 1', checkInZone: 'Area Partenze' },
      { airlineName: 'EasyJet', iataCode: 'U2', terminal: 'Terminal 1', checkInZone: 'Area Partenze' },
      { airlineName: 'ITA Airways', iataCode: 'AZ', terminal: 'Terminal 1', checkInZone: 'Area Partenze' },
      { airlineName: 'Wizz Air', iataCode: 'W4', terminal: 'Terminal 1', checkInZone: 'Area Partenze' }
    ],
    amenities: [
      {
        id: 'nap-power',
        category: 'power_charging',
        title_it: 'Colonnine di ricarica USB e prese 230V',
        title_en: 'USB and 230V Charging Stations',
        terminal: 'Terminal 1',
        location_it: 'Area Gate C e D e presso le sedute imbarchi',
        location_en: 'Near Gates C & D and boarding lounge seating',
        details_it: 'Prese Schuko e porte USB integrate nelle sedute passeggeri.',
        details_en: 'Schuko outlets and USB ports integrated into waiting seats.',
        availability: 'moderate'
      },
      {
        id: 'nap-wifi',
        category: 'wifi',
        title_it: 'Wi-Fi Gratuito "Naples Airport Free Wi-Fi"',
        title_en: 'Free Wi-Fi "Naples Airport Free Wi-Fi"',
        terminal: 'Terminal 1',
        location_it: 'Intero terminal',
        location_en: 'Entire terminal',
        details_it: 'Accesso illimitato ad alta velocità senza registrazione obbligatoria.',
        details_en: 'Unlimited high-speed internet without mandatory registration.'
      },
      {
        id: 'nap-water',
        category: 'water_refill',
        title_it: 'Erogatori acqua potabile gratuita',
        title_en: 'Free Drinking Water Refill Stations',
        terminal: 'Terminal 1',
        location_it: 'Dopo i controlli di sicurezza, adiacente ai blocchi servizi igienici',
        location_en: 'Airside past security checks, next to primary restroom blocks',
        details_it: 'Fontanelle per riempire borracce e bottiglie vuote dopo i controlli.',
        details_en: 'Fountains to refill empty water bottles past security.'
      }
    ],
    venues: [
      {
        id: 'nap-v1',
        name: 'Moccia Caffetteria Napoletana',
        category: 'cafe',
        terminal: 'Terminal 1',
        location: 'Airside - Area imbarchi centrale',
        hours: '05:00 - 22:30',
        isEarlyMorning: true,
        serviceType: 'coffee_snack',
        highlightNote_it: 'Sfogliatelle calde, babà tradizionali ed espresso napoletano.',
        highlightNote_en: 'Authentic Neapolitan warm pastries, babà and espresso.'
      },
      {
        id: 'nap-v2',
        name: 'Fratelli La Bufala Restaurant',
        category: 'dining',
        terminal: 'Terminal 1',
        location: 'Piano 1 - Area partenze post-sicurezza',
        hours: '11:00 - 22:00',
        serviceType: 'table_service',
        highlightNote_it: 'Pizza napoletana verace e piatti caldi con servizio al tavolo.',
        highlightNote_en: 'Traditional Neapolitan pizza and hot meals with table service.'
      },
      {
        id: 'nap-v3',
        name: 'Autogrill Ciao & Bar',
        category: 'grab_and_go',
        terminal: 'Terminal 1',
        location: 'Area Partenze - Terrazza ristoro',
        hours: '04:30 - Ultimo volo',
        isEarlyMorning: true,
        serviceType: 'quick_bite',
        highlightNote_it: 'Panini, focacce e bibite veloci prima dell\'imbarco.',
        highlightNote_en: 'Quick sandwiches, focaccia, and cold beverages.'
      }
    ],
    transports: [
      {
        id: 'nap-alibus',
        type: 'bus',
        name_it: 'Navetta Alibus (ANM)',
        name_en: 'Alibus Airport Shuttle (ANM)',
        duration: '15-20 min',
        frequency: 'Ogni 15-20 minuti',
        estimatedCost: '5,00 €',
        pickupLocation_it: 'Uscita Arrivi, corsia dedicata bus',
        pickupLocation_en: 'Outside Arrivals, dedicated bus lane',
        details_it: 'Collega direttamente l\'aeroporto con Napoli Centrale (Piazza Garibaldi) e il Porto (Molo Beverello). Biglietto acquistabile anche contactless a bordo.',
        details_en: 'Direct express service to Naples Central Station and Port (Molo Beverello). Contactless payment accepted on board.'
      },
      {
        id: 'nap-taxi',
        type: 'taxi',
        name_it: 'Taxi Ufficiale Tariffa Preordinata',
        name_en: 'Official Fixed-Fare Taxi',
        duration: '15 min',
        frequency: 'Disponibile h24 all\'uscita arrivi',
        estimatedCost: '18,00 - 21,00 €',
        pickupLocation_it: 'Piazzale antistante Arrivi',
        pickupLocation_en: 'Taxi rank outside Arrivals hall',
        details_it: 'Tariffa fissa comunale predeterminata per Stazione Centrale (18€) e Centro Storico/Molo Beverello (21€). Richiedere la tariffa predeterminata prima della partenza.',
        details_en: 'Official municipal fixed tariffs to Central Station (18€) and City Center/Port (21€). Request fixed fare before departing.'
      }
    ],
    lastUpdated: '2026-10-21'
  },

  // 🇮🇹 BARI (BRI) - Aeroporto di Bari-Karol Wojtyła
  BRI: {
    id: 'bri',
    iata: 'BRI',
    icao: 'LIBD',
    name_it: 'Aeroporto di Bari-Karol Wojtyła',
    name_en: 'Bari Karol Wojtyła Airport',
    city_it: 'Bari',
    city_en: 'Bari',
    country_it: 'Italia',
    country_en: 'Italy',
    countryCode: 'IT',
    officialWebsite: 'https://www.aeroportidipuglia.it',
    coordinates: { lat: 41.1389, lng: 16.7606 },
    difficultyRating: 2,
    difficultyLabel_it: 'Moderno ed efficiente',
    difficultyLabel_en: 'Modern and efficient',
    averageSecurityWaitMin: 15,
    recommendedArrivalHours: { domestic: 2, international: 2.5 },
    navigationAdvice_it: 'Terminal passeggeri moderno su più livelli, collegato direttamente alla stazione ferroviaria sotterranea. Tempi di camminamento molto rapidi (5 minuti per raggiungere tutti i gate).',
    navigationAdvice_en: 'Modern passenger terminal directly connected to the underground railway station. Very fast walking times (under 5 minutes to all gates).',
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: 'Scanner radiogeni tradizionali. Separare liquidi ed elettronica nelle vaschette.',
      scannersNote_en: 'Standard X-ray scanners. Liquids and electronics must be placed in separate bins.',
      liquidsAllowance_it: '100ml max per contenitore in sacchetto richiudibile trasparente (max 1L)',
      liquidsAllowance_en: 'Max 100ml per container in 1-litre clear resealable bag',
      liquidsMustBeRemoved: true,
      liquidsNote_it: 'Nessun flacone superiore a 100ml è ammesso oltre i controlli.',
      liquidsNote_en: 'No bottles larger than 100ml allowed through security.',
      electronicsInBag: false,
      electronicsNote_it: 'PC portatili, tablet e fotocamere vanno estratti dalla borsa.',
      electronicsNote_en: 'Laptops, tablets, and cameras must be removed from bags.',
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: 'Ammesso nel bagaglio a mano con batterie staccate (max 100Wh).',
      dronePolicy_en: 'Cabin luggage only with batteries disconnected (max 100Wh).',
      maxPowerbankWh: 100,
      powerbankPolicy_it: 'Consentiti nel bagaglio a mano fino a 100Wh. Vietati in stiva.',
      powerbankPolicy_en: 'Allowed in hand luggage up to 100Wh. Strictly prohibited in checked luggage.',
      officialSourceUrl: 'https://www.aeroportidipuglia.it/norme-di-sicurezza',
      lastVerifiedDate: '2026-10-21'
    },
    terminals: [
      {
        id: 't-main',
        name: 'Terminal Passeggeri',
        transferInfo_it: 'Terminal unico passeggeri collegato internamente alla stazione FS e Ferrotramviaria.',
        transferInfo_en: 'Single passenger terminal with indoor corridor to the train station.'
      }
    ],
    airlines: [
      { airlineName: 'Ryanair', iataCode: 'FR', terminal: 'Terminal Passeggeri', checkInZone: 'Banchi 1-18' },
      { airlineName: 'ITA Airways', iataCode: 'AZ', terminal: 'Terminal Passeggeri', checkInZone: 'Banchi 19-24' },
      { airlineName: 'Wizz Air', iataCode: 'W4', terminal: 'Terminal Passeggeri', checkInZone: 'Banchi 25-32' }
    ],
    amenities: [
      {
        id: 'bri-power',
        category: 'power_charging',
        title_it: 'Punti di ricarica dispositivi',
        title_en: 'Charging points',
        terminal: 'Terminal Passeggeri',
        location_it: 'Lungo i corridoi gate e sala partenze',
        location_en: 'Along gate walkways and departure seating',
        details_it: 'Colonnine con prese elettriche Schuko e prese USB standard.',
        details_en: 'Power poles with Schuko electrical outlets and standard USB sockets.'
      },
      {
        id: 'bri-wifi',
        category: 'wifi',
        title_it: 'Wi-Fi "AdP Free Wi-Fi"',
        title_en: 'Free Wi-Fi "AdP Free Wi-Fi"',
        terminal: 'Terminal Passeggeri',
        location_it: 'Copertura totale terminal',
        location_en: 'Full terminal coverage',
        details_it: 'Connessione Wi-Fi gratuita e senza limiti di tempo.',
        details_en: 'Free unlimited internet connection.'
      }
    ],
    venues: [
      {
        id: 'bri-v1',
        name: 'Bari Caffè Pugliese',
        category: 'cafe',
        terminal: 'Terminal Passeggeri',
        location: 'Airside - Piano Partenze',
        hours: '05:00 - 22:30',
        isEarlyMorning: true,
        serviceType: 'coffee_snack',
        highlightNote_it: 'Focaccia barese calda, pasticciotti leccesi e caffè espresso.',
        highlightNote_en: 'Warm traditional Apulian focaccia, pasticciotto pastries, and espresso.'
      },
      {
        id: 'bri-v2',
        name: 'Bottega dei Sapori Pugliesi',
        category: 'grab_and_go',
        terminal: 'Terminal Passeggeri',
        location: 'Partenze - Gate A1-A8',
        hours: '06:00 - 22:00',
        serviceType: 'quick_bite',
        highlightNote_it: 'Panini con capocollo di Martina Franca, taralli e bevande.',
        highlightNote_en: 'Gourmet sandwiches with local cold cuts, taralli, and drinks.'
      }
    ],
    transports: [
      {
        id: 'bri-train',
        type: 'train',
        name_it: 'Treno Metropolitano Ferrotramviaria (FM2)',
        name_en: 'Ferrotramviaria Airport Metro Train (FM2)',
        duration: '14 min',
        frequency: 'Ogni 30-40 minuti',
        estimatedCost: '5,30 €',
        pickupLocation_it: 'Stazione Ferroviaria Aeroporto (collegata via tunnel pedonale)',
        pickupLocation_en: 'Airport Train Station (accessible via indoor walkway tunnel)',
        details_it: 'Il modo più rapido e comodo per raggiungere Bari Centrale senza traffico. Biglietti acquistabili alle emettitrici automatiche in stazione.',
        details_en: 'The fastest connection to Bari Central Station avoiding city traffic. Tickets available at station machines.'
      },
      {
        id: 'bri-bus',
        type: 'bus',
        name_it: 'Autobus AMTAB Linea 16',
        name_en: 'AMTAB City Bus Line 16',
        duration: '35-45 min',
        frequency: 'Ogni 40-50 minuti',
        estimatedCost: '1,00 - 1,50 €',
        pickupLocation_it: 'Fermata bus fronte Arrivi',
        pickupLocation_en: 'Bus stop outside Arrivals',
        details_it: 'Opzione economica per raggiungere Bari Centro (Piazza Moro).',
        details_en: 'Budget city bus option connecting to Bari Central Square.'
      }
    ],
    lastUpdated: '2026-10-21'
  },

  // 🇮🇹 BOLOGNA (BLQ) - Aeroporto di Bologna-Guglielmo Marconi
  BLQ: {
    id: 'blq',
    iata: 'BLQ',
    icao: 'LIPE',
    name_it: 'Aeroporto di Bologna-Guglielmo Marconi',
    name_en: 'Bologna Guglielmo Marconi Airport',
    city_it: 'Bologna',
    city_en: 'Bologna',
    country_it: 'Italia',
    country_en: 'Italy',
    countryCode: 'IT',
    officialWebsite: 'https://www.bologna-airport.it',
    coordinates: { lat: 44.5354, lng: 11.2887 },
    difficultyRating: 3,
    difficultyLabel_it: 'Alta densità nelle ore di punta',
    difficultyLabel_en: 'High congestion during peak waves',
    averageSecurityWaitMin: 22,
    recommendedArrivalHours: { domestic: 2, international: 2.5 },
    navigationAdvice_it: 'Terminal unico su due livelli. I varchi di sicurezza al primo piano possono registrare code importanti la mattina presto (05:30-08:00). Il monorotaia Marconi Express collega direttamente alla stazione.',
    navigationAdvice_en: 'Single terminal on two floors. First-floor security gates can experience heavy queues in the early morning. Marconi Express monorail offers instant train connection.',
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: 'Scanner convenzionali a raggi X. Liquidi ed elettronica devono essere separati.',
      scannersNote_en: 'Standard X-ray security. Liquids and laptops must be removed into bins.',
      liquidsAllowance_it: 'Flaconi fino a 100ml in busta trasparente richiudibile da 1 litro',
      liquidsAllowance_en: 'Max 100ml containers in a transparent resealable 1L plastic bag',
      liquidsMustBeRemoved: true,
      liquidsNote_it: 'Attenzione: bottiglie e borracce piene non superano il varco.',
      liquidsNote_en: 'Attention: full bottles will not pass security.',
      electronicsInBag: false,
      electronicsNote_it: 'Computer e tablet fuori dai bagagli.',
      electronicsNote_en: 'Laptops and tablets must be placed in separate boxes.',
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: 'Solo in cabina se le batterie non superano i 100Wh.',
      dronePolicy_en: 'Cabin luggage only with batteries within 100Wh.',
      maxPowerbankWh: 100,
      powerbankPolicy_it: 'Consentiti solo nel bagaglio a mano (massimo 100Wh).',
      powerbankPolicy_en: 'Hand luggage only (maximum 100Wh per unit).',
      officialSourceUrl: 'https://www.bologna-airport.it/guida-al-viaggio/sicurezza-e-controlli/',
      lastVerifiedDate: '2026-10-21'
    },
    terminals: [
      {
        id: 't-main',
        name: 'Terminal Principale',
        transferInfo_it: 'Terminal unico passeggeri con stazione Marconi Express al primo piano.',
        transferInfo_en: 'Single passenger terminal with Marconi Express monorail on first floor.'
      }
    ],
    airlines: [
      { airlineName: 'Ryanair', iataCode: 'FR', terminal: 'Terminal Principale', checkInZone: 'Banchi Partenze' },
      { airlineName: 'Wizz Air', iataCode: 'W4', terminal: 'Terminal Principale', checkInZone: 'Banchi Partenze' },
      { airlineName: 'Air France', iataCode: 'AF', terminal: 'Terminal Principale', checkInZone: 'Banchi Partenze' },
      { airlineName: 'Lufthansa', iataCode: 'LH', terminal: 'Terminal Principale', checkInZone: 'Banchi Partenze' }
    ],
    amenities: [
      {
        id: 'blq-power',
        category: 'power_charging',
        title_it: 'Prese e ricarica USB',
        title_en: 'USB and Power Outlets',
        terminal: 'Terminal Principale',
        location_it: 'Area Gate imbarchi',
        location_en: 'Boarding gate area',
        details_it: 'Prese disponibili lungo le vetrate e nelle aree ristoro.',
        details_en: 'Outlets along window seats and dining areas.'
      },
      {
        id: 'blq-wifi',
        category: 'wifi',
        title_it: 'Wi-Fi Bologna Airport',
        title_en: 'Bologna Airport Wi-Fi',
        terminal: 'Terminal Principale',
        location_it: 'In tutto il terminal',
        location_en: 'Terminal-wide',
        details_it: 'Wi-Fi gratuito illimitato per tutti i passeggeri.',
        details_en: 'Free unlimited Wi-Fi for all passengers.'
      }
    ],
    venues: [
      {
        id: 'blq-v1',
        name: 'Vecchia Malga Cibo & Bottega',
        category: 'dining',
        terminal: 'Terminal Principale',
        location: 'Airside - Primo Piano',
        hours: '06:00 - 21:30',
        isEarlyMorning: true,
        serviceType: 'table_service',
        highlightNote_it: 'Taglieri di Culatello, Parmigiano Reggiano, tortellini caldi e piadine.',
        highlightNote_en: 'Traditional Emilian charcuterie, Parmigiano, warm tortellini, and piadina.'
      },
      {
        id: 'blq-v2',
        name: 'Bricco Café & Bar',
        category: 'cafe',
        terminal: 'Terminal Principale',
        location: 'Area Partenze - Gate 1-12',
        hours: '05:00 - 22:30',
        isEarlyMorning: true,
        serviceType: 'coffee_snack',
        highlightNote_it: 'Brioche fresche, caffè espresso e tranci di pizza.',
        highlightNote_en: 'Fresh croissants, espresso, and pizza slices.'
      }
    ],
    transports: [
      {
        id: 'blq-monorail',
        type: 'train',
        name_it: 'Marconi Express (Monorotaia)',
        name_en: 'Marconi Express Monorail',
        duration: '7 min',
        frequency: 'Ogni 7-15 minuti',
        estimatedCost: '12,80 €',
        pickupLocation_it: 'Stazione Marconi Express - Piano 1 Partenze',
        pickupLocation_en: 'Marconi Express Station - First Floor Departures',
        details_it: 'Navetta monorotaia sopraelevata diretta tra l\'aeroporto e Bologna Centrale. Accessibile con carta contactless direttamente ai tornelli (Pay&Go).',
        details_en: 'Elevated electric monorail connecting directly to Bologna Central Station. Tap & go contactless payment at turnstiles.'
      },
      {
        id: 'blq-taxi',
        type: 'taxi',
        name_it: 'Taxi Ufficiale Cotabo / Cat',
        name_en: 'Official Taxi Rank',
        duration: '15-20 min',
        frequency: 'Disponibile h24',
        estimatedCost: '20,00 - 25,00 €',
        pickupLocation_it: 'Corsia taxi all\'esterno degli Arrivi',
        pickupLocation_en: 'Taxi line right outside Arrivals',
        details_it: 'Servizio con tassametro verso centro città e fiera.',
        details_en: 'Metered service towards city center and exhibition center.'
      }
    ],
    lastUpdated: '2026-10-21'
  },

  // 🇮🇹 PISA (PSA) - Aeroporto Internazionale di Pisa-San Giusto (Galileo Galilei)
  PSA: {
    id: 'psa',
    iata: 'PSA',
    icao: 'LIRP',
    name_it: 'Aeroporto di Pisa Galileo Galilei',
    name_en: 'Pisa Galileo Galilei Airport',
    city_it: 'Pisa',
    city_en: 'Pisa',
    country_it: 'Italia',
    country_en: 'Italy',
    countryCode: 'IT',
    officialWebsite: 'https://www.pisa-airport.com',
    coordinates: { lat: 43.6839, lng: 10.3927 },
    difficultyRating: 2,
    difficultyLabel_it: 'Molto compatto e rapido',
    difficultyLabel_en: 'Very compact and fast',
    averageSecurityWaitMin: 12,
    recommendedArrivalHours: { domestic: 2, international: 2 },
    navigationAdvice_it: 'Aeroporto molto vicino al centro città (1 km). Collegato alla stazione di Pisa Centrale tramite la cabinovia automatica Pisa Mover (5 minuti).',
    navigationAdvice_en: 'Very close to the city center (1 km). Connected to Pisa Central Railway Station via the automated Pisa Mover shuttle (5 minutes).',
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: 'Scanner convenzionali. Estrarre liquidi ed elettronica nelle apposite vaschette.',
      scannersNote_en: 'Standard X-ray scanners. Liquids and electronic devices must be removed.',
      liquidsAllowance_it: 'Massimo 100ml per flacone in sacchetto trasparente da 1 litro',
      liquidsAllowance_en: '100ml maximum per bottle in 1L transparent bag',
      liquidsMustBeRemoved: true,
      electronicsInBag: false,
      electronicsNote_it: 'Dispositivi elettronici separati nelle vaschette.',
      electronicsNote_en: 'Separate electronic devices in security trays.',
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: 'Solo in cabina se le batterie rispettano i limiti IATA di 100Wh.',
      dronePolicy_en: 'Cabin baggage only if batteries follow 100Wh limit.',
      maxPowerbankWh: 100,
      powerbankPolicy_it: 'Ammessi solo nel bagaglio a mano fino a 100Wh.',
      powerbankPolicy_en: 'Hand luggage only up to 100Wh.',
      officialSourceUrl: 'https://www.pisa-airport.com/it/passeggeri/in-aeroporto/sicurezza.html',
      lastVerifiedDate: '2026-10-21'
    },
    terminals: [
      {
        id: 't-main',
        name: 'Terminal Passeggeri',
        transferInfo_it: 'Terminal unico passeggeri su due piani.',
        transferInfo_en: 'Single two-level passenger terminal.'
      }
    ],
    airlines: [
      { airlineName: 'Ryanair', iataCode: 'FR', terminal: 'Terminal Passeggeri' },
      { airlineName: 'EasyJet', iataCode: 'U2', terminal: 'Terminal Passeggeri' },
      { airlineName: 'British Airways', iataCode: 'BA', terminal: 'Terminal Passeggeri' }
    ],
    amenities: [
      {
        id: 'psa-wifi',
        category: 'wifi',
        title_it: 'Wi-Fi Gratuito Toscana Aeroporti',
        title_en: 'Toscana Aeroporti Free Wi-Fi',
        terminal: 'Terminal Passeggeri',
        location_it: 'Tutto il terminal',
        location_en: 'All areas',
        details_it: 'Navigazione internet gratuita senza limiti di tempo.',
        details_en: 'Free unlimited internet access.'
      }
    ],
    venues: [
      {
        id: 'psa-v1',
        name: 'Baccanale Bar & Cantina Toscana',
        category: 'cafe',
        terminal: 'Terminal Passeggeri',
        location: 'Piano Terra Partenze',
        hours: '05:00 - 22:00',
        isEarlyMorning: true,
        serviceType: 'coffee_snack',
        highlightNote_it: 'Panini con salumi toscani, cantuccini e caffè.',
        highlightNote_en: 'Tuscan cold cut sandwiches, cantucci biscuits and espresso.'
      }
    ],
    transports: [
      {
        id: 'psa-mover',
        type: 'train',
        name_it: 'Pisa Mover (People Mover)',
        name_en: 'Pisa Mover Automated Shuttle',
        duration: '5 min',
        frequency: 'Ogni 5-8 minuti',
        estimatedCost: '5,00 €',
        pickupLocation_it: 'Stazione Pisa Mover a 50m dal terminal',
        pickupLocation_en: 'Pisa Mover Station 50m from terminal entrance',
        details_it: 'Navetta elettrica su rotaia diretta alla Stazione di Pisa Centrale. Da lì coincidenze treno veloci per Firenze Santa Maria Novella (50 min).',
        details_en: 'Automated electric train connecting directly to Pisa Central Station, with fast railway connections to Florence (50 min).'
      }
    ],
    lastUpdated: '2026-10-21'
  },

  // 🇪🇸 PALMA DI MAIORCA (PMI) - Aeroporto di Palma di Maiorca (Son Sant Joan)
  PMI: {
    id: 'pmi',
    iata: 'PMI',
    icao: 'LEPA',
    name_it: 'Aeroporto di Palma di Maiorca',
    name_en: 'Palma de Mallorca Airport',
    city_it: 'Palma di Maiorca',
    city_en: 'Palma de Mallorca',
    country_it: 'Spagna',
    country_en: 'Spain',
    countryCode: 'ES',
    officialWebsite: 'https://www.aena.es/es/palma-de-mallorca.html',
    coordinates: { lat: 39.5517, lng: 2.7388 },
    difficultyRating: 4,
    difficultyLabel_it: 'Enorme terminal, camminate lunghe',
    difficultyLabel_en: 'Massive terminal, long walking distances',
    averageSecurityWaitMin: 25,
    recommendedArrivalHours: { domestic: 2, international: 3 },
    navigationAdvice_it: 'Uno dei più grandi aeroporti d\'Europa per traffico estivo. Il terminal centrale si dirama in 4 moduli (A, B, C, D). Raggiungere i gate più lontani (Modulo C e D) può richiedere fino a 20-25 minuti di camminata dopo i controlli di sicurezza.',
    navigationAdvice_en: 'Massive airport with 4 distinct boarding modules (A, B, C, D). Walking from security to the furthest gates in Module C or D can take up to 20-25 minutes. Plan sufficient buffer time.',
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: 'Regole standard Aena AENA. Liquidi ed elettronica separati nelle vaschette.',
      scannersNote_en: 'Standard AENA security checks. Liquids and electronics separated in trays.',
      liquidsAllowance_it: '100ml max per flacone in sacchetto trasparente da 1 litro',
      liquidsAllowance_en: 'Max 100ml per container in 1-litre resealable plastic bag',
      liquidsMustBeRemoved: true,
      electronicsInBag: false,
      electronicsNote_it: 'Laptop e tablet fuori dai bagagli.',
      electronicsNote_en: 'Electronics removed into bins.',
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: 'Ammessi solo in cabina con batterie entro 100Wh.',
      dronePolicy_en: 'Permitted in cabin baggage only, batteries up to 100Wh.',
      maxPowerbankWh: 100,
      powerbankPolicy_it: 'Solo bagaglio a mano fino a 100Wh (max 2 pezzi per persona).',
      powerbankPolicy_en: 'Carry-on luggage only up to 100Wh (max 2 units).',
      officialSourceUrl: 'https://www.aena.es/es/pasajeros/equipajes-controles/equipaje-mano.html',
      lastVerifiedDate: '2026-10-21'
    },
    terminals: [
      {
        id: 't-main',
        name: 'Terminal Principale (Moduli A, B, C, D)',
        transferInfo_it: 'Unico grande terminal con 4 moduli d\'imbarco collegati.',
        transferInfo_en: 'Single large central terminal branching into Modules A, B, C, and D.'
      }
    ],
    airlines: [
      { airlineName: 'Ryanair', iataCode: 'FR', terminal: 'Modulo C / D' },
      { airlineName: 'Eurowings', iataCode: 'EW', terminal: 'Modulo C' },
      { airlineName: 'Vueling', iataCode: 'VY', terminal: 'Modulo C' },
      { airlineName: 'Iberia', iataCode: 'IB', terminal: 'Modulo B / C' }
    ],
    amenities: [
      {
        id: 'pmi-power',
        category: 'power_charging',
        title_it: 'Aree di ricarica dispositivi',
        title_en: 'Device Charging Poles',
        terminal: 'Moduli A, B, C, D',
        location_it: 'In tutti i moduli lungo le file di sedute',
        location_en: 'In all modules near seating rows',
        details_it: 'Prese elettriche europee e porte USB.',
        details_en: 'EU power plugs and USB ports.',
        availability: 'abundant'
      },
      {
        id: 'pmi-water',
        category: 'water_refill',
        title_it: 'Fontanelle acqua gratuita',
        title_en: 'Free Water Refill Fountains',
        terminal: 'Terminal Principale',
        location_it: 'Presso i blocchi toilette dei moduli B, C e D',
        location_en: 'Near restroom blocks in Modules B, C, and D',
        details_it: 'Erogatori di acqua fresca potabile post-sicurezza.',
        details_en: 'Fresh drinking water fountains post-security.'
      }
    ],
    venues: [
      {
        id: 'pmi-v1',
        name: 'Café & Té Mallorca',
        category: 'cafe',
        terminal: 'Modulo C',
        location: 'Airside - Ingresso Modulo C',
        hours: '04:30 - 23:00',
        isEarlyMorning: true,
        serviceType: 'coffee_snack',
        highlightNote_it: 'Ensaimadas tradizionali maiorchine fresche di giornata e caffè.',
        highlightNote_en: 'Fresh traditional Majorcan ensaimadas and hot coffee.'
      },
      {
        id: 'pmi-v2',
        name: 'Burger King & Food Court',
        category: 'grab_and_go',
        terminal: 'Modulo C e D',
        location: 'Centro commerciale post-sicurezza',
        hours: '05:00 - 00:00',
        isEarlyMorning: true,
        serviceType: 'quick_bite',
        highlightNote_it: 'Menu veloci e opzioni per famiglie prima dell\'imbarco.',
        highlightNote_en: 'Fast food and family meal options before departure.'
      }
    ],
    transports: [
      {
        id: 'pmi-a1',
        type: 'bus',
        name_it: 'Bus Diretto A1 (EMT Palma)',
        name_en: 'EMT Express Bus A1',
        duration: '20 min',
        frequency: 'Ogni 12-15 minuti',
        estimatedCost: '5,00 €',
        pickupLocation_it: 'Piano terra Arrivi, banchina 1',
        pickupLocation_en: 'Ground floor Arrivals, bay 1',
        details_it: 'Collega direttamente l\'aeroporto con Plaça d\'Espanya nel centro di Palma di Maiorca. Pagamento con carta contactless a bordo.',
        details_en: 'Direct route from airport to Plaça d\'Espanya in central Palma. Contactless payment available on board.'
      },
      {
        id: 'pmi-a2',
        type: 'bus',
        name_it: 'Bus A2 (S\'Arenal)',
        name_en: 'EMT Bus A2 to S\'Arenal',
        duration: '25 min',
        frequency: 'Ogni 30 minuti',
        estimatedCost: '5,00 €',
        pickupLocation_it: 'Uscita Arrivi, banchina 2',
        pickupLocation_en: 'Arrivals exit, bay 2',
        details_it: 'Collega l\'aeroporto con le località balneari di Can Pastilla e S\'Arenal.',
        details_en: 'Direct connection to the beach resorts of Can Pastilla and S\'Arenal.'
      }
    ],
    lastUpdated: '2026-10-21'
  },

  // 🇪🇸 IBIZA (IBZ) - Aeroporto di Ibiza (Es Codolar)
  IBZ: {
    id: 'ibz',
    iata: 'IBZ',
    icao: 'LEIB',
    name_it: 'Aeroporto di Ibiza',
    name_en: 'Ibiza Airport',
    city_it: 'Ibiza',
    city_en: 'Ibiza',
    country_it: 'Spagna',
    country_en: 'Spain',
    countryCode: 'ES',
    officialWebsite: 'https://www.aena.es/es/ibiza.html',
    coordinates: { lat: 38.8729, lng: 1.3731 },
    difficultyRating: 3,
    difficultyLabel_it: 'Picchi intensi in estate',
    difficultyLabel_en: 'Intense summer peak congestion',
    averageSecurityWaitMin: 20,
    recommendedArrivalHours: { domestic: 2, international: 2.5 },
    navigationAdvice_it: 'Terminal unico passeggeri. Nei mesi estivi (giugno-settembre) i flussi di passeggeri sono molto intensi e i controlli di sicurezza possono richiedere fino a 30 minuti di attesa.',
    navigationAdvice_en: 'Single passenger terminal. Extremely busy during the summer season (June-September), when security lines can take up to 30 minutes.',
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: 'Scanner convenzionali Aena. Estrarre liquidi ed elettronica.',
      scannersNote_en: 'Standard AENA X-ray scanners. Remove liquids and laptops.',
      liquidsAllowance_it: '100ml max in busta trasparente da 1 litro',
      liquidsAllowance_en: '100ml max per container in 1L transparent bag',
      liquidsMustBeRemoved: true,
      electronicsInBag: false,
      electronicsNote_it: 'Laptop e tablet nelle vaschette separate.',
      electronicsNote_en: 'Separate electronic devices in bins.',
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: 'Consentito nel bagaglio a mano (massimo 100Wh).',
      dronePolicy_en: 'Cabin baggage only up to 100Wh.',
      maxPowerbankWh: 100,
      powerbankPolicy_it: 'Solo bagaglio a mano fino a 100Wh.',
      powerbankPolicy_en: 'Cabin luggage only up to 100Wh.',
      officialSourceUrl: 'https://www.aena.es/es/ibiza/equipajes-controles.html',
      lastVerifiedDate: '2026-10-21'
    },
    terminals: [
      {
        id: 't-main',
        name: 'Terminal Passeggeri',
        transferInfo_it: 'Terminal unico su due livelli con 17 porte d\'imbarco.',
        transferInfo_en: 'Single passenger terminal on two levels with 17 boarding gates.'
      }
    ],
    airlines: [
      { airlineName: 'Ryanair', iataCode: 'FR', terminal: 'Terminal Passeggeri' },
      { airlineName: 'Vueling', iataCode: 'VY', terminal: 'Terminal Passeggeri' },
      { airlineName: 'EasyJet', iataCode: 'U2', terminal: 'Terminal Passeggeri' }
    ],
    amenities: [
      {
        id: 'ibz-wifi',
        category: 'wifi',
        title_it: 'Wi-Fi "Airport Free Wi-Fi Aena"',
        title_en: 'Aena Airport Free Wi-Fi',
        terminal: 'Terminal Passeggeri',
        location_it: 'Intero aeroporto',
        location_en: 'Entire terminal',
        details_it: 'Accesso internet gratuito illimitato con registrazione rapida.',
        details_en: 'Free unlimited internet access via quick registration.'
      }
    ],
    venues: [
      {
        id: 'ibz-v1',
        name: 'StrEat Food Market',
        category: 'dining',
        terminal: 'Terminal Passeggeri',
        location: 'Piano 1 - Area Imbarchi',
        hours: '05:00 - 23:30',
        isEarlyMorning: true,
        serviceType: 'quick_bite',
        highlightNote_it: 'Tapas, panini gourmet, insalate e bevande rinfrescanti.',
        highlightNote_en: 'Tapas, gourmet sandwiches, fresh salads and chilled beverages.'
      }
    ],
    transports: [
      {
        id: 'ibz-bus10',
        type: 'bus',
        name_it: 'Bus Linea 10 (Ibiza Città / Porto)',
        name_en: 'Line 10 Bus (Ibiza Town / Port)',
        duration: '20-25 min',
        frequency: 'Ogni 15-20 minuti (estate), ogni 30 min (inverno)',
        estimatedCost: '3,60 €',
        pickupLocation_it: 'Fermata bus fronte Arrivi',
        pickupLocation_en: 'Bus stop in front of Arrivals',
        details_it: 'Collega l\'aeroporto con la stazione degli autobus di Ibiza Città e il porto per i traghetti verso Formentera.',
        details_en: 'Connects to Ibiza Town central bus terminal and port for Formentera ferries.'
      }
    ],
    lastUpdated: '2026-10-21'
  },

  // 🇦🇪 DUBAI (DXB) - Aeroporto Internazionale di Dubai
  DXB: {
    id: 'dxb',
    iata: 'DXB',
    icao: 'OMDB',
    name_it: 'Aeroporto Internazionale di Dubai',
    name_en: 'Dubai International Airport',
    city_it: 'Dubai',
    city_en: 'Dubai',
    country_it: 'Emirati Arabi Uniti',
    country_en: 'United Arab Emirates',
    countryCode: 'AE',
    officialWebsite: 'https://www.dubaiairports.ae',
    coordinates: { lat: 25.2532, lng: 55.3657 },
    difficultyRating: 4,
    difficultyLabel_it: 'Hub globale enorme, trenini interni',
    difficultyLabel_en: 'Massive global hub, internal trains',
    averageSecurityWaitMin: 20,
    recommendedArrivalHours: { domestic: 3, international: 3.5 },
    navigationAdvice_it: 'Uno degli aeroporti più trafficati al mondo. Il Terminal 3 (hub Emirates) è immenso e si divide nei Concourse A, B e C, collegati da un trenino automatico sotterraneo. Pianificare almeno 20-30 minuti per raggiungere il gate.',
    navigationAdvice_en: 'One of the world\'s busiest hubs. Terminal 3 (Emirates) comprises Concourses A, B, and C connected by an automated people mover. Allow at least 20-30 minutes to walk to your gate.',
    securityPolicy: {
      has3DScanners: true,
      scannersNote_it: 'Scanner di sicurezza avanzati e Smart Gates per il controllo passaporti biometrico.',
      scannersNote_en: 'Advanced security scanners and biometric Smart Gates for immigration.',
      liquidsAllowance_it: 'Massimo 100ml per contenitore in sacchetto trasparente richiudibile da 1 litro',
      liquidsAllowance_en: 'Max 100ml per container in 1-litre transparent resealable bag',
      liquidsMustBeRemoved: true,
      liquidsNote_it: 'Attenzione: medicinali con codeina o sostanze controllate richiedono prescrizione medica preventiva.',
      liquidsNote_en: 'Note: medications containing codeine or controlled substances require official prior medical approval.',
      electronicsInBag: true,
      electronicsNote_it: 'Grazie agli scanner CT avanzati al Terminal 3, i laptop possono spesso rimanere all\'interno della borsa.',
      electronicsNote_en: 'With advanced CT scanners in Terminal 3, laptops can often remain inside bags.',
      droneAllowedInCabin: false,
      droneAllowedInHold: false,
      dronePolicy_it: 'Droni severamente vietati negli EAU senza previa registrazione ed esplicito permesso GCAA. Non trasportare.',
      dronePolicy_en: 'Drones strictly prohibited in UAE without prior GCAA registration and permit. Do not carry.',
      maxPowerbankWh: 100,
      powerbankPolicy_it: 'Solo nel bagaglio a mano fino a 100Wh (fino a 160Wh con autorizzazione compagnia). Mai in stiva.',
      powerbankPolicy_en: 'Cabin baggage only up to 100Wh (up to 160Wh with airline approval). Strictly forbidden in checked baggage.',
      officialSourceUrl: 'https://www.dubaiairports.ae/before-you-fly/security-customs',
      lastVerifiedDate: '2026-10-21'
    },
    terminals: [
      {
        id: 't3',
        name: 'Terminal 3 (Emirates & Flydubai)',
        transferInfo_it: 'Dedicato a tutti i voli Emirates e parte di Flydubai. Concourse A, B, C collegati con People Mover.',
        transferInfo_en: 'Dedicated to Emirates and select Flydubai flights. Automated train connects Concourses A, B, and C.'
      },
      {
        id: 't1',
        name: 'Terminal 1 (Compagnie Internazionali)',
        transferInfo_it: 'Terminal per tutte le altre compagnie aeree internazionali, collegato al Concourse D.',
        transferInfo_en: 'Used by all other international carriers, connected to Concourse D via train.'
      },
      {
        id: 't2',
        name: 'Terminal 2 (Low Cost / Regionali)',
        transferInfo_it: 'Situato sul lato opposto delle piste, usato per voli charter e parte di Flydubai.',
        transferInfo_en: 'Located on the opposite side of the runway, serves regional and charter flights.'
      }
    ],
    airlines: [
      { airlineName: 'Emirates', iataCode: 'EK', terminal: 'Terminal 3', checkInZone: 'Tutti i banchi T3' },
      { airlineName: 'Flydubai', iataCode: 'FZ', terminal: 'Terminal 2 / 3', checkInZone: 'Vedi biglietto' },
      { airlineName: 'British Airways', iataCode: 'BA', terminal: 'Terminal 1', checkInZone: 'Concourse D' },
      { airlineName: 'Lufthansa', iataCode: 'LH', terminal: 'Terminal 1', checkInZone: 'Concourse D' }
    ],
    amenities: [
      {
        id: 'dxb-power',
        category: 'power_charging',
        title_it: 'Aree di ricarica universali e USB',
        title_en: 'Universal Power & USB Charging Stations',
        terminal: 'Terminal 1, 2, 3',
        location_it: 'Presso tutte le porte d\'imbarco e aree d\'attesa',
        location_en: 'At all boarding gates and seating zones',
        details_it: 'Prese multipresa compatibili con spine UK (Tipo G), Europee (Tipo C) e porte USB veloci.',
        details_en: 'Universal outlets compatible with UK (Type G) and EU (Type C) plugs, plus fast USB ports.',
        availability: 'abundant'
      },
      {
        id: 'dxb-wifi',
        category: 'wifi',
        title_it: 'Wi-Fi "DXB Free WiFi"',
        title_en: 'DXB Free High-Speed WiFi',
        terminal: 'Tutti i Terminal',
        location_it: 'Intero scalo aeroportuale',
        location_en: 'Airport-wide',
        details_it: 'Connessione Wi-Fi ultra-veloce illimitata con un solo clic.',
        details_en: 'Unlimited high-speed internet access with a single tap.'
      },
      {
        id: 'dxb-water',
        category: 'water_refill',
        title_it: 'Fontanelle acqua fresca potabile',
        title_en: 'Drinking Water Fountains',
        terminal: 'Tutti i Terminal',
        location_it: 'Adiacenti a tutte le aree servizi igienici airside',
        location_en: 'Next to all airside restroom facilities',
        details_it: 'Erogatori gratuiti per riempire borracce termiche dopo i controlli.',
        details_en: 'Free refill stations for water bottles past security.'
      }
    ],
    venues: [
      {
        id: 'dxb-v1',
        name: 'Costa Coffee & Starbucks (H24)',
        category: 'cafe',
        terminal: 'Terminal 3 (Concourse A, B, C)',
        location: 'Airside - Molteplici punti',
        hours: 'Aperto 24 ore su 24',
        is24Hours: true,
        serviceType: 'coffee_snack',
        highlightNote_it: 'Caffè specialty, bevande fredde e snack aperti giorno e notte.',
        highlightNote_en: 'Specialty coffee, pastries, and cold beverages open 24/7.'
      },
      {
        id: 'dxb-v2',
        name: 'The Daily DXB / Food Court H24',
        category: 'dining',
        terminal: 'Terminal 3 - Concourse B',
        location: 'Piano Mezzanino partenze',
        hours: 'Aperto 24 ore su 24',
        is24Hours: true,
        serviceType: 'table_service',
        highlightNote_it: 'Cucina internazionale, mediorientale, asiatica e fast food operativi h24.',
        highlightNote_en: 'International, Middle Eastern, and Asian cuisines open 24/7.'
      }
    ],
    transports: [
      {
        id: 'dxb-metro',
        type: 'metro',
        name_it: 'Metro di Dubai (Linea Rossa)',
        name_en: 'Dubai Metro (Red Line)',
        duration: '20-25 min',
        frequency: 'Ogni 4-7 minuti (dalle 05:00 a mezzanotte / 01:00 nei weekend)',
        estimatedCost: '5,00 - 7,50 AED (circa 1,30 - 2,00 €)',
        pickupLocation_it: 'Stazioni Metro dedicate all\'interno del Terminal 1 e Terminal 3',
        pickupLocation_en: 'Dedicated Metro stations inside Terminal 1 and Terminal 3',
        details_it: 'Il mezzo più veloce ed economico per raggiungere Downtown Dubai (Burj Khalifa/Dubai Mall), DIFC e Dubai Marina. Necessaria tessera Nol Card acquistabile in stazione.',
        details_en: 'Fastest direct transit to Downtown Dubai (Burj Khalifa/Dubai Mall) and Dubai Marina. Requires a Nol Card available at stations.'
      },
      {
        id: 'dxb-taxi',
        type: 'taxi',
        name_it: 'Dubai Taxi Corporation (DTC) Ufficiale',
        name_en: 'Official Dubai Airport Taxi (DTC)',
        duration: '15-20 min',
        frequency: 'Disponibile h24 all\'uscita di ogni terminal',
        estimatedCost: '60 - 100 AED (circa 15 - 25 € per Downtown)',
        pickupLocation_it: 'Corsie taxi ufficiali all\'esterno di T1, T2 e T3',
        pickupLocation_en: 'Official taxi ranks outside Arrivals at T1, T2, and T3',
        details_it: 'I taxi dell\'aeroporto applicano una quota di partenza fissa di 25 AED più tassametro. Pagamento con carta di credito contactless accettato su tutti i veicoli.',
        details_en: 'Airport taxis have a 25 AED flag fall plus meter. Contactless credit cards accepted in all cabs.'
      }
    ],
    lastUpdated: '2026-10-21'
  },

  // 🇭🇰 HONG KONG (HKG) - Aeroporto Internazionale di Hong Kong (Chek Lap Kok)
  HKG: {
    id: 'hkg',
    iata: 'HKG',
    icao: 'VHHH',
    name_it: 'Aeroporto Internazionale di Hong Kong',
    name_en: 'Hong Kong International Airport',
    city_it: 'Hong Kong',
    city_en: 'Hong Kong',
    country_it: 'Hong Kong (Cina)',
    country_en: 'Hong Kong (China)',
    countryCode: 'HK',
    officialWebsite: 'https://www.hongkongairport.com',
    coordinates: { lat: 22.308, lng: 113.9185 },
    difficultyRating: 3,
    difficultyLabel_it: 'Grande hub all\'avanguardia e scorrevole',
    difficultyLabel_en: 'State-of-the-art streamlined mega-hub',
    averageSecurityWaitMin: 12,
    recommendedArrivalHours: { domestic: 2.5, international: 3 },
    navigationAdvice_it: 'Hub modernissimo e celebre per la sua efficienza. Dotato del treno interno Automated People Mover (APM) che collega le varie sezioni del Terminal 1. Il treno Airport Express porta direttamente a Central in soli 24 minuti.',
    navigationAdvice_en: 'Renowned for world-class efficiency. Automated People Mover (APM) connects T1 concourses. Airport Express train reaches Central in 24 minutes.',
    securityPolicy: {
      has3DScanners: true,
      scannersNote_it: 'Nuovi canali smart con tecnologia CT 3D. Computer e liquidi conformi possono rimanere nel bagaglio.',
      scannersNote_en: 'Smart security channels with 3D CT scanners. Compliant liquids and laptops stay in bags.',
      liquidsAllowance_it: 'Flaconi max 100ml in busta trasparente da 1 litro',
      liquidsAllowance_en: 'Max 100ml containers in 1-litre transparent bag',
      liquidsMustBeRemoved: false,
      liquidsNote_it: 'Sui nuovi canali con scanner CT non è necessario estrarre i liquidi.',
      liquidsNote_en: 'On newly upgraded CT lanes, removing liquids is no longer required.',
      electronicsInBag: true,
      electronicsNote_it: 'I laptop e tablet possono rimanere all\'interno delle borse.',
      electronicsNote_en: 'Laptops and tablets remain inside luggage during scan.',
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: 'Consentito solo in cabina con batterie entro 100Wh.',
      dronePolicy_en: 'Cabin baggage only with batteries under 100Wh.',
      maxPowerbankWh: 100,
      powerbankPolicy_it: 'Severamente vietati nel bagaglio da stiva! Consentiti solo in cabina fino a 100Wh (max 2 pezzi fino a 160Wh).',
      powerbankPolicy_en: 'Strictly prohibited in checked luggage! Permitted in cabin luggage only up to 100Wh.',
      officialSourceUrl: 'https://www.hongkongairport.com/en/passenger-guide/airport-security/',
      lastVerifiedDate: '2026-10-21'
    },
    terminals: [
      {
        id: 't1',
        name: 'Terminal 1',
        transferInfo_it: 'Terminal passeggeri principale con concourse centrale e satellite collegati da treno APM.',
        transferInfo_en: 'Main passenger terminal with Midfield and North Satellite Concourses connected by APM train.'
      }
    ],
    airlines: [
      { airlineName: 'Cathay Pacific', iataCode: 'CX', terminal: 'Terminal 1', checkInZone: 'Corsie A-C' },
      { airlineName: 'Hong Kong Airlines', iataCode: 'HX', terminal: 'Terminal 1', checkInZone: 'Corsia K' },
      { airlineName: 'Singapore Airlines', iataCode: 'SQ', terminal: 'Terminal 1', checkInZone: 'Corsia F' },
      { airlineName: 'Emirates', iataCode: 'EK', terminal: 'Terminal 1', checkInZone: 'Corsia J' }
    ],
    amenities: [
      {
        id: 'hkg-wifi',
        category: 'wifi',
        title_it: 'Wi-Fi Gratuito "#HKAirport Free WiFi"',
        title_en: '#HKAirport Free WiFi',
        terminal: 'Terminal 1',
        location_it: 'Tutte le aree dell\'aeroporto',
        location_en: 'Throughout the airport',
        details_it: 'Wi-Fi gratuito ad altissima velocità senza limiti.',
        details_en: 'Free ultra high-speed internet without time limit.'
      },
      {
        id: 'hkg-water',
        category: 'water_refill',
        title_it: 'Distributori di acqua potabile calda e fredda',
        title_en: 'Hot & Cold Drinking Water Dispensers',
        terminal: 'Terminal 1',
        location_it: 'Presso ogni gate d\'imbarco',
        location_en: 'Near every departure gate',
        details_it: 'Erogatori sia di acqua fresca che calda (per tè o noodles) gratuiti.',
        details_en: 'Free hot and cold water dispensers throughout departure concourses.'
      }
    ],
    venues: [
      {
        id: 'hkg-v1',
        name: 'Duddell\'s & Tai Cheong Bakery',
        category: 'dining',
        terminal: 'Terminal 1',
        location: 'Food Court Partenze - Livello 7',
        hours: '06:00 - 23:00',
        isEarlyMorning: true,
        serviceType: 'quick_bite',
        highlightNote_it: 'Famose egg tarts calde di Hong Kong e dim sum cantonesi.',
        highlightNote_en: 'Famous Hong Kong warm egg tarts and traditional Cantonese dim sum.'
      }
    ],
    transports: [
      {
        id: 'hkg-express',
        type: 'train',
        name_it: 'Airport Express (MTR)',
        name_en: 'Airport Express Train (MTR)',
        duration: '24 min',
        frequency: 'Ogni 10 minuti',
        estimatedCost: '115 HKD (circa 13,50 € per Hong Kong Station/Central)',
        pickupLocation_it: 'Banchina treni direttamente all\'interno della hall Arrivi',
        pickupLocation_en: 'Train platform located directly inside the Arrivals Hall',
        details_it: 'Il collegamento ferroviario più rapido e comodo del mondo per raggiungere Kowloon e Central/Isola di Hong Kong. Nessun tornello alla partenza, si paga all\'arrivo con Octopus o carta contactless.',
        details_en: 'Direct high-speed railway to Kowloon and Hong Kong Station (Central). Tap & go with Octopus or contactless credit cards.'
      },
      {
        id: 'hkg-bus',
        type: 'bus',
        name_it: 'Cityflyer Express Bus (Linee A11, A21)',
        name_en: 'Cityflyer Airport Bus (A11 to Central, A21 to TST)',
        duration: '45-60 min',
        frequency: 'Ogni 10-15 minuti',
        estimatedCost: '35 - 45 HKD (circa 4 - 5 €)',
        pickupLocation_it: 'Ground Transportation Centre (uscita Arrivi a destra)',
        pickupLocation_en: 'Ground Transportation Centre outside Arrivals',
        details_it: 'Autobus panoramici a due piani per raggiungere direttamente gli hotel di Kowloon (A21) e Hong Kong Island (A11).',
        details_en: 'Scenic double-decker express buses serving Kowloon (A21) and Hong Kong Island (A11).'
      }
    ],
    lastUpdated: '2026-10-21'
  },

  // 🇩🇪 BERLINO (BER) - Aeroporto di Berlino-Brandeburgo Willy Brandt
  BER: {
    id: 'ber',
    iata: 'BER',
    icao: 'EDDB',
    name_it: 'Aeroporto di Berlino-Brandeburgo Willy Brandt',
    name_en: 'Berlin Brandenburg Airport Willy Brandt',
    city_it: 'Berlino',
    city_en: 'Berlin',
    country_it: 'Germania',
    country_en: 'Germany',
    countryCode: 'DE',
    officialWebsite: 'https://ber.berlin-airport.de',
    coordinates: { lat: 52.3667, lng: 13.5033 },
    difficultyRating: 3,
    difficultyLabel_it: 'Grande hub passeggeri',
    difficultyLabel_en: 'Major passenger hub',
    averageSecurityWaitMin: 18,
    recommendedArrivalHours: { domestic: 2, international: 2.5 },
    navigationAdvice_it: 'Hub principale articolato sui Terminal 1 e 2. Il T1 ospita il salone check-in centrale su più livelli con collegamenti sotterranei diretti alla stazione ferroviaria.',
    navigationAdvice_en: 'Main hub spanning Terminal 1 and 2. T1 features a central multi-level departures hall with direct basement access to the train station.',
    securityPolicy: {
      has3DScanners: true,
      scannersNote_it: 'Presenza di moderni scanner computarizzati CT 3D su diverse corsie del Terminal 1. Nei varchi CT i liquidi e i dispositivi elettronici possono rimanere all\'interno del bagaglio a mano.',
      scannersNote_en: 'Advanced CT 3D computer tomography scanners deployed across multiple lanes in T1. In CT lanes liquids and electronic devices remain inside hand luggage.',
      liquidsAllowance_it: 'Limite provvisorio UE di 100ml a flacone. Nelle corsie con scanner CT 3D del Terminal 1 i liquidi e i dispositivi elettronici possono rimanere all\'interno del bagaglio a mano senza estrarli; nelle corsie convenzionali si applica la regola classica del sacchetto trasparente.',
      liquidsAllowance_en: 'Temporary EU 100ml container cap applies. In Terminal 1 CT 3D lanes, liquids and electronics stay packed inside your bag; in standard lanes, traditional plastic bag extraction is required.',
      liquidsMustBeRemoved: false,
      liquidsNote_it: 'Regola differenziata in base alla corsia assegnata: seguire le istruzioni del personale di sicurezza al varco.',
      liquidsNote_en: 'Lane-dependent rule: follow directions from security agents at your assigned lane.',
      electronicsInBag: true,
      electronicsNote_it: 'Nelle corsie CT 3D laptop e tablet restano nella borsa; vanno estratti solo se indirizzati a corsia standard.',
      electronicsNote_en: 'Laptops and tablets stay inside luggage in CT 3D lanes; only remove if directed to standard lane.',
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: 'Ammesso in cabina con batterie protette contro i cortocircuiti (max 100Wh).',
      dronePolicy_en: 'Permitted in cabin luggage only with terminals insulated (max 100Wh).',
      maxPowerbankWh: 100,
      powerbankPolicy_it: 'Ammessi solo in cabina fino a 100Wh (max 2 unità a persona). Vietati in stiva.',
      powerbankPolicy_en: 'Carry-on only up to 100Wh (max 2 per traveler). Strictly prohibited in checked baggage.',
      terminalRules: [
        {
          terminalName: 'Terminal 1',
          has3DScanners: true,
          liquidsAllowedInBag: true,
          electronicsInBag: true,
          bottleAllowance_it: 'Max 100ml per flacone (direttiva UE); restano nella valigia',
          bottleAllowance_en: 'Max 100ml per container (EU cap); stay inside bag',
          notes_it: 'Corsie con scanner CT 3D attive per la maggioranza dei voli internazionali.',
          notes_en: 'CT 3D scanner lanes active for most international departures.'
        },
        {
          terminalName: 'Terminal 2',
          has3DScanners: false,
          liquidsAllowedInBag: false,
          electronicsInBag: false,
          bottleAllowance_it: 'Limite 100ml in sacchetto trasparente',
          bottleAllowance_en: '100ml limit in transparent bag',
          notes_it: 'Corsie convenzionali per vettori low-cost: estrarre liquidi ed elettronica.',
          notes_en: 'Standard lanes for low-cost carriers: remove liquids and electronics.'
        }
      ],
      officialSourceUrl: 'https://ber.berlin-airport.de/en/flying/security-controls.html',
      lastVerifiedDate: '2026-10-28'
    },
    terminals: [
      {
        id: 't1',
        name: 'Terminal 1',
        transferInfo_it: 'Terminal principale collegato alla stazione ferroviaria sotterranea.',
        transferInfo_en: 'Main terminal directly connected to the underground train station.'
      },
      {
        id: 't2',
        name: 'Terminal 2',
        transferInfo_it: 'Terminal dedicato prevalentemente a compagnie point-to-point (Ryanair, Wizz Air).',
        transferInfo_en: 'Terminal dedicated mainly to low-cost point-to-point carriers.'
      }
    ],
    airlines: [
      { airlineName: 'Lufthansa', iataCode: 'LH', terminal: 'Terminal 1' },
      { airlineName: 'Eurowings', iataCode: 'EW', terminal: 'Terminal 1' },
      { airlineName: 'EasyJet', iataCode: 'U2', terminal: 'Terminal 1' },
      { airlineName: 'Ryanair', iataCode: 'FR', terminal: 'Terminal 2' }
    ],
    amenities: [
      {
        id: 'ber-wifi',
        category: 'wifi',
        title_it: 'Wi-Fi gratuito ad alta velocità "_BER Free Wi-Fi"',
        title_en: 'High-Speed Free Wi-Fi "_BER Free Wi-Fi"',
        terminal: 'Terminal 1 & 2',
        location_it: 'Copertura in tutto l\'aeroporto',
        location_en: 'Airport-wide coverage',
        details_it: 'Connessione gratuita illimitata e veloce 24/7.',
        details_en: 'Unlimited high-speed 24/7 internet without time restrictions.'
      },
      {
        id: 'ber-water',
        category: 'water_refill',
        title_it: 'Fontanelle acqua potabile gratuita',
        title_en: 'Free Drinking Water Fountains',
        terminal: 'Terminal 1 & 2',
        location_it: 'Area imbarchi vicino ai gruppi di servizi igienici',
        location_en: 'Airside near main restroom facilities',
        details_it: 'Erogatori gratuiti per riempire borracce e bottiglie vuote dopo i controlli.',
        details_en: 'Free refill stations for empty reusable bottles past security.'
      },
      {
        id: 'ber-power',
        category: 'power_charging',
        title_it: 'Postazioni di ricarica dispositivi USB e prese 230V',
        title_en: 'Device Charging Outlets & USB Ports',
        terminal: 'Terminal 1 & 2',
        location_it: 'Integrate nei banchi di lavoro e nelle sedute gate',
        location_en: 'Integrated into gate seating and work benches',
        details_it: 'Prese universali e porte USB disponibili per passeggeri.',
        details_en: 'Power sockets and USB charging points available for passengers.'
      }
    ],
    venues: [
      {
        id: 'ber-v1',
        name: 'Curry 36 BER',
        category: 'grab_and_go',
        terminal: 'Terminal 1',
        location: 'Airside - Market Place Gate A',
        hours: '05:00 - 22:00',
        isEarlyMorning: true,
        serviceType: 'quick_bite',
        highlightNote_it: 'Celebre Currywurst berlinese tradizionale con patatine calde.',
        highlightNote_en: 'Iconic Berlin traditional currywurst with warm fries.'
      },
      {
        id: 'ber-v2',
        name: 'Käfer Berlin Restaurant',
        category: 'dining',
        terminal: 'Terminal 1',
        location: 'Piano partenze T1',
        hours: '06:00 - 21:00',
        isEarlyMorning: true,
        serviceType: 'table_service',
        highlightNote_it: 'Cucina tedesca e internazionale con vista panoramica pista.',
        highlightNote_en: 'German and international cuisine with airfield view.'
      }
    ],
    transports: [
      {
        id: 'ber-train',
        type: 'train',
        name_it: 'Treno Veloce Airport Express (FEX)',
        name_en: 'Airport Express Train (FEX)',
        duration: '30 min',
        frequency: 'Ogni 30 minuti',
        estimatedCost: '4,40 € (tariffa ABC)',
        pickupLocation_it: 'Stazione sotterranea T1/T2 (binari 1-2)',
        pickupLocation_en: 'Underground rail station T1/T2 (tracks 1-2)',
        details_it: 'Collegamento ferroviario veloce non-stop tra l\'aeroporto e Berlino Hauptbahnhof (Stazione Centrale) e Ostkreuz.',
        details_en: 'Fast express train directly connecting the airport with Berlin Central Station and Ostkreuz.'
      },
      {
        id: 'ber-sbahn',
        type: 'metro',
        name_it: 'Linee S-Bahn S9 e S45',
        name_en: 'S-Bahn Commuter Rail Lines S9 & S45',
        duration: '45-50 min',
        frequency: 'Ogni 10-20 minuti',
        estimatedCost: '4,40 € (tariffa ABC)',
        pickupLocation_it: 'Stazione sotterranea BER',
        pickupLocation_en: 'Underground railway station',
        details_it: 'Collega comodamente tutti i principali quartieri di Berlino (Alexanderplatz, Zoologischer Garten).',
        details_en: 'Connects directly with major Berlin central hubs including Alexanderplatz.'
      }
    ],
    lastUpdated: '2026-10-22'
  },

  // 🇬🇷 CRETA / HERAKLION (HER) - Aeroporto di Candia Nikos Kazantzakis
  HER: {
    id: 'her',
    iata: 'HER',
    icao: 'LGIR',
    name_it: 'Aeroporto Internazionale di Candia Nikos Kazantzakis',
    name_en: 'Heraklion International Airport Nikos Kazantzakis',
    city_it: 'Heraklion (Creta)',
    city_en: 'Heraklion (Crete)',
    country_it: 'Grecia',
    country_en: 'Greece',
    countryCode: 'GR',
    officialWebsite: 'https://www.heraklion-airport.info',
    coordinates: { lat: 35.3397, lng: 25.1803 },
    difficultyRating: 3,
    difficultyLabel_it: 'Compatto con forte affollamento estivo',
    difficultyLabel_en: 'Compact with heavy summer traffic',
    averageSecurityWaitMin: 22,
    recommendedArrivalHours: { domestic: 2, international: 2.5 },
    navigationAdvice_it: 'Terminal unico molto frequentato in alta stagione. Consigliato presentarsi con dovuto anticipo e completare subito i controlli.',
    navigationAdvice_en: 'Single terminal experiencing heavy traffic in peak season. Arrive well in advance and proceed promptly to security.',
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: 'Scanner radiogeni convenzionali. È obbligatorio separare liquidi ed elettronica nelle vaschette prima del controllo.',
      scannersNote_en: 'Standard X-ray scanners. Liquids and electronics must be separated into trays before screening.',
      liquidsAllowance_it: 'Massimo 100ml per contenitore in sacchetto trasparente richiudibile da 1 litro',
      liquidsAllowance_en: 'Max 100ml per container in 1-litre clear resealable plastic bag',
      liquidsMustBeRemoved: true,
      liquidsNote_it: 'Tutti i liquidi oltre 100ml devono essere stivati.',
      liquidsNote_en: 'All containers exceeding 100ml must be in checked baggage.',
      electronicsInBag: false,
      electronicsNote_it: 'Laptop, fotocamere e tablet vanno estratti e disposti sul nastro.',
      electronicsNote_en: 'Laptops, cameras, and tablets must be placed in separate trays.',
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: 'Ammesso in cabina con batterie isolate (max 100Wh).',
      dronePolicy_en: 'Permitted in cabin baggage only (max 100Wh).',
      maxPowerbankWh: 100,
      powerbankPolicy_it: 'Ammessi solo nel bagaglio a mano fino a 100Wh.',
      powerbankPolicy_en: 'Allowed in carry-on only, up to 100Wh.',
      officialSourceUrl: 'https://www.ypa.gr',
      lastVerifiedDate: '2026-10-22'
    },
    terminals: [
      {
        id: 't1',
        name: 'Terminal Principale',
        transferInfo_it: 'Terminal unico per tutti i voli nazionali e charter internazionali.',
        transferInfo_en: 'Main passenger terminal handling all domestic and charter flights.'
      }
    ],
    airlines: [
      { airlineName: 'Aegean Airlines', iataCode: 'A3', terminal: 'Terminal Principale' },
      { airlineName: 'Ryanair', iataCode: 'FR', terminal: 'Terminal Principale' },
      { airlineName: 'EasyJet', iataCode: 'U2', terminal: 'Terminal Principale' },
      { airlineName: 'Volotea', iataCode: 'V7', terminal: 'Terminal Principale' }
    ],
    amenities: [
      {
        id: 'her-wifi',
        category: 'wifi',
        title_it: 'Wi-Fi gratuito passeggeri',
        title_en: 'Free Passenger Wi-Fi',
        terminal: 'Terminal Principale',
        location_it: 'In tutte le sale d\'attesa',
        location_en: 'Terminal-wide waiting lounges',
        details_it: 'Connessione Wi-Fi gratuita disponibile all\'interno del terminal.',
        details_en: 'Free internet access provided across terminal areas.'
      },
      {
        id: 'her-water',
        category: 'water_refill',
        title_it: 'Punti acqua potabile',
        title_en: 'Drinking Water Points',
        terminal: 'Terminal Principale',
        location_it: 'Area imbarchi vicino ai servizi igienici',
        location_en: 'Departures area near restrooms',
        details_it: 'Fontanelle per riempire bottiglie d\'acqua dopo la sicurezza.',
        details_en: 'Fountains to refill empty bottles past security.'
      }
    ],
    venues: [
      {
        id: 'her-v1',
        name: 'Everest Cafe & Bakery',
        category: 'cafe',
        terminal: 'Terminal Principale',
        location: 'Area Partenze airside',
        hours: '04:30 - Ultimo volo',
        isEarlyMorning: true,
        serviceType: 'coffee_snack',
        highlightNote_it: 'Caffè greco e freddo espresso, spanakopita e panini caldi.',
        highlightNote_en: 'Greek freddo espresso, authentic spanakopita and warm pies.'
      }
    ],
    transports: [
      {
        id: 'her-bus',
        type: 'bus',
        name_it: 'Autobus Urbano KTEL Linea 1',
        name_en: 'KTEL Local Bus Line 1',
        duration: '15-20 min',
        frequency: 'Ogni 10-15 minuti',
        estimatedCost: '1,50 - 2,00 €',
        pickupLocation_it: 'Fermata bus piazzale antistante Arrivi',
        pickupLocation_en: 'Bus stop in front of Arrivals exit',
        details_it: 'Collega rapidamente l\'aeroporto con il centro di Heraklion e il porto dei traghetti.',
        details_en: 'Fast and cheap direct connection to central Heraklion and the ferry port.'
      },
      {
        id: 'her-taxi',
        type: 'taxi',
        name_it: 'Servizio Taxi Ufficiale Heraklion',
        name_en: 'Official Airport Taxi Rank',
        duration: '10-15 min',
        frequency: 'Disponibile 24/7 all\'uscita',
        estimatedCost: '15,00 - 20,00 €',
        pickupLocation_it: 'Corsia taxi fronte terminal Arrivi',
        pickupLocation_en: 'Taxi rank directly outside Arrivals',
        details_it: 'Tariffa fissa verso il centro città o tassametro per le località balneari di Creta.',
        details_en: 'Standard rates for city center and metered service for Crete resorts.'
      }
    ],
    lastUpdated: '2026-10-22'
  },

  // 🇩🇪 STOCCARDA (STR) - Aeroporto di Stoccarda Manfred Rommel
  STR: {
    id: 'str',
    iata: 'STR',
    icao: 'EDDS',
    name_it: 'Aeroporto di Stoccarda Manfred Rommel',
    name_en: 'Stuttgart Airport Manfred Rommel',
    city_it: 'Stoccarda',
    city_en: 'Stuttgart',
    country_it: 'Germania',
    country_en: 'Germany',
    countryCode: 'DE',
    officialWebsite: 'https://www.stuttgart-airport.com',
    coordinates: { lat: 48.6899, lng: 9.2219 },
    difficultyRating: 2,
    difficultyLabel_it: 'Aeroporto moderno ed efficiente',
    difficultyLabel_en: 'Modern and efficient airport',
    averageSecurityWaitMin: 14,
    recommendedArrivalHours: { domestic: 2, international: 2.5 },
    navigationAdvice_it: '4 terminal passeggeri interconnessi a piedi sotto lo stesso tetto. La stazione della S-Bahn è situata direttamente al piano interrato del T1.',
    navigationAdvice_en: '4 interconnected passenger terminals under one roof. S-Bahn station is located directly beneath T1.',
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: 'Scanner radiogeni standard. Disporre liquidi (max 100ml) e dispositivi elettronici in vaschette separate.',
      scannersNote_en: 'Standard X-ray security. Place liquids (max 100ml) and electronic devices in separate bins.',
      liquidsAllowance_it: 'Massimo 100ml per flacone in sacchetto trasparente da 1 litro',
      liquidsAllowance_en: 'Max 100ml per container in 1-litre transparent bag',
      liquidsMustBeRemoved: true,
      liquidsNote_it: 'Tutti i flaconi superiori a 100ml devono essere stivati.',
      liquidsNote_en: 'Containers over 100ml must be in checked luggage.',
      electronicsInBag: false,
      electronicsNote_it: 'Estrarre laptop e tablet per il controllo a raggi X.',
      electronicsNote_en: 'Remove laptops and tablets for separate X-ray screening.',
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: 'Ammesso nel bagaglio a mano con batterie protette (max 100Wh).',
      dronePolicy_en: 'Permitted in cabin luggage only (max 100Wh).',
      maxPowerbankWh: 100,
      powerbankPolicy_it: 'Solo in cabina fino a 100Wh (vietato in stiva).',
      powerbankPolicy_en: 'Carry-on only up to 100Wh (prohibited in hold).',
      officialSourceUrl: 'https://www.stuttgart-airport.com/security-checks',
      lastVerifiedDate: '2026-10-22'
    },
    terminals: [
      {
        id: 't1',
        name: 'Terminal 1 & 2',
        transferInfo_it: 'Terminal principale collegato alla ferrovia per voli Star Alliance e network.',
        transferInfo_en: 'Main terminal connected to railway serving network airlines.'
      },
      {
        id: 't3',
        name: 'Terminal 3 & 4',
        transferInfo_it: 'Terminal per partenze europee e voli charter e low-cost.',
        transferInfo_en: 'Terminal for European departures, charter and low-cost flights.'
      }
    ],
    airlines: [
      { airlineName: 'Lufthansa', iataCode: 'LH', terminal: 'Terminal 1' },
      { airlineName: 'Eurowings', iataCode: 'EW', terminal: 'Terminal 1 & 2' },
      { airlineName: 'Condor', iataCode: 'DE', terminal: 'Terminal 3' }
    ],
    amenities: [
      {
        id: 'str-wifi',
        category: 'wifi',
        title_it: 'Wi-Fi gratuito illimitato',
        title_en: 'Unlimited Free Wi-Fi',
        terminal: 'Terminal 1-4',
        location_it: 'Tutti i terminal',
        location_en: 'All terminals',
        details_it: 'Connessione internet gratuita 24h su tutta l\'area.',
        details_en: 'Free 24/7 high speed internet across all terminals.'
      },
      {
        id: 'str-water',
        category: 'water_refill',
        title_it: 'Fontanelle per borracce',
        title_en: 'Water Bottle Refill Fountains',
        terminal: 'Terminal 1 & 3',
        location_it: 'Presso i varchi imbarchi',
        location_en: 'Near departure gate restrooms',
        details_it: 'Erogatori gratuiti di acqua potabile dopo la sicurezza.',
        details_en: 'Free drinking water points past security check.'
      }
    ],
    venues: [
      {
        id: 'str-v1',
        name: 'Bäcker Bachmeier & Brezel Bar',
        category: 'cafe',
        terminal: 'Terminal 1',
        location: 'Airside - Area imbarchi T1',
        hours: '05:00 - 21:30',
        isEarlyMorning: true,
        serviceType: 'coffee_snack',
        highlightNote_it: 'Pretzel freschi svevi tradizionali, panini e caffè.',
        highlightNote_en: 'Fresh traditional Swabian pretzels, snacks and coffee.'
      }
    ],
    transports: [
      {
        id: 'str-sbahn',
        type: 'metro',
        name_it: 'S-Bahn Linee S2 e S3',
        name_en: 'S-Bahn Commuter Rail S2 & S3',
        duration: '27 min',
        frequency: 'Ogni 10-15 minuti',
        estimatedCost: '4,00 €',
        pickupLocation_it: 'Stazione sotterranea Terminal 1 (Livello -1)',
        pickupLocation_en: 'Underground rail station Terminal 1 (Level -1)',
        details_it: 'Collegamento diretto tra l\'aeroporto e Stoccarda Hauptbahnhof (Stazione Centrale).',
        details_en: 'Direct rapid rail to Stuttgart Central Station without transfers.'
      }
    ],
    lastUpdated: '2026-10-22'
  },

  // 🇲🇦 MARRAKECH (RAK) - Aeroporto di Marrakech-Menara
  RAK: {
    id: 'rak',
    iata: 'RAK',
    icao: 'GMMX',
    name_it: 'Aeroporto di Marrakech-Menara',
    name_en: 'Marrakesh Menara Airport',
    city_it: 'Marrakech',
    city_en: 'Marrakech',
    country_it: 'Marocco',
    country_en: 'Morocco',
    countryCode: 'MA',
    officialWebsite: 'https://www.onda.ma',
    coordinates: { lat: 31.6069, lng: -8.0363 },
    difficultyRating: 3,
    difficultyLabel_it: 'Controlli di polizia scrupolosi',
    difficultyLabel_en: 'Strict police & passport checks',
    averageSecurityWaitMin: 25,
    recommendedArrivalHours: { domestic: 2.5, international: 3 },
    navigationAdvice_it: 'Importante: le autorità marocchine richiedono quasi sempre la carta d\'imbarco cartacea stampata. Presentarsi al banco check-in per il timbro di visto prima dei controlli.',
    navigationAdvice_en: 'Important: Moroccan authorities almost always require a printed physical boarding pass. Stop at check-in for passport stamp before security.',
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: 'Scanner radiogeni convenzionali. Estrarre tutti i liquidi ed i dispositivi elettronici per il passaggio ai raggi X.',
      scannersNote_en: 'Standard X-ray scanners. Remove all liquids and electronics into trays.',
      liquidsAllowance_it: 'Massimo 100ml per contenitore in sacchetto trasparente da 1 litro',
      liquidsAllowance_en: 'Max 100ml per container in 1-litre transparent bag',
      liquidsMustBeRemoved: true,
      liquidsNote_it: 'Bottiglie e contenitori oltre 100ml devono essere stivati.',
      liquidsNote_en: 'Liquids over 100ml must be packed in checked luggage.',
      electronicsInBag: false,
      electronicsNote_it: 'Estrarre laptop, tablet e fotocamere.',
      electronicsNote_en: 'Remove laptops, tablets and cameras into trays.',
      droneAllowedInCabin: false,
      droneAllowedInHold: false,
      dronePolicy_it: 'Vietato severamente in Marocco senza previa autorizzazione ministeriale speciale.',
      dronePolicy_en: 'Strictly prohibited in Morocco without official ministerial clearance.',
      maxPowerbankWh: 100,
      powerbankPolicy_it: 'Ammessi solo nel bagaglio a mano fino a 100Wh.',
      powerbankPolicy_en: 'Permitted in cabin baggage only up to 100Wh.',
      officialSourceUrl: 'https://www.onda.ma',
      lastVerifiedDate: '2026-10-22'
    },
    terminals: [
      {
        id: 't1',
        name: 'Terminal 1 & 2',
        transferInfo_it: 'Terminal modernizzati collegati tra loro a piedi per tutti i voli internazionali.',
        transferInfo_en: 'Modern connected terminals handling all international flights.'
      }
    ],
    airlines: [
      { airlineName: 'Royal Air Maroc', iataCode: 'AT', terminal: 'Terminal 1' },
      { airlineName: 'Ryanair', iataCode: 'FR', terminal: 'Terminal 1' },
      { airlineName: 'EasyJet', iataCode: 'U2', terminal: 'Terminal 1' }
    ],
    amenities: [
      {
        id: 'rak-wifi',
        category: 'wifi',
        title_it: 'Wi-Fi gratuito aeroporto',
        title_en: 'Free Airport Wi-Fi',
        terminal: 'Terminal 1 & 2',
        location_it: 'In tutto il terminal',
        location_en: 'Throughout the terminal',
        details_it: 'Connessione Wi-Fi gratuita disponibile con registrazione base.',
        details_en: 'Free Wi-Fi available throughout departure areas.'
      }
    ],
    venues: [
      {
        id: 'rak-v1',
        name: 'Cafe Menara & Mint Tea Lounge',
        category: 'cafe',
        terminal: 'Terminal 1',
        location: 'Area Partenze post-sicurezza',
        hours: '05:00 - 23:00',
        isEarlyMorning: true,
        serviceType: 'coffee_snack',
        highlightNote_it: 'Tè alla menta tradizionale marocchino, pasticceria tipica e caffè.',
        highlightNote_en: 'Traditional Moroccan fresh mint tea, pastries and espresso.'
      }
    ],
    transports: [
      {
        id: 'rak-bus',
        type: 'bus',
        name_it: 'Autobus Espresso ALSA Linea 19',
        name_en: 'ALSA Airport Express Bus Line 19',
        duration: '20-25 min',
        frequency: 'Ogni 20-30 minuti',
        estimatedCost: '30 MAD (circa 2,80 € a/r)',
        pickupLocation_it: 'Uscita pedonale Terminal 1 a sinistra',
        pickupLocation_en: 'Terminal 1 exit on the left',
        details_it: 'Collega direttamente l\'aeroporto con Piazza Jemaa el-Fna, Bab Doukkala e la stazione ferroviaria.',
        details_en: 'Direct express bus to Jemaa el-Fna square and Marrakech Railway Station.'
      },
      {
        id: 'rak-taxi',
        type: 'taxi',
        name_it: 'Taxi Ufficiali Marrakech',
        name_en: 'Official Marrakech Airport Taxis',
        duration: '15 min',
        frequency: 'Disponibili 24/7',
        estimatedCost: '70 - 100 MAD (circa 7 - 10 €)',
        pickupLocation_it: 'Corsia taxi all\'esterno degli Arrivi',
        pickupLocation_en: 'Taxi ranks outside Arrivals',
        details_it: 'Tariffa fissa stabilita dal comune di Marrakech visibile sui cartelli informativi.',
        details_en: 'Fixed rate to Marrakech medina and Gueliz posted on official signboards.'
      }
    ],
    lastUpdated: '2026-10-22'
  },

  // 🇮🇹 ROMA URBE (QUR) - Aeroporto di Roma-Urbe (Aviazione Generale & Voli Privati)
  QUR: {
    id: 'qur',
    iata: 'QUR',
    icao: 'LIRU',
    name_it: 'Aeroporto di Roma-Urbe',
    name_en: 'Rome Urbe Airport',
    city_it: 'Roma',
    city_en: 'Rome',
    country_it: 'Italia',
    country_en: 'Italy',
    countryCode: 'IT',
    officialWebsite: 'https://www.enac.gov.it',
    classification: 'general_aviation',
    isGeneralAviation: true,
    classificationLabel_it: 'Aviazione Generale & Voli Privati',
    classificationLabel_en: 'General Aviation & Private Flights',
    classificationNotice_it: 'Questo scalo è dedicato esclusivamente ad aviazione generale, voli privati, aerotaxi, elisoccorso e scuola di volo. Non operano voli commerciali di linea passeggeri (per i voli di linea fare riferimento a Roma Fiumicino FCO o Roma Ciampino CIA).',
    classificationNotice_en: 'This facility is dedicated exclusively to general aviation, private executive flights, aerotaxis, emergency medical services and pilot training. No scheduled commercial airline flights operate from this airport (for commercial flights, refer to Rome Fiumicino FCO or Ciampino CIA).',
    coordinates: { lat: 41.9519, lng: 12.5028 },
    difficultyRating: 1,
    difficultyLabel_it: 'Scalo privato rapido',
    difficultyLabel_en: 'Fast private facility',
    averageSecurityWaitMin: 5,
    recommendedArrivalHours: { domestic: 0.75, international: 1 },
    navigationAdvice_it: 'Situato in Via Salaria 825. Accesso diretto dedicato per equipaggi, piloti e passeggeri di aerotaxi e voli privati. Presenza della sede dell\'Aero Club di Roma.',
    navigationAdvice_en: 'Located on Via Salaria 825 in northern Rome. Dedicated private handling facility for executive passengers, aerotaxis, and Aero Club members.',
    otherCityAirports: [
      { iata: 'FCO', name_it: 'Roma Fiumicino (Leonardo da Vinci)', name_en: 'Rome Fiumicino', distanceInfo: '32 km - Hub principale voli di linea' },
      { iata: 'CIA', name_it: 'Roma Ciampino (G.B. Pastine)', name_en: 'Rome Ciampino', distanceInfo: '15 km - Voli low-cost e linea' }
    ],
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: 'Controlli di sicurezza dedicati all\'aviazione generale e controlli doganali/passaporti per voli executive.',
      scannersNote_en: 'Dedicated general aviation screening and private customs/immigration for executive flights.',
      liquidsAllowance_it: 'Normativa aviazione generale ENAC: controlli personalizzati per voli privati',
      liquidsAllowance_en: 'ENAC general aviation regulations: personalized executive screening',
      liquidsMustBeRemoved: true,
      electronicsInBag: false,
      electronicsNote_it: 'Dispositivi controllati al varco dedicato partenze private.',
      electronicsNote_en: 'Inspected at private executive departures checkpoint.',
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: 'Ammesso a bordo per piloti e passeggeri privati secondo le disposizioni ENAC.',
      dronePolicy_en: 'Permitted on board under ENAC general aviation rules.',
      maxPowerbankWh: 100,
      powerbankPolicy_it: 'Ammessi a bordo in cabina fino a 100Wh.',
      powerbankPolicy_en: 'Permitted in cabin up to 100Wh.',
      officialSourceUrl: 'https://www.enac.gov.it',
      lastVerifiedDate: '2026-10-22'
    },
    terminals: [
      {
        id: 't-urbe',
        name: 'Terminal Aviazione Generale & Executive Lounge',
        transferInfo_it: 'Palazzina passeggeri dedicata ai voli privati, aerotaxi e scuola di volo.',
        transferInfo_en: 'Executive passenger terminal for private flights, aerotaxis, and flying school.'
      }
    ],
    airlines: [
      { airlineName: 'Compagnie Aerotaxi & Voli Privati', iataCode: 'PVT', terminal: 'Terminal Aviazione Generale' }
    ],
    amenities: [
      {
        id: 'qur-wifi',
        category: 'wifi',
        title_it: 'Wi-Fi gratuito Club House',
        title_en: 'Free Wi-Fi Club House',
        terminal: 'Terminal Aviazione Generale',
        location_it: 'Club house e lounge passeggeri',
        location_en: 'Club house and executive lounge',
        details_it: 'Connessione Wi-Fi per piloti e passeggeri executive.',
        details_en: 'Wi-Fi connectivity for pilots and private passengers.'
      }
    ],
    venues: [
      {
        id: 'qur-v1',
        name: 'Ristorante & Bar Club House Urbe',
        category: 'dining',
        terminal: 'Terminal Aviazione Generale',
        location: 'Palazzina principale fronte pista',
        hours: '08:00 - 20:00',
        isEarlyMorning: false,
        serviceType: 'table_service',
        highlightNote_it: 'Caffetteria e ristorante con vista diretta sulla pista di decollo.',
        highlightNote_en: 'Cafe and restaurant overlooking the private runway.'
      }
    ],
    transports: [
      {
        id: 'qur-taxi',
        type: 'taxi',
        name_it: 'Servizio Taxi & NCC Roma',
        name_en: 'Rome Taxi & Private Chauffeur (NCC)',
        duration: '15-20 min dal centro',
        frequency: 'Su prenotazione o chiamata taxi',
        estimatedCost: '15,00 - 25,00 € per il centro città',
        pickupLocation_it: 'Ingresso Via Salaria 825',
        pickupLocation_en: 'Main entrance Via Salaria 825',
        details_it: 'Collegamento rapido con il centro di Roma (Piazza di Spagna, Parioli, Stazione Termini).',
        details_en: 'Fast connection to central Rome and Termini Station via Via Salaria.'
      },
      {
        id: 'qur-bus',
        type: 'bus',
        name_it: 'Autobus Urbano ATAC (Linee 135, 235)',
        name_en: 'ATAC City Bus (Lines 135, 235)',
        duration: '25 min',
        frequency: 'Ogni 15-20 minuti',
        estimatedCost: '1,50 €',
        pickupLocation_it: 'Fermata Salaria / Aeroporto dell\'Urbe',
        pickupLocation_en: 'Bus stop outside Via Salaria main gate',
        details_it: 'Collega l\'aeroporto con la stazione ferroviaria FL1 Nuovo Salario e Piazza Vescovio.',
        details_en: 'Connects to FL1 commuter rail station and central Rome public transport.'
      }
    ],
    lastUpdated: '2026-10-22'
  },

  // 🇩🇿 DJANET (DJG) - Aeroporto di Djanet-Inedbirene
  DJG: {
    id: 'djg',
    iata: 'DJG',
    icao: 'DAAJ',
    name_it: 'Aeroporto di Djanet-Inedbirene',
    name_en: 'Djanet Inedbirene Airport',
    city_it: 'Djanet',
    city_en: 'Djanet',
    country_it: 'Algeria',
    country_en: 'Algeria',
    countryCode: 'DZ',
    officialWebsite: 'https://www.egsa-alger.dz',
    classification: 'commercial_scheduled',
    isGeneralAviation: false,
    coordinates: { lat: 24.2928, lng: 9.4522 },
    difficultyRating: 2,
    difficultyLabel_it: 'Scalo desertico compatto',
    difficultyLabel_en: 'Compact desert regional airport',
    averageSecurityWaitMin: 15,
    recommendedArrivalHours: { domestic: 2, international: 2.5 },
    navigationAdvice_it: 'Scalo principale per l\'accesso al parco nazionale del Tassili n\'Ajjer. Terminal compatto disposto su un unico livello.',
    navigationAdvice_en: 'Main gateway to the Tassili n\'Ajjer National Park. Compact single-level passenger terminal.',
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: 'Scanner radiogeni convenzionali. Obbligatorio separare liquidi ed elettronica.',
      scannersNote_en: 'Standard X-ray security screening. Liquids and electronics must be separated.',
      liquidsAllowance_it: 'Massimo 100ml per contenitore in sacchetto trasparente da 1 litro',
      liquidsAllowance_en: 'Max 100ml per container in 1L transparent bag',
      liquidsMustBeRemoved: true,
      electronicsInBag: false,
      electronicsNote_it: 'Laptop e tablet vanno estratti e posti in vaschetta.',
      electronicsNote_en: 'Laptops and tablets must be placed in separate bins.',
      droneAllowedInCabin: false,
      droneAllowedInHold: false,
      dronePolicy_it: 'Vietato severamente in Algeria senza autorizzazione ministeriale speciale.',
      dronePolicy_en: 'Strictly prohibited in Algeria without official defense clearance.',
      maxPowerbankWh: 100,
      powerbankPolicy_it: 'Ammessi solo nel bagaglio a mano fino a 100Wh.',
      powerbankPolicy_en: 'Permitted in cabin luggage only, up to 100Wh.',
      officialSourceUrl: 'https://www.egsa-alger.dz',
      lastVerifiedDate: '2026-10-22'
    },
    terminals: [
      {
        id: 't1',
        name: 'Terminal Passeggeri',
        transferInfo_it: 'Terminal unico per arrivi e partenze nazionali e charter turistici.',
        transferInfo_en: 'Single passenger terminal for domestic flights and seasonal charters.'
      }
    ],
    airlines: [
      { airlineName: 'Air Algérie', iataCode: 'AH', terminal: 'Terminal Passeggeri' },
      { airlineName: 'Tassili Airlines', iataCode: 'SF', terminal: 'Terminal Passeggeri' }
    ],
    amenities: [
      {
        id: 'djg-cafe',
        category: 'wifi',
        title_it: 'Sala d\'attesa passeggeri',
        title_en: 'Passenger Waiting Hall',
        terminal: 'Terminal Passeggeri',
        location_it: 'Salone partenze',
        location_en: 'Departures hall',
        details_it: 'Area d\'attesa climatizzata con servizi igienici.',
        details_en: 'Air-conditioned waiting area with restrooms.'
      }
    ],
    venues: [
      {
        id: 'djg-v1',
        name: 'Buvette de l\'Aéroport Djanet',
        category: 'cafe',
        terminal: 'Terminal Passeggeri',
        location: 'Area Partenze',
        hours: 'Durante gli orari dei voli',
        isEarlyMorning: true,
        serviceType: 'coffee_snack',
        highlightNote_it: 'Tè caldo, caffè, bibite fresche e biscotti.',
        highlightNote_en: 'Tea, coffee, cold refreshments and snacks.'
      }
    ],
    transports: [
      {
        id: 'djg-trans',
        type: 'taxi',
        name_it: 'Navette 4x4 e Taxi Djanet',
        name_en: '4x4 Tour Shuttles & Local Taxis',
        duration: '25-30 min',
        frequency: 'In coincidenza con i voli di linea',
        estimatedCost: '1000 - 1500 DZD (circa 7 - 10 €)',
        pickupLocation_it: 'Piazzale esterno aeroporto',
        pickupLocation_en: 'Outside terminal exit',
        details_it: 'I trasferimenti verso gli hotel di Djanet o le guide sahariane sono solitamente organizzati con fuoristrada 4x4.',
        details_en: 'Transfers to Djanet hotels and desert expeditions typically operate with 4x4 vehicles.'
      }
    ],
    lastUpdated: '2026-10-22'
  },

  // 🇧🇸 BAHAMAS / NASSAU (NAS) - Aeroporto Internazionale Lynden Pindling
  NAS: {
    id: 'nas',
    iata: 'NAS',
    icao: 'MYNN',
    name_it: 'Aeroporto Internazionale Lynden Pindling',
    name_en: 'Lynden Pindling International Airport',
    city_it: 'Nassau',
    city_en: 'Nassau',
    country_it: 'Bahamas',
    country_en: 'Bahamas',
    countryCode: 'BS',
    officialWebsite: 'https://nassaulpia.com',
    coordinates: { lat: 25.039, lng: -77.466 },
    difficultyRating: 2,
    difficultyLabel_it: 'Snodo moderno con US Preclearance',
    difficultyLabel_en: 'Modern hub with US Preclearance',
    averageSecurityWaitMin: 25,
    recommendedArrivalHours: { domestic: 2, international: 3 },
    navigationAdvice_it: 'L\'aeroporto comprende tre terminal interconnessi: Terminal A (partenze USA con pre-controlli doganali CBP prima dell\'imbarco), Terminal B (arrivi internazionali) e Terminal C (partenze nazionali e voli internazionali non-USA). Per i voli verso gli Stati Uniti è fondamentale presentarsi con almeno 3 ore di anticipo.',
    navigationAdvice_en: 'Three connected terminals: Terminal A (US Departures with full US CBP Preclearance before boarding), Terminal B (International Arrivals), and Terminal C (Domestic and non-US Departures). Arrive at least 3 hours prior to US-bound flights to clear US border controls.',
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: 'Scanner radiogeni convenzionali conformi agli standard TSA e ICAO. Liquidi, computer e tablet devono essere estratti e controllati separatamente.',
      scannersNote_en: 'Standard TSA and ICAO X-ray scanners. Liquids, laptops, and tablets must be placed in separate security bins.',
      liquidsAllowance_it: 'Massimo 100ml per flacone in sacchetto trasparente richiudibile da 1 litro',
      liquidsAllowance_en: 'Max 100ml per container in a 1-litre clear resealable plastic bag',
      liquidsMustBeRemoved: true,
      liquidsNote_it: 'Liquidi oltre 100ml ammessi solo se acquistati al duty-free dopo i controlli o imbarcati nel bagaglio in stiva.',
      liquidsNote_en: 'Liquids over 100ml must be placed in checked hold luggage or bought duty-free airside.',
      electronicsInBag: false,
      electronicsNote_it: 'Laptop, tablet e grandi dispositivi elettronici devono essere rimossi dal bagaglio a mano.',
      electronicsNote_en: 'Laptops, tablets, and large electronics must be removed from carry-on bags.',
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: 'Ammesso solo nel bagaglio a mano con batterie LiPo protette (max 100Wh). Per l\'utilizzo sull\'arcipelago è richiesta la registrazione preventiva alla CAA Bahamas.',
      dronePolicy_en: 'Permitted in cabin luggage only with LiPo terminals isolated (max 100Wh). Operating drones in the Bahamas requires CAA Bahamas registration.',
      maxPowerbankWh: 100,
      powerbankPolicy_it: 'Ammessi esclusivamente nel bagaglio a mano fino a 100Wh (max 2 pezzi per passeggero). Severamente vietati in stiva.',
      powerbankPolicy_en: 'Allowed in carry-on baggage only up to 100Wh (max 2 per traveler). Strictly prohibited in checked luggage.',
      officialSourceUrl: 'https://nassaulpia.com',
      lastVerifiedDate: '2026-10-27'
    },
    terminals: [
      {
        id: 't-usa',
        name: 'Terminal A - U.S. Departures',
        transferInfo_it: 'Terminal dedicato a tutte le partenze verso gli Stati Uniti con dogana e controlli CBP.',
        transferInfo_en: 'Dedicated to US-bound flights with full US Customs and Border Protection Preclearance.'
      },
      {
        id: 't-int-arr',
        name: 'Terminal B - International Arrivals',
        transferInfo_it: 'Terminal arrivi internazionali, immigrazione Bahamas, ritiro bagagli e dogana.',
        transferInfo_en: 'Terminal for international arrivals, Bahamas immigration, baggage claim, and customs.'
      },
      {
        id: 't-dom-int',
        name: 'Terminal C - Domestic & International Non-U.S.',
        transferInfo_it: 'Partenze per le altre isole delle Bahamas (Out Islands) e voli internazionali non verso gli USA (Regno Unito, Canada, Caraibi).',
        transferInfo_en: 'Departures for Out Islands domestic flights and non-US international routes (UK, Canada, Caribbean).'
      }
    ],
    airlines: [
      { airlineName: 'Bahamasair', iataCode: 'UP', terminal: 'Terminal C' },
      { airlineName: 'British Airways', iataCode: 'BA', terminal: 'Terminal C' },
      { airlineName: 'American Airlines', iataCode: 'AA', terminal: 'Terminal A' },
      { airlineName: 'Delta Air Lines', iataCode: 'DL', terminal: 'Terminal A' },
      { airlineName: 'United Airlines', iataCode: 'UA', terminal: 'Terminal A' },
      { airlineName: 'JetBlue', iataCode: 'B6', terminal: 'Terminal A' },
      { airlineName: 'Air Canada', iataCode: 'AC', terminal: 'Terminal C' }
    ],
    amenities: [
      {
        id: 'nas-wifi',
        category: 'wifi',
        title_it: 'Rete Wi-Fi ad Alta Velocità',
        title_en: 'High-Speed Wi-Fi Network',
        terminal: 'Tutti i Terminal',
        location_it: 'Disponibile gratuitamente in tutte le sale passeggeri',
        location_en: 'Available free across all passenger areas',
        details_it: 'Connessione gratuita illimitata "LPIA Free Wi-Fi".',
        details_en: 'Complimentary unlimited "LPIA Free Wi-Fi" network.'
      },
      {
        id: 'nas-power',
        category: 'power_charging',
        title_it: 'Torrette di ricarica USB e prese USA',
        title_en: 'USB & US Power Charging Stations',
        terminal: 'Terminal A & C',
        location_it: 'Presso le poltrone dell\'area imbarchi',
        location_en: 'Integrated into boarding gate seating',
        details_it: 'Prese americane di tipo A/B a 120V e porte USB-A.',
        details_en: 'Standard US 120V Type A/B sockets and USB-A outlets.'
      },
      {
        id: 'nas-water',
        category: 'water_refill',
        title_it: 'Fontanelle d\'acqua potabile',
        title_en: 'Drinking Water Refill Stations',
        terminal: 'Tutti i Terminal',
        location_it: 'Dopo i controlli di sicurezza vicino ai servizi igienici',
        location_en: 'Airside near main restroom concourses',
        details_it: 'Erogatori gratuiti per riempire borracce vuote prima del volo.',
        details_en: 'Free refill stations for empty reusable bottles before boarding.'
      }
    ],
    venues: [
      {
        id: 'nas-v1',
        name: 'Dunkin\' Donuts LPIA',
        category: 'cafe',
        terminal: 'Terminal A & C',
        location: 'Area Partenze airside',
        hours: '05:00 - Ultimo volo',
        isEarlyMorning: true,
        serviceType: 'coffee_snack',
        highlightNote_it: 'Caffè espresso, ciambelle e colazioni calde prima dell\'imbarco.',
        highlightNote_en: 'Coffee, baked donuts and hot breakfast before flights.'
      },
      {
        id: 'nas-v2',
        name: 'Graycliff Divans Lounge & Restaurant',
        category: 'dining',
        terminal: 'Terminal A',
        location: 'Airside di fronte al Gate B22',
        hours: '07:00 - 19:00',
        isEarlyMorning: false,
        serviceType: 'table_service',
        highlightNote_it: 'Cucina bahamense gourmet, cioccolato artigianale e lounge relax.',
        highlightNote_en: 'Gourmet Bahamian cuisine, artisan chocolates and premium lounge.'
      }
    ],
    transports: [
      {
        id: 'nas-trans-taxi',
        type: 'taxi',
        name_it: 'Taxi Ufficiali Bahamas Metered/Fixed Rate',
        name_en: 'Official Bahamas Airport Taxis',
        duration: '25-35 min',
        frequency: 'Disponibili h24 all\'uscita Arrivi',
        estimatedCost: '35,00 - 45,00 $ (circa 32 - 42 €)',
        pickupLocation_it: 'Corsia taxi autorizzata all\'esterno del Terminal Arrivi',
        pickupLocation_en: 'Authorized taxi rank directly outside Arrivals exit',
        details_it: 'Tariffe regolamentate verso Downtown Nassau, Cable Beach e Paradise Island. Accettati dollari USA e Bahamian Dollars.',
        details_en: 'Regulated rates to Downtown Nassau, Cable Beach, and Paradise Island. US and Bahamian Dollars accepted 1:1.'
      },
      {
        id: 'nas-trans-car',
        type: 'bus',
        name_it: 'Autonoleggi e Navette Resort',
        name_en: 'Rental Cars & Resort Shuttles',
        duration: 'Variabile',
        frequency: 'In base alla prenotazione',
        estimatedCost: 'Incluso nel soggiorno o da 50 $/giorno',
        pickupLocation_it: 'Hall noleggi al Terminal Arrivi',
        pickupLocation_en: 'Car rental desks at Arrivals hall',
        details_it: 'Desk per Avis, Budget, Hertz e pick-up point per i bus navetta dei resort di Nassau e Paradise Island.',
        details_en: 'On-site desks for major car rentals and designated pickup for resort shuttle coaches.'
      }
    ],
    lastUpdated: '2026-10-27'
  },
  // 🇮🇹 VENEZIA (VCE) - Aeroporto di Venezia Marco Polo
  VCE: {
    id: "vce",
    iata: "VCE",
    icao: "LIPZ",
    name_it: "Aeroporto di Venezia Marco Polo",
    name_en: "Venice Marco Polo Airport",
    city_it: "Venezia",
    city_en: "Venice",
    country_it: "Italia",
    country_en: "Italy",
    countryCode: "IT",
    officialWebsite: "https://www.veneziaairport.it",
    coordinates: {
      lat: 45.5053,
      lng: 12.3519
    },
    difficultyRating: 2,
    difficultyLabel_it: "Scorrevole con darsena e vaporetti Alilaguna",
    difficultyLabel_en: "Smooth hub with water dock and Alilaguna boats",
    averageSecurityWaitMin: 14,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Terminal passeggeri disposto su tre livelli. I controlli di sicurezza si trovano al primo piano. La darsena vaporetti è raggiungibile tramite il percorso pedonale coperto Moving Walkway al primo piano.",
    navigationAdvice_en: "Passenger terminal arranged on three levels. Security screening is on the first floor. The water bus dock is reachable via the covered moving walkway on the first floor.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Scanner radiogeni convenzionali con corsie veloci. Obbligatorio separare liquidi ed elettronica nelle vaschette.",
      scannersNote_en: "Standard X-ray scanners with fast-track lanes. Liquids and large electronics must be separated into trays.",
      liquidsAllowance_it: "Massimo 100ml per singolo flacone in sacchetto trasparente richiudibile da 1 litro",
      liquidsAllowance_en: "Max 100ml per container in a single 1-litre resealable transparent plastic bag",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "I liquidi superiori a 100ml sono consentiti solo se acquistati al duty-free dopo i controlli o per alimenti per l’infanzia.",
      liquidsNote_en: "Liquids larger than 100ml are permitted only if purchased at airside duty-free or for baby food.",
      electronicsInBag: false,
      electronicsNote_it: "Computer portatili, tablet e lettori digitali vanno estratti prima dello scanner.",
      electronicsNote_en: "Laptops, tablets, and e-readers must be placed in separate security trays.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Ammesso nel bagaglio a mano con batterie LiPo isolate (max 100Wh).",
      dronePolicy_en: "Permitted in cabin baggage only with batteries disconnected (max 100Wh).",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Ammessi esclusivamente nel bagaglio a mano fino a 100Wh (vietati in stiva).",
      powerbankPolicy_en: "Allowed in cabin baggage only up to 100Wh (strictly prohibited in checked hold luggage).",
      officialSourceUrl: "https://www.veneziaairport.it/in-aeroporto/controlli-di-sicurezza.html",
      liquidsUnverified: false,
      electronicsUnverified: false,
      lastVerifiedDate: "2026-11-09"
    },
    terminals: [
      {
        id: "vce-t1",
        name: "Terminal 1",
        transferInfo_it: "Unico grande terminal passeggeri moderno su 3 piani, con area imbarchi Schengen ed Extra-Schengen.",
        transferInfo_en: "Single modern passenger terminal on 3 levels, handling both Schengen and non-Schengen departures.",
        isUnverified: false
      }
    ],
    amenities: [
      {
        id: "vce-wifi",
        category: "wifi",
        title_it: "Wi-Fi Gratuito \"Venice Connected Free Wi-Fi\"",
        title_en: "Free Wi-Fi \"Venice Connected Free Wi-Fi\"",
        terminal: "Terminal 1",
        location_it: "In tutte le aree del terminal",
        location_en: "Available terminal-wide",
        details_it: "Accesso internet ad alta velocità illimitato e gratuito per tutti i passeggeri.",
        details_en: "Unlimited high-speed wireless internet access for all passengers.",
        isUnverified: false
      },
      {
        id: "vce-power",
        category: "power_charging",
        title_it: "Prese di ricarica USB e 230V",
        title_en: "USB and 230V Charging Outlets",
        terminal: "Terminal 1",
        location_it: "Presso le sedute delle sale d’attesa gate",
        location_en: "At waiting area seats near all departure gates",
        details_it: "Postazioni per la ricarica rapida di smartphone, tablet e computer portatili.",
        details_en: "Fast charging stations for smartphones, tablets, and laptops.",
        isUnverified: false
      }
    ],
    venues: [],
    transports: [
      {
        id: "vce-alilaguna",
        type: "bus",
        name_it: "Vaporetto Alilaguna (Linee Blu, Rossa, Arancio)",
        name_en: "Alilaguna Water Bus (Blue, Red, Orange Lines)",
        duration: "45-75 min",
        frequency: "Ogni 20-30 min",
        estimatedCost: "15,00 €",
        pickupLocation_it: "Darsena aeroportuale (collegata dal Moving Walkway al 1° piano)",
        pickupLocation_en: "Airport boat dock (connected by 1st floor Moving Walkway)",
        details_it: "Navigazione diretta attraverso la laguna verso San Marco, Rialto, Murano e Fondamente Nove.",
        details_en: "Direct scenic boat transfer across the lagoon to St. Mark’s, Rialto, and Murano.",
        isUnverified: false
      },
      {
        id: "vce-bus",
        type: "bus",
        name_it: "ACTV Aerobus Linea 5 o ATVO Express per Piazzale Roma",
        name_en: "ACTV Aerobus Line 5 or ATVO Express to Piazzale Roma",
        duration: "20-25 min",
        frequency: "Ogni 15 min",
        estimatedCost: "10,00 €",
        pickupLocation_it: "Corsia autobus di fronte agli Arrivi",
        pickupLocation_en: "Bus bays directly outside Arrivals",
        details_it: "Autobus rapidi diretti per Venezia Piazzale Roma e per la stazione ferroviaria di Mestre.",
        details_en: "Direct express buses to Venice Piazzale Roma and Mestre Railway Station.",
        isUnverified: false
      }
    ],
    lastUpdated: "2026-11-09",
    airlines: [
      {
        airlineName: "Ryanair",
        iataCode: "FR",
        terminal: "Terminal Passeggeri",
        checkInZone: "Area Partenze"
      },
      {
        airlineName: "EasyJet",
        iataCode: "U2",
        terminal: "Terminal Passeggeri",
        checkInZone: "Area Partenze"
      },
      {
        airlineName: "ITA Airways",
        iataCode: "AZ",
        terminal: "Terminal Passeggeri",
        checkInZone: "Area Partenze"
      },
      {
        airlineName: "Air France",
        iataCode: "AF",
        terminal: "Terminal Passeggeri",
        checkInZone: "Area Partenze"
      }
    ]
  },

  // 🇮🇹 CATANIA (CTA) - Aeroporto di Catania-Fontanarossa Vincenzo Bellini
  CTA: {
    id: "cta",
    iata: "CTA",
    icao: "LICC",
    name_it: "Aeroporto di Catania-Fontanarossa Vincenzo Bellini",
    name_en: "Catania Fontanarossa Airport",
    city_it: "Catania",
    city_en: "Catania",
    country_it: "Italia",
    country_en: "Italy",
    countryCode: "IT",
    officialWebsite: "https://www.aeroporto.catania.it",
    coordinates: {
      lat: 37.4668,
      lng: 15.0664
    },
    difficultyRating: 2,
    difficultyLabel_it: "Alto flusso con varchi al primo piano",
    difficultyLabel_en: "High traffic hub with first-floor security lanes",
    averageSecurityWaitMin: 16,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Le partenze sono concentrate al Terminal A. I banchi check-in sono al piano terra e i varchi sicurezza al primo piano. La stazione ferroviaria è collegata dalla navetta gratuita AMTS in 3 minuti.",
    navigationAdvice_en: "Passenger departures operate from Terminal A. Check-in desks are on the ground floor with security lanes on level 1. The train station is connected by a free 3-minute AMTS shuttle.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Scanner radiogeni tradizionali. Separazione obbligatoria di liquidi ed elettronica nelle vaschette.",
      scannersNote_en: "Standard X-ray scanners. Mandatory separation of liquids and electronics into trays.",
      liquidsAllowance_it: "Massimo 100ml per flacone in sacchetto trasparente richiudibile da 1 litro",
      liquidsAllowance_en: "Max 100ml per container in a 1-litre clear resealable plastic bag",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "Liquidi oltre 100ml ammessi solo per alimenti per neonati o medicinali prescritti.",
      liquidsNote_en: "Liquids over 100ml permitted only for infant milk/food or prescribed medicines.",
      electronicsInBag: false,
      electronicsNote_it: "Laptop, tablet e dispositivi elettronici vanno mostrati separatamente ai varchi.",
      electronicsNote_en: "Laptops, tablets, and electronics must be screened in separate security trays.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Ammesso in cabina con batterie LiPo isolate (max 100Wh).",
      dronePolicy_en: "Permitted in cabin baggage with LiPo batteries isolated (max 100Wh).",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Ammessi solo nel bagaglio a mano fino a 100Wh (severamente vietati in stiva).",
      powerbankPolicy_en: "Permitted in cabin baggage only up to 100Wh (strictly forbidden in checked baggage).",
      officialSourceUrl: "https://www.aeroporto.catania.it/in-aeroporto/controlli-di-sicurezza/",
      liquidsUnverified: false,
      electronicsUnverified: false,
      lastVerifiedDate: "2026-11-09"
    },
    terminals: [
      {
        id: "cta-ta",
        name: "Terminal A",
        transferInfo_it: "Terminal principale passeggeri per tutti i voli nazionali e internazionali.",
        transferInfo_en: "Main passenger terminal handling all commercial domestic and international flights.",
        isUnverified: false
      }
    ],
    amenities: [
      {
        id: "cta-wifi",
        category: "wifi",
        title_it: "Wi-Fi Gratuito \"Catania Airport Free Wi-Fi\"",
        title_en: "Free Wi-Fi \"Catania Airport Free Wi-Fi\"",
        terminal: "Terminal A",
        location_it: "In tutte le sale d’attesa e aree imbarchi",
        location_en: "Across boarding gates and departures halls",
        details_it: "Connessione Wi-Fi gratuita ad alta velocità per navigare senza registrazione.",
        details_en: "High-speed free Wi-Fi connection accessible without registration.",
        isUnverified: false
      },
      {
        id: "cta-water",
        category: "water_refill",
        title_it: "Erogatori di acqua potabile gratuita",
        title_en: "Free Drinking Water Stations",
        terminal: "Terminal A",
        location_it: "Area imbarchi vicino ai servizi igienici",
        location_en: "Boarding gate area adjacent to main restrooms",
        details_it: "Fontanelle per riempire bottiglie e borracce termiche dopo i controlli.",
        details_en: "Drinking fountains to refill empty bottles after security screening.",
        isUnverified: false
      }
    ],
    venues: [],
    transports: [
      {
        id: "cta-alibus",
        type: "bus",
        name_it: "Alibus AMTS Catania (per Centro Storico e Stazione Centrale)",
        name_en: "Alibus AMTS Bus (to Historic Centre and Central Station)",
        duration: "20-25 min",
        frequency: "Ogni 25 min",
        estimatedCost: "4,00 €",
        pickupLocation_it: "Piazzale esterno livello Arrivi",
        pickupLocation_en: "Outer curbside at Arrivals level",
        details_it: "Collegamento rapido con Piazza Duomo, Via Etnea e la Stazione Ferroviaria Centrale.",
        details_en: "Fast express connection to Piazza Duomo, Via Etnea, and Catania Central Train Station.",
        isUnverified: false
      },
      {
        id: "cta-train",
        type: "train",
        name_it: "Treno Regionale Trenitalia (Stazione Fontanarossa)",
        name_en: "Trenitalia Regional Train (Fontanarossa Station)",
        duration: "8-10 min",
        frequency: "Ogni 15-30 min",
        estimatedCost: "2,20 €",
        pickupLocation_it: "Stazione ferroviaria collegata da navetta gratuita",
        pickupLocation_en: "Railway station reached via free 3-minute airport shuttle",
        details_it: "Treni regionali diretti per Catania Centrale, Siracusa, Taormina e Messina.",
        details_en: "Direct regional trains to Catania Central, Syracuse, Taormina, and Messina.",
        isUnverified: false
      }
    ],
    lastUpdated: "2026-11-09",
    airlines: [
      {
        airlineName: "Ryanair",
        iataCode: "FR",
        terminal: "Terminal A",
        checkInZone: "Banchi 1-20"
      },
      {
        airlineName: "ITA Airways",
        iataCode: "AZ",
        terminal: "Terminal A",
        checkInZone: "Banchi 21-30"
      },
      {
        airlineName: "EasyJet",
        iataCode: "U2",
        terminal: "Terminal A",
        checkInZone: "Banchi 31-40"
      },
      {
        airlineName: "Wizz Air",
        iataCode: "W4",
        terminal: "Terminal A",
        checkInZone: "Banchi 41-50"
      }
    ]
  },

  // 🇮🇹 PALERMO (PMO) - Aeroporto Internazionale di Palermo Falcone Borsellino
  PMO: {
    id: "pmo",
    iata: "PMO",
    icao: "LICJ",
    name_it: "Aeroporto Internazionale di Palermo Falcone Borsellino",
    name_en: "Palermo Falcone Borsellino Airport",
    city_it: "Palermo",
    city_en: "Palermo",
    country_it: "Italia",
    country_en: "Italy",
    countryCode: "IT",
    officialWebsite: "https://www.aeroportodipalermo.it",
    coordinates: {
      lat: 38.176,
      lng: 13.091
    },
    difficultyRating: 2,
    difficultyLabel_it: "Terminal ristrutturato con treno al piano interrato",
    difficultyLabel_en: "Modernized terminal with underground train station",
    averageSecurityWaitMin: 15,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Terminal recentemente rinnovato con controlli di sicurezza situati al terzo livello. La stazione ferroviaria Punta Raisi si trova al piano interrato con treni veloci per Palermo Centrale.",
    navigationAdvice_en: "Recently renovated terminal with security checkpoints situated on the 3rd floor. The Punta Raisi train station is on the basement level with trains to Palermo Central.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Scanner radiogeni convenzionali. Estrarre liquidi ed elettronica nelle apposite vaschette.",
      scannersNote_en: "Conventional screening equipment. Remove liquids and laptops into plastic bins.",
      liquidsAllowance_it: "Massimo 100ml per flacone in busta trasparente richiudibile da 1 litro",
      liquidsAllowance_en: "Max 100ml per bottle in 1L transparent resealable bag",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "I contenitori superiori a 100ml devono essere stivati nel bagaglio da stiva.",
      liquidsNote_en: "Containers larger than 100ml must be packed in checked hold luggage.",
      electronicsInBag: false,
      electronicsNote_it: "Estrarre computer portatili e tablet prima dei controlli radiogeni.",
      electronicsNote_en: "Laptops and tablet devices must be unpacked before X-ray inspection.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Consentito nel bagaglio a mano con batterie LiPo protette (max 100Wh).",
      dronePolicy_en: "Allowed in cabin baggage with battery terminals taped (max 100Wh).",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Ammessi solo in cabina fino a 100Wh (vietati nel bagaglio da stiva).",
      powerbankPolicy_en: "Allowed only in cabin baggage up to 100Wh (prohibited in checked luggage).",
      officialSourceUrl: "https://www.aeroportodipalermo.it/in-aeroporto/controlli-di-sicurezza/",
      liquidsUnverified: false,
      electronicsUnverified: false,
      lastVerifiedDate: "2026-11-09"
    },
    terminals: [
      {
        id: "pmo-t1",
        name: "Terminal Passeggeri",
        transferInfo_it: "Unico terminal passeggeri articolato su più livelli, con negozi e imbarchi al secondo e terzo piano.",
        transferInfo_en: "Single multi-level terminal with boarding gates and retail concourses on levels 2 and 3.",
        isUnverified: false
      }
    ],
    amenities: [
      {
        id: "pmo-wifi",
        category: "wifi",
        title_it: "Wi-Fi Gratuito \"Palermo Airport Wi-Fi\"",
        title_en: "Free Wi-Fi \"Palermo Airport Wi-Fi\"",
        terminal: "Terminal Passeggeri",
        location_it: "In tutte le sale d’imbarco",
        location_en: "Throughout departure lounges",
        details_it: "Rete internet Wi-Fi senza limiti di tempo disponibile per tutti i viaggiatori.",
        details_en: "Free unlimited high-speed internet available across all passenger concourses.",
        isUnverified: false
      },
      {
        id: "pmo-power",
        category: "power_charging",
        title_it: "Colonnine di ricarica smartphone e tablet",
        title_en: "Mobile Device Charging Stations",
        terminal: "Terminal Passeggeri",
        location_it: "Presso i gate d’imbarco A e B",
        location_en: "Near boarding gates A and B",
        details_it: "Prese USB ad alto amperaggio e prese standard per la ricarica dei dispositivi.",
        details_en: "USB charging ports and AC wall sockets for passenger mobile devices.",
        isUnverified: false
      }
    ],
    venues: [],
    transports: [
      {
        id: "pmo-train",
        type: "train",
        name_it: "Treno Regionale Trenitalia (Genio Express / Punta Raisi)",
        name_en: "Trenitalia Regional Train (Genio Express / Punta Raisi)",
        duration: "35-50 min",
        frequency: "Ogni 15-30 min",
        estimatedCost: "6,80 €",
        pickupLocation_it: "Stazione ferroviaria al piano interrato del terminal",
        pickupLocation_en: "Train station on the basement level of the terminal",
        details_it: "Collegamento ferroviario diretto con Palermo Notarbartolo e Palermo Centrale.",
        details_en: "Direct rail link connecting the airport with Palermo Notarbartolo and Central Station.",
        isUnverified: false
      },
      {
        id: "pmo-bus",
        type: "bus",
        name_it: "Autolinee Prestia e Comandè per Palermo Centro",
        name_en: "Prestia e Comandè Bus to Palermo City Centre",
        duration: "50 min",
        frequency: "Ogni 30 min",
        estimatedCost: "6,00 €",
        pickupLocation_it: "Uscita piano terra fronte Arrivi",
        pickupLocation_en: "Ground floor curbside outside Arrivals exit",
        details_it: "Autobus espresso con fermate intermedie al Politeama, Piazza Castelnuovo e Stazione Centrale.",
        details_en: "Express coach stopping at Piazza Castelnuovo (Politeama) and Palermo Central Railway Station.",
        isUnverified: false
      }
    ],
    lastUpdated: "2026-11-09",
    airlines: [
      {
        airlineName: "Ryanair",
        iataCode: "FR",
        terminal: "Terminal Passeggeri",
        checkInZone: "Banchi 1-16"
      },
      {
        airlineName: "ITA Airways",
        iataCode: "AZ",
        terminal: "Terminal Passeggeri",
        checkInZone: "Banchi 17-24"
      },
      {
        airlineName: "EasyJet",
        iataCode: "U2",
        terminal: "Terminal Passeggeri",
        checkInZone: "Banchi 25-32"
      },
      {
        airlineName: "Volotea",
        iataCode: "V7",
        terminal: "Terminal Passeggeri",
        checkInZone: "Banchi 33-40"
      }
    ]
  },

  // 🇮🇹 FIRENZE (FLR) - Aeroporto di Firenze Amerigo Vespucci
  FLR: {
    id: "flr",
    iata: "FLR",
    icao: "LIRQ",
    name_it: "Aeroporto di Firenze Amerigo Vespucci",
    name_en: "Florence Amerigo Vespucci Airport",
    city_it: "Firenze",
    city_en: "Florence",
    country_it: "Italia",
    country_en: "Italy",
    countryCode: "IT",
    officialWebsite: "https://www.aeroporto.firenze.it",
    coordinates: {
      lat: 43.81,
      lng: 11.2051
    },
    difficultyRating: 1,
    difficultyLabel_it: "Compatto e veloce con tramvia diretta T2",
    difficultyLabel_en: "Compact and fast with direct T2 tramway",
    averageSecurityWaitMin: 10,
    recommendedArrivalHours: {
      domestic: 1.5,
      international: 2
    },
    navigationAdvice_it: "Aeroporto cittadino molto compatto. I controlli di sicurezza al primo piano si raggiungono in meno di 2 minuti dai banchi check-in. La linea T2 Vespucci della tramvia collega l’aeroporto alla stazione di Santa Maria Novella in soli 20 minuti.",
    navigationAdvice_en: "Very compact city airport. First-floor security gates are reachable in under 2 minutes from check-in. Tramway Line T2 Vespucci links the terminal directly to Santa Maria Novella station in 20 minutes.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Scanner standard. Liquidi ed elettronica vanno estratti e posti in vaschetta.",
      scannersNote_en: "Standard X-ray scanners. Liquids and electronic devices must be removed.",
      liquidsAllowance_it: "Massimo 100ml per contenitore in sacchetto trasparente da 1 litro",
      liquidsAllowance_en: "Max 100ml per container in 1-litre clear plastic bag",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "Tutti i contenitori superiori a 100ml devono essere stivati nel bagaglio da stiva.",
      liquidsNote_en: "Containers larger than 100ml must be placed in checked hold luggage.",
      electronicsInBag: false,
      electronicsNote_it: "Dispositivi elettronici da estrarre prima del passaggio radiogeno.",
      electronicsNote_en: "Electronic devices must be removed before X-ray inspection.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Ammesso in cabina con batterie LiPo protette da cortocircuito (max 100Wh).",
      dronePolicy_en: "Permitted in cabin baggage with LiPo battery terminals taped (max 100Wh).",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Solo nel bagaglio a mano fino a 100Wh (vietate in stiva).",
      powerbankPolicy_en: "Cabin baggage only up to 100Wh (prohibited in checked luggage).",
      officialSourceUrl: "https://www.aeroporto.firenze.it/it/passeggeri/controlli-di-sicurezza.html",
      liquidsUnverified: false,
      electronicsUnverified: false,
      lastVerifiedDate: "2026-11-09"
    },
    terminals: [
      {
        id: "flr-t1",
        name: "Terminal Passeggeri",
        transferInfo_it: "Terminal unico compatto disposto su 2 livelli.",
        transferInfo_en: "Single compact passenger terminal on 2 levels.",
        isUnverified: false
      }
    ],
    amenities: [
      {
        id: "flr-wifi",
        category: "wifi",
        title_it: "Wi-Fi Gratuito \"Florence Airport Free Wi-Fi\"",
        title_en: "Free Wi-Fi \"Florence Airport Free Wi-Fi\"",
        terminal: "Terminal Passeggeri",
        location_it: "In tutto il terminal",
        location_en: "Throughout the airport building",
        details_it: "Connessione Wi-Fi gratuita e senza limiti per tutti i passeggeri.",
        details_en: "Free and unlimited Wi-Fi connection for all passengers.",
        isUnverified: false
      },
      {
        id: "flr-power",
        category: "power_charging",
        title_it: "Prese di ricarica per cellulari",
        title_en: "Mobile Charging Outlets",
        terminal: "Terminal Passeggeri",
        location_it: "Presso le sedute delle sale d’imbarco",
        location_en: "Near passenger seating at gates",
        details_it: "Prese elettriche standard e porte USB per ricarica rapida.",
        details_en: "Standard electrical sockets and USB outlets for fast charging.",
        isUnverified: false
      }
    ],
    venues: [],
    transports: [
      {
        id: "flr-tram",
        type: "train",
        name_it: "Tramvia Linea T2 Vespucci (per Stazione SMN e Centro)",
        name_en: "Tramway Line T2 Vespucci (to SMN Station and City Centre)",
        duration: "20 min",
        frequency: "Ogni 4-6 min",
        estimatedCost: "1,70 €",
        pickupLocation_it: "Fermata capolinea all’uscita del terminal",
        pickupLocation_en: "Dedicated tram terminal right outside terminal exit",
        details_it: "Mezzo più veloce ed economico per raggiungere la stazione di Santa Maria Novella e il centro storico.",
        details_en: "Fastest and cheapest way to reach Santa Maria Novella railway station and downtown Florence.",
        isUnverified: false
      },
      {
        id: "flr-taxi",
        type: "taxi",
        name_it: "Taxi Ufficiale Tariffa Fissa Firenze",
        name_en: "Official Florence Flat-Rate Taxi",
        duration: "15-20 min",
        frequency: "Disponibile h24 all’uscita",
        estimatedCost: "22,00 - 28,00 €",
        pickupLocation_it: "Corsia taxi fronte terminal Arrivi",
        pickupLocation_en: "Taxi rank directly in front of Arrivals",
        details_it: "Tariffa predeterminata per il centro di Firenze con supplemento notturno e festivo.",
        details_en: "Official flat fare to downtown Florence hotels with night and holiday supplements.",
        isUnverified: false
      }
    ],
    lastUpdated: "2026-11-09",
    airlines: [
      {
        airlineName: "Air France",
        iataCode: "AF",
        terminal: "Terminal Passeggeri",
        checkInZone: "Banchi 1-8"
      },
      {
        airlineName: "KLM",
        iataCode: "KL",
        terminal: "Terminal Passeggeri",
        checkInZone: "Banchi 1-8"
      },
      {
        airlineName: "Lufthansa",
        iataCode: "LH",
        terminal: "Terminal Passeggeri",
        checkInZone: "Banchi 9-16"
      },
      {
        airlineName: "ITA Airways",
        iataCode: "AZ",
        terminal: "Terminal Passeggeri",
        checkInZone: "Banchi 17-24"
      },
      {
        airlineName: "Vueling",
        iataCode: "VY",
        terminal: "Terminal Passeggeri",
        checkInZone: "Banchi 25-32"
      }
    ]
  },

  // 🇮🇹 TORINO (TRN) - Aeroporto di Torino-Caselle Sandro Pertini
  TRN: {
    id: "trn",
    iata: "TRN",
    icao: "LIMF",
    name_it: "Aeroporto di Torino-Caselle Sandro Pertini",
    name_en: "Turin Airport",
    city_it: "Torino",
    city_en: "Turin",
    country_it: "Italia",
    country_en: "Italy",
    countryCode: "IT",
    officialWebsite: "https://www.aeroportoditorino.it",
    coordinates: {
      lat: 45.2008,
      lng: 7.6496
    },
    difficultyRating: 1,
    difficultyLabel_it: "Fluido con nuovo collegamento ferroviario diretto",
    difficultyLabel_en: "Smooth with new direct train connection",
    averageSecurityWaitMin: 12,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Terminal passeggeri disposto su tre piani con controlli di sicurezza veloci al piano partenze. La nuova stazione ferroviaria integrata collega direttamente l’aeroporto alle stazioni di Torino Porta Susa e Torino Lingotto in circa 30 minuti.",
    navigationAdvice_en: "Passenger terminal on 3 levels with fast security queues on the departures floor. The direct railway link connects the airport terminal to Torino Porta Susa and Lingotto in approximately 30 minutes.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Varchi radiogeni convenzionali. Estrarre liquidi e dispositivi elettronici.",
      scannersNote_en: "Conventional X-ray lanes. Liquids and electronics must be separated.",
      liquidsAllowance_it: "Massimo 100ml per flacone in sacchetto trasparente richiudibile da 1 litro",
      liquidsAllowance_en: "Max 100ml per container in 1-litre clear resealable bag",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "Tutti i contenitori superiori a 100ml devono essere stivati nel bagaglio da stiva.",
      liquidsNote_en: "Containers larger than 100ml must be packed in checked luggage.",
      electronicsInBag: false,
      electronicsNote_it: "Computer e tablet vanno estratti e mostrati separatamente.",
      electronicsNote_en: "Laptops and tablets must be placed separately in trays.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Ammesso nel bagaglio a mano con batterie protette (max 100Wh).",
      dronePolicy_en: "Cabin baggage only with protected batteries (max 100Wh).",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Ammessi solo in cabina fino a 100Wh (vietati nel bagaglio da stiva).",
      powerbankPolicy_en: "Allowed in cabin baggage only up to 100Wh (prohibited in checked luggage).",
      officialSourceUrl: "https://www.aeroportoditorino.it/it/passeggeri/in-aeroporto/controlli-di-sicurezza",
      liquidsUnverified: false,
      electronicsUnverified: false,
      lastVerifiedDate: "2026-11-09"
    },
    terminals: [
      {
        id: "trn-t1",
        name: "Terminal Passeggeri",
        transferInfo_it: "Unico terminal moderno per tutte le partenze.",
        transferInfo_en: "Single passenger terminal for all flight departures.",
        isUnverified: false
      }
    ],
    amenities: [
      {
        id: "trn-wifi",
        category: "wifi",
        title_it: "Wi-Fi Gratuito Illimitato",
        title_en: "Free Unlimited Wi-Fi",
        terminal: "Terminal Passeggeri",
        location_it: "In tutto il terminal",
        location_en: "Terminal-wide",
        details_it: "Connessione a banda larga gratuita e senza registrazione.",
        details_en: "Fast free broadband internet without registration.",
        isUnverified: false
      },
      {
        id: "trn-water",
        category: "water_refill",
        title_it: "Erogatori di acqua potabile gratuita",
        title_en: "Free Water Refill Fountains",
        terminal: "Terminal Passeggeri",
        location_it: "Area partenze dopo i controlli",
        location_en: "Airside past security gates",
        details_it: "Fontanelle per riempire bottiglie e borracce prima di volare.",
        details_en: "Refill fountains for reusable bottles before flights.",
        isUnverified: false
      }
    ],
    venues: [],
    transports: [
      {
        id: "trn-train",
        type: "train",
        name_it: "Treno SFMA Diretto per Torino Porta Susa",
        name_en: "SFMA Direct Train to Torino Porta Susa",
        duration: "31 min",
        frequency: "Ogni 30 min",
        estimatedCost: "3,60 €",
        pickupLocation_it: "Stazione ferroviaria integrata livello Arrivi",
        pickupLocation_en: "Integrated train station directly at Arrivals",
        details_it: "Treno veloce che collega l’aeroporto a Porta Susa, Rebaudengo e Lingotto.",
        details_en: "Fast rail service to Porta Susa, Rebaudengo, and Lingotto stations.",
        isUnverified: false
      },
      {
        id: "trn-bus",
        type: "bus",
        name_it: "Bus Navetta Arriva per Porta Nuova",
        name_en: "Arriva Express Coach to Porta Nuova",
        duration: "45 min",
        frequency: "Ogni 15-30 min",
        estimatedCost: "7,50 €",
        pickupLocation_it: "Corsia bus di fronte agli Arrivi",
        pickupLocation_en: "Bus rank outside Arrivals level",
        details_it: "Autobus diretto tra l’aeroporto e la stazione centrale di Porta Nuova.",
        details_en: "Express bus connecting airport to central Porta Nuova station.",
        isUnverified: false
      }
    ],
    lastUpdated: "2026-11-09",
    airlines: [
      {
        airlineName: "Ryanair",
        iataCode: "FR",
        terminal: "Terminal Passeggeri",
        checkInZone: "Banchi 1-14"
      },
      {
        airlineName: "Wizz Air",
        iataCode: "W4",
        terminal: "Terminal Passeggeri",
        checkInZone: "Banchi 15-22"
      },
      {
        airlineName: "ITA Airways",
        iataCode: "AZ",
        terminal: "Terminal Passeggeri",
        checkInZone: "Banchi 23-30"
      }
    ]
  },

  // 🇮🇹 VERONA (VRN) - Aeroporto di Verona-Villafranca Valerio Catullo
  VRN: {
    id: "vrn",
    iata: "VRN",
    icao: "LIPX",
    name_it: "Aeroporto di Verona-Villafranca Valerio Catullo",
    name_en: "Verona Villafranca Valerio Catullo Airport",
    city_it: "Verona",
    city_en: "Verona",
    country_it: "Italia",
    country_en: "Italy",
    countryCode: "IT",
    officialWebsite: "https://www.aeroportoverona.it",
    coordinates: {
      lat: 45.3957,
      lng: 10.8885
    },
    difficultyRating: 1,
    difficultyLabel_it: "Nuovo Progetto Polo con navetta rapida stazione",
    difficultyLabel_en: "Upgraded terminal with fast railway shuttle bus",
    averageSecurityWaitMin: 12,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Terminal passeggeri recentemente ampliato con l’area Progetto Polo. I controlli di sicurezza si trovano al primo piano. La navetta Airlink collega l’aeroporto alla stazione di Verona Porta Nuova ogni 20 minuti.",
    navigationAdvice_en: "Expanded passenger terminal featuring new departures concourse. Security checkpoints are on level 1. The Airlink shuttle connects to Verona Porta Nuova station every 20 minutes.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Varchi radiogeni convenzionali con scanner per bagagli a mano. Separare liquidi ed elettronica.",
      scannersNote_en: "Conventional screening checkpoints. Separate liquids and electronic devices.",
      liquidsAllowance_it: "Massimo 100ml per flacone in sacchetto trasparente richiudibile da 1 litro",
      liquidsAllowance_en: "Max 100ml per container in 1-litre clear resealable bag",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "I contenitori superiori a 100ml non sono consentiti nel bagaglio a mano.",
      liquidsNote_en: "Containers larger than 100ml are not allowed in carry-on baggage.",
      electronicsInBag: false,
      electronicsNote_it: "Dispositivi elettronici da estrarre prima del passaggio radiogeno.",
      electronicsNote_en: "Electronic devices must be removed for separate inspection.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Ammesso in cabina con batterie LiPo isolate (max 100Wh).",
      dronePolicy_en: "Cabin baggage only with battery terminals isolated (max 100Wh).",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Consentite esclusivamente nel bagaglio a mano fino a 100Wh (vietate in stiva).",
      powerbankPolicy_en: "Permitted in cabin baggage only up to 100Wh (forbidden in hold luggage).",
      officialSourceUrl: "https://www.aeroportoverona.it/in-aeroporto/controlli-di-sicurezza.html",
      liquidsUnverified: false,
      electronicsUnverified: false,
      lastVerifiedDate: "2026-11-09"
    },
    terminals: [
      {
        id: "vrn-t1",
        name: "Terminal Partenze",
        transferInfo_it: "Area partenze ampliata con nuovi varchi di sicurezza e gate d’imbarco.",
        transferInfo_en: "Expanded departures terminal with new security lanes and boarding gates.",
        isUnverified: false
      }
    ],
    amenities: [
      {
        id: "vrn-wifi",
        category: "wifi",
        title_it: "Wi-Fi Gratuito Catullo Free Wi-Fi",
        title_en: "Free Wi-Fi Catullo Free Wi-Fi",
        terminal: "Terminal Partenze",
        location_it: "In tutte le sale passeggeri",
        location_en: "Across all terminal concourses",
        details_it: "Connessione internet gratuita disponibile senza registrazione.",
        details_en: "Free wireless internet available with no login required.",
        isUnverified: false
      },
      {
        id: "vrn-power",
        category: "power_charging",
        title_it: "Colonnine di ricarica per smartphone",
        title_en: "Phone Charging Stations",
        terminal: "Terminal Partenze",
        location_it: "Presso le poltrone dell’area imbarchi",
        location_en: "At waiting area gate seating",
        details_it: "Prese USB per la ricarica dei dispositivi prima del volo.",
        details_en: "USB charging stations for passenger electronics before flights.",
        isUnverified: false
      }
    ],
    venues: [],
    transports: [
      {
        id: "vrn-airlink",
        type: "bus",
        name_it: "Navetta Airlink ATV per Stazione Verona Porta Nuova",
        name_en: "ATV Airlink Shuttle to Verona Porta Nuova",
        duration: "15 min",
        frequency: "Ogni 20 min",
        estimatedCost: "7,00 €",
        pickupLocation_it: "Fronte uscita Arrivi",
        pickupLocation_en: "Directly outside Arrivals exit",
        details_it: "Collegamento rapido con la stazione ferroviaria principale di Verona.",
        details_en: "Quick direct connection to Verona main railway station.",
        isUnverified: false
      },
      {
        id: "vrn-taxi",
        type: "taxi",
        name_it: "Taxi Ufficiale Radiotaxi Verona",
        name_en: "Official Verona Radiotaxi",
        duration: "15-20 min",
        frequency: "Disponibile h24 all’uscita",
        estimatedCost: "20,00 - 25,00 €",
        pickupLocation_it: "Corsia taxi fronte terminal",
        pickupLocation_en: "Taxi rank in front of terminal",
        details_it: "Tariffa a tassametro per il centro storico e per la Fiera di Verona.",
        details_en: "Metered fares to downtown Verona and Verona Exhibition Centre.",
        isUnverified: false
      }
    ],
    lastUpdated: "2026-11-09",
    airlines: [
      {
        airlineName: "Ryanair",
        iataCode: "FR",
        terminal: "Terminal Partenze",
        checkInZone: "Banchi 1-12"
      },
      {
        airlineName: "Volotea",
        iataCode: "V7",
        terminal: "Terminal Partenze",
        checkInZone: "Banchi 13-20"
      },
      {
        airlineName: "Air Dolomiti",
        iataCode: "EN",
        terminal: "Terminal Partenze",
        checkInZone: "Banchi 21-28"
      },
      {
        airlineName: "Neos",
        iataCode: "NO",
        terminal: "Terminal Partenze",
        checkInZone: "Banchi 29-36"
      }
    ]
  },

  // 🇮🇹 CAGLIARI (CAG) - Aeroporto di Cagliari-Elmas Mario Mameli
  CAG: {
    id: "cag",
    iata: "CAG",
    icao: "LIEE",
    name_it: "Aeroporto di Cagliari-Elmas Mario Mameli",
    name_en: "Cagliari Elmas Mario Mameli Airport",
    city_it: "Cagliari",
    city_en: "Cagliari",
    country_it: "Italia",
    country_en: "Italy",
    countryCode: "IT",
    officialWebsite: "https://www.sogaer.it",
    coordinates: {
      lat: 39.2515,
      lng: 9.0543
    },
    difficultyRating: 1,
    difficultyLabel_it: "Stazione ferroviaria integrata in 5 minuti",
    difficultyLabel_en: "Integrated train station reachable in 5 minutes",
    averageSecurityWaitMin: 12,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Terminal passeggeri moderno su 3 livelli. I controlli di sicurezza si trovano al primo piano. La stazione ferroviaria Elmas Aeroporto dista solo 250 metri dal terminal, collegata da un percorso pedonale coperto con tapis roulant.",
    navigationAdvice_en: "Modern terminal on 3 floors. Security gates are on the 1st floor. The Elmas Aeroporto train station is just 250m away via a covered walkway with travelators.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Scanner radiogeni tradizionali con corsie veloci. Separare liquidi ed elettronica nelle vaschette.",
      scannersNote_en: "Standard X-ray scanners with fast-track lanes. Separate liquids and electronics into trays.",
      liquidsAllowance_it: "Massimo 100ml per flacone in sacchetto trasparente richiudibile da 1 litro",
      liquidsAllowance_en: "Max 100ml per bottle in 1-litre clear resealable plastic bag",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "Tutti i liquidi superiori a 100ml devono essere riposti nel bagaglio da stiva.",
      liquidsNote_en: "Containers over 100ml must be packed into checked hold luggage.",
      electronicsInBag: false,
      electronicsNote_it: "Estrarre laptop e tablet prima dei controlli radiogeni.",
      electronicsNote_en: "Extract laptops and tablets before X-ray screening.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Ammesso in cabina con batterie LiPo isolate (max 100Wh).",
      dronePolicy_en: "Permitted in cabin with LiPo batteries isolated (max 100Wh).",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Ammessi solo nel bagaglio a mano fino a 100Wh (vietati in stiva).",
      powerbankPolicy_en: "Cabin baggage only up to 100Wh (strictly prohibited in checked luggage).",
      officialSourceUrl: "https://www.sogaer.it/it/controlli-di-sicurezza",
      liquidsUnverified: false,
      electronicsUnverified: false,
      lastVerifiedDate: "2026-11-09"
    },
    terminals: [
      {
        id: "cag-t1",
        name: "Terminal Passeggeri",
        transferInfo_it: "Unico grande terminal con imbarchi al secondo piano.",
        transferInfo_en: "Single passenger terminal with boarding concourse on level 2.",
        isUnverified: false
      }
    ],
    amenities: [
      {
        id: "cag-wifi",
        category: "wifi",
        title_it: "Wi-Fi Gratuito \"Cagliari Airport\"",
        title_en: "Free Wi-Fi \"Cagliari Airport\"",
        terminal: "Terminal Passeggeri",
        location_it: "In tutte le aree del terminal",
        location_en: "Available throughout the terminal",
        details_it: "Connessione Wi-Fi gratuita ad alta velocità per tutti i viaggiatori.",
        details_en: "High-speed wireless internet free for all travelers.",
        isUnverified: false
      },
      {
        id: "cag-water",
        category: "water_refill",
        title_it: "Erogatori acqua potabile gratuita",
        title_en: "Drinking Water Refill Stations",
        terminal: "Terminal Passeggeri",
        location_it: "Area imbarchi vicino ai servizi igienici",
        location_en: "Gate boarding area near restrooms",
        details_it: "Fontanelle per riempire borracce termiche dopo i controlli.",
        details_en: "Free water stations to refill empty reusable bottles.",
        isUnverified: false
      }
    ],
    venues: [],
    transports: [
      {
        id: "cag-train",
        type: "train",
        name_it: "Treno Regionale Trenitalia (Stazione Elmas Aeroporto)",
        name_en: "Trenitalia Regional Train (Elmas Aeroporto Station)",
        duration: "6-8 min",
        frequency: "Ogni 20 min",
        estimatedCost: "1,30 €",
        pickupLocation_it: "Stazione a 5 minuti a piedi tramite percorso coperto",
        pickupLocation_en: "Station 5 min walk via covered travelator path",
        details_it: "Collegamento diretto con Cagliari Piazza Matteotti (stazione centrale e porto).",
        details_en: "Direct rail link to Cagliari Piazza Matteotti (central station and port).",
        isUnverified: false
      },
      {
        id: "cag-taxi",
        type: "taxi",
        name_it: "Taxi Ufficiale Radiotaxi Cagliari",
        name_en: "Official Cagliari Radiotaxi",
        duration: "10-15 min",
        frequency: "Disponibile h24 all’uscita",
        estimatedCost: "15,00 - 20,00 €",
        pickupLocation_it: "Corsia taxi fronte terminal Arrivi",
        pickupLocation_en: "Taxi stand directly outside Arrivals",
        details_it: "Tariffa a tassametro per il centro storico di Cagliari e la spiaggia del Poetto.",
        details_en: "Metered fares to downtown Cagliari and Poetto beach.",
        isUnverified: false
      }
    ],
    lastUpdated: "2026-11-09",
    airlines: [
      {
        airlineName: "Ryanair",
        iataCode: "FR",
        terminal: "Terminal Passeggeri",
        checkInZone: "Banchi 1-18"
      },
      {
        airlineName: "EasyJet",
        iataCode: "U2",
        terminal: "Terminal Passeggeri",
        checkInZone: "Banchi 19-28"
      },
      {
        airlineName: "ITA Airways",
        iataCode: "AZ",
        terminal: "Terminal Passeggeri",
        checkInZone: "Banchi 29-38"
      },
      {
        airlineName: "Volotea",
        iataCode: "V7",
        terminal: "Terminal Passeggeri",
        checkInZone: "Banchi 39-46"
      }
    ]
  },

  // 🇪🇸 LAS PALMAS DE GRAN CANARIA (LPA) - Aeroporto di Gran Canaria (Las Palmas)
  LPA: {
    id: "lpa",
    iata: "LPA",
    icao: "GCLP",
    name_it: "Aeroporto di Gran Canaria (Las Palmas)",
    name_en: "Gran Canaria Airport",
    city_it: "Las Palmas de Gran Canaria",
    city_en: "Las Palmas",
    country_it: "Spagna",
    country_en: "Spain",
    countryCode: "ES",
    officialWebsite: "https://www.aena.es",
    coordinates: {
      lat: 27.9319,
      lng: -15.3866
    },
    difficultyRating: 2,
    difficultyLabel_it: "Hub delle Canarie con bus Global frequenti",
    difficultyLabel_en: "Canary Islands main hub with frequent Global buses",
    averageSecurityWaitMin: 14,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Grande terminal passeggeri suddiviso in tre zone: partenze interinsulari, partenze nazionali spagnole e partenze internazionali. Gli autobus della linea Global collegano l’aeroporto sia con Las Palmas che con le spiagge del sud (Maspalomas).",
    navigationAdvice_en: "Large terminal divided into three sectors: inter-island flights, mainland Spain, and international departures. Global buses connect directly to Las Palmas and southern beaches (Maspalomas).",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Scanner radiogeni Aena tradizionali. Liquidi ed elettronica vanno estratti e posti nelle vaschette.",
      scannersNote_en: "Standard Aena X-ray checkpoints. Liquids and electronics must be separated into trays.",
      liquidsAllowance_it: "Massimo 100ml per flacone in sacchetto trasparente richiudibile da 1 litro",
      liquidsAllowance_en: "Max 100ml per container in a 1-litre resealable transparent bag",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "I contenitori superiori a 100ml non sono consentiti nel bagaglio a mano.",
      liquidsNote_en: "Liquids in containers over 100ml are not allowed in cabin luggage.",
      electronicsInBag: false,
      electronicsNote_it: "Computer portatili e tablet da estrarre prima del passaggio radiogeno.",
      electronicsNote_en: "Laptops and tablet devices must be unpacked before X-ray inspection.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Ammesso in cabina con batterie LiPo protette da cortocircuito (max 100Wh).",
      dronePolicy_en: "Permitted in cabin baggage with battery terminals taped (max 100Wh).",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Ammessi solo nel bagaglio a mano fino a 100Wh (vietate in stiva per norme AESA).",
      powerbankPolicy_en: "Cabin baggage only up to 100Wh (forbidden in checked hold baggage under AESA rules).",
      officialSourceUrl: "https://www.aena.es",
      liquidsUnverified: false,
      electronicsUnverified: false,
      lastVerifiedDate: "2026-11-09"
    },
    terminals: [
      {
        id: "lpa-t1",
        name: "Terminal Passeggeri",
        transferInfo_it: "Unico grande terminal con settori A (UE), B (Nazionali) e C (Isole Canarie).",
        transferInfo_en: "Single large terminal with zones A (EU), B (Domestic Spain), and C (Canary Islands).",
        isUnverified: false
      }
    ],
    amenities: [
      {
        id: "lpa-wifi",
        category: "wifi",
        title_it: "Wi-Fi Gratuito \"Airport Free Wifi Aena\"",
        title_en: "Free Wi-Fi \"Airport Free Wifi Aena\"",
        terminal: "Terminal Passeggeri",
        location_it: "In tutte le aree del terminal",
        location_en: "Throughout the airport building",
        details_it: "Connessione ad alta velocità gratuita offerta da Aena.",
        details_en: "High-speed free Wi-Fi provided across the terminal by Aena.",
        isUnverified: false
      },
      {
        id: "lpa-water",
        category: "water_refill",
        title_it: "Fontanelle acqua potabile gratuita",
        title_en: "Free Drinking Water Refill Points",
        terminal: "Terminal Passeggeri",
        location_it: "Nelle aree imbarchi vicino ai bagni",
        location_en: "In boarding areas adjacent to restrooms",
        details_it: "Erogatori per riempire borracce vuote prima del volo.",
        details_en: "Refill stations for reusable water bottles past security.",
        isUnverified: false
      }
    ],
    venues: [],
    transports: [
      {
        id: "lpa-bus-lp",
        type: "bus",
        name_it: "Bus Global Linea 60 per Las Palmas de Gran Canaria",
        name_en: "Global Bus Line 60 to Las Palmas de Gran Canaria",
        duration: "25-30 min",
        frequency: "Ogni 30 min",
        estimatedCost: "2,95 €",
        pickupLocation_it: "Fermata bus al piano partenze/arrivi",
        pickupLocation_en: "Bus platform outside Departures/Arrivals",
        details_it: "Autobus diretto veloce per San Telmo e Santa Catalina a Las Palmas.",
        details_en: "Fast direct bus to San Telmo and Santa Catalina in Las Palmas.",
        isUnverified: false
      },
      {
        id: "lpa-bus-masp",
        type: "bus",
        name_it: "Bus Global Linea 66 / 90 per Maspalomas e Playa del Inglés",
        name_en: "Global Bus Line 66 / 90 to Maspalomas & Playa del Inglés",
        duration: "35 min",
        frequency: "Ogni 30-60 min",
        estimatedCost: "3,50 - 4,00 €",
        pickupLocation_it: "Fermata bus livello Arrivi",
        pickupLocation_en: "Bus rank at Arrivals level",
        details_it: "Collegamento diretto con le principali località turistiche del sud.",
        details_en: "Direct coach to major southern beach resorts in Maspalomas.",
        isUnverified: false
      }
    ],
    lastUpdated: "2026-11-09",
    airlines: [
      {
        airlineName: "Binter Canarias",
        iataCode: "NT",
        terminal: "Terminal Passeggeri (Zona Interislas)",
        checkInZone: "Banchi 1-20"
      },
      {
        airlineName: "Iberia Express",
        iataCode: "I2",
        terminal: "Terminal Passeggeri (Zona Nacional)",
        checkInZone: "Banchi 21-35"
      },
      {
        airlineName: "Ryanair",
        iataCode: "FR",
        terminal: "Terminal Passeggeri (Zona Internacional)",
        checkInZone: "Banchi 36-50"
      }
    ]
  },

  // 🇹🇷 ISTANBUL (IST) - Aeroporto di Istanbul
  IST: {
    id: "ist",
    iata: "IST",
    icao: "LTFM",
    name_it: "Aeroporto di Istanbul",
    name_en: "Istanbul Airport",
    city_it: "Istanbul",
    city_en: "Istanbul",
    country_it: "Turchia",
    country_en: "Turkey",
    countryCode: "TR",
    officialWebsite: "https://www.istairport.com",
    coordinates: {
      lat: 41.2619,
      lng: 28.7419
    },
    difficultyRating: 3,
    difficultyLabel_it: "Mega-hub monumentale con lunghe distanze ai gate",
    difficultyLabel_en: "Monumental mega-hub with long walking distances",
    averageSecurityWaitMin: 18,
    recommendedArrivalHours: {
      domestic: 2,
      international: 3
    },
    navigationAdvice_it: "Uno dei terminal aeroportuali più grandi al mondo sotto un unico tetto. Doppio controllo di sicurezza: primo varco all’ingresso dell’aerostazione e secondo varco prima della sala imbarchi. I gate d’imbarco possono richiedere fino a 20-25 minuti a piedi: seguire i cartelli con i tempi di cammino stimati.",
    navigationAdvice_en: "One of the world’s largest single-roof terminals. Two security screenings: initial checkpoint at building entrance and second screening before boarding gates. Walking times to distant gates can take up to 20-25 minutes: check overhead walking time monitors.",
    securityPolicy: {
      has3DScanners: true,
      scannersNote_it: "Nei varchi principali sono operativi moderni scanner tomografici 3D EDS-CB C3: laptop e liquidi possono rimanere all’interno del bagaglio a mano nelle corsie abilitate.",
      scannersNote_en: "Advanced EDS-CB C3 3D scanners are operational on primary security lanes: laptops and liquids can remain inside bags on equipped lanes.",
      liquidsAllowance_it: "Massimo 100ml per flacone in sacchetto trasparente salva-corsie 3D dove consentito",
      liquidsAllowance_en: "Max 100ml containers in clear bag or inside luggage on designated 3D scanner lanes",
      liquidsMustBeRemoved: false,
      liquidsNote_it: "Nelle corsie dotate di scanner 3D C3 non è richiesta l’estrazione dei liquidi conformi.",
      liquidsNote_en: "On lanes with 3D C3 scanners, compliant liquids can stay inside carry-on luggage.",
      electronicsInBag: true,
      electronicsNote_it: "Laptop e tablet possono rimanere nel bagaglio a mano sulle corsie tomografiche 3D.",
      electronicsNote_en: "Laptops and tablets can remain inside bags on 3D tomographic scanner lanes.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Ammesso in cabina con batterie LiPo staccate e isolate (max 100Wh).",
      dronePolicy_en: "Permitted in cabin luggage only with LiPo battery terminals taped (max 100Wh).",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Ammessi esclusivamente nel bagaglio a mano fino a 100Wh (severamente vietati in stiva).",
      powerbankPolicy_en: "Allowed only in cabin baggage up to 100Wh (strictly prohibited in checked baggage).",
      officialSourceUrl: "https://www.istairport.com",
      liquidsUnverified: false,
      electronicsUnverified: false,
      lastVerifiedDate: "2026-11-09"
    },
    terminals: [
      {
        id: "ist-t1",
        name: "Main Passenger Terminal",
        transferInfo_it: "Mega-terminal su due livelli con moli A, B, C, D, E, F e G.",
        transferInfo_en: "Single mega-terminal with piers A, B, C, D, E, F, and G.",
        isUnverified: false
      }
    ],
    amenities: [
      {
        id: "ist-wifi",
        category: "wifi",
        title_it: "Wi-Fi Gratuito Istanbul Airport",
        title_en: "Free Wi-Fi Istanbul Airport",
        terminal: "Main Passenger Terminal",
        location_it: "In tutte le aree del terminal tramite chioschi di autenticazione",
        location_en: "Available terminal-wide via passport authentication kiosks",
        details_it: "Un’ora di connessione internet gratuita scansionando il passaporto ai chioschi.",
        details_en: "One hour of free high-speed internet by scanning your passport at kiosks.",
        isUnverified: false
      },
      {
        id: "ist-water",
        category: "water_refill",
        title_it: "Fontanelle di acqua potabile gratuita",
        title_en: "Free Drinking Water Dispensers",
        terminal: "Main Passenger Terminal",
        location_it: "Vicino a tutti i blocchi di servizi igienici airside",
        location_en: "Next to all airside restroom facilities",
        details_it: "Erogatori di acqua filtrata gratuita con opzione calda e fredda.",
        details_en: "Filtered drinking water refill stations with cold/hot water.",
        isUnverified: false
      }
    ],
    venues: [],
    transports: [
      {
        id: "ist-metro",
        type: "train",
        name_it: "Metropolitana Linea M11 Gayrettepe - Istanbul Airport",
        name_en: "Metro Line M11 Gayrettepe - Istanbul Airport",
        duration: "25-30 min",
        frequency: "Ogni 10-15 min",
        estimatedCost: "25,00 TL (circa 0,75 €)",
        pickupLocation_it: "Stazione della metropolitana fronte terminal",
        pickupLocation_en: "Metro station across terminal entrance",
        details_it: "Metropolitana rapida automatizzata che collega lo scalo al centro di Istanbul (Gayrettepe).",
        details_en: "Automated rapid metro connecting the airport directly to central Gayrettepe.",
        isUnverified: false
      },
      {
        id: "ist-havaist",
        type: "bus",
        name_it: "Bus Navetta Espresso HAVAIST (per Taksim e Kadikoy)",
        name_en: "HAVAIST Express Airport Coach (to Taksim & Kadikoy)",
        duration: "50-80 min",
        frequency: "Ogni 20-30 min",
        estimatedCost: "150 - 200 TL (circa 4,50 - 6,00 €)",
        pickupLocation_it: "Piano -2 Hub Autobus",
        pickupLocation_en: "Level -2 dedicated bus terminal hub",
        details_it: "Autobus turistici confortevoli per Piazza Taksim, Beşiktaş e la sponda asiatica.",
        details_en: "Luxury airport coaches with luggage holds serving Taksim Square and Kadikoy.",
        isUnverified: false
      }
    ],
    lastUpdated: "2026-11-09",
    airlines: [
      {
        airlineName: "Turkish Airlines",
        iataCode: "TK",
        terminal: "Main Passenger Terminal",
        checkInZone: "Isole A, B, C, D, E"
      },
      {
        airlineName: "Lufthansa",
        iataCode: "LH",
        terminal: "Main Passenger Terminal",
        checkInZone: "Isola F"
      },
      {
        airlineName: "Emirates",
        iataCode: "EK",
        terminal: "Main Passenger Terminal",
        checkInZone: "Isola G"
      }
    ]
  },

  // 🇪🇸 TENERIFE (TFS) - Aeroporto di Tenerife Sud Reina Sofía
  TFS: {
    id: "tfs",
    iata: "TFS",
    icao: "GCTS",
    name_it: "Aeroporto di Tenerife Sud Reina Sofía",
    name_en: "Tenerife South Airport",
    city_it: "Tenerife",
    city_en: "Tenerife",
    country_it: "Spagna",
    country_en: "Spain",
    countryCode: "ES",
    officialWebsite: "https://www.aena.es",
    coordinates: {
      lat: 28.0445,
      lng: -16.5725
    },
    difficultyRating: 2,
    difficultyLabel_it: "Alto afflusso turistico con bus diretti per le spiagge",
    difficultyLabel_en: "High leisure traffic hub with direct beach buses",
    averageSecurityWaitMin: 15,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Principale scalo internazionale di Tenerife per i voli charter e di linea verso l’Europa. I controlli di sicurezza si trovano al primo piano dell’aerostazione passeggeri. Gli autobus pubblici Titsa collegano l’aeroporto a Los Cristianos, Costa Adeje e Santa Cruz.",
    navigationAdvice_en: "Primary international airport of Tenerife handling European flights. Security screening is on the first floor. Public Titsa buses link the terminal directly with Los Cristianos, Costa Adeje, and Santa Cruz.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Scanner radiogeni convenzionali Aena. Liquidi ed elettronica vanno estratti e posti nelle vaschette.",
      scannersNote_en: "Standard Aena X-ray checkpoints. Liquids and electronics must be separated into security trays.",
      liquidsAllowance_it: "Massimo 100ml per flacone in sacchetto trasparente richiudibile da 1 litro",
      liquidsAllowance_en: "Max 100ml per bottle in 1L transparent resealable bag",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "I contenitori superiori a 100ml non sono consentiti nel bagaglio a mano.",
      liquidsNote_en: "Containers larger than 100ml must be packed in hold luggage.",
      electronicsInBag: false,
      electronicsNote_it: "Computer portatili e tablet vanno mostrati separatamente ai varchi.",
      electronicsNote_en: "Laptops and tablet devices must be removed for screening.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Ammesso in cabina con batterie LiPo protette (max 100Wh).",
      dronePolicy_en: "Cabin baggage only with protected LiPo batteries (max 100Wh).",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Ammesse solo nel bagaglio a mano fino a 100Wh (vietate in stiva).",
      powerbankPolicy_en: "Permitted in cabin baggage only up to 100Wh (strictly prohibited in checked hold baggage).",
      officialSourceUrl: "https://www.aena.es",
      liquidsUnverified: false,
      electronicsUnverified: false,
      lastVerifiedDate: "2026-11-09"
    },
    terminals: [
      {
        id: "tfs-t1",
        name: "Terminal Passeggeri",
        transferInfo_it: "Unico grande terminal su tre livelli per partenze nazionali e internazionali.",
        transferInfo_en: "Single large terminal on 3 levels for domestic and international flights.",
        isUnverified: false
      }
    ],
    amenities: [
      {
        id: "tfs-wifi",
        category: "wifi",
        title_it: "Wi-Fi Gratuito Aena Free",
        title_en: "Free Wi-Fi Aena Free",
        terminal: "Terminal Passeggeri",
        location_it: "In tutto il terminal",
        location_en: "Throughout the airport building",
        details_it: "Connessione internet Wi-Fi gratuita e illimitata.",
        details_en: "Unlimited free high-speed Wi-Fi provided by Aena.",
        isUnverified: false
      },
      {
        id: "tfs-water",
        category: "water_refill",
        title_it: "Fontanelle acqua potabile gratuita",
        title_en: "Free Drinking Water Refill Stations",
        terminal: "Terminal Passeggeri",
        location_it: "Nelle aree imbarchi vicino ai servizi igienici",
        location_en: "Airside boarding concourses near restrooms",
        details_it: "Erogatori per riempire borracce vuote prima dell’imbarco.",
        details_en: "Free refill fountains for reusable water bottles.",
        isUnverified: false
      }
    ],
    venues: [],
    transports: [
      {
        id: "tfs-bus-south",
        type: "bus",
        name_it: "Bus Titsa Linea 40 per Los Cristianos e Costa Adeje",
        name_en: "Titsa Bus Line 40 to Los Cristianos & Costa Adeje",
        duration: "20-25 min",
        frequency: "Ogni 30 min",
        estimatedCost: "3,20 - 3,70 €",
        pickupLocation_it: "Corsia bus fronte Arrivi",
        pickupLocation_en: "Bus bays outside Arrivals",
        details_it: "Autobus diretto veloce per le principali spiagge e hotel del sud.",
        details_en: "Fast direct public bus to southern resort areas.",
        isUnverified: false
      },
      {
        id: "tfs-bus-north",
        type: "bus",
        name_it: "Bus Titsa Linea 111 / 711 per Santa Cruz de Tenerife",
        name_en: "Titsa Bus Line 111 / 711 to Santa Cruz de Tenerife",
        duration: "50-60 min",
        frequency: "Ogni 30 min",
        estimatedCost: "9,35 €",
        pickupLocation_it: "Fermata bus terminal Arrivi",
        pickupLocation_en: "Bus platform outside Arrivals",
        details_it: "Collegamento autostradale diretto per la capitale Santa Cruz.",
        details_en: "Direct motorway express coach to capital city Santa Cruz.",
        isUnverified: false
      }
    ],
    lastUpdated: "2026-11-09",
    airlines: [
      {
        airlineName: "Ryanair",
        iataCode: "FR",
        terminal: "Terminal Principale",
        checkInZone: "Banchi 1-24"
      },
      {
        airlineName: "EasyJet",
        iataCode: "U2",
        terminal: "Terminal Principale",
        checkInZone: "Banchi 25-40"
      },
      {
        airlineName: "Jet2",
        iataCode: "LS",
        terminal: "Terminal Principale",
        checkInZone: "Banchi 41-60"
      },
      {
        airlineName: "TUI fly",
        iataCode: "TB",
        terminal: "Terminal Principale",
        checkInZone: "Banchi 61-75"
      }
    ]
  },

  // 🇧🇪 BRUXELLES (BRU) - Aeroporto di Bruxelles Zaventem
  BRU: {
    id: "bru",
    iata: "BRU",
    icao: "EBBR",
    name_it: "Aeroporto di Bruxelles Zaventem",
    name_en: "Brussels Airport Zaventem",
    city_it: "Bruxelles",
    city_en: "Brussels",
    country_it: "Belgio",
    country_en: "Belgium",
    countryCode: "BE",
    officialWebsite: "https://www.brusselsairport.be",
    coordinates: {
      lat: 50.9014,
      lng: 4.4844
    },
    difficultyRating: 2,
    difficultyLabel_it: "Hub europeo con stazione ferroviaria integrata al piano -1",
    difficultyLabel_en: "Major European hub with integrated rail station on level -1",
    averageSecurityWaitMin: 12,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Grande aeroporto articolato nei moli Pier A (voli Schengen) e Pier B (voli Extra-Schengen). La stazione ferroviaria Bruxelles-Nationaal-Luchthaven al piano -1 collega l’aeroporto a Bruxelles Centrale ogni 10 minuti.",
    navigationAdvice_en: "Major European hub featuring Pier A (Schengen) and Pier B (non-Schengen). The integrated railway station on level -1 links directly to Brussels Central Station with trains every 10 minutes.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Scanner radiogeni convenzionali con corsie veloci. Separare liquidi ed elettronica nelle apposite vaschette.",
      scannersNote_en: "Standard screening lanes. Separate liquids and electronics into security trays.",
      liquidsAllowance_it: "Massimo 100ml per flacone in sacchetto trasparente richiudibile da 1 litro",
      liquidsAllowance_en: "Max 100ml per bottle in 1-litre clear resealable bag",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "Liquidi superiori a 100ml consentiti solo se acquistati al duty-free dopo i controlli.",
      liquidsNote_en: "Liquids over 100ml permitted only if purchased past security in duty-free bags.",
      electronicsInBag: false,
      electronicsNote_it: "Laptop e tablet devono essere estratti prima del controllo radiogeno.",
      electronicsNote_en: "Laptops and tablet computers must be removed for separate scanning.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Consentito nel bagaglio a mano con batterie LiPo protette (max 100Wh).",
      dronePolicy_en: "Cabin baggage only with battery terminals isolated (max 100Wh).",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Ammesse esclusivamente nel bagaglio a mano fino a 100Wh (vietate in stiva).",
      powerbankPolicy_en: "Permitted in cabin baggage only up to 100Wh (forbidden in checked baggage).",
      officialSourceUrl: "https://www.brusselsairport.be",
      liquidsUnverified: false,
      electronicsUnverified: false,
      lastVerifiedDate: "2026-11-09"
    },
    terminals: [
      {
        id: "bru-t1",
        name: "Main Passenger Terminal",
        transferInfo_it: "Terminal unico integrato con molo A (Schengen) e molo B (Extra-Schengen).",
        transferInfo_en: "Single integrated terminal with Pier A (Schengen) and Pier B (Non-Schengen).",
        isUnverified: false
      }
    ],
    amenities: [
      {
        id: "bru-wifi",
        category: "wifi",
        title_it: "Wi-Fi Gratuito \"Brussels Airport Free Wi-Fi\"",
        title_en: "Free Wi-Fi \"Brussels Airport Free Wi-Fi\"",
        terminal: "Main Passenger Terminal",
        location_it: "In tutto il terminal",
        location_en: "Available throughout the terminal",
        details_it: "Accesso Wi-Fi gratuito e illimitato per tutti i viaggiatori.",
        details_en: "Unlimited free high-speed wireless internet for all passengers.",
        isUnverified: false
      },
      {
        id: "bru-water",
        category: "water_refill",
        title_it: "Fontanelle di acqua potabile gratuita",
        title_en: "Drinking Water Stations",
        terminal: "Main Passenger Terminal",
        location_it: "Presso i moli A e B dopo i controlli",
        location_en: "Across Piers A and B past security",
        details_it: "Erogatori per riempire borracce termiche prima del volo.",
        details_en: "Refill taps for reusable bottles before boarding.",
        isUnverified: false
      }
    ],
    venues: [],
    transports: [
      {
        id: "bru-train",
        type: "train",
        name_it: "Treno NMBS/SNCB Diretto per Bruxelles Centrale",
        name_en: "NMBS/SNCB Direct Train to Brussels Central",
        duration: "15-18 min",
        frequency: "Ogni 10-15 min",
        estimatedCost: "10,80 € (incluso supplemento Diabolo)",
        pickupLocation_it: "Stazione ferroviaria livello -1",
        pickupLocation_en: "Train station on level -1 directly below terminal",
        details_it: "Collegamento ferroviario frequente per Bruxelles Nord, Centrale e Midi (Eurostar).",
        details_en: "Fast rail connection to Brussels North, Central, and South/Midi (Eurostar).",
        isUnverified: false
      },
      {
        id: "bru-bus",
        type: "bus",
        name_it: "Bus STIB Linea 12 Airport Line per Quartiere Europeo",
        name_en: "STIB Bus Line 12 Airport Line to European Quarter",
        duration: "30 min",
        frequency: "Ogni 12-20 min",
        estimatedCost: "7,00 €",
        pickupLocation_it: "Livello 0 banchina autobus",
        pickupLocation_en: "Level 0 bus platforms",
        details_it: "Autobus rapido per Schuman, Lussemburgo e le istituzioni dell’Unione Europea.",
        details_en: "Express bus connecting to Schuman, Luxembourg, and EU institutions.",
        isUnverified: false
      }
    ],
    lastUpdated: "2026-11-09",
    airlines: [
      {
        airlineName: "Brussels Airlines",
        iataCode: "SN",
        terminal: "Terminal Principale",
        checkInZone: "File 1-4"
      },
      {
        airlineName: "Ryanair",
        iataCode: "FR",
        terminal: "Terminal Principale",
        checkInZone: "File 5-6"
      },
      {
        airlineName: "Lufthansa",
        iataCode: "LH",
        terminal: "Terminal Principale",
        checkInZone: "Fila 7"
      }
    ]
  },

  // 🇸🇬 SINGAPORE (SIN) - Aeroporto di Singapore-Changi
  SIN: {
    id: "sin",
    iata: "SIN",
    icao: "WSSS",
    name_it: "Aeroporto di Singapore-Changi",
    name_en: "Singapore Changi Airport",
    city_it: "Singapore",
    city_en: "Singapore",
    country_it: "Singapore",
    country_en: "Singapore",
    countryCode: "SG",
    officialWebsite: "https://www.changiairport.com",
    coordinates: {
      lat: 1.3644,
      lng: 103.9915
    },
    difficultyRating: 1,
    difficultyLabel_it: "Miglior aeroporto al mondo con Skytrain e Jewel",
    difficultyLabel_en: "World-leading airport with free Skytrain and Jewel",
    averageSecurityWaitMin: 8,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Aeroporto di riferimento mondiale con 4 terminal collegati dallo Skytrain gratuito e dallo spettacolare complesso Jewel. Nei Terminal 1, 2 e 3 i controlli di sicurezza si svolgono direttamente al gate d’imbarco, mentre al Terminal 4 sono centralizzati con scanner tomografici automatizzati.",
    navigationAdvice_en: "World-renowned airport with 4 terminals linked by free Skytrain and Jewel complex. In Terminals 1, 2, and 3 security screening takes place at individual gates, while Terminal 4 features centralized automated CT scanners.",
    securityPolicy: {
      has3DScanners: true,
      scannersNote_it: "Al Terminal 4 e nelle corsie avanzate dei T2/T3 sono operativi scanner tomografici 3D: computer portatili e dispositivi elettronici possono rimanere nel bagaglio.",
      scannersNote_en: "Terminal 4 and modernized T2/T3 lanes operate next-gen 3D CT scanners: laptops and electronic devices can stay inside carry-on luggage.",
      liquidsAllowance_it: "Massimo 100ml per contenitore in busta trasparente da 1 litro da esibire ai gate",
      liquidsAllowance_en: "Max 100ml per container in 1-litre clear resealable bag presented at screening",
      liquidsMustBeRemoved: false,
      liquidsNote_it: "I liquidi conformi possono rimanere nei bagagli sulle corsie tomografiche abilitate.",
      liquidsNote_en: "Compliant liquids can remain inside bags on 3D tomographic scanner lanes.",
      electronicsInBag: true,
      electronicsNote_it: "Al Terminal 4 non è necessario estrarre laptop e tablet dal bagaglio a mano.",
      electronicsNote_en: "At Terminal 4 laptops and tablets do not need to be removed from cabin bags.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Ammesso in cabina con batterie LiPo isolate (max 100Wh).",
      dronePolicy_en: "Permitted in cabin baggage with battery terminals taped (max 100Wh).",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Ammessi esclusivamente nel bagaglio a mano fino a 100Wh (severamente vietati in stiva).",
      powerbankPolicy_en: "Permitted in cabin baggage only up to 100Wh (strictly prohibited in hold luggage).",
      officialSourceUrl: "https://www.changiairport.com",
      liquidsUnverified: false,
      electronicsUnverified: false,
      lastVerifiedDate: "2026-11-09"
    },
    terminals: [
      {
        id: "sin-t1",
        name: "Terminal 1, 2, 3 & 4",
        transferInfo_it: "Quattro terminal all’avanguardia collegati da Skytrain gratuito e navette bus h24.",
        transferInfo_en: "Four state-of-the-art terminals connected by free automated Skytrain and 24h shuttle buses.",
        isUnverified: false
      }
    ],
    amenities: [
      {
        id: "sin-wifi",
        category: "wifi",
        title_it: "Wi-Fi Gratuito \"#WiFi@Changi\"",
        title_en: "Free Wi-Fi \"#WiFi@Changi\"",
        terminal: "Tutti i Terminal",
        location_it: "In tutte le aree dell’aeroporto",
        location_en: "Available airport-wide",
        details_it: "Connessione Wi-Fi ultra-veloce gratuita senza limiti di tempo.",
        details_en: "Ultra-fast free Wi-Fi with unlimited access across all terminals.",
        isUnverified: false
      },
      {
        id: "sin-water",
        category: "water_refill",
        title_it: "Erogatori di acqua filtrata calda e fredda",
        title_en: "Filtered Drinking Water Dispensers",
        terminal: "Tutti i Terminal",
        location_it: "In prossimità di tutti i gate d’imbarco e servizi",
        location_en: "At every departure gate and restroom cluster",
        details_it: "Acqua potabile gratuita sia refrigerata che calda per tisane e biberon.",
        details_en: "Free filtered drinking water with chilled and hot water options.",
        isUnverified: false
      }
    ],
    venues: [],
    transports: [
      {
        id: "sin-mrt",
        type: "train",
        name_it: "Metropolitana MRT Linea East-West (Stazione Changi Airport)",
        name_en: "MRT East-West Line (Changi Airport Station)",
        duration: "30-35 min",
        frequency: "Ogni 7-10 min",
        estimatedCost: "2,00 - 2,50 SGD (circa 1,40 - 1,75 €)",
        pickupLocation_it: "Stazione MRT sotterranea tra Terminal 2 e 3",
        pickupLocation_en: "Basement MRT station between Terminals 2 and 3",
        details_it: "Metropolitana moderna ed economica con cambio a Tanah Merah per il centro città.",
        details_en: "Fast, clean, affordable metro with easy transfer at Tanah Merah to downtown.",
        isUnverified: false
      },
      {
        id: "sin-taxi",
        type: "taxi",
        name_it: "Taxi Ufficiale con Tassametro Singapore",
        name_en: "Official Metered Singapore Taxi",
        duration: "20-25 min",
        frequency: "Disponibile h24 a ogni terminal",
        estimatedCost: "25 - 40 SGD (circa 18 - 28 €)",
        pickupLocation_it: "Corsie taxi al livello Arrivi di ciascun terminal",
        pickupLocation_en: "Taxi stands outside Arrivals at all terminals",
        details_it: "Tariffa a tassametro con supplemento aeroportuale ufficiale.",
        details_en: "Comfortable metered taxi with official airport surcharge.",
        isUnverified: false
      }
    ],
    lastUpdated: "2026-11-09",
    airlines: [
      {
        airlineName: "Singapore Airlines",
        iataCode: "SQ",
        terminal: "Terminal 2 & 3",
        checkInZone: "File 3-6"
      },
      {
        airlineName: "Scoot",
        iataCode: "TR",
        terminal: "Terminal 1",
        checkInZone: "File 5-7"
      },
      {
        airlineName: "Emirates",
        iataCode: "EK",
        terminal: "Terminal 1",
        checkInZone: "File 1-2"
      }
    ]
  },

  // PORTOGALLO - Aeroporto Francisco Sá Carneiro di Porto (OPO)
  OPO: {
    id: "opo",
    iata: "OPO",
    icao: "LPPR",
    name_it: "Aeroporto Francisco Sá Carneiro di Porto",
    name_en: "Porto Francisco Sá Carneiro Airport",
    name_es: "Aeropuerto Francisco Sá Carneiro de Oporto",
    city_it: "Porto",
    city_en: "Porto",
    city_es: "Oporto",
    country_it: "Portogallo",
    country_en: "Portugal",
    country_es: "Portugal",
    countryCode: "PT",
    officialWebsite: "https://www.aeroportoporto.pt",
    coordinates: {
      lat: 41.2481,
      lng: -8.6814
    },
    difficultyRating: 2,
    difficultyLabel_it: "Moderno ed efficiente con collegamento metro diretto",
    difficultyLabel_en: "Modern and efficient with direct metro connection",
    averageSecurityWaitMin: 12,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Terminal unico luminoso e ben organizzato su tre piani. I controlli di sicurezza si trovano al terzo piano partenze. I gate Schengen e non-Schengen sono facilmente raggiungibili a piedi.",
    navigationAdvice_en: "Single well-organized terminal across three levels. Security checkpoints are located on the third floor departure area. Schengen and non-Schengen gates are easily reachable on foot.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Scanner radiogeni convenzionali. Obbligatorio estrarre liquidi e grandi dispositivi elettronici.",
      scannersNote_en: "Standard X-ray scanners. Liquids and large electronic devices must be removed and placed in separate trays.",
      liquidsAllowance_it: "Massimo 100ml per contenitore in sacchetto trasparente richiudibile da 1 litro",
      liquidsAllowance_en: "Max 100ml per container in a transparent resealable 1-litre plastic bag",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "I contenitori superiori a 100ml non sono consentiti al controllo di sicurezza, eccetto medicinali essenziali e alimenti per neonati.",
      liquidsNote_en: "Containers larger than 100ml are not permitted through security screening, except baby food and prescribed liquid medication.",
      electronicsInBag: false,
      electronicsNote_it: "Computer portatili, tablet e altri grandi dispositivi elettronici devono essere estratti dal bagaglio.",
      electronicsNote_en: "Laptops, tablets, and large electronics must be removed from hand luggage and placed in screening trays.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Droni ammessi nel bagaglio a mano con batterie LiPo sotto i 100Wh protette da cortocircuito.",
      dronePolicy_en: "Drones allowed in cabin baggage only with LiPo batteries under 100Wh protected against short circuit.",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Solo bagaglio a mano fino a 100Wh (massimo 2 unità di scorta per passeggero). Vietati in stiva.",
      powerbankPolicy_en: "Hand luggage only up to 100Wh (maximum 2 spare units per passenger). Strictly forbidden in checked baggage.",
      officialSourceUrl: "https://www.aeroportoporto.pt/en/opo/passenger-guide/security-control",
      lastVerifiedDate: "2026-11-20"
    },
    terminals: [
      {
      id: "main",
      name: "Terminal Principal",
      transferInfo_it: "Unico terminal passeggeri integrato per voli nazionali, europei e intercontinentali.",
      transferInfo_en: "Single integrated passenger terminal handling all domestic, European, and intercontinental flights."
    }
    ],
    airlines: [
      {
      airlineName: "TAP Air Portugal",
      iataCode: "TP",
      terminal: "Terminal Principal",
      checkInZone: "Zona A/B"
    },
      {
      airlineName: "Ryanair",
      iataCode: "FR",
      terminal: "Terminal Principal",
      checkInZone: "Zona C"
    },
      {
      airlineName: "EasyJet",
      iataCode: "U2",
      terminal: "Terminal Principal",
      checkInZone: "Zona B"
    }
    ],
    venues: [
      {
      id: "opo-dutyfree",
      name: "Porto Duty Free Store",
      category: "duty_free",
      terminal: "Terminal Principal",
      location: "Airside Partenze",
      hours: "04:30 - 23:00",
      is24Hours: false,
      serviceType: "duty_free",
      highlightNote_it: "Profumi, cosmetici, vini di Porto e souvenir.",
      highlightNote_en: "Fragrances, cosmetics, Port wines, and souvenirs."
    },
      {
      id: "opo-alemanha",
      name: "Cervejaria Nortada & Café",
      category: "cafe",
      terminal: "Terminal Principal",
      location: "Airside Gate 15",
      hours: "05:00 - 22:30",
      isEarlyMorning: true,
      serviceType: "coffee_snack",
      highlightNote_it: "Birre artigianali locali, pasteis de nata e caffè espresso.",
      highlightNote_en: "Local craft beers, pasteis de nata, and espresso."
    }
    ],
    transports: [
      {
      id: "opo-metro",
      type: "metro",
      name_it: "Metro do Porto (Linha E Violeta)",
      name_en: "Metro do Porto (Line E Violet)",
      duration: "28 min",
      frequency: "Ogni 20-30 min",
      estimatedCost: "2,15 €",
      pickupLocation_it: "Stazione sotterranea Aeroporto",
      pickupLocation_en: "Underground airport metro station",
      details_it: "La Linea E collega direttamente l’aeroporto al centro di Porto (stazione Trindade) ogni 20-30 minuti.",
      details_en: "Metro Line E connects the airport directly to downtown Porto (Trindade station) every 20-30 minutes."
    },
      {
      id: "opo-bus",
      type: "bus",
      name_it: "STCP Bus 601 & 602",
      name_en: "STCP Bus 601 & 602",
      duration: "45 min",
      frequency: "Ogni 25 min",
      estimatedCost: "2,50 €",
      pickupLocation_it: "Fermata bus fronte Arrivi",
      pickupLocation_en: "Bus stop outside Arrivals",
      details_it: "Autobus urbani STCP con corse frequenti per Cordoaria e Boavista.",
      details_en: "STCP urban buses running frequently towards Cordoaria and Boavista."
    }
    ],
    amenities: [
      {
      id: "opo-wifi",
      category: "wifi",
      title_it: "Wi-Fi Gratuito Illimitato",
      title_en: "Free Unlimited Wi-Fi",
      location_it: "Intero terminal",
      location_en: "Entire terminal building",
      details_it: "Wi-Fi gratuito ad alta velocità illimitato disponibile in tutta la struttura.",
      details_en: "Free unlimited high-speed Wi-Fi available throughout the terminal."
    },
      {
      id: "opo-power",
      category: "power_charging",
      title_it: "Stazioni di Ricarica Dispositivi",
      title_en: "Device Charging Stations",
      location_it: "Presso i gate d’imbarco",
      location_en: "At departure gates",
      details_it: "Colonnine di ricarica con porte USB e prese standard europee.",
      details_en: "Charging stations equipped with USB sockets and European outlets.",
      availability: "moderate"
    }
    ],
    lastUpdated: "2026-11-20"
  },

  // SPAGNA - Aeroporto di Siviglia-San Pablo (SVQ)
  SVQ: {
    id: "svq",
    iata: "SVQ",
    icao: "LEZL",
    name_it: "Aeroporto di Siviglia-San Pablo",
    name_en: "Seville San Pablo Airport",
    name_es: "Aeropuerto de Sevilla",
    city_it: "Siviglia",
    city_en: "Seville",
    city_es: "Sevilla",
    country_it: "Spagna",
    country_en: "Spain",
    country_es: "España",
    countryCode: "ES",
    officialWebsite: "https://www.aena.es",
    coordinates: {
      lat: 37.418,
      lng: -5.8931
    },
    difficultyRating: 1,
    difficultyLabel_it: "Aerostazione compatta con architettura andalusa",
    difficultyLabel_en: "Compact terminal with traditional Andalusian architecture",
    averageSecurityWaitMin: 10,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Terminal passeggeri recentemente rinnovato e ampliato. Il controllo di sicurezza è situato al piano 1 partenze con percorsi lineari verso i gate da 1 a 14.",
    navigationAdvice_en: "Recently renovated and expanded passenger terminal. Security checkpoint is located on level 1 departures with straightforward paths towards gates 1 to 14.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Scanner radiogeni convenzionali Aena. Necessario separare liquidi ed elettronica nelle vaschette.",
      scannersNote_en: "Standard Aena X-ray screening. Liquids and electronic items must be placed into separate screening trays.",
      liquidsAllowance_it: "Massimo 100ml per flacone all’interno di una busta trasparente da 1 litro",
      liquidsAllowance_en: "Max 100ml per bottle inside a single transparent 1-litre resealable bag",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "Tutti i flaconi superiori a 100ml devono essere riposti nel bagaglio da stiva.",
      liquidsNote_en: "All containers exceeding 100ml must be packed in hold baggage.",
      electronicsInBag: false,
      electronicsNote_it: "Computer portatili, tablet ed e-reader vanno estratti e mostrati separatamente.",
      electronicsNote_en: "Laptops, tablets, and e-readers must be taken out of bags for inspection.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Droni consentiti in cabina se conformi ai limiti di peso e con batterie entro i 100Wh.",
      dronePolicy_en: "Drones permitted in cabin luggage if within size limits and batteries under 100Wh.",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Ammessi solo nel bagaglio a mano fino a 100Wh per prevenire incendi in stiva.",
      powerbankPolicy_en: "Allowed in cabin baggage only up to 100Wh to prevent hold fire hazards.",
      officialSourceUrl: "https://www.aena.es/es/pasajeros/controles-seguridad.html",
      lastVerifiedDate: "2026-11-20"
    },
    terminals: [
      {
      id: "t1",
      name: "Terminal 1",
      transferInfo_it: "Terminal unico disposto su due livelli principali con area arrivi al piano terra e partenze al primo piano.",
      transferInfo_en: "Single terminal arranged across two main levels with arrivals on ground floor and departures on first floor."
    }
    ],
    airlines: [
      {
      airlineName: "Ryanair",
      iataCode: "FR",
      terminal: "Terminal 1",
      checkInZone: "Banchi 1-15"
    },
      {
      airlineName: "Vueling",
      iataCode: "VY",
      terminal: "Terminal 1",
      checkInZone: "Banchi 16-28"
    },
      {
      airlineName: "Iberia",
      iataCode: "IB",
      terminal: "Terminal 1",
      checkInZone: "Banchi 29-36"
    }
    ],
    venues: [
      {
      id: "svq-dutyfree",
      name: "Sevilla Duty Free",
      category: "duty_free",
      terminal: "Terminal 1",
      location: "Partenze Piano 1",
      hours: "05:30 - 22:30",
      is24Hours: false,
      serviceType: "duty_free",
      highlightNote_it: "Prodotti tipici andalusi, olio extravergine, liquori e profumeria.",
      highlightNote_en: "Andalusian regional olive oils, local spirits, and cosmetics."
    },
      {
      id: "svq-tapas",
      name: "La Bellota Tapas Bar",
      category: "dining",
      terminal: "Terminal 1",
      location: "Airside Gate 5",
      hours: "06:00 - 22:00",
      serviceType: "table_service",
      highlightNote_it: "Jamón ibérico di qualità, tapas tradizionali e vino tinto.",
      highlightNote_en: "High quality Iberian ham, traditional tapas, and Spanish wines."
    }
    ],
    transports: [
      {
      id: "svq-ea",
      type: "bus",
      name_it: "TUSSAM Línea Especial Aeropuerto (EA)",
      name_en: "TUSSAM Airport Express Line (EA)",
      duration: "35 min",
      frequency: "Ogni 15-20 min",
      estimatedCost: "4,00 €",
      pickupLocation_it: "Fronte uscita Arrivi Piano Terra",
      pickupLocation_en: "Outside Arrivals Ground Level",
      details_it: "Bus navetta rapido EA tra l’aeroporto e Plaza de Armas con fermate intermedie a Santa Justa FS.",
      details_en: "EA express shuttle bus connecting the airport to Plaza de Armas with stops at Santa Justa train station."
    },
      {
      id: "svq-taxi",
      type: "taxi",
      name_it: "Taxi Ufficiale Siviglia (Tariffa Única)",
      name_en: "Official Seville Taxi (Flat Rate)",
      duration: "20 min",
      frequency: "Disponibile h24",
      estimatedCost: "25,00 - 28,00 €",
      pickupLocation_it: "Piazzale taxi uscite arrivi",
      pickupLocation_en: "Taxi rank directly outside arrivals",
      details_it: "Tariffa fissa aeroportuale ufficiale per il centro urbano di Siviglia (circa 25-28 euro a seconda dell’orario).",
      details_en: "Official flat taxi fare to central Seville (approx 25-28 EUR depending on weekday/night timetable)."
    }
    ],
    amenities: [
      {
      id: "svq-wifi",
      category: "wifi",
      title_it: "Wi-Fi Gratuito Aena",
      title_en: "Free Aena Wi-Fi",
      location_it: "Intero terminal",
      location_en: "Throughout passenger terminal",
      details_it: "Rete Wi-Fi gratuita \"AIRPORT FREE WIFI AENA\" ad accesso illimitato in tutto il terminal.",
      details_en: "Free unlimited Wi-Fi network \"AIRPORT FREE WIFI AENA\" available throughout the terminal building."
    },
      {
      id: "svq-power",
      category: "power_charging",
      title_it: "Colonnine Ricarica Dispositivi",
      title_en: "Device Charging Units",
      location_it: "Zona gate 1-14",
      location_en: "Gate boarding area 1-14",
      details_it: "Postazioni per ricaricare smartphone e computer portatili.",
      details_en: "Workstations with outlets for charging phones and laptops.",
      availability: "moderate"
    }
    ],
    lastUpdated: "2026-11-20"
  },

  // SPAGNA - Aeroporto di Valencia-Manises (VLC)
  VLC: {
    id: "vlc",
    iata: "VLC",
    icao: "LEVC",
    name_it: "Aeroporto di Valencia-Manises",
    name_en: "Valencia Manises Airport",
    name_es: "Aeropuerto de Valencia",
    city_it: "Valencia",
    city_en: "Valencia",
    city_es: "Valencia",
    country_it: "Spagna",
    country_en: "Spain",
    country_es: "España",
    countryCode: "ES",
    officialWebsite: "https://www.aena.es",
    coordinates: {
      lat: 39.4893,
      lng: -0.4816
    },
    difficultyRating: 1,
    difficultyLabel_it: "Scorrevole con due linee di metropolitana diretta",
    difficultyLabel_en: "Smooth hub with two direct metro underground lines",
    averageSecurityWaitMin: 11,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Due terminal passeggeri interconnessi (T1 e Terminal Regionale). I controlli di sicurezza centralizzati si trovano al primo piano. La stazione della metropolitana è situata al piano interrato.",
    navigationAdvice_en: "Two interconnected passenger terminals (T1 and Regional Terminal). Centralized security screening is located on level 1. Metro station is located directly on the basement floor.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Scanner radiogeni Aena tradizionali. Liquidi ed elettronica devono essere separati.",
      scannersNote_en: "Traditional Aena X-ray scanners. Liquids and electronic equipment must be placed separately.",
      liquidsAllowance_it: "Massimo 100ml per contenitore in sacchetto richiudibile trasparente da 1 litro",
      liquidsAllowance_en: "Max 100ml per container in a transparent resealable 1-litre plastic bag",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "I liquidi oltre 100ml sono proibiti ai varchi di sicurezza e devono viaggiare in stiva.",
      liquidsNote_en: "Liquids over 100ml are prohibited at checkpoints and must be stowed in checked baggage.",
      electronicsInBag: false,
      electronicsNote_it: "Tutti i laptop e i tablet devono essere estratti e posti in vaschetta.",
      electronicsNote_en: "All laptops and tablets must be removed and placed into trays for screening.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Droni ammessi nel bagaglio a mano con batterie entro i 100Wh con morsetti isolati.",
      dronePolicy_en: "Drones permitted in cabin baggage with batteries under 100Wh with terminals protected.",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Ammessi solo in cabina fino a 100Wh. Vietato imbarcarli nella stiva dell’aereo.",
      powerbankPolicy_en: "Permitted in cabin luggage only up to 100Wh. Forbidden in aircraft hold luggage.",
      officialSourceUrl: "https://www.aena.es/es/pasajeros/controles-seguridad.html",
      lastVerifiedDate: "2026-11-20"
    },
    terminals: [
      {
      id: "t1",
      name: "Terminal 1 & Regionale",
      transferInfo_it: "Terminal principale collegato direttamente all’area regionale per tutti i voli nazionali e internazionali.",
      transferInfo_en: "Main terminal seamlessly connected to the regional section handling all domestic and international flights."
    }
    ],
    airlines: [
      {
      airlineName: "Ryanair",
      iataCode: "FR",
      terminal: "Terminal 1",
      checkInZone: "Banchi 1-20"
    },
      {
      airlineName: "Vueling",
      iataCode: "VY",
      terminal: "Terminal 1",
      checkInZone: "Banchi 21-32"
    },
      {
      airlineName: "Air Europa",
      iataCode: "UX",
      terminal: "Terminal 1",
      checkInZone: "Banchi 33-40"
    }
    ],
    venues: [
      {
      id: "vlc-dutyfree",
      name: "Valencia Duty Free",
      category: "duty_free",
      terminal: "Terminal 1",
      location: "Partenze Piano 1",
      hours: "05:00 - 22:30",
      is24Hours: false,
      serviceType: "duty_free",
      highlightNote_it: "Prodotti tipici valenciani, profumeria e cioccolati.",
      highlightNote_en: "Valencian artisan goods, perfumery, and chocolates."
    },
      {
      id: "vlc-horchata",
      name: "Café & Horchatería Valenciana",
      category: "cafe",
      terminal: "Terminal 1",
      location: "Airside Gate B",
      hours: "06:00 - 22:00",
      serviceType: "coffee_snack",
      highlightNote_it: "Horchata tradizionale fresca e fartons artigianali.",
      highlightNote_en: "Fresh traditional horchata drink and artisanal fartons pastries."
    }
    ],
    transports: [
      {
      id: "vlc-metro",
      type: "metro",
      name_it: "Metrovalencia (Líneas 3 y 5)",
      name_en: "Metrovalencia (Lines 3 & 5)",
      duration: "22 min",
      frequency: "Ogni 10-15 min",
      estimatedCost: "4,80 €",
      pickupLocation_it: "Piano interrato Aeroporto",
      pickupLocation_en: "Basement level terminal station",
      details_it: "Le linee 3 (rossa) e 5 (verde) arrivano direttamente alla stazione centrale Xàtiva e al porto.",
      details_en: "Lines 3 (red) and 5 (green) connect directly to Xàtiva central station and the marina port."
    },
      {
      id: "vlc-bus",
      type: "bus",
      name_it: "MetroBus Línea 150",
      name_en: "MetroBus Line 150",
      duration: "40 min",
      frequency: "Ogni 25 min",
      estimatedCost: "1,45 €",
      pickupLocation_it: "Fermata bus uscite Piano Terra",
      pickupLocation_en: "Bus shelter outside Ground Floor",
      details_it: "Bus urbano economico che collega l’aeroporto con il centro di Valencia passando per Mislata e Quart.",
      details_en: "Affordable city bus connecting the airport to central Valencia via Mislata and Quart de Poblet."
    }
    ],
    amenities: [
      {
      id: "vlc-wifi",
      category: "wifi",
      title_it: "Wi-Fi Gratuito Aena",
      title_en: "Free Aena Wi-Fi",
      location_it: "Intero terminal",
      location_en: "Throughout passenger terminal",
      details_it: "Connessione Wi-Fi gratuita \"AIRPORT FREE WIFI AENA\" disponibile in tutto il terminal.",
      details_en: "Free Wi-Fi network \"AIRPORT FREE WIFI AENA\" with unlimited access across all terminal gates."
    },
      {
      id: "vlc-power",
      category: "power_charging",
      title_it: "Prese e Colonnine di Ricarica",
      title_en: "Power Outlets and Charging Stations",
      location_it: "Presso le sedute dell’area imbarchi",
      location_en: "Near waiting area boarding seats",
      details_it: "Prese USB per la ricarica rapida di smartphone e tablet.",
      details_en: "USB charging points for tablets and mobile devices.",
      availability: "moderate"
    }
    ],
    lastUpdated: "2026-11-20"
  },

  // SPAGNA - Aeroporto di Málaga-Costa del Sol (AGP)
  AGP: {
    id: "agp",
    iata: "AGP",
    icao: "LEMG",
    name_it: "Aeroporto di Málaga-Costa del Sol",
    name_en: "Málaga Costa del Sol Airport",
    name_es: "Aeropuerto de Málaga-Costa del Sol",
    city_it: "Malaga",
    city_en: "Málaga",
    city_es: "Málaga",
    country_it: "Spagna",
    country_en: "Spain",
    country_es: "España",
    countryCode: "ES",
    officialWebsite: "https://www.aena.es",
    coordinates: {
      lat: 36.6749,
      lng: -4.4991
    },
    difficultyRating: 2,
    difficultyLabel_it: "Grande aeroporto turistico con treno Cercanías diretto",
    difficultyLabel_en: "Major holiday gateway with direct Cercanías train link",
    averageSecurityWaitMin: 14,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Due terminal attivi (T2 e T3) collegati internamente. I controlli di sicurezza centralizzati si trovano al piano 1 del Terminal 3. La stazione ferroviaria Cercanías si trova all’uscita del T3.",
    navigationAdvice_en: "Two connected active terminals (T2 and T3). Central security checkpoint is situated on level 1 of Terminal 3. The Cercanías suburban train station is directly opposite the T3 arrivals forecourt.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Scanner radiogeni Aena convenzionali con corsie veloci. Necessario estrarre liquidi ed elettronica.",
      scannersNote_en: "Conventional Aena X-ray equipment with fast-track lanes. Liquids and electronics must be placed in trays.",
      liquidsAllowance_it: "Massimo 100ml per contenitore in sacchetto di plastica trasparente richiudibile da 1 litro",
      liquidsAllowance_en: "Max 100ml per container in a transparent resealable 1-litre plastic bag",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "Liquidi oltre i 100ml non sono consentiti se non acquistati al duty-free dopo i varchi di sicurezza.",
      liquidsNote_en: "Liquids over 100ml are not allowed through security unless purchased airside at duty-free shops.",
      electronicsInBag: false,
      electronicsNote_it: "Computer portatili, tablet e fotocamere devono essere rimossi dal bagaglio e posizionati nelle vaschette.",
      electronicsNote_en: "Laptops, tablets, and large cameras must be extracted from cabin bags and placed on screening trays.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Droni ammessi nel bagaglio a mano con batterie LiPo sotto i 100Wh dotate di protezione dai cortocircuiti.",
      dronePolicy_en: "Drones permitted in carry-on baggage with LiPo batteries below 100Wh safely insulated.",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Ammessi esclusivamente nel bagaglio a mano fino a 100Wh. Vietati nel bagaglio da stiva.",
      powerbankPolicy_en: "Permitted exclusively in cabin luggage up to 100Wh. Strictly forbidden in hold luggage.",
      officialSourceUrl: "https://www.aena.es/es/pasajeros/controles-seguridad.html",
      lastVerifiedDate: "2026-11-20"
    },
    terminals: [
      {
      id: "t3",
      name: "Terminal 3",
      transferInfo_it: "Terminal principale moderno per tutti i voli europei, nazionali e intercontinentali.",
      transferInfo_en: "Main modern terminal building handling all European, domestic, and intercontinental traffic."
    },
      {
      id: "t2",
      name: "Terminal 2",
      transferInfo_it: "Terminal collegato al T3 con gate addizionali per partenze a medio raggio.",
      transferInfo_en: "Terminal joined to T3 providing additional departure gates for regional and leisure routes."
    }
    ],
    airlines: [
      {
      airlineName: "Ryanair",
      iataCode: "FR",
      terminal: "Terminal 3",
      checkInZone: "Banchi 300-330"
    },
      {
      airlineName: "EasyJet",
      iataCode: "U2",
      terminal: "Terminal 3",
      checkInZone: "Banchi 340-360"
    },
      {
      airlineName: "Vueling",
      iataCode: "VY",
      terminal: "Terminal 3",
      checkInZone: "Banchi 370-385"
    }
    ],
    venues: [
      {
      id: "agp-dutyfree",
      name: "Málaga Duty Free Walkthrough",
      category: "duty_free",
      terminal: "Terminal 3",
      location: "Partenze Piano 1",
      hours: "04:30 - 23:30",
      is24Hours: false,
      serviceType: "duty_free",
      highlightNote_it: "Grande negozio duty-free walkthrough con specialità andaluse e cosmetica.",
      highlightNote_en: "Spacious walkthrough duty-free shop with Andalusian gastronomy and cosmetics."
    },
      {
      id: "agp-giraldilla",
      name: "BiBo Dani García Tapas & Bar",
      category: "dining",
      terminal: "Terminal 3",
      location: "Airside Gate D",
      hours: "06:00 - 22:30",
      serviceType: "table_service",
      highlightNote_it: "Cucina gourmet d’autore dello chef stellato Dani García.",
      highlightNote_en: "Gourmet Andalusian creations by Michelin-starred chef Dani García."
    }
    ],
    transports: [
      {
      id: "agp-cercanias",
      type: "train",
      name_it: "Renfe Cercanías (Línea C-1)",
      name_en: "Renfe Cercanías (Line C-1)",
      duration: "12 min",
      frequency: "Ogni 20 min",
      estimatedCost: "1,80 €",
      pickupLocation_it: "Stazione ferroviaria fronte T3 Arrivi",
      pickupLocation_en: "Train station opposite T3 arrivals",
      details_it: "Il treno Cercanías C-1 collega l’aeroporto a Málaga Centro Alameda in 12 min e a Torremolinos/Fuengirola.",
      details_en: "Cercanías train C-1 connects the airport to Málaga Centro Alameda in 12 min and to Fuengirola."
    },
      {
      id: "agp-bus",
      type: "bus",
      name_it: "EMT Línea Express A",
      name_en: "EMT Express Line A",
      duration: "25 min",
      frequency: "Ogni 20-25 min",
      estimatedCost: "4,00 €",
      pickupLocation_it: "Piazzale bus antistante T3 Arrivi",
      pickupLocation_en: "Bus terminal outside T3 arrivals",
      details_it: "Bus rapido Aeroporto - Centro Città con fermate a Paseo del Parque e stazione Maria Zambrano.",
      details_en: "Airport Express Bus Line A to city center with stops at Paseo del Parque and Maria Zambrano station."
    }
    ],
    amenities: [
      {
      id: "agp-wifi",
      category: "wifi",
      title_it: "Wi-Fi Gratuito Illimitato",
      title_en: "Free Unlimited Wi-Fi",
      location_it: "Terminal 2 e Terminal 3",
      location_en: "Terminal 2 & Terminal 3 concourses",
      details_it: "Wi-Fi gratuito ad alta velocità senza limiti offerto da Aena in tutti i gate.",
      details_en: "Free high-speed unlimited Wi-Fi provided by Aena across all gate piers."
    },
      {
      id: "agp-water",
      category: "water_refill",
      title_it: "Fontanelle di Acqua Potabile",
      title_en: "Drinking Water Fountains",
      location_it: "Presso i blocchi servizi igienici airside",
      location_en: "Near restroom blocks airside",
      details_it: "Punti gratuiti per riempire borracce e bottiglie vuote dopo i controlli.",
      details_en: "Complimentary fountains for refilling water bottles post-security.",
      availability: "abundant"
    }
    ],
    lastUpdated: "2026-11-20"
  },

  // SPAGNA - Aeroporto di Alicante-Elche Miguel Hernández (ALC)
  ALC: {
    id: "alc",
    iata: "ALC",
    icao: "LEAL",
    name_it: "Aeroporto di Alicante-Elche Miguel Hernández",
    name_en: "Alicante–Elche Miguel Hernández Airport",
    name_es: "Aeropuerto de Alicante-Elche Miguel Hernández",
    city_it: "Alicante",
    city_en: "Alicante",
    city_es: "Alicante",
    country_it: "Spagna",
    country_en: "Spain",
    country_es: "España",
    countryCode: "ES",
    officialWebsite: "https://www.aena.es",
    coordinates: {
      lat: 38.2822,
      lng: -0.5582
    },
    difficultyRating: 1,
    difficultyLabel_it: "Grande terminal moderno ad alta capacità e facile orientamento",
    difficultyLabel_en: "Modern high-capacity single terminal with intuitive layout",
    averageSecurityWaitMin: 12,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Terminal unico NAT (Nuova Area Terminale) disposto su più livelli. I varchi di sicurezza si trovano al livello 2 partenze. I gate da B21 a C50 sono serviti da ampi corridoi lineari.",
    navigationAdvice_en: "Single NAT terminal organized over multiple floors. Security gates are located on level 2 departures. Gates B21 through C50 are served by wide, easily navigable corridors.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Controlli radiogeni Aena convenzionali. Liquidi ed elettronica devono essere rimossi dal bagaglio.",
      scannersNote_en: "Standard Aena X-ray equipment. Liquids and electronics must be placed in separate screening trays.",
      liquidsAllowance_it: "Massimo 100ml per flacone all’interno di una busta trasparente richiudibile da 1 litro",
      liquidsAllowance_en: "Max 100ml per bottle in a single clear resealable 1-litre plastic bag",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "Tutti i liquidi oltre 100ml devono essere stivati, eccetto prescrizioni mediche e alimenti speciali.",
      liquidsNote_en: "All liquids exceeding 100ml must be stowed in the hold, except essential medical supplies and baby milk.",
      electronicsInBag: false,
      electronicsNote_it: "Laptop, tablet ed e-reader vanno estratti e sottoposti a scansione separata.",
      electronicsNote_en: "Laptops, tablets, and e-readers must be extracted for separate X-ray inspection.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Droni ammessi nel bagaglio a mano con batterie fino a 100Wh con contatti protetti.",
      dronePolicy_en: "Drones allowed in cabin baggage with battery rating up to 100Wh and terminals protected.",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Solo nel bagaglio a mano fino a 100Wh (massimo 2 unità per viaggiatore). Vietati in stiva.",
      powerbankPolicy_en: "Cabin baggage only up to 100Wh (max 2 units per traveler). Strictly banned in the hold.",
      officialSourceUrl: "https://www.aena.es/es/pasajeros/controles-seguridad.html",
      lastVerifiedDate: "2026-11-20"
    },
    terminals: [
      {
      id: "nat",
      name: "Terminal NAT",
      transferInfo_it: "Grande terminale passeggeri integrato per voli dell’area Schengen e destinazioni del Regno Unito.",
      transferInfo_en: "Large integrated passenger terminal serving Schengen routes and extensive UK leisure flights."
    }
    ],
    airlines: [
      {
      airlineName: "Ryanair",
      iataCode: "FR",
      terminal: "Terminal NAT",
      checkInZone: "Banchi 1-35"
    },
      {
      airlineName: "EasyJet",
      iataCode: "U2",
      terminal: "Terminal NAT",
      checkInZone: "Banchi 36-55"
    },
      {
      airlineName: "Jet2.com",
      iataCode: "LS",
      terminal: "Terminal NAT",
      checkInZone: "Banchi 56-75"
    }
    ],
    venues: [
      {
      id: "alc-dutyfree",
      name: "Alicante Duty Free",
      category: "duty_free",
      terminal: "Terminal NAT",
      location: "Partenze Livello 2",
      hours: "04:30 - 23:00",
      is24Hours: false,
      serviceType: "duty_free",
      highlightNote_it: "Torroni di Jijona artigianali, vini della Costa Blanca e profumi.",
      highlightNote_en: "Traditional Jijona nougat, Costa Blanca wines, and duty-free perfumes."
    },
      {
      id: "alc-costabocados",
      name: "Valor Chocolatería & Café",
      category: "cafe",
      terminal: "Terminal NAT",
      location: "Airside Gate B25",
      hours: "05:30 - 22:30",
      serviceType: "coffee_snack",
      highlightNote_it: "Cioccolata con churros della famosa cioccolateria spagnola Valor.",
      highlightNote_en: "Famous Spanish Valor hot chocolate and fresh churros."
    }
    ],
    transports: [
      {
      id: "alc-c6",
      type: "bus",
      name_it: "Vectalia Subús Línea C-6",
      name_en: "Vectalia Subús Line C-6",
      duration: "20 min",
      frequency: "Ogni 20 min",
      estimatedCost: "3,85 €",
      pickupLocation_it: "Piano 2 Partenze fermata bus",
      pickupLocation_en: "Level 2 Departures bus stop",
      details_it: "La Linea C-6 collega l’aeroporto al centro di Alicante e alla stazione ferroviaria Luceros ogni 20 minuti.",
      details_en: "Line C-6 links the airport with central Alicante and Luceros railway/tram station every 20 minutes."
    },
      {
      id: "alc-alsa-benidorm",
      type: "bus",
      name_it: "Alsa Bus Benidorm Directo",
      name_en: "Alsa Direct Benidorm Coach",
      duration: "45 min",
      frequency: "Ogni 60 min",
      estimatedCost: "9,95 €",
      pickupLocation_it: "Piano 2 piazzale autobus interurbani",
      pickupLocation_en: "Level 2 intercity coach platforms",
      details_it: "Servizio pullman diretto Alsa dall’aeroporto alla stazione degli autobus di Benidorm.",
      details_en: "Direct Alsa coach shuttle from the terminal arrivals level straight to Benidorm bus station."
    }
    ],
    amenities: [
      {
      id: "alc-wifi",
      category: "wifi",
      title_it: "Wi-Fi Gratuito Aena",
      title_en: "Free Aena Wi-Fi",
      location_it: "Intero terminal NAT",
      location_en: "Throughout NAT terminal",
      details_it: "Wi-Fi gratuito Aena ad alta velocità disponibile senza limiti di tempo.",
      details_en: "Free high-speed Aena Wi-Fi available without session time limits."
    },
      {
      id: "alc-power",
      category: "power_charging",
      title_it: "Colonnine Ricarica Dispositivi",
      title_en: "Device Charging Towers",
      location_it: "Area imbarchi B e C",
      location_en: "Boarding gate areas B and C",
      details_it: "Torrette con porte USB per la ricarica gratuita dei dispositivi elettronici.",
      details_en: "Charging towers with USB slots for complimentary mobile device recharging.",
      availability: "moderate"
    }
    ],
    lastUpdated: "2026-11-20"
  },

  // REGNO UNITO - Aeroporto di Manchester (MAN)
  MAN: {
    id: "man",
    iata: "MAN",
    icao: "EGCC",
    name_it: "Aeroporto di Manchester",
    name_en: "Manchester Airport",
    name_es: "Aeropuerto de Mánchester",
    city_it: "Manchester",
    city_en: "Manchester",
    city_es: "Mánchester",
    country_it: "Regno Unito",
    country_en: "United Kingdom",
    country_es: "Reino Unido",
    countryCode: "GB",
    officialWebsite: "https://www.manchesterairport.co.uk",
    coordinates: {
      lat: 53.3537,
      lng: -2.275
    },
    difficultyRating: 2,
    difficultyLabel_it: "Importante snodo intercontinentale con Skylink pedonale",
    difficultyLabel_en: "Major intercontinental hub with Skylink moving walkways",
    averageSecurityWaitMin: 18,
    recommendedArrivalHours: {
      domestic: 2,
      international: 3
    },
    navigationAdvice_it: "Aeroporto a tre terminal (T1, T2, T3) collegati dal percorso coperto Skylink e dalla stazione ferroviaria integrata The Station. Il Terminal 2 è stato notevolmente ampliato e modernizzato.",
    navigationAdvice_en: "Three-terminal hub (T1, T2, T3) connected via the covered Skylink moving walkways and The Station rail hub. Terminal 2 has undergone substantial state-of-the-art expansion.",
    securityPolicy: {
      has3DScanners: true,
      scannersNote_it: "Installazione progressiva di scanner TC Smiths Detection di nuova generazione con mantenimento del limite 100ml.",
      scannersNote_en: "Ongoing rollout of next-generation Smiths Detection CT scanners while retaining the 100ml standard rule.",
      liquidsAllowance_it: "Massimo 100ml per contenitore in sacchetto trasparente da 1 litro secondo le direttive UK DfT",
      liquidsAllowance_en: "Max 100ml per container in a transparent 1-litre bag adhering to UK DfT travel guidance",
      liquidsMustBeRemoved: false,
      liquidsNote_it: "Nelle corsie dotate di nuovi scanner 3D i liquidi entro 100ml possono rimanere nel bagaglio.",
      liquidsNote_en: "In lanes equipped with new 3D scanners, liquids up to 100ml can remain inside hand baggage.",
      electronicsInBag: true,
      electronicsNote_it: "Computer e tablet possono rimanere all’interno del bagaglio nelle corsie con tecnologia 3D CT.",
      electronicsNote_en: "Laptops and tablets can stay inside bags on lanes with active next-gen 3D CT technology.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Droni ammessi nel bagaglio a mano con batterie LiPo staccate e protette entro i 100Wh.",
      dronePolicy_en: "Drones permitted in cabin luggage with LiPo batteries detached and protected under 100Wh.",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Ammessi solo nel bagaglio a mano fino a 100Wh. Proibito inserirli nei bagagli registrati.",
      powerbankPolicy_en: "Allowed only in carry-on bags up to 100Wh. Forbidden from checked hold luggage.",
      officialSourceUrl: "https://www.manchesterairport.co.uk/at-the-airport/security",
      lastVerifiedDate: "2026-11-20"
    },
    terminals: [
      {
      id: "t2",
      name: "Terminal 2",
      transferInfo_it: "Terminal principale rimodernato per voli a lungo raggio, compagnie legacy e rotte transatlantiche.",
      transferInfo_en: "Main modernized terminal flagship facility handling long-haul, full-service, and transatlantic flights."
    },
      {
      id: "t1",
      name: "Terminal 1",
      transferInfo_it: "Terminal passeggeri operativo per voli europei e charter con collegamento diretto a The Station.",
      transferInfo_en: "Passenger terminal handling European and holiday charter services connected directly to The Station."
    }
    ],
    airlines: [
      {
      airlineName: "Virgin Atlantic",
      iataCode: "VS",
      terminal: "Terminal 2",
      checkInZone: "Zona Partenze T2"
    },
      {
      airlineName: "EasyJet",
      iataCode: "U2",
      terminal: "Terminal 1",
      checkInZone: "Zona Partenze T1"
    },
      {
      airlineName: "Ryanair",
      iataCode: "FR",
      terminal: "Terminal 3",
      checkInZone: "Zona Partenze T3"
    }
    ],
    venues: [
      {
      id: "man-biza-dutyfree",
      name: "Biza World Duty Free",
      category: "duty_free",
      terminal: "Terminal 2",
      location: "Partenze Airside",
      hours: "04:00 - 22:30",
      is24Hours: false,
      serviceType: "duty_free",
      highlightNote_it: "Ampio assortimento duty-free di liquori britannici, cosmetici e moda.",
      highlightNote_en: "Extensive duty-free range of British spirits, luxury cosmetics, and fashion."
    },
      {
      id: "man-amber-alehouse",
      name: "The Amber Alehouse",
      category: "dining",
      terminal: "Terminal 2",
      location: "Airside Food Court",
      hours: "04:30 - 22:00",
      isEarlyMorning: true,
      serviceType: "table_service",
      highlightNote_it: "Gastropub tradizionale con birre artigianali di Manchester e piatti caldi.",
      highlightNote_en: "Traditional gastropub serving local Manchester craft ales and warm meals."
    }
    ],
    transports: [
      {
      id: "man-train",
      type: "train",
      name_it: "TransPennine Express & Northern Rail",
      name_en: "TransPennine Express & Northern Rail",
      duration: "18 min",
      frequency: "Ogni 10 min",
      estimatedCost: "6,50 £",
      pickupLocation_it: "Stazione ferroviaria integrata The Station",
      pickupLocation_en: "The Station integrated airport rail hub",
      details_it: "Treni frequenti ogni 10 minuti dalla stazione The Station a Manchester Piccadilly.",
      details_en: "Frequent direct trains every 10 minutes from The Station direct to Manchester Piccadilly."
    },
      {
      id: "man-metrolink",
      type: "train",
      name_it: "Manchester Metrolink Tram",
      name_en: "Manchester Metrolink Tram",
      duration: "45 min",
      frequency: "Ogni 12 min",
      estimatedCost: "5,20 £",
      pickupLocation_it: "Banchina tram presso The Station",
      pickupLocation_en: "Tram platforms at The Station",
      details_it: "Tram Metrolink diretto verso Victoria e Cornbrook con fermate diffuse nell’area metropolitana.",
      details_en: "Metrolink tram line running to Cornbrook and Victoria with wide metropolitan area coverage."
    }
    ],
    amenities: [
      {
      id: "man-wifi",
      category: "wifi",
      title_it: "Wi-Fi Gratuito MAG",
      title_en: "Free MAG Wi-Fi",
      location_it: "Tutti i terminal T1, T2 e T3",
      location_en: "Across Terminals 1, 2, and 3",
      details_it: "Rete Wi-Fi gratuita \"MAG Airports\" con 4 ore di navigazione libera.",
      details_en: "Free \"MAG Airports\" Wi-Fi providing 4 hours of complimentary connection."
    },
      {
      id: "man-water",
      category: "water_refill",
      title_it: "Punti Ricarica Borracce",
      title_en: "Free Water Refill Stations",
      location_it: "Vicino ai gate d’imbarco",
      location_en: "Near departure gate areas",
      details_it: "Erogatori di acqua filtrata gratuita disponibili in tutte le aree partenze.",
      details_en: "Complimentary filtered water stations available across all departures.",
      availability: "abundant"
    }
    ],
    lastUpdated: "2026-11-20"
  },

  // REGNO UNITO - Aeroporto di Edimburgo (EDI)
  EDI: {
    id: "edi",
    iata: "EDI",
    icao: "EGPH",
    name_it: "Aeroporto di Edimburgo",
    name_en: "Edinburgh Airport",
    name_es: "Aeropuerto de Edimburgo",
    city_it: "Edimburgo",
    city_en: "Edinburgh",
    city_es: "Edimburgo",
    country_it: "Regno Unito",
    country_en: "United Kingdom",
    country_es: "Reino Unido",
    countryCode: "GB",
    officialWebsite: "https://www.edinburghairport.com",
    coordinates: {
      lat: 55.95,
      lng: -3.3725
    },
    difficultyRating: 1,
    difficultyLabel_it: "Terminale compatto con tram diretto per Princes Street",
    difficultyLabel_en: "Compact terminal with direct tram line to Princes Street",
    averageSecurityWaitMin: 12,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Terminal unico disposto su due livelli. L’area partenze e i controlli di sicurezza si trovano al primo piano. I gate sono disposti lungo due moli facilmente raggiungibili in 5-10 minuti a piedi.",
    navigationAdvice_en: "Single passenger terminal built on two floors. Departures and main security hall are on the upper floor. Gates are aligned along two piers easily accessible within 5-10 minutes on foot.",
    securityPolicy: {
      has3DScanners: true,
      scannersNote_it: "Installazione di nuovi scanner TC di sicurezza avanzata con rispetto della regola 100ml per passeggeri.",
      scannersNote_en: "Advanced CT scanner installation progressing smoothly under standard UK 100ml liquid limits.",
      liquidsAllowance_it: "Massimo 100ml per contenitore in sacchetto trasparente da 1 litro",
      liquidsAllowance_en: "Max 100ml per container in a transparent resealable 1-litre plastic bag",
      liquidsMustBeRemoved: false,
      liquidsNote_it: "Nelle corsie con scanner di nuova generazione non è richiesto estrarre i liquidi da 100ml.",
      liquidsNote_en: "In lanes with new generation security scanners, 100ml liquids do not need to be removed from bags.",
      electronicsInBag: true,
      electronicsNote_it: "Laptop e tablet possono rimanere nelle borse sui varchi abilitati con scanner 3D CT.",
      electronicsNote_en: "Laptops and tablets may remain inside cabin bags on lanes with 3D CT equipment.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Droni ammessi solo come bagaglio a mano con batterie LiPo staccate e sotto i 100Wh.",
      dronePolicy_en: "Drones permitted strictly in cabin baggage with LiPo batteries detached and under 100Wh.",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Solo nel bagaglio a mano fino a 100Wh (max 2 unità). Severamente vietati nei bagagli da stiva.",
      powerbankPolicy_en: "In cabin baggage only up to 100Wh (max 2 units). Strictly prohibited in checked luggage.",
      officialSourceUrl: "https://www.edinburghairport.com/prepare/airport-security",
      lastVerifiedDate: "2026-11-20"
    },
    terminals: [
      {
      id: "main",
      name: "Main Passenger Terminal",
      transferInfo_it: "Terminal unico passeggeri integrato per voli del Regno Unito, rotte europee e collegamenti USA.",
      transferInfo_en: "Single integrated passenger terminal handling UK domestic, European, and direct transatlantic services."
    }
    ],
    airlines: [
      {
      airlineName: "EasyJet",
      iataCode: "U2",
      terminal: "Main Terminal",
      checkInZone: "Hall Partenze A"
    },
      {
      airlineName: "Ryanair",
      iataCode: "FR",
      terminal: "Main Terminal",
      checkInZone: "Hall Partenze B"
    },
      {
      airlineName: "British Airways",
      iataCode: "BA",
      terminal: "Main Terminal",
      checkInZone: "Hall Partenze C"
    }
    ],
    venues: [
      {
      id: "edi-dutyfree",
      name: "World Duty Free Edinburgh",
      category: "duty_free",
      terminal: "Main Terminal",
      location: "Partenze Airside",
      hours: "04:00 - 22:00",
      is24Hours: false,
      serviceType: "duty_free",
      highlightNote_it: "Vasta selezione di whisky scozzesi single malt, tessuti in tartan e cosmetici.",
      highlightNote_en: "Extensive Scotch single malt collection, tartan products, and duty-free goods."
    },
      {
      id: "edi-brewhouse",
      name: "The Sir Walter Scott Wetherspoon",
      category: "dining",
      terminal: "Main Terminal",
      location: "Airside Gate 12",
      hours: "04:30 - 22:30",
      isEarlyMorning: true,
      serviceType: "table_service",
      highlightNote_it: "Colazioni tradizionali scozzesi complete e birre tipiche alla spina.",
      highlightNote_en: "Full Scottish breakfast and local real ales on tap."
    }
    ],
    transports: [
      {
      id: "edi-tram",
      type: "train",
      name_it: "Edinburgh Trams",
      name_en: "Edinburgh Trams",
      duration: "32 min",
      frequency: "Ogni 7 min",
      estimatedCost: "8,50 £",
      pickupLocation_it: "Piazzale tram uscendo da Arrivi",
      pickupLocation_en: "Tram terminal directly outside Arrivals",
      details_it: "Tram diretto ogni 7 minuti dal terminal fino a Princes Street, St Andrew Square e Newhaven.",
      details_en: "Direct tram every 7 minutes from the terminal forecourt straight to Princes Street and St Andrew Square."
    },
      {
      id: "edi-bus",
      type: "bus",
      name_it: "Lothian Buses Airlink 100",
      name_en: "Lothian Buses Airlink 100",
      duration: "25 min",
      frequency: "Ogni 10 min (h24)",
      estimatedCost: "5,50 £",
      pickupLocation_it: "Corsia bus Stance 19 fronte Arrivi",
      pickupLocation_en: "Bus Stance 19 outside Arrivals",
      details_it: "Autobus espresso a due piani 24 ore su 24 per Waverley Bridge e centro città.",
      details_en: "24/7 double-decker express bus service to Waverley Bridge in Edinburgh city center."
    }
    ],
    amenities: [
      {
      id: "edi-wifi",
      category: "wifi",
      title_it: "Wi-Fi Gratuito Edimburgo",
      title_en: "Free Edinburgh Airport Wi-Fi",
      location_it: "Intero terminal",
      location_en: "Throughout the airport",
      details_it: "Rete Wi-Fi ad alta velocità gratuita con due ore di accesso libero rinnovabile.",
      details_en: "High-speed complimentary Wi-Fi available in two-hour renewable sessions."
    },
      {
      id: "edi-power",
      category: "power_charging",
      title_it: "Postazioni Ricarica Elettronica",
      title_en: "Electronic Device Charging Desks",
      location_it: "Lungo i corridoi dei gate",
      location_en: "Along gate departure piers",
      details_it: "Prese standard UK e porte USB disponibili gratuitamente.",
      details_en: "Free standard UK plugs and USB power slots.",
      availability: "moderate"
    }
    ],
    lastUpdated: "2026-11-20"
  },

  // REGNO UNITO - Aeroporto di Birmingham (BHX)
  BHX: {
    id: "bhx",
    iata: "BHX",
    icao: "EGBB",
    name_it: "Aeroporto di Birmingham",
    name_en: "Birmingham Airport",
    name_es: "Aeropuerto de Birmingham",
    city_it: "Birmingham",
    city_en: "Birmingham",
    city_es: "Birmingham",
    country_it: "Regno Unito",
    country_en: "United Kingdom",
    country_es: "Reino Unido",
    countryCode: "GB",
    officialWebsite: "https://www.birminghamairport.co.uk",
    coordinates: {
      lat: 52.4539,
      lng: -1.748
    },
    difficultyRating: 1,
    difficultyLabel_it: "Nuova area di sicurezza all’avanguardia e navetta Air-Rail gratuita",
    difficultyLabel_en: "State-of-the-art security hall with free Air-Rail monorail",
    averageSecurityWaitMin: 14,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Terminale unificato recentemente potenziato con nuova sala controlli di sicurezza centralizzata al primo piano. La monorotaia gratuita Air-Rail Link collega l’aeroporto alla stazione Birmingham International in 2 minuti.",
    navigationAdvice_en: "Unified terminal recently enhanced with a brand new centralized security screening hall on level 1. Free automated Air-Rail Link connects to Birmingham International train station in 2 minutes.",
    securityPolicy: {
      has3DScanners: true,
      scannersNote_it: "Scanner TC 3D Smiths Detection operativi nella nuova sala sicurezza. Vige il limite di 100ml per contenitore per direttiva UK.",
      scannersNote_en: "Smiths Detection 3D CT scanners operational in new security area. 100ml per container limit applies under UK regulation.",
      liquidsAllowance_it: "Massimo 100ml per singolo contenitore inserito in un sacchetto trasparente da 1 litro",
      liquidsAllowance_en: "Max 100ml per individual container placed inside a clear 1-litre plastic bag",
      liquidsMustBeRemoved: false,
      liquidsNote_it: "I liquidi fino a 100ml e i cosmetici possono rimanere nel bagaglio nelle corsie con scanner TC.",
      liquidsNote_en: "Liquids up to 100ml and toiletries can remain inside hand bags on CT scanner lanes.",
      electronicsInBag: true,
      electronicsNote_it: "Laptop, tablet ed ebook reader possono rimanere nei bagagli a mano senza estrazione.",
      electronicsNote_en: "Laptops, tablets, and e-readers can stay inside cabin bags without being taken out.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Droni ammessi esclusivamente in cabina con batterie LiPo sotto i 100Wh con poli isolati.",
      dronePolicy_en: "Drones permitted strictly in cabin bags with LiPo batteries below 100Wh with terminals protected.",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Ammessi solo nel bagaglio a mano fino a 100Wh. Proibito imbarcarli nella stiva.",
      powerbankPolicy_en: "Permitted only in carry-on baggage up to 100Wh. Prohibited in aircraft hold.",
      officialSourceUrl: "https://www.birminghamairport.co.uk/at-the-airport/security",
      lastVerifiedDate: "2026-11-20"
    },
    terminals: [
      {
      id: "main",
      name: "Main Terminal Building",
      transferInfo_it: "Terminal passeggeri unificato che serve collegamenti domestici, rotte verso l’Europa e voli di lungo raggio.",
      transferInfo_en: "Unified passenger terminal serving UK domestic flights, wide European networks, and long-haul routes."
    }
    ],
    airlines: [
      {
      airlineName: "Jet2.com",
      iataCode: "LS",
      terminal: "Main Terminal",
      checkInZone: "Area Check-in Zone A"
    },
      {
      airlineName: "Ryanair",
      iataCode: "FR",
      terminal: "Main Terminal",
      checkInZone: "Area Check-in Zone B"
    },
      {
      airlineName: "Emirates",
      iataCode: "EK",
      terminal: "Main Terminal",
      checkInZone: "Area Check-in Zone C"
    }
    ],
    venues: [
      {
      id: "bhx-dutyfree",
      name: "World Duty Free Birmingham",
      category: "duty_free",
      terminal: "Main Terminal",
      location: "Partenze Airside",
      hours: "04:00 - 22:00",
      is24Hours: false,
      serviceType: "duty_free",
      highlightNote_it: "Profumeria internazionale, orologi, distillati e cioccolatini premium.",
      highlightNote_en: "International perfumes, designer watches, premium spirits, and chocolates."
    },
      {
      id: "bhx-factorybar",
      name: "Factory Bar and Kitchen",
      category: "dining",
      terminal: "Main Terminal",
      location: "Airside Mezzanino",
      hours: "04:30 - 21:30",
      isEarlyMorning: true,
      serviceType: "table_service",
      highlightNote_it: "Burger artigianali, colazioni all’inglese e birre regionali.",
      highlightNote_en: "Artisan burgers, hearty English breakfasts, and regional craft beers."
    }
    ],
    transports: [
      {
      id: "bhx-train",
      type: "train",
      name_it: "Air-Rail Link + West Midlands Trains",
      name_en: "Air-Rail Link + West Midlands Trains",
      duration: "12 min",
      frequency: "Ogni 8 min",
      estimatedCost: "4,20 £",
      pickupLocation_it: "Stazione Air-Rail Link Piano 1",
      pickupLocation_en: "Air-Rail Link station Level 1",
      details_it: "Monorotaia gratuita di 2 minuti per Birmingham International e treno diretto per Birmingham New Street.",
      details_en: "Free 2-minute Air-Rail Link monorail to Birmingham International station, then direct train to New Street."
    },
      {
      id: "bhx-bus",
      type: "bus",
      name_it: "National Express West Midlands (Bus X1)",
      name_en: "National Express West Midlands (Bus X1)",
      duration: "35 min",
      frequency: "Ogni 15 min",
      estimatedCost: "2,60 £",
      pickupLocation_it: "Fermata bus uscite Piano Terra",
      pickupLocation_en: "Bus terminal outside Ground Floor",
      details_it: "Autobus espresso Linea X1 per il centro città di Birmingham e Coventry.",
      details_en: "Line X1 express bus connecting the airport to Birmingham city center and Coventry."
    }
    ],
    amenities: [
      {
      id: "bhx-wifi",
      category: "wifi",
      title_it: "Wi-Fi Gratuito Birmingham",
      title_en: "Free Birmingham Airport Wi-Fi",
      location_it: "Intero terminal passeggeri",
      location_en: "Throughout passenger terminal",
      details_it: "Wi-Fi gratuito illimitato disponibile in tutta l’aerostazione.",
      details_en: "Free unlimited Wi-Fi available throughout the terminal building."
    },
      {
      id: "bhx-power",
      category: "power_charging",
      title_it: "Punti di Ricarica Dispositivi",
      title_en: "Device Charging Points",
      location_it: "Aree d’attesa gate d’imbarco",
      location_en: "Departure gate waiting areas",
      details_it: "Prese di alimentazione e porte USB per caricare telefoni e computer.",
      details_en: "Power outlets and USB points to recharge phones and laptops.",
      availability: "moderate"
    }
    ],
    lastUpdated: "2026-11-20"
  },

  // FRANCIA - Aeroporto di Nizza Costa Azzurra (NCE)
  NCE: {
    id: "nce",
    iata: "NCE",
    icao: "LFMN",
    name_it: "Aeroporto di Nizza Costa Azzurra",
    name_en: "Nice Côte d’Azur Airport",
    name_es: "Aeropuerto de Niza Costa Azul",
    city_it: "Nizza",
    city_en: "Nice",
    city_es: "Niza",
    country_it: "Francia",
    country_en: "France",
    country_es: "Francia",
    countryCode: "FR",
    officialWebsite: "https://www.nice.aeroport.fr",
    coordinates: {
      lat: 43.6584,
      lng: 7.2159
    },
    difficultyRating: 2,
    difficultyLabel_it: "Due terminal costieri con linea tramway diretta per il porto",
    difficultyLabel_en: "Two seaside terminals with direct tramway lines to the port",
    averageSecurityWaitMin: 14,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "L’aeroporto dispone di due terminal (T1 e T2) collegati da una navetta tram gratuita. I controlli di sicurezza sono situati al primo piano di ciascun terminal. La vista panoramica sul mare è spettacolare all’atterraggio.",
    navigationAdvice_en: "The airport has two passenger terminals (T1 and T2) connected by a free tram shuttle. Security checkpoints are situated on level 1 of each building. Beautiful coastal approaches on landing.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Scanner radiogeni convenzionali con corsie prioritari Nice Access. Liquidi ed elettronica vanno estratti.",
      scannersNote_en: "Standard X-ray scanners with Nice Access priority lanes. Liquids and electronics must be removed.",
      liquidsAllowance_it: "Massimo 100ml per flacone in sacchetto trasparente richiudibile da 1 litro",
      liquidsAllowance_en: "Max 100ml per bottle in a transparent resealable 1-litre plastic bag",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "I contenitori oltre i 100ml non sono consentiti ai controlli e vanno inseriti nel bagaglio da stiva.",
      liquidsNote_en: "Containers exceeding 100ml are prohibited at security screening and must travel in hold luggage.",
      electronicsInBag: false,
      electronicsNote_it: "Laptop, computer portatili e tablet devono essere estratti e collocati nelle vaschette.",
      electronicsNote_en: "Laptops, portable computers, and tablets must be removed and placed in screening trays.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Droni ammessi nel bagaglio a mano con batterie LiPo sotto i 100Wh con contatti protetti.",
      dronePolicy_en: "Drones permitted in carry-on baggage with LiPo batteries under 100Wh with terminals protected.",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Ammessi esclusivamente nel bagaglio a mano fino a 100Wh. Vietati nella stiva.",
      powerbankPolicy_en: "Permitted strictly in cabin baggage up to 100Wh. Forbidden from checked aircraft hold.",
      officialSourceUrl: "https://www.nice.aeroport.fr/passagers/preparer-son-voyage/formalites-et-surete",
      lastVerifiedDate: "2026-11-20"
    },
    terminals: [
      {
      id: "t1",
      name: "Terminal 1",
      transferInfo_it: "Terminal per molte compagnie europee, vettori low cost e collegamenti internazionali.",
      transferInfo_en: "Terminal serving several European carriers, low-cost airlines, and international flights."
    },
      {
      id: "t2",
      name: "Terminal 2",
      transferInfo_it: "Terminal utilizzato da Air France, easyJet e compagnie dell’alleanza SkyTeam.",
      transferInfo_en: "Terminal used by Air France, easyJet, and SkyTeam alliance member airlines."
    }
    ],
    airlines: [
      {
      airlineName: "Air France",
      iataCode: "AF",
      terminal: "Terminal 2",
      checkInZone: "Hall Partenze T2"
    },
      {
      airlineName: "EasyJet",
      iataCode: "U2",
      terminal: "Terminal 2",
      checkInZone: "Hall Partenze T2"
    },
      {
      airlineName: "British Airways",
      iataCode: "BA",
      terminal: "Terminal 1",
      checkInZone: "Hall Partenze T1"
    }
    ],
    venues: [
      {
      id: "nce-dutyfree",
      name: "Aelia Duty Free Nice",
      category: "duty_free",
      terminal: "Terminal 2",
      location: "Partenze Airside",
      hours: "05:00 - 22:00",
      is24Hours: false,
      serviceType: "duty_free",
      highlightNote_it: "Profumi francesi di Grasse, saponi di Provenza e champagne di prestigio.",
      highlightNote_en: "Grasse French perfumery, Provençal artisanal soaps, and prestigious champagne."
    },
      {
      id: "nce-chezpipo",
      name: "Chez Pipo Socca Bar",
      category: "cafe",
      terminal: "Terminal 1",
      location: "Airside Gate B",
      hours: "06:00 - 21:30",
      serviceType: "coffee_snack",
      highlightNote_it: "La celebre socca nizzarda calda, pissaladière e caffè espresso.",
      highlightNote_en: "Famous traditional warm Nice socca chickpea pancake and pissaladière."
    }
    ],
    transports: [
      {
      id: "nce-tram",
      type: "train",
      name_it: "Lignes d’Azur Tramway (Lignes 2 & 3)",
      name_en: "Lignes d’Azur Tramway (Lines 2 & 3)",
      duration: "26 min",
      frequency: "Ogni 8 min",
      estimatedCost: "1,70 €",
      pickupLocation_it: "Banchine tram esterne T1 e T2",
      pickupLocation_en: "Outdoor tram stations outside T1 & T2",
      details_it: "Il tram L2 collega entrambi i terminal a Jean Médecin e Port Lympia ogni 8 minuti.",
      details_en: "Tram line L2 connects both terminals directly to central Jean Médecin and Port Lympia every 8 minutes."
    },
      {
      id: "nce-zou",
      type: "bus",
      name_it: "ZOU! Express Bus Cannes & Monaco",
      name_en: "ZOU! Express Coach Cannes & Monaco",
      duration: "45 min",
      frequency: "Ogni 30 min",
      estimatedCost: "19,00 €",
      pickupLocation_it: "Piazzale bus terminal arrivi",
      pickupLocation_en: "Bus bays outside arrivals concourse",
      details_it: "Autobus espressi regionali ZOU! diretti verso Cannes (Linea 81) e Monaco/Menton (Linea 80).",
      details_en: "Regional express coaches running directly to Cannes (Line 81) and Monaco (Line 80)."
    }
    ],
    amenities: [
      {
      id: "nce-wifi",
      category: "wifi",
      title_it: "Wi-Fi Gratuito Nizza",
      title_en: "Free Nice Airport Wi-Fi",
      location_it: "Terminal 1 e Terminal 2",
      location_en: "Terminal 1 and Terminal 2 buildings",
      details_it: "Rete Wi-Fi ad alta velocità gratuita senza limiti di tempo in tutta l’aerostazione.",
      details_en: "Free unlimited high-speed Wi-Fi network throughout both passenger terminals."
    },
      {
      id: "nce-water",
      category: "water_refill",
      title_it: "Erogatori Acqua Potabile",
      title_en: "Drinking Water Fountains",
      location_it: "Uscite controlli sicurezza e gate",
      location_en: "Post-security checkpoint exits and gates",
      details_it: "Fontanelle ecologiche per riempire borracce termiche prima dell’imbarco.",
      details_en: "Eco-friendly water points for refilling reusable bottles before boarding.",
      availability: "abundant"
    }
    ],
    lastUpdated: "2026-11-20"
  },

  // FRANCIA - Aeroporto di Lione Saint-Exupéry (LYS)
  LYS: {
    id: "lys",
    iata: "LYS",
    icao: "LFLL",
    name_it: "Aeroporto di Lione Saint-Exupéry",
    name_en: "Lyon–Saint-Exupéry Airport",
    name_es: "Aeropuerto de Lyon-Saint Exupéry",
    city_it: "Lione",
    city_en: "Lyon",
    city_es: "Lyon",
    country_it: "Francia",
    country_en: "France",
    country_es: "Francia",
    countryCode: "FR",
    officialWebsite: "https://www.lyonaeroports.com",
    coordinates: {
      lat: 45.7256,
      lng: 5.0811
    },
    difficultyRating: 2,
    difficultyLabel_it: "Hub aeroportuale e stazione TGV ad alta velocità Santiago Calatrava",
    difficultyLabel_en: "Major hub with Santiago Calatrava high-speed TGV rail station",
    averageSecurityWaitMin: 15,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Due terminal passeggeri principali (T1 e T2) uniti dal centro commerciale Le Centre. La spettacolare stazione TGV progettata da Santiago Calatrava è raggiungibile a piedi tramite un ponte coperto in 5 minuti.",
    navigationAdvice_en: "Two main passenger terminals (T1 and T2) linked via the Le Centre commercial concourse. The stunning Santiago Calatrava TGV railway station is accessible via a covered pedestrian bridge in 5 minutes.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Scanner radiogeni tradizionali con corsie automatizzate. Liquidi ed elettronica vanno estratti nelle vaschette.",
      scannersNote_en: "Traditional X-ray screening with automated tray return. Liquids and electronics must be separated.",
      liquidsAllowance_it: "Massimo 100ml per contenitore in sacchetto di plastica trasparente da 1 litro",
      liquidsAllowance_en: "Max 100ml per container in a transparent resealable 1-litre plastic bag",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "Flaconi e contenitori oltre i 100ml non sono ammessi al controllo di sicurezza e devono andare in stiva.",
      liquidsNote_en: "Bottles and containers larger than 100ml are strictly prohibited through security checkpoints.",
      electronicsInBag: false,
      electronicsNote_it: "Portatili, tablet e altri dispositivi elettronici di grandi dimensioni devono essere estratti.",
      electronicsNote_en: "Laptops, tablets, and large electronics must be removed from bags for individual screening.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Droni ammessi nel bagaglio a mano con batterie LiPo staccate e protette entro i 100Wh.",
      dronePolicy_en: "Drones permitted in cabin luggage only with batteries under 100Wh removed and safely insulated.",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Solo nel bagaglio a mano fino a 100Wh. Proibito il trasporto nella stiva dell’aereo.",
      powerbankPolicy_en: "Cabin luggage only up to 100Wh. Strictly prohibited inside checked baggage in the hold.",
      officialSourceUrl: "https://www.lyonaeroports.com/preparer-son-voyage/surete-et-controles",
      lastVerifiedDate: "2026-11-20"
    },
    terminals: [
      {
      id: "t1",
      name: "Terminal 1",
      transferInfo_it: "Grande terminal moderno circolare per rotte internazionali, europee e voli a basso costo.",
      transferInfo_en: "Large circular modern terminal serving international flights, European network, and low-cost carriers."
    },
      {
      id: "t2",
      name: "Terminal 2",
      transferInfo_it: "Terminal dedicato principalmente ai voli di Air France e delle compagnie partner SkyTeam.",
      transferInfo_en: "Terminal dedicated primarily to Air France and partner SkyTeam alliance flight operations."
    }
    ],
    airlines: [
      {
      airlineName: "Air France",
      iataCode: "AF",
      terminal: "Terminal 2",
      checkInZone: "Area Check-in T2"
    },
      {
      airlineName: "EasyJet",
      iataCode: "U2",
      terminal: "Terminal 1",
      checkInZone: "Area Check-in T1 Hall B"
    },
      {
      airlineName: "Lufthansa",
      iataCode: "LH",
      terminal: "Terminal 1",
      checkInZone: "Area Check-in T1 Hall A"
    }
    ],
    venues: [
      {
      id: "lys-dutyfree",
      name: "Aelia Duty Free Lyon",
      category: "duty_free",
      terminal: "Terminal 1",
      location: "Partenze Place des Lumières",
      hours: "04:30 - 21:30",
      is24Hours: false,
      serviceType: "duty_free",
      highlightNote_it: "Specialità gastronomiche lionesi, praline rosa, vini della Valle del Rodano.",
      highlightNote_en: "Lyon gourmet delicacies, pink pralines, and Rhône Valley vintage wines."
    },
      {
      id: "lys-bouchon",
      name: "Bouchon Lyonnais & Bar",
      category: "dining",
      terminal: "Terminal 1",
      location: "Airside Piano 1",
      hours: "06:00 - 22:00",
      serviceType: "table_service",
      highlightNote_it: "Piatti tradizionali della cucina lionese con servizio al tavolo.",
      highlightNote_en: "Traditional Lyonnaise bistro fare with comfortable seated table service."
    }
    ],
    transports: [
      {
      id: "lys-rhonexpress",
      type: "train",
      name_it: "Rhônexpress Tram-Train",
      name_en: "Rhônexpress Tram-Train",
      duration: "29 min",
      frequency: "Ogni 15 min",
      estimatedCost: "16,70 €",
      pickupLocation_it: "Stazione Rhônexpress tra T1 e stazione TGV",
      pickupLocation_en: "Rhônexpress platform between T1 and TGV station",
      details_it: "Tram-treno rapido con partenze ogni 15 minuti che collega l’aeroporto alla stazione di Lione Part-Dieu.",
      details_en: "High-speed tram-train departing every 15 minutes connecting directly to Lyon Part-Dieu rail station."
    },
      {
      id: "lys-tgv",
      type: "train",
      name_it: "SNCF TGV Gare Saint-Exupéry",
      name_en: "SNCF TGV Gare Saint-Exupéry",
      duration: "30 min",
      frequency: "Secondo orari treni",
      estimatedCost: "25,00 €",
      pickupLocation_it: "Gare TGV collegata da passerella mobile",
      pickupLocation_en: "TGV station connected via moving walkway bridge",
      details_it: "Treni TGV ad alta velocità diretti verso Parigi, Marsiglia, Torino e Milano dalla stazione aeroportuale.",
      details_en: "High-speed TGV rail services departing directly from the airport station towards Paris, Marseille, and Milan."
    }
    ],
    amenities: [
      {
      id: "lys-wifi",
      category: "wifi",
      title_it: "Wi-Fi Gratuito Lione",
      title_en: "Free Lyon Airport Wi-Fi",
      location_it: "Tutti i terminal",
      location_en: "Throughout airport terminals",
      details_it: "Wi-Fi gratuito ad alta velocità illimitato disponibile in tutta la struttura.",
      details_en: "Unlimited free high-speed Wi-Fi available throughout the terminal complex."
    },
      {
      id: "lys-power",
      category: "power_charging",
      title_it: "Aree Ricarica Dispositivi",
      title_en: "Device Charging Spaces",
      location_it: "Place des Lumières e gate d’imbarco",
      location_en: "Place des Lumières and departure lounges",
      details_it: "Tavoli di lavoro cablati con prese 230V e porte USB.",
      details_en: "Work tables with integrated European power sockets and USB ports.",
      availability: "abundant"
    }
    ],
    lastUpdated: "2026-11-20"
  },

  // FRANCIA - Aeroporto di Marsiglia Provenza (MRS)
  MRS: {
    id: "mrs",
    iata: "MRS",
    icao: "LFML",
    name_it: "Aeroporto di Marsiglia Provenza",
    name_en: "Marseille Provence Airport",
    name_es: "Aeropuerto de Marsella-Provenza",
    city_it: "Marsiglia",
    city_en: "Marseille",
    city_es: "Marsella",
    country_it: "Francia",
    country_en: "France",
    country_es: "Francia",
    countryCode: "FR",
    officialWebsite: "https://www.marseille.aeroport.fr",
    coordinates: {
      lat: 43.4393,
      lng: 5.2214
    },
    difficultyRating: 2,
    difficultyLabel_it: "Nuovo Terminal 1 rinnovato e navetta rapida per Saint-Charles",
    difficultyLabel_en: "Renovated Terminal 1 flagship with rapid Saint-Charles shuttle",
    averageSecurityWaitMin: 14,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Due terminal passeggeri: Terminal 1 (completamente rinnovato con il nuovo molo Cuor di Terminal) e Terminal 2 dedicato ai vettori low cost. La stazione ferroviaria Vitrolles Aéroport è collegata da un bus navetta continuo in 5 minuti.",
    navigationAdvice_en: "Two passenger terminals: Terminal 1 (fully renovated with the new Coeur d’Aéroport concourse) and Terminal 2 dedicated to low-cost airlines. Vitrolles train station is served by a 5-minute continuous shuttle.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Scanner radiogeni convenzionali con gestione fluida delle code. Liquidi ed elettronica vanno rimossi.",
      scannersNote_en: "Conventional X-ray screening with smooth queue management. Liquids and electronics must be separated.",
      liquidsAllowance_it: "Massimo 100ml per flacone all’interno di un sacchetto trasparente da 1 litro",
      liquidsAllowance_en: "Max 100ml per bottle inside a single transparent resealable 1-litre plastic bag",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "Qualsiasi liquido in flaconi superiori a 100ml deve essere imbarcato nella stiva.",
      liquidsNote_en: "Any liquid container exceeding 100ml must be checked into hold luggage.",
      electronicsInBag: false,
      electronicsNote_it: "Computer portatili e tablet devono essere estratti dal bagaglio e posizionati nelle vaschette.",
      electronicsNote_en: "Laptops, tablets, and e-readers must be extracted from hand bags and placed into trays.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Droni ammessi solo in cabina con batterie LiPo sotto i 100Wh con morsetti isolati.",
      dronePolicy_en: "Drones permitted in cabin luggage only with LiPo batteries below 100Wh and terminals protected.",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Ammessi solo nel bagaglio a mano fino a 100Wh. Vietati rigorosamente nel bagaglio registrato.",
      powerbankPolicy_en: "Permitted in carry-on baggage only up to 100Wh. Strictly prohibited in checked baggage.",
      officialSourceUrl: "https://www.marseille.aeroport.fr/passagers/preparer-son-voyage/surete",
      lastVerifiedDate: "2026-11-20"
    },
    terminals: [
      {
      id: "t1",
      name: "Terminal 1",
      transferInfo_it: "Terminal principale moderno per voli internazionali, compagnie di bandiera e collegamenti per il Maghreb.",
      transferInfo_en: "Main modernized terminal for international carriers, legacy airlines, and North African routes."
    },
      {
      id: "t2",
      name: "Terminal 2",
      transferInfo_it: "Terminal dedicato a partenze rapide punto-a-punto di Ryanair, easyJet e Volotea.",
      transferInfo_en: "Terminal dedicated to rapid point-to-point operations for Ryanair, easyJet, and Volotea."
    }
    ],
    airlines: [
      {
      airlineName: "Air France",
      iataCode: "AF",
      terminal: "Terminal 1",
      checkInZone: "Hall A"
    },
      {
      airlineName: "Ryanair",
      iataCode: "FR",
      terminal: "Terminal 2",
      checkInZone: "Hall Partenze T2"
    },
      {
      airlineName: "Corsair",
      iataCode: "SS",
      terminal: "Terminal 1",
      checkInZone: "Hall B"
    }
    ],
    venues: [
      {
      id: "mrs-dutyfree",
      name: "Aelia Duty Free Marseille",
      category: "duty_free",
      terminal: "Terminal 1",
      location: "Partenze Cœur d’Aéroport",
      hours: "04:30 - 22:30",
      is24Hours: false,
      serviceType: "duty_free",
      highlightNote_it: "Sapone di Marsiglia certificato, pastis provenzale e profumi.",
      highlightNote_en: "Authentic Savon de Marseille, Provençal pastis, and perfumes."
    },
      {
      id: "mrs-calanque",
      name: "Café de la Rade Provençal",
      category: "cafe",
      terminal: "Terminal 1",
      location: "Airside Gate 20",
      hours: "05:00 - 22:00",
      isEarlyMorning: true,
      serviceType: "coffee_snack",
      highlightNote_it: "Croissant caldi, caffè espresso e snack mediterranei veloci.",
      highlightNote_en: "Warm croissants, freshly brewed espresso, and Mediterranean snacks."
    }
    ],
    transports: [
      {
      id: "mrs-navette91",
      type: "bus",
      name_it: "Navette L91 Marseille Saint-Charles",
      name_en: "L91 Express Shuttle Marseille Saint-Charles",
      duration: "25 min",
      frequency: "Ogni 10-15 min",
      estimatedCost: "10,00 €",
      pickupLocation_it: "Banchina bus antistante T1 Arrivi",
      pickupLocation_en: "Bus platform outside T1 Arrivals",
      details_it: "Navetta bus rapida con partenze ogni 10-15 minuti diretta alla stazione di Marsiglia Saint-Charles.",
      details_en: "Express shuttle coach running every 10-15 minutes direct to central Marseille Saint-Charles station."
    },
      {
      id: "mrs-train",
      type: "train",
      name_it: "SNCF TER Vitrolles Aéroport",
      name_en: "SNCF TER Vitrolles Airport Rail",
      duration: "20 min",
      frequency: "Ogni 30 min",
      estimatedCost: "6,20 €",
      pickupLocation_it: "Stazione Vitrolles via navetta bus gratuita",
      pickupLocation_en: "Vitrolles station via free bus link",
      details_it: "Treni regionali TER dalla vicina stazione di Vitrolles (raggiungibile in 5 min con navetta gratuita).",
      details_en: "TER regional trains from nearby Vitrolles station (linked via free 5-minute shuttle bus)."
    }
    ],
    amenities: [
      {
      id: "mrs-wifi",
      category: "wifi",
      title_it: "Wi-Fi Gratuito Marsiglia",
      title_en: "Free Marseille Airport Wi-Fi",
      location_it: "Terminal 1 e Terminal 2",
      location_en: "Across T1 and T2 terminals",
      details_it: "Wi-Fi gratuito ad alta velocità illimitato disponibile in tutti i moli d’imbarco.",
      details_en: "Free unlimited high-speed Wi-Fi available across all boarding gates."
    },
      {
      id: "mrs-power",
      category: "power_charging",
      title_it: "Colonnine Ricarica Dispositivi",
      title_en: "Device Charging Towers",
      location_it: "Presso i gate d’imbarco T1 e T2",
      location_en: "Boarding gate areas T1 and T2",
      details_it: "Prese per ricaricare smartphone, computer e powerbank.",
      details_en: "Outlets and USB ports to recharge mobile devices.",
      availability: "moderate"
    }
    ],
    lastUpdated: "2026-11-20"
  },

  // SVIZZERA - Aeroporto di Ginevra-Cointrin (GVA)
  GVA: {
    id: "gva",
    iata: "GVA",
    icao: "LSGG",
    name_it: "Aeroporto di Ginevra-Cointrin",
    name_en: "Geneva Cointrin Airport",
    name_es: "Aeropuerto de Ginebra",
    city_it: "Ginevra",
    city_en: "Geneva",
    city_es: "Ginebra",
    country_it: "Svizzera",
    country_en: "Switzerland",
    country_es: "Suiza",
    countryCode: "CH",
    officialWebsite: "https://www.gva.ch",
    coordinates: {
      lat: 46.2381,
      lng: 6.1089
    },
    difficultyRating: 2,
    difficultyLabel_it: "Scorrevole con settore francese e treno FFS gratuito per la città",
    difficultyLabel_en: "Smooth hub with French sector and free 7-min SBB train to town",
    averageSecurityWaitMin: 12,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Terminal principale T1 con ala est modernizzata e settore francese separato per voli interni alla Francia. La stazione ferroviaria FFS dell’aeroporto è direttamente collegata al terminal con treni frequenti.",
    navigationAdvice_en: "Main Terminal T1 with modernized East Wing and dedicated French Sector for domestic French flights. SBB airport train station is directly integrated into the arrivals concourse.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Scanner radiogeni convenzionali ad alta capacità. Obbligatorio estrarre liquidi e computer portatili.",
      scannersNote_en: "High-throughput standard X-ray screening. Liquids and portable computers must be extracted into trays.",
      liquidsAllowance_it: "Massimo 100ml per contenitore in sacchetto trasparente richiudibile da 1 litro",
      liquidsAllowance_en: "Max 100ml per container in a transparent resealable 1-litre plastic bag",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "Tutti i contenitori superiori a 100ml sono vietati al controllo di sicurezza.",
      liquidsNote_en: "All containers exceeding 100ml are prohibited through security gates.",
      electronicsInBag: false,
      electronicsNote_it: "Portatili, tablet e fotocamere reflex devono essere estratti e scansionati separatamente.",
      electronicsNote_en: "Laptops, tablets, and cameras must be removed and screened in separate trays.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Droni consentiti in cabina con batterie LiPo sotto i 100Wh con morsetti isolati.",
      dronePolicy_en: "Drones permitted in cabin luggage with batteries below 100Wh and terminals protected.",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Solo nel bagaglio a mano fino a 100Wh. Vietato imbarcarli nella stiva bagagli.",
      powerbankPolicy_en: "Cabin baggage only up to 100Wh. Strictly prohibited in checked aircraft hold.",
      officialSourceUrl: "https://www.gva.ch/en/Site/Passagers/Preparation-voyage/Formalites-Surete/Controle-surete",
      lastVerifiedDate: "2026-11-20"
    },
    terminals: [
      {
      id: "t1",
      name: "Terminal 1",
      transferInfo_it: "Terminal principale passeggeri con moli d’imbarco A, B, C e la nuova moderna Ala Est per i voli a lungo raggio.",
      transferInfo_en: "Main passenger terminal with piers A, B, C and the modern East Wing for long-haul intercontinental flights."
    }
    ],
    airlines: [
      {
      airlineName: "SWISS",
      iataCode: "LX",
      terminal: "Terminal 1",
      checkInZone: "Settore Svizzero Banchi 20-40"
    },
      {
      airlineName: "EasyJet",
      iataCode: "U2",
      terminal: "Terminal 1",
      checkInZone: "Settore Svizzero Banchi 50-70"
    },
      {
      airlineName: "Air France",
      iataCode: "AF",
      terminal: "Terminal 1 (Secteur Français)",
      checkInZone: "Settore Francese"
    }
    ],
    venues: [
      {
      id: "gva-dutyfree",
      name: "Aelia Duty Free Geneva",
      category: "duty_free",
      terminal: "Terminal 1",
      location: "Partenze Airside",
      hours: "05:30 - 21:30",
      is24Hours: false,
      serviceType: "duty_free",
      highlightNote_it: "Cioccolato svizzero artigianale, orologeria d’alta gamma e cosmetici.",
      highlightNote_en: "Swiss artisanal chocolates, luxury timepieces, and duty-free beauty items."
    },
      {
      id: "gva-chalet",
      name: "Le Chalet Suisse & Chocolats",
      category: "dining",
      terminal: "Terminal 1",
      location: "Airside Mezzanino",
      hours: "06:00 - 22:00",
      serviceType: "table_service",
      highlightNote_it: "Fonduta svizzera, raclette e specialità alpine tradizionali.",
      highlightNote_en: "Authentic Swiss cheese fondue, raclette, and alpine specialties."
    }
    ],
    transports: [
      {
      id: "gva-train",
      type: "train",
      name_it: "CFF SBB FFS Train",
      name_en: "CFF SBB FFS Airport Train",
      duration: "7 min",
      frequency: "Ogni 12 min",
      estimatedCost: "Gratuito / 3,50 CHF",
      pickupLocation_it: "Stazione ferroviaria integrata sotterranea",
      pickupLocation_en: "Underground integrated airport train station",
      details_it: "Treni FFS diretti ogni 12 minuti per la stazione centrale di Genève-Cornavin (biglietto gratuito al ritiro bagagli).",
      details_en: "Direct SBB trains every 12 minutes to central Genève-Cornavin station (free transit ticket available at baggage claim)."
    },
      {
      id: "gva-bus",
      type: "bus",
      name_it: "TPG Bus (Lignes 5, 10, 28)",
      name_en: "TPG City Buses (Lines 5, 10, 28)",
      duration: "20 min",
      frequency: "Ogni 10 min",
      estimatedCost: "3,00 CHF",
      pickupLocation_it: "Piazzale bus Piano Arrivi",
      pickupLocation_en: "Bus terminal arrivals forecourt",
      details_it: "Linee urbane TPG per il centro, le Nazioni Unite (Place des Nations) e Carouge.",
      details_en: "TPG city buses serving downtown Geneva, the United Nations (Place des Nations), and Carouge."
    }
    ],
    amenities: [
      {
      id: "gva-wifi",
      category: "wifi",
      title_it: "Wi-Fi Gratuito GVA",
      title_en: "Free GVA Wi-Fi",
      location_it: "Intero terminal",
      location_en: "Throughout the airport",
      details_it: "Wi-Fi gratuito \"GVA-FREE-WIFI\" con due ore di connessione gratuita ad alta velocità.",
      details_en: "Free Wi-Fi \"GVA-FREE-WIFI\" offering two hours of complimentary high-speed connectivity."
    },
      {
      id: "gva-power",
      category: "power_charging",
      title_it: "Postazioni Ricarica Dispositivi",
      title_en: "Work & Charge Stations",
      location_it: "Ala Est e moli A, B, C",
      location_en: "East Wing and Piers A, B, C",
      details_it: "Tavoli di lavoro silenziosi con prese svizzere, europee e USB.",
      details_en: "Quiet workspaces featuring Swiss, European, and USB charging outlets.",
      availability: "abundant"
    }
    ],
    lastUpdated: "2026-11-20"
  },

  // SVIZZERA - EuroAirport Basilea-Mulhouse-Friburgo (BSL)
  BSL: {
    id: "bsl",
    iata: "BSL",
    icao: "LFSB",
    name_it: "EuroAirport Basilea-Mulhouse-Friburgo",
    name_en: "EuroAirport Basel Mulhouse Freiburg",
    name_es: "EuroAirport Basilea-Mulhouse-Friburgo",
    city_it: "Basilea",
    city_en: "Basel",
    city_es: "Basilea",
    country_it: "Svizzera",
    country_en: "Switzerland",
    country_es: "Suiza",
    countryCode: "CH",
    officialWebsite: "https://www.euroairport.com",
    coordinates: {
      lat: 47.59,
      lng: 7.5292
    },
    difficultyRating: 2,
    difficultyLabel_it: "Aeroporto binazionale franco-svizzero unico al mondo",
    difficultyLabel_en: "Unique binational French-Swiss airport with dual national exits",
    averageSecurityWaitMin: 12,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Struttura binazionale suddivisa fisicamente in Settore Svizzero (CH) e Settore Francese (F). È possibile passare liberamente da un settore all’altro al piano partenze prima dei controlli. I bus per Basilea partono dal lato svizzero, quelli per Saint-Louis dal lato francese.",
    navigationAdvice_en: "Binational passenger hub physically split into Swiss (CH) and French (F) sectors. Travelers can cross between sectors on the departure floor before security. Basel buses leave from the Swiss side, French shuttles from the French side.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Scanner radiogeni convenzionali. Liquidi ed elettronica devono essere riposti separatamente nelle vaschette.",
      scannersNote_en: "Conventional X-ray screening. Liquids and electronic items must be placed into separate trays.",
      liquidsAllowance_it: "Massimo 100ml per contenitore all’interno di un sacchetto trasparente da 1 litro",
      liquidsAllowance_en: "Max 100ml per container inside a single clear 1-litre resealable bag",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "Flaconi di capienza oltre 100ml non sono consentiti ai controlli e vanno inseriti nei bagagli da stiva.",
      liquidsNote_en: "Bottles with capacity exceeding 100ml are not allowed through security and must be checked in.",
      electronicsInBag: false,
      electronicsNote_it: "Laptop, computer portatili e tablet vanno estratti e controllati separatamente.",
      electronicsNote_en: "Laptops, computers, and tablets must be removed and inspected separately.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Droni ammessi nel bagaglio a mano con batterie entro i 100Wh con poli isolati.",
      dronePolicy_en: "Drones permitted in cabin luggage with batteries under 100Wh with terminals protected.",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Solo nel bagaglio a mano fino a 100Wh. Vietato il trasporto nel bagaglio da stiva.",
      powerbankPolicy_en: "Cabin luggage only up to 100Wh. Forbidden in checked hold baggage.",
      officialSourceUrl: "https://www.euroairport.com/en/passengers/travel-preparation/security-controls.html",
      lastVerifiedDate: "2026-11-20"
    },
    terminals: [
      {
      id: "main",
      name: "Terminal EuroAirport",
      transferInfo_it: "Terminal passeggeri unificato a due facciate nazionali con partenze congiunte nell’area transiti airside.",
      transferInfo_en: "Unified passenger terminal with dual national customs forecourts merging into joint airside departure gates."
    }
    ],
    airlines: [
      {
      airlineName: "EasyJet",
      iataCode: "U2",
      terminal: "EuroAirport",
      checkInZone: "Hall Partenze Svizzero / Francese"
    },
      {
      airlineName: "Wizz Air",
      iataCode: "W6",
      terminal: "EuroAirport",
      checkInZone: "Hall Partenze Francese"
    },
      {
      airlineName: "Lufthansa",
      iataCode: "LH",
      terminal: "EuroAirport",
      checkInZone: "Hall Partenze Svizzero"
    }
    ],
    venues: [
      {
      id: "bsl-dutyfree",
      name: "EuroAirport Duty Free",
      category: "duty_free",
      terminal: "EuroAirport",
      location: "Partenze Airside",
      hours: "04:30 - 22:00",
      is24Hours: false,
      serviceType: "duty_free",
      highlightNote_it: "Cioccolato svizzero, formaggi alsaziani e vini d’Alsazia.",
      highlightNote_en: "Fine Swiss chocolates, Alsatian cheeses, and regional wines."
    },
      {
      id: "bsl-bistro",
      name: "Tri-National Food Plaza",
      category: "cafe",
      terminal: "EuroAirport",
      location: "Airside Gate 30",
      hours: "05:00 - 21:30",
      isEarlyMorning: true,
      serviceType: "coffee_snack",
      highlightNote_it: "Pretzel freschi, panini svizzeri e caffè espresso.",
      highlightNote_en: "Fresh pretzels, Swiss sandwiches, and espresso coffee."
    }
    ],
    transports: [
      {
      id: "bsl-bus50",
      type: "bus",
      name_it: "BVB Bus 50 (Settore Svizzero)",
      name_en: "BVB Bus 50 (Swiss Sector)",
      duration: "17 min",
      frequency: "Ogni 7 min",
      estimatedCost: "4,70 CHF",
      pickupLocation_it: "Piazzale arrivi settore svizzero",
      pickupLocation_en: "Arrivals forecourt Swiss sector",
      details_it: "Bus espresso BVB 50 dal piazzale svizzero alla stazione ferroviaria di Basilea FFS (Basel SBB) ogni 7 minuti.",
      details_en: "Express BVB Bus 50 from Swiss exit to Basel SBB central railway station every 7 minutes."
    },
      {
      id: "bsl-distribus",
      type: "bus",
      name_it: "Distribus Ligne 11 (Settore Francese)",
      name_en: "Distribus Line 11 (French Sector)",
      duration: "10 min",
      frequency: "Ogni 15-30 min",
      estimatedCost: "2,50 €",
      pickupLocation_it: "Piazzale arrivi settore francese",
      pickupLocation_en: "Arrivals forecourt French sector",
      details_it: "Bus Distribus 11 dal piazzale francese alla stazione SNCF di Saint-Louis.",
      details_en: "Distribus 11 bus from French exit to Saint-Louis SNCF train station."
    }
    ],
    amenities: [
      {
      id: "bsl-wifi",
      category: "wifi",
      title_it: "Wi-Fi Gratuito EuroAirport",
      title_en: "Free EuroAirport Wi-Fi",
      location_it: "Entrambi i settori CH e F",
      location_en: "Both Swiss and French sectors",
      details_it: "Wi-Fi gratuito ad alta velocità illimitato disponibile in entrambi i settori nazionali.",
      details_en: "Free unlimited high-speed Wi-Fi available throughout both national sectors."
    },
      {
      id: "bsl-power",
      category: "power_charging",
      title_it: "Prese e Stazioni di Ricarica",
      title_en: "Power Outlets and Charging Hubs",
      location_it: "Presso i gate d’imbarco",
      location_en: "Near all boarding gates",
      details_it: "Prese multipresa standard europee e porte USB.",
      details_en: "Multi-standard European outlets and USB charging hubs.",
      availability: "moderate"
    }
    ],
    lastUpdated: "2026-11-20"
  },

  // GERMANIA - Aeroporto di Amburgo Helmut Schmidt (HAM)
  HAM: {
    id: "ham",
    iata: "HAM",
    icao: "EDDH",
    name_it: "Aeroporto di Amburgo Helmut Schmidt",
    name_en: "Hamburg Airport Helmut Schmidt",
    name_es: "Aeropuerto de Hamburgo Helmut Schmidt",
    city_it: "Amburgo",
    city_en: "Hamburg",
    city_es: "Hamburgo",
    country_it: "Germania",
    country_en: "Germany",
    country_es: "Alemania",
    countryCode: "DE",
    officialWebsite: "https://www.hamburg-airport.de",
    coordinates: {
      lat: 53.6304,
      lng: 9.9882
    },
    difficultyRating: 1,
    difficultyLabel_it: "Nuovi scanner CT nei varchi di sicurezza e ferrovia S-Bahn diretta",
    difficultyLabel_en: "Next-gen CT security scanners and direct S-Bahn city railway",
    averageSecurityWaitMin: 12,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Due terminal passeggeri (T1 e T2) uniti dall’Airport Plaza, dove si concentrano i controlli di sicurezza centralizzati e i negozi. La stazione sotterranea della ferrovia urbana S-Bahn si trova direttamente sotto l’Airport Plaza.",
    navigationAdvice_en: "Two terminals (T1 and T2) connected by the central Airport Plaza housing central security checkpoints and shops. The underground S-Bahn rapid transit station is located right beneath the Plaza.",
    securityPolicy: {
      has3DScanners: true,
      scannersNote_it: "Scanner TC 3D installati nelle corsie dell’Airport Plaza. Vige il limite standard UE di 100ml per contenitore.",
      scannersNote_en: "3D CT scanners installed in Airport Plaza screening lanes. Standard EU 100ml per container limit applies.",
      liquidsAllowance_it: "Massimo 100ml per singolo contenitore in sacchetto trasparente richiudibile da 1 litro",
      liquidsAllowance_en: "Max 100ml per individual container inside a transparent 1-litre resealable bag",
      liquidsMustBeRemoved: false,
      liquidsNote_it: "Nelle corsie dotate di nuovi scanner TC non è necessario estrarre i liquidi dal bagaglio.",
      liquidsNote_en: "In lanes equipped with new CT technology liquids up to 100ml can remain in hand luggage.",
      electronicsInBag: true,
      electronicsNote_it: "Computer portatili, tablet e dispositivi elettronici possono rimanere nel bagaglio a mano.",
      electronicsNote_en: "Laptops, tablets, and electronic devices can remain safely packed inside cabin bags.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Droni ammessi nel bagaglio a mano con batterie LiPo sotto i 100Wh con contatti protetti.",
      dronePolicy_en: "Drones permitted in cabin luggage with LiPo batteries below 100Wh with terminals protected.",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Solo nel bagaglio a mano fino a 100Wh (max 2 unità). Vietati nella stiva aerea.",
      powerbankPolicy_en: "Cabin baggage only up to 100Wh (max 2 units). Strictly forbidden in checked hold.",
      officialSourceUrl: "https://www.hamburg-airport.de/en/depart-arrive/security-control",
      lastVerifiedDate: "2026-11-20"
    },
    terminals: [
      {
      id: "t1",
      name: "Terminal 1",
      transferInfo_it: "Terminal per la maggior parte delle compagnie internazionali e voli dell’alleanza oneworld.",
      transferInfo_en: "Terminal for most international airlines, holiday carriers, and oneworld alliance members."
    },
      {
      id: "t2",
      name: "Terminal 2",
      transferInfo_it: "Terminal utilizzato principalmente da Lufthansa, Eurowings e dai partner Star Alliance.",
      transferInfo_en: "Terminal primarily home to Lufthansa, Eurowings, and partner Star Alliance carriers."
    }
    ],
    airlines: [
      {
      airlineName: "Lufthansa",
      iataCode: "LH",
      terminal: "Terminal 2",
      checkInZone: "Banchi T2 Partenze"
    },
      {
      airlineName: "Eurowings",
      iataCode: "EW",
      terminal: "Terminal 2",
      checkInZone: "Banchi T2 Partenze"
    },
      {
      airlineName: "Ryanair",
      iataCode: "FR",
      terminal: "Terminal 1",
      checkInZone: "Banchi T1 Partenze"
    }
    ],
    venues: [
      {
      id: "ham-dutyfree",
      name: "Hamburg Duty Free Plaza",
      category: "duty_free",
      terminal: "Airport Plaza",
      location: "Partenze Airside",
      hours: "04:30 - 22:00",
      is24Hours: false,
      serviceType: "duty_free",
      highlightNote_it: "Grande duty-free centrale con profumi, dolciumi marittimi e liquori tipici.",
      highlightNote_en: "Central duty-free store with fragrances, maritime sweets, and spirits."
    },
      {
      id: "ham-stpauli",
      name: "St. Pauli Bar & Restaurant",
      category: "dining",
      terminal: "Airport Plaza",
      location: "Airside Gate A18",
      hours: "05:00 - 22:30",
      isEarlyMorning: true,
      serviceType: "table_service",
      highlightNote_it: "Currywurst di Amburgo, birre alla spina Astra e hamburger.",
      highlightNote_en: "Authentic Hamburg currywurst, draught Astra beer, and burgers."
    }
    ],
    transports: [
      {
      id: "ham-sbahn",
      type: "train",
      name_it: "S-Bahn Hamburg (Linie S1)",
      name_en: "S-Bahn Hamburg (Line S1)",
      duration: "25 min",
      frequency: "Ogni 10 min",
      estimatedCost: "3,90 €",
      pickupLocation_it: "Stazione sotterranea Airport Plaza",
      pickupLocation_en: "Underground station below Airport Plaza",
      details_it: "La ferrovia urbana S1 parte ogni 10 minuti dai binari sotterranei e arriva ad Hamburg Hauptbahnhof in 25 min.",
      details_en: "The S1 S-Bahn departs every 10 minutes from underground platforms directly to Hamburg Hauptbahnhof in 25 min."
    },
      {
      id: "ham-taxi",
      type: "taxi",
      name_it: "Taxi Ufficiale Hamburg",
      name_en: "Official Hamburg Taxi",
      duration: "25 min",
      frequency: "Disponibile h24",
      estimatedCost: "35,00 €",
      pickupLocation_it: "Piazzole esterne T1 e T2",
      pickupLocation_en: "Outdoor ranks outside T1 and T2",
      details_it: "Taxi ufficiali disponibili all’esterno di entrambi i terminal verso centro città e porto.",
      details_en: "Official taxis queued outside both terminals towards central Hamburg and the harbor."
    }
    ],
    amenities: [
      {
      id: "ham-wifi",
      category: "wifi",
      title_it: "Wi-Fi Gratuito Amburgo",
      title_en: "Free Hamburg Airport Wi-Fi",
      location_it: "Airport Plaza e terminal",
      location_en: "Airport Plaza and all gates",
      details_it: "Wi-Fi gratuito ad alta velocità con 24 ore di navigazione libera.",
      details_en: "Complimentary high-speed Wi-Fi offering 24 hours of free unlimited browsing."
    },
      {
      id: "ham-power",
      category: "power_charging",
      title_it: "Postazioni Lavoro e Ricarica",
      title_en: "Work and Charging Stations",
      location_it: "Lungo il molo d’imbarco",
      location_en: "Along the boarding pier",
      details_it: "Banchi dedicati con prese 230V e USB per lavorare in mobilità.",
      details_en: "Dedicated desks with European plugs and USB ports for remote work.",
      availability: "abundant"
    }
    ],
    lastUpdated: "2026-11-20"
  },

  // GERMANIA - Aeroporto di Düsseldorf (DUS)
  DUS: {
    id: "dus",
    iata: "DUS",
    icao: "EDDL",
    name_it: "Aeroporto di Düsseldorf",
    name_en: "Düsseldorf Airport",
    name_es: "Aeropuerto de Düsseldorf",
    city_it: "Düsseldorf",
    city_en: "Düsseldorf",
    city_es: "Düsseldorf",
    country_it: "Germania",
    country_en: "Germany",
    country_es: "Alemania",
    countryCode: "DE",
    officialWebsite: "https://www.dus.com",
    coordinates: {
      lat: 51.2895,
      lng: 6.7668
    },
    difficultyRating: 1,
    difficultyLabel_it: "Moli integrati A-B-C con monorotaia SkyTrain per i treni ICE",
    difficultyLabel_en: "Integrated piers A-B-C with suspended SkyTrain to ICE train station",
    averageSecurityWaitMin: 14,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Grande terminal unificato composto da tre moli (Flugsteig A, B e C) collegati da una galleria centrale. La monorotaia sospesa SkyTrain collega rapidamente i terminal alla stazione ferroviaria dei treni ad alta velocità Düsseldorf Flughafen Bahnhof.",
    navigationAdvice_en: "Large unified terminal consisting of three concourses (Piers A, B, and C) connected via a central hall. The suspended automated SkyTrain links terminals to the Düsseldorf Flughafen ICE railway station.",
    securityPolicy: {
      has3DScanners: true,
      scannersNote_it: "Introduzione di scanner TC di nuova generazione con controllo tridimensionale. Limite di 100ml per contenitore confermato.",
      scannersNote_en: "Rollout of 3D CT scanners with volumetric inspection. Standard 100ml per container limit enforced.",
      liquidsAllowance_it: "Massimo 100ml per contenitore in sacchetto trasparente richiudibile da 1 litro",
      liquidsAllowance_en: "Max 100ml per container in a transparent resealable 1-litre plastic bag",
      liquidsMustBeRemoved: false,
      liquidsNote_it: "Nelle corsie con tecnologia TC non è richiesto estrarre i flaconi da 100ml dal bagaglio.",
      liquidsNote_en: "In lanes equipped with CT technology, 100ml bottles do not have to be taken out of bags.",
      electronicsInBag: true,
      electronicsNote_it: "Laptop, tablet e dispositivi elettronici possono rimanere nel bagaglio a mano sulle corsie abilitate.",
      electronicsNote_en: "Laptops, tablets, and electronic gear may stay inside cabin luggage on equipped lanes.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Droni ammessi nel bagaglio a mano con batterie LiPo sotto i 100Wh con contatti isolati.",
      dronePolicy_en: "Drones allowed in cabin baggage with LiPo batteries below 100Wh with terminals insulated.",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Ammessi esclusivamente nel bagaglio a mano fino a 100Wh. Vietati nel bagaglio da stiva.",
      powerbankPolicy_en: "Allowed exclusively in cabin baggage up to 100Wh. Strictly banned in checked hold baggage.",
      officialSourceUrl: "https://www.dus.com/en/prepare-journey/security-control",
      lastVerifiedDate: "2026-11-20"
    },
    terminals: [
      {
      id: "main",
      name: "Terminal Düsseldorf (Piers A, B, C)",
      transferInfo_it: "Terminal unico passeggeri: Molo A (Lufthansa/Star Alliance), Molo B (Eurowings/Schengen), Molo C (voli non-Schengen).",
      transferInfo_en: "Single passenger terminal: Pier A (Lufthansa/Star Alliance), Pier B (Eurowings/Schengen), Pier C (non-Schengen)."
    }
    ],
    airlines: [
      {
      airlineName: "Eurowings",
      iataCode: "EW",
      terminal: "Molo B",
      checkInZone: "Area Check-in Molo B"
    },
      {
      airlineName: "Lufthansa",
      iataCode: "LH",
      terminal: "Molo A",
      checkInZone: "Area Check-in Molo A"
    },
      {
      airlineName: "Emirates",
      iataCode: "EK",
      terminal: "Molo C",
      checkInZone: "Area Check-in Molo C"
    }
    ],
    venues: [
      {
      id: "dus-dutyfree",
      name: "Düsseldorf Duty Free Galleria",
      category: "duty_free",
      terminal: "Main Terminal",
      location: "Partenze Airside",
      hours: "04:30 - 21:30",
      is24Hours: false,
      serviceType: "duty_free",
      highlightNote_it: "Galleria duty-free con moda tedesca, liquori della Renania e cosmetica.",
      highlightNote_en: "Duty-free galleria featuring German designer goods, regional spirits, and beauty."
    },
      {
      id: "dus-altbier",
      name: "Hausbrauerei Schumacher Altbier Bar",
      category: "dining",
      terminal: "Main Terminal",
      location: "Airside Molo B",
      hours: "05:00 - 22:00",
      isEarlyMorning: true,
      serviceType: "table_service",
      highlightNote_it: "Autentica birra scura Altbier di Düsseldorf spillata fresca con stuzzichini renani.",
      highlightNote_en: "Authentic draught Schumacher Altbier dark ale paired with hearty Rhenish snacks."
    }
    ],
    transports: [
      {
      id: "dus-skytrain",
      type: "train",
      name_it: "SkyTrain + Deutsche Bahn ICE/RE",
      name_en: "SkyTrain + Deutsche Bahn ICE/RE",
      duration: "12 min",
      frequency: "Ogni 5 min",
      estimatedCost: "3,40 €",
      pickupLocation_it: "Stazione SkyTrain Piano Superiore",
      pickupLocation_en: "Upper level SkyTrain terminal station",
      details_it: "La monorotaia SkyTrain porta alla stazione Flughafen Bahnhof dove fermano treni RE e ICE per Düsseldorf Hbf.",
      details_en: "The SkyTrain monorail connects to Flughafen station with direct RE regional and ICE trains to Düsseldorf Hbf."
    },
      {
      id: "dus-sbahn",
      type: "train",
      name_it: "S-Bahn Rhein-Ruhr (Linie S11)",
      name_en: "S-Bahn Rhein-Ruhr (Line S11)",
      duration: "12 min",
      frequency: "Ogni 20 min",
      estimatedCost: "3,40 €",
      pickupLocation_it: "Stazione sotterranea Terminal Terminalbahnhof",
      pickupLocation_en: "Basement Terminalbahnhof station",
      details_it: "La S-Bahn S11 parte dalla stazione sotterranea Terminal Terminalbahnhof direttamente per Düsseldorf Hbf.",
      details_en: "Line S11 S-Bahn departs directly from the terminal basement station straight to Düsseldorf Hbf."
    }
    ],
    amenities: [
      {
      id: "dus-wifi",
      category: "wifi",
      title_it: "Wi-Fi Gratuito Düsseldorf",
      title_en: "Free Düsseldorf Airport Wi-Fi",
      location_it: "Moli A, B, C e galleria centrale",
      location_en: "Piers A, B, C and central mall",
      details_it: "Connessione Wi-Fi gratuita illimitata e ad alta velocità in tutta l’aerostazione.",
      details_en: "Unlimited complimentary high-speed Wi-Fi available throughout all terminal concourses."
    },
      {
      id: "dus-power",
      category: "power_charging",
      title_it: "Punti di Ricarica Elettronica",
      title_en: "Electronic Charging Stations",
      location_it: "Presso tutte le sale d’attesa gate",
      location_en: "At all gate seating lounges",
      details_it: "Prese Schuko e porte USB integrate nelle poltroncine.",
      details_en: "Integrated 230V plugs and USB outlets in seating rows.",
      availability: "abundant"
    }
    ],
    lastUpdated: "2026-11-20"
  },

  // NORVEGIA - Aeroporto di Oslo-Gardermoen (OSL)
  OSL: {
    id: "osl",
    iata: "OSL",
    icao: "ENGM",
    name_it: "Aeroporto di Oslo-Gardermoen",
    name_en: "Oslo Gardermoen Airport",
    name_es: "Aeropuerto de Oslo-Gardermoen",
    city_it: "Oslo",
    city_en: "Oslo",
    city_es: "Oslo",
    country_it: "Norvegia",
    country_en: "Norway",
    country_es: "Noruega",
    countryCode: "NO",
    officialWebsite: "https://avinor.no",
    coordinates: {
      lat: 60.1976,
      lng: 11.1004
    },
    difficultyRating: 1,
    difficultyLabel_it: "Efficienza scandinava in legno e treno Flytoget ad alta velocità",
    difficultyLabel_en: "Scandinavian timber design with Flytoget high-speed express",
    averageSecurityWaitMin: 10,
    recommendedArrivalHours: {
      domestic: 1.5,
      international: 2.5
    },
    navigationAdvice_it: "Terminal unico luminoso con architettura in legno e pietra norvegese. I varchi di sicurezza con lettori biometrici/barcode si trovano al livello partenze. Il treno rapido Flytoget parte direttamente dal piano sotterraneo ogni 10 minuti.",
    navigationAdvice_en: "Light-filled single terminal with award-winning timber and stone design. Security gates with automated barcode e-gates are on the departure level. Flytoget high-speed trains depart from basement platforms every 10 minutes.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Scanner radiogeni convenzionali Avinor ad alto scorrimento. Obbligatorio separare liquidi ed elettronica.",
      scannersNote_en: "High-throughput Avinor X-ray screening lanes. Liquids and electronics must be separated into trays.",
      liquidsAllowance_it: "Massimo 100ml per flacone all’interno di un sacchetto trasparente da 1 litro",
      liquidsAllowance_en: "Max 100ml per bottle in a single transparent resealable 1-litre plastic bag",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "I contenitori oltre i 100ml non sono consentiti ai controlli e devono viaggiare nel bagaglio da stiva.",
      liquidsNote_en: "Containers larger than 100ml are not allowed through security and must be placed in hold baggage.",
      electronicsInBag: false,
      electronicsNote_it: "Computer portatili, tablet e grandi powerbank devono essere estratti e scansionati separatamente.",
      electronicsNote_en: "Laptops, tablets, and large powerbanks must be removed and placed into screening trays.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Droni ammessi nel bagaglio a mano con batterie LiPo sotto i 100Wh protette da cortocircuito.",
      dronePolicy_en: "Drones permitted in cabin luggage with LiPo batteries under 100Wh protected from short circuit.",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Ammessi esclusivamente nel bagaglio a mano fino a 100Wh. Vietati nel bagaglio da stiva.",
      powerbankPolicy_en: "Permitted exclusively in cabin luggage up to 100Wh. Strictly prohibited in checked luggage.",
      officialSourceUrl: "https://avinor.no/en/airport/oslo-airport/before-departure/security-control/",
      lastVerifiedDate: "2026-11-20"
    },
    terminals: [
      {
      id: "main",
      name: "Terminal Gardermoen",
      transferInfo_it: "Grande terminal integrato con moli dedicati ai voli nazionali norvegesi, all’area Schengen e ai voli internazionali.",
      transferInfo_en: "Large integrated terminal with piers dedicated to Norwegian domestic routes, Schengen, and non-Schengen gates."
    }
    ],
    airlines: [
      {
      airlineName: "SAS Scandinavian Airlines",
      iataCode: "SK",
      terminal: "Gardermoen",
      checkInZone: "Area Check-in 1-4"
    },
      {
      airlineName: "Norwegian",
      iataCode: "DY",
      terminal: "Gardermoen",
      checkInZone: "Area Check-in 6-9"
    },
      {
      airlineName: "Widerøe",
      iataCode: "WF",
      terminal: "Gardermoen",
      checkInZone: "Area Check-in 2"
    }
    ],
    venues: [
      {
      id: "osl-dutyfree",
      name: "Tax Free Norway Arrivals & Departures",
      category: "duty_free",
      terminal: "Gardermoen",
      location: "Partenze Airside",
      hours: "00:00 - 24:00",
      is24Hours: true,
      serviceType: "duty_free",
      highlightNote_it: "Uno dei più grandi negozi duty-free al mondo per cosmetica, cioccolata e specialità nordiche.",
      highlightNote_en: "One of the world’s highest volume duty-free stores for cosmetics and Scandinavian sweets."
    },
      {
      id: "osl-salmon",
      name: "Fiskeriet Seafood & Salmon Bar",
      category: "dining",
      terminal: "Gardermoen",
      location: "Airside Gate D",
      hours: "05:30 - 22:30",
      serviceType: "table_service",
      highlightNote_it: "Salmone affumicato norvegese di prima scelta, ostriche fresche e panini ai gamberetti.",
      highlightNote_en: "Prime Norwegian smoked salmon, fresh seafood platters, and shrimp sandwiches."
    }
    ],
    transports: [
      {
      id: "osl-flytoget",
      type: "train",
      name_it: "Flytoget Airport Express Train",
      name_en: "Flytoget Airport Express Train",
      duration: "19 min",
      frequency: "Ogni 10 min",
      estimatedCost: "240 NOK (circa 20 €)",
      pickupLocation_it: "Binari sotterranei stazione aeroportuale",
      pickupLocation_en: "Underground airport rail platforms",
      details_it: "Treno espresso ad alta velocità Flytoget per Oslo Sentralstasjon (Oslo S) ogni 10 minuti (19 min di percorrenza).",
      details_en: "High-speed Flytoget express train to Oslo Sentralstasjon (Oslo S) every 10 minutes (19-minute journey)."
    },
      {
      id: "osl-vy",
      type: "train",
      name_it: "Vy Regional Trains (R10, R11, RE10)",
      name_en: "Vy Regional Trains (R10, R11, RE10)",
      duration: "23 min",
      frequency: "Ogni 20 min",
      estimatedCost: "118 NOK (circa 10,50 €)",
      pickupLocation_it: "Stazione ferroviaria integrata Gardermoen",
      pickupLocation_en: "Integrated Gardermoen rail station",
      details_it: "Treni regionali Vy più economici con fermata a Oslo S e proseguimento verso Drammen.",
      details_en: "Budget-friendly Vy regional trains stopping at Oslo S and continuing towards Drammen."
    }
    ],
    amenities: [
      {
      id: "osl-wifi",
      category: "wifi",
      title_it: "Wi-Fi Gratuito Avinor",
      title_en: "Free Avinor Wi-Fi",
      location_it: "Intero terminal",
      location_en: "Throughout the airport",
      details_it: "Wi-Fi gratuito ad alta velocità illimitato fornito da Avinor su tutta l’aerostazione.",
      details_en: "Complimentary high-speed unlimited Wi-Fi provided by Avinor across the airport."
    },
      {
      id: "osl-water",
      category: "water_refill",
      title_it: "Distributori di Acqua Pura Norvegese",
      title_en: "Norwegian Pure Water Refill Stations",
      location_it: "Uscita sicurezza e tutti i gate",
      location_en: "Security exit and all gates",
      details_it: "Punti gratuiti con acqua fresca potabile delle sorgenti norvegesi.",
      details_en: "Free cold drinking water stations sourced from fresh Norwegian supplies.",
      availability: "abundant"
    }
    ],
    lastUpdated: "2026-11-20"
  },

  // NORVEGIA - Aeroporto di Bergen-Flesland (BGO)
  BGO: {
    id: "bgo",
    iata: "BGO",
    icao: "ENBR",
    name_it: "Aeroporto di Bergen-Flesland",
    name_en: "Bergen Flesland Airport",
    name_es: "Aeropuerto de Bergen-Flesland",
    city_it: "Bergen",
    city_en: "Bergen",
    city_es: "Bergen",
    country_it: "Norvegia",
    country_en: "Norway",
    country_es: "Noruega",
    countryCode: "NO",
    officialWebsite: "https://avinor.no",
    coordinates: {
      lat: 60.2934,
      lng: 5.2181
    },
    difficultyRating: 1,
    difficultyLabel_it: "Terminale moderno premiato con metropolitana leggera Bybanen diretta",
    difficultyLabel_en: "Award-winning modern terminal with direct Bybanen light rail",
    averageSecurityWaitMin: 10,
    recommendedArrivalHours: {
      domestic: 1.5,
      international: 2
    },
    navigationAdvice_it: "Nuovo Terminal 3 inaugurato di recente con spazi ariosi e design in legno. I controlli di sicurezza automatizzati sono rapidi e situati al piano partenze. La metrotranvia Bybanen parte direttamente dal livello inferiore.",
    navigationAdvice_en: "Award-winning Terminal 3 facility featuring spacious Scandinavian timber architecture. Fast automated security gates are on the departures floor. The Bybanen light rail terminal is on the lower level.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Scanner radiogeni convenzionali Avinor ad alta precisione. Liquidi ed elettronica vanno estratti nelle vaschette.",
      scannersNote_en: "Precision Avinor conventional X-ray screening. Liquids and electronics must be separated into trays.",
      liquidsAllowance_it: "Massimo 100ml per flacone all’interno di un sacchetto trasparente richiudibile da 1 litro",
      liquidsAllowance_en: "Max 100ml per container in a transparent resealable 1-litre plastic bag",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "Contenitori superiori a 100ml sono proibiti al controllo di sicurezza e devono viaggiare in stiva.",
      liquidsNote_en: "Containers larger than 100ml are prohibited at checkpoints and must be packed in checked luggage.",
      electronicsInBag: false,
      electronicsNote_it: "Laptop, tablet ed e-reader vanno estratti dal bagaglio a mano prima del controllo.",
      electronicsNote_en: "Laptops, tablets, and e-readers must be removed from cabin baggage prior to screening.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Droni ammessi nel bagaglio a mano con batterie LiPo sotto i 100Wh con contatti isolati.",
      dronePolicy_en: "Drones permitted in cabin baggage with LiPo batteries below 100Wh and terminals protected.",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Solo nel bagaglio a mano fino a 100Wh (massimo 2 unità). Vietati nella stiva aerea.",
      powerbankPolicy_en: "Cabin baggage only up to 100Wh (maximum 2 units). Strictly banned in checked hold.",
      officialSourceUrl: "https://avinor.no/en/airport/bergen-airport/before-departure/security-control/",
      lastVerifiedDate: "2026-11-20"
    },
    terminals: [
      {
      id: "t3",
      name: "Terminal 3",
      transferInfo_it: "Terminal principale moderno per tutte le partenze e gli arrivi nazionali, scandinavi e internazionali.",
      transferInfo_en: "Main modern terminal for all Norwegian domestic, Scandinavian, and international departures and arrivals."
    }
    ],
    airlines: [
      {
      airlineName: "SAS Scandinavian Airlines",
      iataCode: "SK",
      terminal: "Terminal 3",
      checkInZone: "Banchi Check-in T3"
    },
      {
      airlineName: "Norwegian",
      iataCode: "DY",
      terminal: "Terminal 3",
      checkInZone: "Banchi Check-in T3"
    },
      {
      airlineName: "Widerøe",
      iataCode: "WF",
      terminal: "Terminal 3",
      checkInZone: "Banchi Check-in T3"
    }
    ],
    venues: [
      {
      id: "bgo-dutyfree",
      name: "Duty Free Flesland",
      category: "duty_free",
      terminal: "Terminal 3",
      location: "Partenze Airside",
      hours: "05:00 - 23:00",
      is24Hours: false,
      serviceType: "duty_free",
      highlightNote_it: "Prodotti tipici dei fiordi norvegesi, formaggi bruni e cioccolato Freia.",
      highlightNote_en: "Norwegian fjord specialties, brown goat cheese, and Freia chocolate."
    },
      {
      id: "bgo-bakeri",
      name: "Godt Brød Økologisk Bakeri",
      category: "cafe",
      terminal: "Terminal 3",
      location: "Airside Gate B",
      hours: "05:30 - 21:00",
      serviceType: "coffee_snack",
      highlightNote_it: "Girelle alla cannella norvegesi appena sfornate (skillingsboller) e caffè biologico.",
      highlightNote_en: "Freshly baked authentic cinnamon buns (skillingsboller) and organic coffee."
    }
    ],
    transports: [
      {
      id: "bgo-bybanen",
      type: "train",
      name_it: "Bybanen Light Rail (Linje 1)",
      name_en: "Bybanen Light Rail (Line 1)",
      duration: "44 min",
      frequency: "Ogni 5-10 min",
      estimatedCost: "44 NOK (circa 3,80 €)",
      pickupLocation_it: "Piano terra livello inferiore terminal T3",
      pickupLocation_en: "Ground floor lower level of Terminal 3",
      details_it: "Metropolitana leggera Bybanen Linea 1 diretta al centro di Bergen (fermata Byparken) ogni 5-10 minuti.",
      details_en: "Bybanen Line 1 light rail departing every 5-10 minutes directly to central Bergen (Byparken)."
    },
      {
      id: "bgo-flybussen",
      type: "bus",
      name_it: "Flybussen Bergen Express",
      name_en: "Flybussen Bergen Express",
      duration: "22 min",
      frequency: "Ogni 15 min",
      estimatedCost: "149 NOK (circa 12,50 €)",
      pickupLocation_it: "Fronte arrivi piano terra",
      pickupLocation_en: "Outside arrivals ground floor",
      details_it: "Autobus espresso Flybussen rapido per la stazione ferroviaria e i moli Bryggen.",
      details_en: "Flybussen express coach linking the terminal to Bergen rail station and historic Bryggen wharves."
    }
    ],
    amenities: [
      {
      id: "bgo-wifi",
      category: "wifi",
      title_it: "Wi-Fi Gratuito Avinor",
      title_en: "Free Avinor Wi-Fi",
      location_it: "Terminal 3",
      location_en: "Terminal 3 concourse",
      details_it: "Wi-Fi gratuito ad alta velocità illimitato fornito da Avinor su tutti i gate.",
      details_en: "Complimentary high-speed unlimited Wi-Fi provided by Avinor across all gates."
    },
      {
      id: "bgo-power",
      category: "power_charging",
      title_it: "Postazioni Ricarica Dispositivi",
      title_en: "Device Charging Areas",
      location_it: "Poltroncine delle aree d’attesa gate",
      location_en: "Gate boarding seating lounges",
      details_it: "Prese elettriche standard e porte USB per la ricarica dei cellulari.",
      details_en: "Power outlets and USB slots for phone recharging.",
      availability: "abundant"
    }
    ],
    lastUpdated: "2026-11-20"
  },

  // QATAR - Aeroporto Internazionale Hamad di Doha (DOH)
  DOH: {
    id: "doh",
    iata: "DOH",
    icao: "OTHH",
    name_it: "Aeroporto Internazionale Hamad di Doha",
    name_en: "Hamad International Airport Doha",
    name_es: "Aeropuerto Internacional Hamad de Doha",
    city_it: "Doha",
    city_en: "Doha",
    city_es: "Doha",
    country_it: "Qatar",
    country_en: "Qatar",
    country_es: "Catar",
    countryCode: "QA",
    officialWebsite: "https://dohahamadairport.com",
    coordinates: {
      lat: 25.2731,
      lng: 51.6081
    },
    difficultyRating: 2,
    difficultyLabel_it: "Mega-hub 5 stelle Skytrax con giardino tropicale indoor ORCHARD",
    difficultyLabel_en: "Skytrax 5-star mega-hub with indoor tropical ORCHARD garden",
    averageSecurityWaitMin: 10,
    recommendedArrivalHours: {
      domestic: 2.5,
      international: 3
    },
    navigationAdvice_it: "Hub globale spettacolare con iconico Lamp Bear centrale, moli da A a E e la nuova espansione ORCHARD con giardini tropicali e cascate. Il treno passeggeri interno People Mover collega i bracci d’imbarco in meno di 90 secondi.",
    navigationAdvice_en: "Spectacular global mega-hub featuring the iconic Lamp Bear sculpture, concourses A through E, and the ORCHARD indoor tropical garden. An automated transit train links opposite ends of the concourse in 90 seconds.",
    securityPolicy: {
      has3DScanners: true,
      scannersNote_it: "Scanner TC 3D Smiths Detection avanzatissimi per partenze e transiti. Liquidi ed elettronica rimangono all’interno dei bagagli.",
      scannersNote_en: "Cutting-edge 3D Smiths Detection CT technology across transfers and departures. Liquids and laptops remain inside cabin baggage.",
      liquidsAllowance_it: "Liquidi e cosmetici ammessi all’interno della borsa senza obbligo di estrazione nelle corsie con tecnologia 3D",
      liquidsAllowance_en: "Liquids and toiletries permitted inside cabin bags without removal on active 3D CT lanes",
      liquidsMustBeRemoved: false,
      liquidsNote_it: "Nessun bisogno di estrarre liquidi o cosmetici nei varchi di sicurezza e transito dotati di tomografia 3D.",
      liquidsNote_en: "No need to remove liquids or cosmetics at security checkpoints equipped with 3D computed tomography.",
      electronicsInBag: true,
      electronicsNote_it: "Laptop, tablet, smartphone e fotocamere rimangono all’interno del bagaglio a mano durante la scansione.",
      electronicsNote_en: "Laptops, tablets, phones, and cameras stay completely inside hand baggage during 3D screening.",
      droneAllowedInCabin: false,
      droneAllowedInHold: false,
      dronePolicy_it: "I droni sono soggetti a rigide restrizioni d’importazione in Qatar e richiedono autorizzazione governativa preventiva.",
      dronePolicy_en: "Drones are strictly regulated under Qatar civil aviation law and require advance governmental permits.",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Ammessi solo nel bagaglio a mano fino a 100Wh (max 2 unità). Severamente vietati nella stiva.",
      powerbankPolicy_en: "Hand luggage only up to 100Wh (max 2 units). Strictly forbidden in checked aircraft hold.",
      officialSourceUrl: "https://dohahamadairport.com/airport-guide/at-the-airport/security-customs",
      lastVerifiedDate: "2026-11-20"
    },
    terminals: [
      {
      id: "main",
      name: "Passenger Terminal Complex",
      transferInfo_it: "Complesso terminale integrato a 5 concourse (A, B, C, D, E) e l’area ORCHARD, hub primario mondiale di Qatar Airways.",
      transferInfo_en: "Integrated terminal complex across 5 concourses (A, B, C, D, E) and ORCHARD garden, primary home of Qatar Airways."
    }
    ],
    airlines: [
      {
      airlineName: "Qatar Airways",
      iataCode: "QR",
      terminal: "Main Terminal",
      checkInZone: "Aree Check-in 1-6"
    },
      {
      airlineName: "British Airways",
      iataCode: "BA",
      terminal: "Main Terminal",
      checkInZone: "Area Check-in 7"
    },
      {
      airlineName: "Oman Air",
      iataCode: "WY",
      terminal: "Main Terminal",
      checkInZone: "Area Check-in 8"
    }
    ],
    venues: [
      {
      id: "doh-dutyfree",
      name: "Qatar Duty Free Grand Plaza",
      category: "duty_free",
      terminal: "Main Terminal",
      location: "Airside Concourse C / ORCHARD",
      hours: "00:00 - 24:00",
      is24Hours: true,
      serviceType: "duty_free",
      highlightNote_it: "Pluripremiato centro commerciale duty-free con marchi di alta moda e gastronomia mediorientale.",
      highlightNote_en: "Award-winning luxury duty-free complex with haute couture and Arabian gourmet delights."
    },
      {
      id: "doh-al-mourjan",
      name: "Al Mourjan Garden Bistro & Lounge",
      category: "dining",
      terminal: "Main Terminal",
      location: "ORCHARD Mezzanino",
      hours: "00:00 - 24:00",
      is24Hours: true,
      serviceType: "table_service",
      highlightNote_it: "Ristorazione raffinata affacciata sulla foresta indoor con specialità internazionali.",
      highlightNote_en: "Fine dining overlooking the indoor tropical rainforest with global specialties."
    }
    ],
    transports: [
      {
      id: "doh-metro",
      type: "metro",
      name_it: "Doha Metro (Red Line)",
      name_en: "Doha Metro (Red Line)",
      duration: "15 min",
      frequency: "Ogni 3-5 min",
      estimatedCost: "2 QAR (circa 0,50 €)",
      pickupLocation_it: "Stazione sotterranea terminal Hamad",
      pickupLocation_en: "Underground Hamad terminal metro station",
      details_it: "Metropolitana automatizzata modernissima (Linea Rossa) che collega direttamente l’aeroporto a Msheireb e Lusail.",
      details_en: "Ultra-modern driverless Red Line metro connecting the terminal directly to Msheireb Downtown and Lusail."
    },
      {
      id: "doh-taxi",
      type: "taxi",
      name_it: "Karwa Taxis & Uber",
      name_en: "Karwa Taxis & Uber",
      duration: "20 min",
      frequency: "Disponibile h24",
      estimatedCost: "50-60 QAR (circa 15 €)",
      pickupLocation_it: "Padiglione taxi uscite arrivi",
      pickupLocation_en: "Taxi pavilion outside arrivals",
      details_it: "Flotta di taxi ufficiali Karwa e corse Uber disponibili 24 ore su 24 davanti all’uscita arrivi.",
      details_en: "Official Karwa metered taxis and Uber rides available 24/7 right outside arrivals pavilion."
    }
    ],
    amenities: [
      {
      id: "doh-wifi",
      category: "wifi",
      title_it: "Wi-Fi Gratuito Hamad 5G",
      title_en: "Free Hamad 5G Wi-Fi",
      location_it: "Intero complesso aeroportuale",
      location_en: "Entire terminal complex",
      details_it: "Wi-Fi gratuito ad altissima velocità senza limiti di tempo in tutto il complesso aeroportuale.",
      details_en: "Complimentary ultra-high-speed unlimited Wi-Fi available across the entire terminal complex."
    },
      {
      id: "doh-quiet",
      category: "quiet_area",
      title_it: "Aree Relax e Quiet Rooms",
      title_en: "Quiet Relaxation Rooms",
      location_it: "Lungo i moli A, B, C, D ed E",
      location_en: "Along concourses A, B, C, D, and E",
      details_it: "Poltrone reclinabili silenziose per riposare durante i transiti notturni.",
      details_en: "Quiet designated rest zones with recliners for transit passengers.",
      availability: "abundant"
    }
    ],
    lastUpdated: "2026-11-20"
  },

  // ITALIA - Aeroporto del Salento di Brindisi (BDS)
  BDS: {
    id: "bds",
    iata: "BDS",
    icao: "LIBR",
    name_it: "Aeroporto del Salento di Brindisi",
    name_en: "Brindisi Salento Airport",
    name_es: "Aeropuerto de Brindisi-Salento",
    city_it: "Brindisi",
    city_en: "Brindisi",
    city_es: "Brindisi",
    country_it: "Italia",
    country_en: "Italy",
    country_es: "Italia",
    countryCode: "IT",
    officialWebsite: "https://www.aeroportidipuglia.it",
    coordinates: {
      lat: 40.6576,
      lng: 17.947
    },
    difficultyRating: 1,
    difficultyLabel_it: "Scalo compatto e rapido per il Salento e Lecce",
    difficultyLabel_en: "Compact and rapid gateway to Salento and Lecce",
    averageSecurityWaitMin: 10,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Terminal passeggeri accogliente disposto su un unico livello principale. I controlli di sicurezza si trovano subito dopo i banchi check-in. La porta di accesso per le spiagge e i centri storici di Lecce, Ostuni e Otranto.",
    navigationAdvice_en: "Welcoming passenger terminal laid out on a single main level. Security checkpoints are right after the check-in hall. Primary gateway to the Salento coastline, Lecce, Ostuni, and Otranto.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Scanner radiogeni convenzionali Aeroporti di Puglia. Liquidi ed elettronica devono essere riposti separatamente.",
      scannersNote_en: "Standard Aeroporti di Puglia X-ray screening. Liquids and electronic items must be placed in separate trays.",
      liquidsAllowance_it: "Massimo 100ml per contenitore in sacchetto trasparente richiudibile da 1 litro",
      liquidsAllowance_en: "Max 100ml per container in a transparent resealable 1-litre plastic bag",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "Tutti i liquidi superiori a 100ml sono vietati al controllo di sicurezza e vanno registrati nel bagaglio da stiva.",
      liquidsNote_en: "All liquids exceeding 100ml are prohibited at security checkpoints and must travel in hold luggage.",
      electronicsInBag: false,
      electronicsNote_it: "Computer portatili, tablet e fotocamere reflex devono essere estratti dal bagaglio e posizionati nelle vaschette.",
      electronicsNote_en: "Laptops, tablets, and digital cameras must be extracted from hand luggage and screened in trays.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Droni ammessi nel bagaglio a mano con batterie LiPo sotto i 100Wh con morsetti isolati.",
      dronePolicy_en: "Drones permitted in cabin baggage with LiPo batteries below 100Wh and terminals protected.",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Solo nel bagaglio a mano fino a 100Wh (max 2 unità). Severamente vietati nella stiva aerea.",
      powerbankPolicy_en: "Cabin baggage only up to 100Wh (max 2 units). Strictly prohibited in checked hold luggage.",
      officialSourceUrl: "https://www.aeroportidipuglia.it/controlli-di-sicurezza",
      lastVerifiedDate: "2026-11-20"
    },
    terminals: [
      {
      id: "main",
      name: "Terminal Salento",
      transferInfo_it: "Terminal passeggeri unificato a piano unico per tutti i voli nazionali, europei e charter estivi.",
      transferInfo_en: "Single-level unified passenger terminal serving domestic, European, and summer holiday charter flights."
    }
    ],
    airlines: [
      {
      airlineName: "Ryanair",
      iataCode: "FR",
      terminal: "Terminal Salento",
      checkInZone: "Banchi Check-in 1-10"
    },
      {
      airlineName: "ITA Airways",
      iataCode: "AZ",
      terminal: "Terminal Salento",
      checkInZone: "Banchi Check-in 11-16"
    },
      {
      airlineName: "Wizz Air",
      iataCode: "W6",
      terminal: "Terminal Salento",
      checkInZone: "Banchi Check-in 17-22"
    }
    ],
    venues: [
      {
      id: "bds-dutyfree",
      name: "Aelia Duty Free Brindisi",
      category: "duty_free",
      terminal: "Terminal Salento",
      location: "Partenze Airside",
      hours: "05:30 - 22:00",
      is24Hours: false,
      serviceType: "duty_free",
      highlightNote_it: "Olio extravergine pugliese, taralli tradizionali, vini Primitivo e profumeria.",
      highlightNote_en: "Authentic Apulian olive oils, handmade taralli, Primitivo wines, and perfumes."
    },
      {
      id: "bds-salento-bar",
      name: "Pasticceria & Caffè Salentino",
      category: "cafe",
      terminal: "Terminal Salento",
      location: "Airside Gate 4",
      hours: "05:30 - 22:30",
      isEarlyMorning: true,
      serviceType: "coffee_snack",
      highlightNote_it: "Pasticciotti leccesi caldi alla crema, rustici salentini ed espresso.",
      highlightNote_en: "Warm traditional pasticciotto pastries with custard and Italian espresso."
    }
    ],
    transports: [
      {
      id: "bds-pugliairbus",
      type: "bus",
      name_it: "Pugliairbus (Aeroporti di Puglia)",
      name_en: "Pugliairbus Airport Shuttle",
      duration: "35 min",
      frequency: "In coincidenza voli",
      estimatedCost: "6,50 €",
      pickupLocation_it: "Piazzale arrivi corsia bus",
      pickupLocation_en: "Outside arrivals bus stance",
      details_it: "Servizio navetta Pugliairbus diretto dall’aeroporto al terminal bus di Lecce e Taranto.",
      details_en: "Pugliairbus direct coach shuttle connecting the airport directly to Lecce city terminal and Taranto."
    },
      {
      id: "bds-stp",
      type: "bus",
      name_it: "STP Brindisi Navetta Aeroporto",
      name_en: "STP Brindisi Airport Bus",
      duration: "15 min",
      frequency: "Ogni 30 min",
      estimatedCost: "1,50 €",
      pickupLocation_it: "Fermata bus uscite Piano Terra",
      pickupLocation_en: "Bus stop ground floor exit",
      details_it: "Navetta urbana STP ogni 30 minuti diretta alla stazione ferroviaria di Brindisi Centrale.",
      details_en: "STP urban bus running every 30 minutes straight to Brindisi Centrale railway station."
    }
    ],
    amenities: [
      {
      id: "bds-wifi",
      category: "wifi",
      title_it: "Wi-Fi Gratuito Aeroporti di Puglia",
      title_en: "Free Aeroporti di Puglia Wi-Fi",
      location_it: "Intero terminal",
      location_en: "Throughout passenger terminal",
      details_it: "Wi-Fi gratuito illimitato offerto da Aeroporti di Puglia in tutta la struttura.",
      details_en: "Free unlimited Wi-Fi provided by Aeroporti di Puglia across the terminal building."
    },
      {
      id: "bds-power",
      category: "power_charging",
      title_it: "Colonnine di Ricarica Dispositivi",
      title_en: "Device Charging Towers",
      location_it: "Area Gate 1-8",
      location_en: "Gate 1-8 waiting lounge",
      details_it: "Prese Schuko e connettori USB per ricaricare smartphone prima dell’imbarco.",
      details_en: "European outlets and USB ports to recharge mobile phones before flight."
    }
    ],
    lastUpdated: "2026-11-20"
  },

  // ITALIA - Aeroporto di Treviso-Sant’Angelo Antonio Canova (TSF)
  TSF: {
    id: "tsf",
    iata: "TSF",
    icao: "LIPH",
    name_it: "Aeroporto di Treviso-Sant’Angelo Antonio Canova",
    name_en: "Treviso Antonio Canova Airport",
    name_es: "Aeropuerto de Treviso Antonio Canova",
    city_it: "Treviso",
    city_en: "Treviso",
    city_es: "Treviso",
    country_it: "Italia",
    country_en: "Italy",
    country_es: "Italia",
    countryCode: "IT",
    officialWebsite: "https://www.trevisoairport.it",
    coordinates: {
      lat: 45.6508,
      lng: 12.1944
    },
    difficultyRating: 1,
    difficultyLabel_it: "Terminale low cost compatto e veloce per Venezia e Padova",
    difficultyLabel_en: "Fast, compact low-cost gateway to Venice and Padua",
    averageSecurityWaitMin: 12,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Aerostazione su due piani: arrivi al piano terra e partenze al primo piano. I banchi check-in e i varchi di sicurezza si trovano al primo piano. I bus diretti per Venezia Piazzale Roma e Mestre FS partono dal piazzale arrivi.",
    navigationAdvice_en: "Two-story terminal: arrivals on ground level and departures on upper level. Check-in desks and security checkpoints are on the first floor. Direct express coaches to Venice Piazzale Roma depart outside arrivals.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Scanner radiogeni convenzionali con corsie veloci. Liquidi ed elettronica devono essere posizionati nelle vaschette.",
      scannersNote_en: "Conventional X-ray screening with fast-track options. Liquids and electronics must be placed in separate trays.",
      liquidsAllowance_it: "Massimo 100ml per flacone in sacchetto trasparente richiudibile da 1 litro",
      liquidsAllowance_en: "Max 100ml per bottle in a single clear resealable 1-litre plastic bag",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "I contenitori superiori a 100ml non sono ammessi al controllo di sicurezza e devono essere riposti in stiva.",
      liquidsNote_en: "Containers exceeding 100ml are not allowed through security and must be checked into hold baggage.",
      electronicsInBag: false,
      electronicsNote_it: "Laptop, tablet e altri grandi dispositivi elettronici devono essere estratti dal bagaglio a mano.",
      electronicsNote_en: "Laptops, tablets, and large electronics must be removed from carry-on bags for scanning.",
      droneAllowedInCabin: true,
      droneAllowedInHold: false,
      dronePolicy_it: "Droni ammessi nel bagaglio a mano con batterie LiPo sotto i 100Wh con morsetti isolati.",
      dronePolicy_en: "Drones permitted in cabin luggage with LiPo batteries under 100Wh with terminals protected.",
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Solo nel bagaglio a mano fino a 100Wh (massimo 2 pezzi). Vietati nella stiva.",
      powerbankPolicy_en: "Cabin baggage only up to 100Wh (maximum 2 units). Strictly banned from checked baggage.",
      officialSourceUrl: "https://www.trevisoairport.it/en/passengers/security-controls.html",
      lastVerifiedDate: "2026-11-20"
    },
    terminals: [
      {
      id: "main",
      name: "Terminal Canova",
      transferInfo_it: "Terminal unico su due livelli dedicato ai voli europei di Ryanair, Wizz Air e collegamenti charter.",
      transferInfo_en: "Single two-story terminal dedicated to European operations by Ryanair, Wizz Air, and charter flights."
    }
    ],
    airlines: [
      {
      airlineName: "Ryanair",
      iataCode: "FR",
      terminal: "Terminal Canova",
      checkInZone: "Banchi 1-14"
    },
      {
      airlineName: "Wizz Air",
      iataCode: "W6",
      terminal: "Terminal Canova",
      checkInZone: "Banchi 15-20"
    }
    ],
    venues: [
      {
      id: "tsf-dutyfree",
      name: "Aelia Duty Free Treviso",
      category: "duty_free",
      terminal: "Terminal Canova",
      location: "Partenze Primo Piano",
      hours: "06:00 - 22:00",
      is24Hours: false,
      serviceType: "duty_free",
      highlightNote_it: "Prosecco di Valdobbiadene DOCG, grappe venete, dolciumi e profumi.",
      highlightNote_en: "Valdobbiadene DOCG prosecco wines, regional grappa, and Italian perfumes."
    },
      {
      id: "tsf-prosecco-bar",
      name: "Bottega Prosecco Bar & Caffè",
      category: "dining",
      terminal: "Terminal Canova",
      location: "Airside Gate 2",
      hours: "06:00 - 22:30",
      serviceType: "table_service",
      highlightNote_it: "Degustazione di prosecco veneto, cicchetti e caffè espresso.",
      highlightNote_en: "Venetian prosecco tastings paired with traditional cicchetti snacks."
    }
    ],
    transports: [
      {
      id: "tsf-atvo",
      type: "bus",
      name_it: "ATVO Treviso Airport Bus Express",
      name_en: "ATVO Treviso Airport Bus Express",
      duration: "70 min",
      frequency: "In coincidenza voli",
      estimatedCost: "12,00 €",
      pickupLocation_it: "Piazzale arrivi corsia bus espressi",
      pickupLocation_en: "Outside arrivals express coach bay",
      details_it: "Bus espresso ATVO diretto a Venezia Piazzale Roma e Mestre Stazione FS in coincidenza con i voli.",
      details_en: "ATVO express coach linking the terminal directly to Venice Piazzale Roma and Mestre FS station."
    },
      {
      id: "tsf-mom",
      type: "bus",
      name_it: "MOM Bus Linea 6 Treviso FS",
      name_en: "MOM Bus Line 6 Treviso FS",
      duration: "15 min",
      frequency: "Ogni 20-30 min",
      estimatedCost: "1,50 €",
      pickupLocation_it: "Fermata bus fronte aeroporto",
      pickupLocation_en: "Bus shelter outside main terminal",
      details_it: "Bus urbano MOM Linea 6 per la stazione ferroviaria di Treviso Centrale ogni 20-30 minuti.",
      details_en: "MOM urban bus line 6 to Treviso Centrale railway station running every 20-30 minutes."
    }
    ],
    amenities: [
      {
      id: "tsf-wifi",
      category: "wifi",
      title_it: "Wi-Fi Gratuito Treviso Airport",
      title_en: "Free Treviso Airport Wi-Fi",
      location_it: "Intero terminal passeggeri",
      location_en: "Throughout passenger terminal",
      details_it: "Wi-Fi gratuito ad alta velocità illimitato disponibile in tutta l’aerostazione.",
      details_en: "Free unlimited high-speed Wi-Fi available throughout the entire passenger terminal."
    },
      {
      id: "tsf-power",
      category: "power_charging",
      title_it: "Punti di Ricarica Dispositivi",
      title_en: "Device Charging Sockets",
      location_it: "Area Gate 1-10",
      location_en: "Gate 1-10 departure lounge",
      details_it: "Prese e porte USB per caricare telefoni e dispositivi portatili.",
      details_en: "Outlets and USB ports to charge mobile devices.",
      availability: "moderate"
    }
    ],
    lastUpdated: "2026-11-20"
  },

  STN: {
    id: "stn",
    iata: "STN",
    icao: "EGSS",
    name_it: "Aeroporto di Londra Stansted",
    name_en: "London Stansted Airport",
    name_es: "Aeropuerto de Londres-Stansted",
    city_it: "Londra",
    city_en: "London",
    city_es: "Londres",
    country_it: "Regno Unito",
    country_en: "United Kingdom",
    country_es: "Reino Unido",
    countryCode: "GB",
    officialWebsite: "https://www.stanstedairport.com",
    coordinates: {
      lat: 51.885,
      lng: 0.235
    },
    otherCityAirports: [
      { iata: "LHR", name_it: "Londra Heathrow", name_en: "London Heathrow", name_es: "Londres-Heathrow" },
      { iata: "LGW", name_it: "Londra Gatwick", name_en: "London Gatwick", name_es: "Londres-Gatwick" }
    ],
    difficultyRating: 3,
    difficultyLabel_it: "Terminal unico molto trafficato, con stazione e autobus a due minuti a piedi",
    difficultyLabel_en: "Busy single terminal, with the rail station and coaches a two-minute walk away",
    averageSecurityWaitMin: 15,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Stansted ha un unico terminal passeggeri. La stazione ferroviaria e la stazione di autobus e pullman si trovano a circa due minuti a piedi dal terminal; la stazione dei pullman è di fronte all'ingresso principale, con accesso senza gradini. Il Security FastTrack è prenotabile online ed è aperto dalle 04:00 alle 20:00, con disponibilità limitata.",
    navigationAdvice_en: "Stansted has a single passenger terminal. The railway station and the bus and coach station are about a two-minute walk from the terminal; the coach station is opposite the main entrance, with step-free access. Security FastTrack can be booked online and is open 04:00 to 20:00, with limited availability.",
    securityPolicy: {
      has3DScanners: true,
      scannersNote_it: "Secondo il sito ufficiale (aggiornato a settembre 2026), liquidi fino a 100 ml e dispositivi elettronici possono restare nel bagaglio a mano durante il controllo. Il limite resta di 100 ml per contenitore. Gli oggetti nelle tasche vanno riposti nel bagaglio a mano.",
      scannersNote_en: "According to the official website (updated September 2026), liquids up to 100ml and electronic items can stay in your hand luggage for the security search. The limit is still 100ml per container. Items from your pockets go inside your hand luggage.",
      liquidsAllowance_it: "Massimo 100 ml per contenitore; i liquidi possono restare nel bagaglio a mano",
      liquidsAllowance_en: "Max 100ml per container; liquids can stay in your hand luggage",
      liquidsMustBeRemoved: false,
      liquidsNote_it: "Liquidi, aerosol e gel oltre i 100 ml non passano il controllo. Fanno eccezione medicinali essenziali, esigenze alimentari particolari e alimenti per neonati; il latte materno è ammesso in contenitori fino a 2000 ml.",
      liquidsNote_en: "Liquids, aerosols and gels over 100ml each are not permitted through security. Exemptions cover essential medication, special dietary needs and baby food or milk; breast milk is allowed in containers up to 2000ml.",
      electronicsInBag: true,
      electronicsNote_it: "Laptop, tablet e altri dispositivi elettronici possono restare nel bagaglio a mano durante il controllo.",
      electronicsNote_en: "Laptops, tablets and other electrical items can be left in your hand luggage for the security search.",
      droneAllowedInCabin: false,
      droneAllowedInHold: false,
      dronePolicy_it: "Il sito dell'aeroporto non pubblica una regola sui droni: verifica con la compagnia aerea prima di partire.",
      dronePolicy_en: "The airport website does not publish a drone rule: check with your airline before travelling.",
      droneUnverified: true,
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Il sito dell'aeroporto rimanda alla CAA e alla compagnia aerea per le batterie: controlla i limiti della tua compagnia prima di partire.",
      powerbankPolicy_en: "The airport website refers to the CAA and your airline for battery rules: check your airline's limits before travelling.",
      powerbankUnverified: true,
      officialSourceUrl: "https://www.stanstedairport.com/at-the-airport/security",
      lastVerifiedDate: "2026-12-14"
    },
    terminals: [
      {
        id: "main",
        name: "Terminal",
        transferInfo_it: "Unico terminal passeggeri per tutti i voli. Stazione ferroviaria e stazione pullman sono raggiungibili a piedi in circa due minuti.",
        transferInfo_en: "One passenger terminal for all flights. The railway station and coach station are about a two-minute walk away."
      }
    ],
    airlines: [],
    amenities: [],
    venues: [],
    transports: [
      {
        id: "stn-stansted-express",
        type: "train",
        name_it: "Stansted Express",
        name_en: "Stansted Express",
        duration: "circa 50 min",
        frequency: "Ogni 15-30 min",
        estimatedCost: "Vedi stanstedexpress.com",
        pickupLocation_it: "Stazione ferroviaria dell'aeroporto, a due minuti a piedi dal terminal",
        pickupLocation_en: "Airport railway station, a two-minute walk from the terminal",
        details_it: "Treno diretto per London Liverpool Street con fermate a Tottenham Hale e Stratford. Da Liverpool Street ci sono le linee Central, Circle, Metropolitan, Hammersmith & City ed Elizabeth.",
        details_en: "Direct train to London Liverpool Street, also serving Tottenham Hale and Stratford. Liverpool Street connects to the Central, Circle, Metropolitan, Hammersmith & City and Elizabeth lines."
      },
      {
        id: "stn-coaches",
        type: "bus",
        name_it: "Pullman per Londra (National Express, Flibco)",
        name_en: "Coaches to London (National Express, Flibco)",
        duration: "Variabile",
        frequency: "24 ore su 24",
        estimatedCost: "Vedi sito dell'operatore",
        pickupLocation_it: "Stazione bus e pullman di fronte all'ingresso principale del terminal",
        pickupLocation_en: "Bus and coach station opposite the main terminal entrance",
        details_it: "Servizi attivi 24 ore su 24. National Express A6 per Victoria via Baker Street e Paddington, A8 per Victoria via Liverpool Street e Waterloo, A9 per Liverpool Street via Stratford e Canary Wharf. Flibco ogni 30 minuti.",
        details_en: "Services run 24 hours a day. National Express A6 to Victoria via Baker Street and Paddington, A8 to Victoria via Liverpool Street and Waterloo, A9 to Liverpool Street via Stratford and Canary Wharf. Flibco every 30 minutes."
      }
    ],
    lastUpdated: "2026-12-14"
  },

  AYT: {
    id: "ayt",
    iata: "AYT",
    icao: "LTAI",
    name_it: "Aeroporto di Antalya",
    name_en: "Antalya Airport",
    name_es: "Aeropuerto de Antalya",
    city_it: "Antalya",
    city_en: "Antalya",
    city_es: "Antalya",
    country_it: "Turchia",
    country_en: "Turkey",
    country_es: "Turquía",
    countryCode: "TR",
    officialWebsite: "https://www.antalya-airport.aero",
    coordinates: {
      lat: 36.8987,
      lng: 30.8005
    },
    difficultyRating: 3,
    difficultyLabel_it: "Due terminal internazionali distanti 2,5 km: controlla il tuo prima di partire",
    difficultyLabel_en: "Two international terminals 2.5 km apart: check yours before you go",
    averageSecurityWaitMin: 15,
    recommendedArrivalHours: {
      domestic: 2,
      international: 3
    },
    navigationAdvice_it: "Antalya ha due terminal internazionali (Terminal Internazionale 1 e 2) e un terminal nazionale. I terminal internazionali sono assegnati per compagnia aerea, non per nazionalità, e distano circa 2,5 km: tra i due si usano bus pubblici o taxi. Il Terminal Internazionale 1 e il terminal nazionale sono collegati direttamente.",
    navigationAdvice_en: "Antalya has two international terminals (International Terminal 1 and 2) and one domestic terminal. International terminals are assigned by airline, not by nationality, and are about 2.5 km apart: use the public bus or a taxi between them. International Terminal 1 and the Domestic Terminal are directly connected.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Al controllo il sacchetto dei liquidi va mostrato e passato ai raggi X separatamente dal bagaglio a mano. Computer, telefoni, macchine fotografiche e oggetti metallici vanno nelle vaschette; si tolgono giacca e cintura.",
      scannersNote_en: "At the checkpoint the liquids bag must be shown and screened separately from your cabin bag. Computers, phones, cameras and metal objects go in the trays; take off your coat and belt.",
      liquidsAllowance_it: "Massimo 100 ml per contenitore in un unico sacchetto trasparente richiudibile da 1 litro (20 x 20 cm)",
      liquidsAllowance_en: "Max 100ml per container in one clear resealable 1-litre bag (20 x 20 cm)",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "È ammesso un solo sacchetto per passeggero, da presentare separatamente al controllo di sicurezza.",
      liquidsNote_en: "Only one bag per passenger, shown and screened separately at the security checkpoint.",
      electronicsInBag: false,
      electronicsNote_it: "Computer, telefoni e macchine fotografiche vanno messi nelle vaschette di plastica al controllo.",
      electronicsNote_en: "Computers, phones and cameras go in the plastic trays at the checkpoint.",
      droneAllowedInCabin: false,
      droneAllowedInHold: false,
      dronePolicy_it: "Il sito dell'aeroporto non pubblica una regola sui droni: verifica con la compagnia aerea prima di partire.",
      dronePolicy_en: "The airport website does not publish a drone rule: check with your airline before travelling.",
      droneUnverified: true,
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Il sito dell'aeroporto non pubblica limiti per i powerbank: controlla le regole della tua compagnia aerea.",
      powerbankPolicy_en: "The airport website does not publish power bank limits: check your airline's rules.",
      powerbankUnverified: true,
      officialSourceUrl: "https://www.antalya-airport.aero/passengers-visitors/passenger-guide/departing-from-ayt/luggage-security-information/how-to-pack-allowed-quantities-of-liquids",
      lastVerifiedDate: "2026-12-14"
    },
    terminals: [
      {
        id: "int-1",
        name: "Terminal Internazionale 1",
        transferInfo_it: "Terminal internazionale collegato direttamente al terminal nazionale. Dista circa 2,5 km dal Terminal Internazionale 2.",
        transferInfo_en: "International terminal directly connected to the Domestic Terminal. About 2.5 km from International Terminal 2."
      },
      {
        id: "int-2",
        name: "Terminal Internazionale 2",
        transferInfo_it: "Secondo terminal internazionale, a circa 2,5 km dal Terminal 1: tra i due terminal si usano bus pubblici o taxi.",
        transferInfo_en: "Second international terminal, about 2.5 km from Terminal 1: use the public bus or a taxi between the two."
      },
      {
        id: "domestic",
        name: "Terminal Nazionale",
        transferInfo_it: "Terminal per i voli interni, collegato direttamente al Terminal Internazionale 1.",
        transferInfo_en: "Terminal for domestic flights, directly connected to International Terminal 1."
      }
    ],
    airlines: [],
    amenities: [],
    venues: [],
    transports: [
      {
        id: "ayt-antray",
        type: "metro",
        name_it: "Tram AntRay",
        name_en: "AntRay tram",
        duration: "Variabile",
        frequency: "Vedi orari Antalya Ulaşım",
        estimatedCost: "Tariffa Antalyakart",
        pickupLocation_it: "Fermata del tram all'aeroporto",
        pickupLocation_en: "Airport tram stop",
        details_it: "Il tram AntRay collega l'aeroporto al centro di Antalya, all'autostazione interurbana e a Fatih, con fermate a Meydan e Fatih. Gli orari sono sul sito Antalya Ulaşım.",
        details_en: "The AntRay tram links the airport with Antalya city centre, the Intercity Bus Terminal and Fatih, stopping at Meydan and Fatih. Timetables are on the Antalya Ulaşım website."
      },
      {
        id: "ayt-city-bus",
        type: "bus",
        name_it: "Autobus urbani",
        name_en: "City buses",
        duration: "Variabile",
        frequency: "Vedi app Antalyakart",
        estimatedCost: "Tariffa Antalyakart",
        pickupLocation_it: "Fermate bus dei terminal",
        pickupLocation_en: "Terminal bus stops",
        details_it: "Bus pubblici per l'autostazione interurbana e il centro città; servono entrambi i terminal internazionali. Orari nell'app Antalyakart o al numero 0242 606 07 07.",
        details_en: "Public buses to the Intercity Bus Terminal and the city centre, serving both international terminals. Times in the Antalyakart app or on 0242 606 07 07."
      }
    ],
    lastUpdated: "2026-12-14"
  },
  TIA: {
    id: "tia",
    iata: "TIA",
    icao: "LATI",
    name_it: "Aeroporto Internazionale di Tirana Madre Teresa",
    name_en: "Tirana International Airport Nënë Tereza",
    name_es: "Aeropuerto Internacional de Tirana Madre Teresa",
    city_it: "Tirana",
    city_en: "Tirana",
    city_es: "Tirana",
    country_it: "Albania",
    country_en: "Albania",
    country_es: "Albania",
    countryCode: "AL",
    officialWebsite: "https://www.tirana-airport.com",
    coordinates: {
      lat: 41.4147,
      lng: 19.7206
    },
    difficultyRating: 2,
    difficultyLabel_it: "Scalo compatto, collegato al centro di Tirana da un bus ogni ora, 24 ore su 24",
    difficultyLabel_en: "Compact airport, linked to central Tirana by an hourly bus, 24 hours a day",
    averageSecurityWaitMin: 15,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Il bus ufficiale per il centro di Tirana (LU-NA) parte ogni ora, giorno e notte, e in città sosta dietro il Palazzo dell'Opera e del Balletto. Al controllo di sicurezza tieni a portata di mano il sacchetto dei liquidi e il portatile: vanno estratti dal bagaglio a mano.",
    navigationAdvice_en: "The official bus to central Tirana (LU-NA) runs every hour, day and night, and in the city stops behind the Palace of Opera and Ballet. At security keep your liquids bag and laptop handy: both must come out of your cabin bag.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Controllo con raggi X convenzionali: secondo l'Autorità dell'aviazione civile albanese, il sacchetto dei liquidi e i dispositivi elettronici grandi (portatile, tablet, fotocamera) vanno estratti e messi in una vaschetta.",
      scannersNote_en: "Conventional X-ray screening: according to the Albanian Civil Aviation Authority, the liquids bag and large electronics (laptop, tablet, camera) must be taken out and placed in a tray.",
      liquidsAllowance_it: "Massimo 100 ml per contenitore in un unico sacchetto trasparente richiudibile da 1 litro per passeggero",
      liquidsAllowance_en: "Max 100ml per container in one clear resealable 1-litre bag per passenger",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "I liquidi nel bagaglio da stiva non hanno questi limiti. Il sacchetto va estratto dal bagaglio a mano al controllo.",
      liquidsNote_en: "Liquids in checked baggage are not subject to these limits. The bag must be taken out of your cabin bag at security.",
      electronicsInBag: false,
      electronicsNote_it: "Portatili e altri dispositivi elettronici grandi (tablet, fotocamere) vanno estratti dal bagaglio a mano e controllati separatamente.",
      electronicsNote_en: "Laptops and other large electronics (tablets, cameras) must be taken out of your cabin bag and screened separately.",
      droneAllowedInCabin: false,
      droneAllowedInHold: false,
      dronePolicy_it: "Il sito dell'aeroporto non pubblica una regola sui droni: verifica con la compagnia aerea prima di partire.",
      dronePolicy_en: "The airport website does not publish a drone rule: check with your airline before travelling.",
      droneUnverified: true,
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Il sito dell'aeroporto non pubblica limiti per i powerbank: controlla le regole della tua compagnia aerea.",
      powerbankPolicy_en: "The airport website does not publish power bank limits: check your airline's rules.",
      powerbankUnverified: true,
      officialSourceUrl: "https://tirana-airport.com/en/article/21/Baggage",
      lastVerifiedDate: "2026-12-14"
    },
    terminals: [],
    airlines: [],
    amenities: [],
    venues: [],
    transports: [
      {
        id: "tia-luna-bus",
        type: "bus",
        name_it: "Bus Tirana–Aeroporto (LU-NA)",
        name_en: "Tirana–Airport bus (LU-NA)",
        duration: "30-40 min",
        frequency: "Ogni ora, 24 ore su 24",
        estimatedCost: "400 ALL / 4,50 €",
        pickupLocation_it: "In città: dietro il Palazzo dell'Opera e del Balletto",
        pickupLocation_en: "In the city: behind the Palace of Opera and Ballet",
        details_it: "Linea gestita in esclusiva da LU-NA SHPK, con partenze ogni ora piena in entrambe le direzioni, giorno e notte. Il viaggio dura 30-40 minuti.",
        details_en: "Line run exclusively by LU-NA SHPK, departing every full hour in both directions, day and night. The journey takes 30-40 minutes."
      },
      {
        id: "tia-taxi",
        type: "taxi",
        name_it: "Taxi ufficiale dell'aeroporto",
        name_en: "Official airport taxi",
        duration: "Variabile",
        frequency: "Su richiesta",
        estimatedCost: "Vedi tiataxi.al",
        pickupLocation_it: "Davanti al terminal",
        pickupLocation_en: "Outside the terminal",
        details_it: "Secondo il sito dell'aeroporto il taxi è il modo più rapido per raggiungere TIA; il servizio taxi ufficiale ha la postazione a pochi passi dal terminal.",
        details_en: "According to the airport website, a taxi is the fastest way to reach TIA; the official airport taxi rank is a few steps from the terminal."
      }
    ],
    lastUpdated: "2026-12-14"
  },

  LTN: {
    id: "ltn",
    iata: "LTN",
    icao: "EGGW",
    name_it: "Aeroporto di Londra Luton",
    name_en: "London Luton Airport",
    name_es: "Aeropuerto de Londres-Luton",
    city_it: "Londra",
    city_en: "London",
    city_es: "Londres",
    country_it: "Regno Unito",
    country_en: "United Kingdom",
    country_es: "Reino Unido",
    countryCode: "GB",
    officialWebsite: "https://www.london-luton.co.uk",
    coordinates: {
      lat: 51.8747,
      lng: -0.3683
    },
    otherCityAirports: [
      { iata: "LHR", name_it: "Londra Heathrow", name_en: "London Heathrow", name_es: "Londres-Heathrow" },
      { iata: "LGW", name_it: "Londra Gatwick", name_en: "London Gatwick", name_es: "Londres-Gatwick" },
      { iata: "STN", name_it: "Londra Stansted", name_en: "London Stansted", name_es: "Londres-Stansted" }
    ],
    difficultyRating: 2,
    difficultyLabel_it: "Scanner CT: liquidi ed elettronica restano nel bagaglio; per Londra treno + navetta DART",
    difficultyLabel_en: "CT scanners: liquids and electronics stay in your bag; DART shuttle + train to London",
    averageSecurityWaitMin: 15,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "La stazione ferroviaria Luton Airport Parkway non è accanto al terminal: la navetta automatica Luton DART la collega al terminal in meno di 4 minuti (a piedi è circa 1 miglio in salita). I pullman di linea fermano proprio davanti al terminal; le fermate dei bus locali sono a 50-100 metri dall'ingresso.",
    navigationAdvice_en: "Luton Airport Parkway railway station is not next to the terminal: the automated Luton DART shuttle links it to the terminal in under 4 minutes (walking is about a mile, uphill). Scheduled coaches stop right outside the terminal; local bus stops are 50-100 metres from the entrance.",
    securityPolicy: {
      has3DScanners: true,
      scannersNote_it: "Gli scanner CT controllano liquidi ed elettronica dentro il bagaglio: non serve estrarli. Svuota le tasche nel bagaglio a mano prima del controllo.",
      scannersNote_en: "CT scanners screen liquids and electronics inside your bag: no need to take them out. Empty your pockets into your hand luggage before security.",
      liquidsAllowance_it: "Massimo 100 ml per contenitore; i liquidi restano nel bagaglio e il sacchetto di plastica non è più richiesto",
      liquidsAllowance_en: "Max 100ml per container; liquids stay in your bag and a plastic bag is no longer required",
      liquidsMustBeRemoved: false,
      liquidsNote_it: "Il latte materno è ammesso in contenitori singoli fino a 2 litri. Accendino e sigaretta elettronica: uno per passeggero, da tenere addosso e mai in stiva.",
      liquidsNote_en: "Breast milk is allowed in individual containers of up to two litres. Lighter and e-cigarette: one each per passenger, kept on your person and never in hold baggage.",
      electronicsInBag: true,
      electronicsNote_it: "Portatili e dispositivi elettronici grandi possono restare nel bagaglio a mano durante il controllo.",
      electronicsNote_en: "Laptops and large electronics can stay in your hand luggage during screening.",
      droneAllowedInCabin: false,
      droneAllowedInHold: false,
      dronePolicy_it: "Il sito dell'aeroporto non pubblica una regola sui droni: verifica con la compagnia aerea prima di partire.",
      dronePolicy_en: "The airport website does not publish a drone rule: check with your airline before travelling.",
      droneUnverified: true,
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Il sito dell'aeroporto rimanda all'elenco del governo britannico per le batterie: controlla anche le regole della tua compagnia.",
      powerbankPolicy_en: "The airport website refers to the UK government list for batteries: also check your airline's rules.",
      powerbankUnverified: true,
      officialSourceUrl: "https://www.london-luton.co.uk/security",
      lastVerifiedDate: "2026-12-14"
    },
    terminals: [],
    airlines: [],
    amenities: [],
    venues: [],
    transports: [
      {
        id: "ltn-airport-express",
        type: "train",
        name_it: "Luton Airport Express + Luton DART",
        name_en: "Luton Airport Express + Luton DART",
        duration: "circa 32 min",
        frequency: "Ogni 30 min",
        estimatedCost: "Vedi london-luton.co.uk",
        pickupLocation_it: "Stazione DART davanti al terminal",
        pickupLocation_en: "DART station at the front of the terminal",
        details_it: "Il treno Luton Airport Express collega London St Pancras a Luton Airport Parkway in 22 minuti, ogni 30 minuti; da lì la navetta DART porta al terminal in circa 4 minuti.",
        details_en: "The Luton Airport Express train links London St Pancras with Luton Airport Parkway in 22 minutes, every 30 minutes; from there the DART shuttle reaches the terminal in about 4 minutes."
      },
      {
        id: "ltn-coaches",
        type: "bus",
        name_it: "Pullman e bus locali",
        name_en: "Coaches and local buses",
        duration: "Variabile",
        frequency: "Vedi operatore",
        estimatedCost: "Vedi operatore",
        pickupLocation_it: "Pullman davanti al terminal; bus locali a 50-100 m dall'ingresso",
        pickupLocation_en: "Coaches outside the terminal; local buses 50-100 m from the entrance",
        details_it: "Tutti i pullman di linea caricano e scaricano proprio davanti all'edificio del terminal; le fermate dei bus locali sono a 50-100 metri dall'ingresso.",
        details_en: "All scheduled coach services pick up and drop off right outside the terminal building; local bus stops are 50-100 metres from the entrance."
      }
    ],
    lastUpdated: "2026-12-14"
  },

  SUF: {
    id: "suf",
    iata: "SUF",
    icao: "LICA",
    name_it: "Aeroporto Internazionale di Lamezia Terme",
    name_en: "Lamezia Terme International Airport",
    name_es: "Aeropuerto Internacional de Lamezia Terme",
    city_it: "Lamezia Terme",
    city_en: "Lamezia Terme",
    city_es: "Lamezia Terme",
    country_it: "Italia",
    country_en: "Italy",
    country_es: "Italia",
    countryCode: "IT",
    officialWebsite: "https://www.sacal.it",
    coordinates: {
      lat: 38.9054,
      lng: 16.2423
    },
    difficultyRating: 2,
    difficultyLabel_it: "Principale scalo della Calabria, collegato alla stazione di Lamezia Terme Centrale",
    difficultyLabel_en: "Calabria's main airport, linked to Lamezia Terme Centrale railway station",
    averageSecurityWaitMin: 15,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Il bus del servizio Lamezia Airlink per la stazione di Lamezia Terme Centrale ferma in Viale Rodolfo Imbrogno, a circa 50 metri dall'uscita degli arrivi. Al controllo di sicurezza valgono le regole ENAC: sacchetto dei liquidi da presentare e portatile da estrarre dal bagaglio a mano.",
    navigationAdvice_en: "The Lamezia Airlink bus to Lamezia Terme Centrale station stops on Viale Rodolfo Imbrogno, about 50 metres from the arrivals exit. At security ENAC rules apply: present your liquids bag and take your laptop out of your cabin bag.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Si applicano le regole ENAC: liquidi in un sacchetto da presentare al controllo; portatili e dispositivi elettronici grandi vanno estratti; giacca o soprabito si tolgono e passano a parte.",
      scannersNote_en: "ENAC rules apply: liquids in a bag presented at security; laptops and large electronics must come out; coats and jackets are removed and screened separately.",
      liquidsAllowance_it: "Massimo 100 ml per contenitore in un sacchetto trasparente richiudibile da massimo 1 litro",
      liquidsAllowance_en: "Max 100ml per container in a clear resealable bag of up to 1 litre",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "I liquidi vanno presentati agli addetti ai controlli. Medicinali con prescrizione e alimenti per regimi dietetici speciali, anche per l'infanzia, sono esentati.",
      liquidsNote_en: "Liquids must be presented to security staff. Prescribed medicines and special dietary foods, including baby food, are exempt.",
      electronicsInBag: false,
      electronicsNote_it: "Computer portatili e altri dispositivi elettronici di grandi dimensioni vanno estratti dal bagaglio a mano e controllati separatamente.",
      electronicsNote_en: "Laptops and other large electronic devices must be taken out of your cabin bag and screened separately.",
      droneAllowedInCabin: false,
      droneAllowedInHold: false,
      dronePolicy_it: "La pagina ENAC sui liquidi non tratta i droni: verifica con la compagnia aerea prima di partire.",
      dronePolicy_en: "ENAC's liquids page does not cover drones: check with your airline before travelling.",
      droneUnverified: true,
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Controlla i limiti per i powerbank della tua compagnia aerea prima di partire.",
      powerbankPolicy_en: "Check your airline's power bank limits before travelling.",
      powerbankUnverified: true,
      officialSourceUrl: "https://www.enac.gov.it/passeggeri/cosa-portare-bordo/trasporto-di-lag-liquidi-aerosol-gel",
      lastVerifiedDate: "2026-12-14"
    },
    terminals: [],
    airlines: [],
    amenities: [],
    venues: [],
    transports: [
      {
        id: "suf-airlink",
        type: "bus",
        name_it: "Lamezia Airlink (treno + bus)",
        name_en: "Lamezia Airlink (train + bus)",
        duration: "Variabile",
        frequency: "Bus ogni 30 min",
        estimatedCost: "1,80 € il bus, più il treno",
        pickupLocation_it: "Viale Rodolfo Imbrogno, a circa 50 m dall'uscita arrivi",
        pickupLocation_en: "Viale Rodolfo Imbrogno, about 50 m from the arrivals exit",
        details_it: "Servizio Trenitalia treno + bus: il treno arriva a Lamezia Terme Centrale e il bus prosegue fino all'aeroporto. Il biglietto del bus si compra insieme a quello del treno.",
        details_en: "Trenitalia train + bus service: the train runs to Lamezia Terme Centrale and the bus continues to the airport. The bus ticket is bought together with the train ticket."
      },
      {
        id: "suf-flixbus",
        type: "bus",
        name_it: "FlixBus",
        name_en: "FlixBus",
        duration: "Variabile",
        frequency: "Vedi flixbus.it",
        estimatedCost: "Vedi flixbus.it",
        pickupLocation_it: "Fermata FlixBus Aeroporto di Lamezia Terme",
        pickupLocation_en: "FlixBus stop Lamezia Terme Airport",
        details_it: "Gli autobus FlixBus fermano all'aeroporto con collegamenti verso altre località, ad esempio Scalea e l'aeroporto di Bari.",
        details_en: "FlixBus coaches stop at the airport with links to other places, for example Scalea and Bari airport."
      }
    ],
    lastUpdated: "2026-12-14"
  },

  MLA: {
    id: "mla",
    iata: "MLA",
    icao: "LMML",
    name_it: "Aeroporto Internazionale di Malta",
    name_en: "Malta International Airport",
    name_es: "Aeropuerto Internacional de Malta",
    city_it: "Luqa",
    city_en: "Luqa",
    city_es: "Luqa",
    country_it: "Malta",
    country_en: "Malta",
    country_es: "Malta",
    countryCode: "MT",
    officialWebsite: "https://www.maltairport.com",
    coordinates: {
      lat: 35.8575,
      lng: 14.4775
    },
    difficultyRating: 2,
    difficultyLabel_it: "Unico aeroporto di Malta, con bus espressi per Valletta, Sliema, St. Julian's e Gozo",
    difficultyLabel_en: "Malta's only airport, with express buses to Valletta, Sliema, St Julian's and Gozo",
    averageSecurityWaitMin: 15,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Il terminal dei bus è segnalato all'uscita degli arrivi: da lì partono i bus Airport Direct (TD1-TD5) e le linee ordinarie. Al controllo metti il sacchetto dei liquidi e portatili o tablet nelle vaschette.",
    navigationAdvice_en: "The bus terminal is signposted after you exit arrivals: Airport Direct buses (TD1-TD5) and regular routes leave from there. At security place your liquids bag and laptops or tablets in the trays.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Secondo il sito dell'aeroporto il sacchetto dei liquidi va messo in una vaschetta con gli altri oggetti da passare ai raggi X; anche portatili, tablet e altri dispositivi elettronici grandi vanno nelle vaschette.",
      scannersNote_en: "According to the airport website the liquids bag goes in a tray with the other items to be X-rayed; laptops, tablets and other large electrical items also go in the trays.",
      liquidsAllowance_it: "Massimo 100 ml per contenitore in un sacchetto trasparente richiudibile da 1 litro",
      liquidsAllowance_en: "Max 100ml per container in a 1-litre clear resealable bag",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "Medicinali e alimenti per neonati oltre 100 ml sono ammessi con la documentazione.",
      liquidsNote_en: "Medicines and baby food over 100ml are allowed with documentation.",
      electronicsInBag: false,
      electronicsNote_it: "Portatili, tablet e altri dispositivi elettronici grandi vanno messi nelle vaschette fornite.",
      electronicsNote_en: "Laptops, tablets and other large electrical items must be placed into the trays provided.",
      droneAllowedInCabin: false,
      droneAllowedInHold: false,
      dronePolicy_it: "Il sito dell'aeroporto non pubblica una regola sui droni: verifica con la compagnia aerea prima di partire.",
      dronePolicy_en: "The airport website does not publish a drone rule: check with your airline before travelling.",
      droneUnverified: true,
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Il sito dell'aeroporto invita a controllare le regole della propria compagnia aerea.",
      powerbankPolicy_en: "The airport website advises checking your airline's rules.",
      powerbankUnverified: true,
      officialSourceUrl: "https://maltairport.com/passenger/security-passport-control/hand-luggage",
      lastVerifiedDate: "2026-12-14"
    },
    terminals: [],
    airlines: [],
    amenities: [],
    venues: [],
    transports: [
      {
        id: "mla-airport-direct",
        type: "bus",
        name_it: "Airport Direct (TD1-TD5)",
        name_en: "Airport Direct (TD1-TD5)",
        duration: "Variabile",
        frequency: "Ogni 30-60 min",
        estimatedCost: "3,00 € (TD1 3,50 €)",
        pickupLocation_it: "Terminal bus, segnalato all'uscita degli arrivi",
        pickupLocation_en: "Bus terminal, signposted after exiting arrivals",
        details_it: "Bus espressi senza prenotazione: TD2 e TD3 per St. Julian's e Sliema, TD4 per Valletta e il Gozo Fast Ferry ogni 30 minuti; TD1 e TD5 per Rabat e Buġibba ogni ora. Si paga a bordo in contanti o contactless.",
        details_en: "Express buses, no booking needed: TD2 and TD3 to St Julian's and Sliema, TD4 to Valletta and the Gozo Fast Ferry every 30 minutes; TD1 and TD5 to Rabat and Buġibba hourly. Pay on board by cash or contactless."
      },
      {
        id: "mla-public-bus",
        type: "bus",
        name_it: "Bus di linea Malta Public Transport",
        name_en: "Malta Public Transport regular buses",
        duration: "Variabile",
        frequency: "Vedi app tallinja",
        estimatedCost: "Tariffa Malta Public Transport",
        pickupLocation_it: "Fermata appena fuori dall'ingresso del terminal",
        pickupLocation_en: "Bus stop just outside the terminal entrance",
        details_it: "Oltre agli espressi X1-X4, servono l'aeroporto le linee 117, 135, 208 e 218 (ospedale Mater Dei e Università), 71, 72 e 73 (Żurrieq, Safi, Qrendi), 201 e 214 (Rabat).",
        details_en: "Besides express lines X1-X4, the airport is served by routes 117, 135, 208 and 218 (Mater Dei Hospital and University), 71, 72 and 73 (Żurrieq, Safi, Qrendi), 201 and 214 (Rabat)."
      }
    ],
    lastUpdated: "2026-12-14"
  },

  CRL: {
    id: "crl",
    iata: "CRL",
    icao: "EBCI",
    name_it: "Aeroporto di Bruxelles-Charleroi",
    name_en: "Brussels South Charleroi Airport",
    name_es: "Aeropuerto de Bruselas-Charleroi",
    city_it: "Charleroi",
    city_en: "Charleroi",
    city_es: "Charleroi",
    country_it: "Belgio",
    country_en: "Belgium",
    country_es: "Bélgica",
    countryCode: "BE",
    officialWebsite: "https://www.brussels-charleroi-airport.com",
    coordinates: {
      lat: 50.4592,
      lng: 4.4538
    },
    difficultyRating: 3,
    difficultyLabel_it: "Scalo low cost a 50 minuti da Bruxelles: nelle ore di punta i controlli possono superare la mezz'ora",
    difficultyLabel_en: "Low-cost airport 50 minutes from Brussels: at peak times security can take over half an hour",
    averageSecurityWaitMin: 15,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Il terminal è aperto 24 ore su 24 ma non offre alloggio; i negozi chiudono dalle 23:00 alle 04:30 e non ci sono carrelli portabagagli. Nelle ore di punta i controlli di sicurezza possono richiedere mezz'ora o più. I duty free sono nella zona internazionale, dopo i controlli.",
    navigationAdvice_en: "The terminal is open 24/7 but has no accommodation; shops close from 23:00 to 04:30 and there are no luggage trolleys. At peak times security can take half an hour or more. Duty-free shops are in the international zone, after security.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Portatili e dispositivi elettrici grandi vanno estratti dalla borsa per i raggi X; i liquidi vanno presentati separatamente.",
      scannersNote_en: "Laptops and large electrical devices must be taken out of their bags for X-ray; liquids must be presented separately.",
      liquidsAllowance_it: "Massimo 100 ml per contenitore in un sacchetto trasparente richiudibile di circa 20 x 20 cm, uno per passeggero",
      liquidsAllowance_en: "Max 100ml per container in a clear resealable bag of about 20 x 20 cm, one per passenger",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "I medicinali liquidi o in crema sono ammessi in qualsiasi quantità; gli alimenti per neonati se il bambino viaggia con te. Gli acquisti duty free oltre 100 ml viaggiano in busta sigillata, da non aprire prima della destinazione finale.",
      liquidsNote_en: "Liquid or cream medicines are allowed in any quantity; baby food if the child travels with you. Duty-free purchases over 100ml travel in a sealed bag, not to be opened before your final destination.",
      electronicsInBag: false,
      electronicsNote_it: "Portatili e altri dispositivi elettrici grandi vanno estratti dalla borsa e mostrati ai raggi X. Lettori MP3 e batterie di ricambio sono ammessi in cabina.",
      electronicsNote_en: "Laptops and other large electrical devices must be taken out of their bags for X-ray. MP3 players and spare batteries are allowed in the cabin.",
      droneAllowedInCabin: false,
      droneAllowedInHold: false,
      dronePolicy_it: "Il sito dell'aeroporto non pubblica una regola sui droni: verifica con la compagnia aerea prima di partire.",
      dronePolicy_en: "The airport website does not publish a drone rule: check with your airline before travelling.",
      droneUnverified: true,
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Le batterie di ricambio sono ammesse in cabina; per i limiti in Wh controlla le regole della tua compagnia aerea.",
      powerbankPolicy_en: "Spare batteries are allowed in the cabin; check your airline's rules for Wh limits.",
      powerbankUnverified: true,
      officialSourceUrl: "https://www.brussels-charleroi-airport.com/en/general-policy-liquids-carry-baggage",
      lastVerifiedDate: "2026-12-14"
    },
    otherCityAirports: [
      { iata: "BRU", name_it: "Bruxelles Zaventem", name_en: "Brussels Airport", name_es: "Bruselas-Zaventem" }
    ],
    terminals: [],
    airlines: [],
    amenities: [],
    venues: [],
    transports: [
      {
        id: "crl-flibco",
        type: "bus",
        name_it: "Flibco per Bruxelles-Midi",
        name_en: "Flibco to Brussels-Midi",
        duration: "50 min",
        frequency: "Ogni 30 min",
        estimatedCost: "17 € al chiosco, 5-14 € online",
        pickupLocation_it: "Fuori dal terminal",
        pickupLocation_en: "Outside the terminal",
        details_it: "Navette Flibco per la stazione di Bruxelles-Midi e altre città, ogni mezz'ora; il viaggio dura 50 minuti. Biglietti al chiosco esterno o online a prezzo ridotto.",
        details_en: "Flibco shuttles to Brussels-Midi station and other cities every half hour; the trip takes 50 minutes. Tickets at the kiosk outside or cheaper online."
      },
      {
        id: "crl-tec-a",
        type: "bus",
        name_it: "Bus TEC A per Charleroi-Sud",
        name_en: "TEC bus A to Charleroi-Sud",
        duration: "18 min",
        frequency: "Ogni 15 min nei feriali, ogni ora nel weekend",
        estimatedCost: "6 €",
        pickupLocation_it: "Fermata bus dell'aeroporto",
        pickupLocation_en: "Airport bus stop",
        details_it: "Il bus A porta alla stazione di Charleroi-Sud in 18 minuti: ogni 15 minuti nei giorni feriali, ogni ora nel weekend e nei festivi. Biglietti a bordo o alle macchinette vicino alla fermata.",
        details_en: "Bus A reaches Charleroi-Sud station in 18 minutes: every 15 minutes on weekdays, hourly at weekends and on public holidays. Tickets on board or at machines by the stop."
      }
    ],
    lastUpdated: "2026-12-14"
  },
  BRS: {
    id: "brs",
    iata: "BRS",
    icao: "EGGD",
    name_it: "Aeroporto di Bristol",
    name_en: "Bristol Airport",
    name_es: "Aeropuerto de Bristol",
    city_it: "Bristol",
    city_en: "Bristol",
    city_es: "Bristol",
    country_it: "Regno Unito",
    country_en: "United Kingdom",
    country_es: "Reino Unido",
    countryCode: "GB",
    officialWebsite: "https://www.bristolairport.co.uk",
    coordinates: {
      lat: 51.3827,
      lng: -2.7191
    },
    difficultyRating: 2,
    difficultyLabel_it: "Liquidi fino a 2 litri e portatili restano nel bagaglio; bus A1 per il centro 24 ore su 24",
    difficultyLabel_en: "Liquids up to 2 litres and laptops stay in your bag; A1 bus to the city 24 hours a day",
    averageSecurityWaitMin: 15,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Bus e pullman partono dal Transport Interchange, a pochi passi dal terminal. L'Airport Flyer A1 per Temple Meads e la stazione dei bus di Bristol passa fino a ogni 8 minuti, 24 ore su 24. Al controllo liquidi e portatili restano nel bagaglio a mano.",
    navigationAdvice_en: "Buses and coaches leave from the Transport Interchange, a short walk from the terminal. The A1 Airport Flyer to Temple Meads and Bristol Bus Station runs up to every 8 minutes, 24 hours a day. At security liquids and laptops stay in your hand baggage.",
    securityPolicy: {
      has3DScanners: true,
      scannersNote_it: "Secondo il sito dell'aeroporto liquidi, portatili e dispositivi elettrici (anche asciugacapelli) restano nel bagaglio a mano durante il controllo; non serve il sacchetto di plastica trasparente.",
      scannersNote_en: "According to the airport website liquids, laptops and electrical items (hairdryers too) stay in your hand baggage during screening; no clear plastic bag is needed.",
      liquidsAllowance_it: "Contenitori fino a 2 litri ciascuno; restano nel bagaglio e non serve il sacchetto trasparente",
      liquidsAllowance_en: "Containers up to 2 litres each; they stay in your bag and no clear plastic bag is needed",
      liquidsMustBeRemoved: false,
      liquidsNote_it: "Il limite vale in partenza da Bristol: al ritorno o in transito altrove possono valere regole diverse.",
      liquidsNote_en: "The limit applies when departing Bristol: different rules may apply on your return or in transit elsewhere.",
      electronicsInBag: true,
      electronicsNote_it: "Portatili e dispositivi elettrici, come gli asciugacapelli, restano nel bagaglio a mano.",
      electronicsNote_en: "Laptops and electrical items, such as hairdryers, stay inside your hand baggage.",
      droneAllowedInCabin: false,
      droneAllowedInHold: false,
      dronePolicy_it: "Il sito dell'aeroporto non pubblica una regola sui droni: verifica con la compagnia aerea prima di partire.",
      dronePolicy_en: "The airport website does not publish a drone rule: check with your airline before travelling.",
      droneUnverified: true,
      maxPowerbankWh: 100,
      powerbankPolicy_it: "I powerbank vanno sempre nel bagaglio a mano, mai in stiva: possono surriscaldarsi e prendere fuoco. Per i limiti in Wh controlla la compagnia aerea.",
      powerbankPolicy_en: "Power banks always go in your cabin bag, never in checked luggage: they can overheat and catch fire. Check your airline for Wh limits.",
      powerbankUnverified: true,
      officialSourceUrl: "https://www.bristolairport.co.uk/at-the-airport/security/",
      lastVerifiedDate: "2026-12-14"
    },
    terminals: [],
    airlines: [],
    amenities: [],
    venues: [],
    transports: [
      {
        id: "brs-a1",
        type: "bus",
        name_it: "Airport Flyer A1",
        name_en: "A1 Airport Flyer",
        duration: "Variabile",
        frequency: "Fino a ogni 8 min, 24 ore su 24",
        estimatedCost: "£9,50 sola andata adulti",
        pickupLocation_it: "Transport Interchange, a pochi passi dal terminal",
        pickupLocation_en: "Transport Interchange, a short walk from the terminal",
        details_it: "Bus per Bristol via Bedminster, Temple Meads e la stazione dei bus di Bristol, fino a ogni 8 minuti e 24 ore su 24. Andata e ritorno adulti £16.",
        details_en: "Bus to Bristol via Bedminster, Temple Meads and Bristol Bus Station, up to every 8 minutes and 24 hours a day. Adult return £16."
      },
      {
        id: "brs-regional",
        type: "bus",
        name_it: "Flyer regionali e pullman",
        name_en: "Regional Flyers and coaches",
        duration: "Variabile",
        frequency: "Vedi operatore",
        estimatedCost: "Vedi operatore",
        pickupLocation_it: "Transport Interchange, a pochi passi dal terminal",
        pickupLocation_en: "Transport Interchange, a short walk from the terminal",
        details_it: "A2 per Portishead (ogni ora, 24 ore su 24), A3 per Weston-super-Mare, A4 per Bath (ogni ora); pullman National Express per Cardiff e Birmingham e South West Falcon per Exeter e Plymouth.",
        details_en: "A2 to Portishead (hourly, 24 hours), A3 to Weston-super-Mare, A4 to Bath (hourly); National Express coaches to Cardiff and Birmingham and South West Falcon to Exeter and Plymouth."
      }
    ],
    lastUpdated: "2026-12-14"
  },

  AHO: {
    id: "aho",
    iata: "AHO",
    icao: "LIEA",
    name_it: "Aeroporto di Alghero-Fertilia",
    name_en: "Alghero-Fertilia Airport",
    name_es: "Aeropuerto de Alghero-Fertilia",
    city_it: "Alghero",
    city_en: "Alghero",
    city_es: "Alghero",
    country_it: "Italia",
    country_en: "Italy",
    country_es: "Italia",
    countryCode: "IT",
    officialWebsite: "https://www.aeroportodialghero.it",
    coordinates: {
      lat: 40.6321,
      lng: 8.2908
    },
    difficultyRating: 1,
    difficultyLabel_it: "Scalo del nord-ovest della Sardegna, con bus ARST ogni ora per Alghero",
    difficultyLabel_en: "North-west Sardinia's airport, with hourly ARST buses to Alghero",
    averageSecurityWaitMin: 15,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Fuori dal terminal ci sono le fermate dei bus e la postazione taxi. I bus ARST per Alghero partono ogni ora dalle 05:00 alle 22:30; ci sono collegamenti anche per Sassari, Nuoro e Cagliari. Al controllo valgono le regole ENAC: liquidi nel sacchetto e portatile fuori dal bagaglio.",
    navigationAdvice_en: "Bus stops and the taxi rank are outside the terminal. ARST buses to Alghero leave hourly from 05:00 to 22:30; there are also services to Sassari, Nuoro and Cagliari. At security ENAC rules apply: liquids in the bag and laptop out of your cabin bag.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Si applicano le regole ENAC: liquidi in un sacchetto da presentare al controllo; portatili e dispositivi elettronici grandi vanno estratti; giacca o soprabito si tolgono e passano a parte.",
      scannersNote_en: "ENAC rules apply: liquids in a bag presented at security; laptops and large electronics must come out; coats and jackets are removed and screened separately.",
      liquidsAllowance_it: "Massimo 100 ml per contenitore in un sacchetto trasparente richiudibile da massimo 1 litro",
      liquidsAllowance_en: "Max 100ml per container in a clear resealable bag of up to 1 litre",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "I liquidi vanno presentati agli addetti ai controlli. Medicinali con prescrizione e alimenti per regimi dietetici speciali, anche per l'infanzia, sono esentati.",
      liquidsNote_en: "Liquids must be presented to security staff. Prescribed medicines and special dietary foods, including baby food, are exempt.",
      electronicsInBag: false,
      electronicsNote_it: "Computer portatili e altri dispositivi elettronici di grandi dimensioni vanno estratti dal bagaglio a mano e controllati separatamente.",
      electronicsNote_en: "Laptops and other large electronic devices must be taken out of your cabin bag and screened separately.",
      droneAllowedInCabin: false,
      droneAllowedInHold: false,
      dronePolicy_it: "La pagina ENAC sui liquidi non tratta i droni: verifica con la compagnia aerea prima di partire.",
      dronePolicy_en: "ENAC's liquids page does not cover drones: check with your airline before travelling.",
      droneUnverified: true,
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Controlla i limiti per i powerbank della tua compagnia aerea prima di partire.",
      powerbankPolicy_en: "Check your airline's power bank limits before travelling.",
      powerbankUnverified: true,
      officialSourceUrl: "https://www.enac.gov.it/passeggeri/cosa-portare-bordo/trasporto-di-lag-liquidi-aerosol-gel",
      lastVerifiedDate: "2026-12-14"
    },
    terminals: [],
    airlines: [],
    amenities: [],
    venues: [],
    transports: [
      {
        id: "aho-arst-alghero",
        type: "bus",
        name_it: "Bus ARST per Alghero",
        name_en: "ARST bus to Alghero",
        duration: "Variabile",
        frequency: "Ogni ora, 05:00-22:30",
        estimatedCost: "Vedi arst.sardegna.it",
        pickupLocation_it: "Fermate bus fuori dal terminal",
        pickupLocation_en: "Bus stops outside the terminal",
        details_it: "Bus ARST per la città di Alghero, con corse ogni ora dalle 05:00 alle 22:30 e orari coordinati con i voli principali.",
        details_en: "ARST buses to Alghero town, running hourly from 05:00 to 22:30 with times coordinated with the main flights."
      },
      {
        id: "aho-regional",
        type: "bus",
        name_it: "Bus per Sassari, Nuoro e Cagliari",
        name_en: "Buses to Sassari, Nuoro and Cagliari",
        duration: "Variabile",
        frequency: "Vedi operatore",
        estimatedCost: "Vedi operatore",
        pickupLocation_it: "Fermate bus fuori dal terminal",
        pickupLocation_en: "Bus stops outside the terminal",
        details_it: "ARST collega l'aeroporto a Sassari, Deplanu a Nuoro e Logudoro Tours a Cagliari, con orari coordinati con i voli principali.",
        details_en: "ARST links the airport with Sassari, Deplanu with Nuoro and Logudoro Tours with Cagliari, with times coordinated with the main flights."
      }
    ],
    lastUpdated: "2026-12-14"
  },
  TRS: {
    id: "trs",
    iata: "TRS",
    icao: "LIPQ",
    name_it: "Aeroporto di Trieste",
    name_en: "Trieste Airport",
    name_es: "Aeropuerto de Trieste",
    city_it: "Trieste",
    city_en: "Trieste",
    city_es: "Trieste",
    country_it: "Italia",
    country_en: "Italy",
    country_es: "Italia",
    countryCode: "IT",
    officialWebsite: "https://www.triesteairport.it",
    coordinates: {
      lat: 45.8275,
      lng: 13.4722
    },
    difficultyRating: 2,
    difficultyLabel_it: "Scalo del Friuli Venezia Giulia con stazione ferroviaria e autostazione proprie",
    difficultyLabel_en: "Friuli Venezia Giulia airport with its own railway station and bus station",
    averageSecurityWaitMin: 15,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Trieste Airport ha una propria stazione ferroviaria, con treni per Trieste, Udine, Venezia e Lubiana, e un'autostazione accanto all'uscita Redipuglia dell'A4, con sala d'attesa riscaldata. Al controllo valgono le regole ENAC: liquidi nel sacchetto e portatile fuori dal bagaglio.",
    navigationAdvice_en: "Trieste Airport has its own railway station, with trains to Trieste, Udine, Venice and Ljubljana, and a bus station next to the Redipuglia exit of the A4 with a heated waiting room. At security ENAC rules apply: liquids in the bag and laptop out of your cabin bag.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Si applicano le regole ENAC: liquidi in un sacchetto da presentare al controllo; portatili e dispositivi elettronici grandi vanno estratti; giacca o soprabito si tolgono e passano a parte.",
      scannersNote_en: "ENAC rules apply: liquids in a bag presented at security; laptops and large electronics must come out; coats and jackets are removed and screened separately.",
      liquidsAllowance_it: "Massimo 100 ml per contenitore in un sacchetto trasparente richiudibile da massimo 1 litro",
      liquidsAllowance_en: "Max 100ml per container in a clear resealable bag of up to 1 litre",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "I liquidi vanno presentati agli addetti ai controlli. Medicinali con prescrizione e alimenti per regimi dietetici speciali, anche per l'infanzia, sono esentati.",
      liquidsNote_en: "Liquids must be presented to security staff. Prescribed medicines and special dietary foods, including baby food, are exempt.",
      electronicsInBag: false,
      electronicsNote_it: "Computer portatili e altri dispositivi elettronici di grandi dimensioni vanno estratti dal bagaglio a mano e controllati separatamente.",
      electronicsNote_en: "Laptops and other large electronic devices must be taken out of your cabin bag and screened separately.",
      droneAllowedInCabin: false,
      droneAllowedInHold: false,
      dronePolicy_it: "La pagina ENAC sui liquidi non tratta i droni: verifica con la compagnia aerea prima di partire.",
      dronePolicy_en: "ENAC's liquids page does not cover drones: check with your airline before travelling.",
      droneUnverified: true,
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Controlla i limiti per i powerbank della tua compagnia aerea prima di partire.",
      powerbankPolicy_en: "Check your airline's power bank limits before travelling.",
      powerbankUnverified: true,
      officialSourceUrl: "https://www.enac.gov.it/passeggeri/cosa-portare-bordo/trasporto-di-lag-liquidi-aerosol-gel",
      lastVerifiedDate: "2026-12-14"
    },
    terminals: [],
    airlines: [],
    amenities: [],
    venues: [],
    transports: [
      {
        id: "trs-train",
        type: "train",
        name_it: "Treni dalla stazione Trieste Airport",
        name_en: "Trains from Trieste Airport station",
        duration: "Variabile",
        frequency: "6 Frecce e 48 regionali al giorno",
        estimatedCost: "Vedi trenitalia.com",
        pickupLocation_it: "Stazione ferroviaria Trieste Airport",
        pickupLocation_en: "Trieste Airport railway station",
        details_it: "Ogni giorno 6 Frecce per Venezia Mestre e 48 treni regionali verso Trieste, Udine e Venezia; il treno MICOTRA va a Udine e Villach e ci sono 2 collegamenti al giorno per Lubiana.",
        details_en: "Every day 6 high-speed Frecce to Venezia Mestre and 48 regional trains to Trieste, Udine and Venice; the MICOTRA train runs to Udine and Villach and there are 2 daily links to Ljubljana."
      },
      {
        id: "trs-bus",
        type: "bus",
        name_it: "Autobus TPL FVG e pullman",
        name_en: "TPL FVG buses and coaches",
        duration: "Variabile",
        frequency: "Vedi tplfvg.it",
        estimatedCost: "Vedi operatore",
        pickupLocation_it: "Autostazione dell'aeroporto",
        pickupLocation_en: "Airport bus station",
        details_it: "Bus TPL FVG (gestiti da APT Gorizia) per Trieste, Udine, Gorizia, Monfalcone, Grado e Cervignano; pullman giornalieri Flixbus e Florentiabus per Fiume, Napoli, Nizza, Lubiana e Zagabria.",
        details_en: "TPL FVG buses (run by APT Gorizia) to Trieste, Udine, Gorizia, Monfalcone, Grado and Cervignano; daily Flixbus and Florentiabus coaches to Rijeka, Naples, Nice, Ljubljana and Zagreb."
      }
    ],
    lastUpdated: "2026-12-14"
  },

  GOA: {
    id: "goa",
    iata: "GOA",
    icao: "LIMJ",
    name_it: "Aeroporto di Genova Cristoforo Colombo",
    name_en: "Genoa Cristoforo Colombo Airport",
    name_es: "Aeropuerto de Génova Cristoforo Colombo",
    city_it: "Genova",
    city_en: "Genova",
    city_es: "Genova",
    country_it: "Italia",
    country_en: "Italy",
    country_es: "Italia",
    countryCode: "IT",
    officialWebsite: "https://www.airport.genova.it",
    coordinates: {
      lat: 44.4133,
      lng: 8.8375
    },
    difficultyRating: 2,
    difficultyLabel_it: "Scalo vicino al centro, collegato a Brignole e Principe dal Volabus",
    difficultyLabel_en: "Airport close to the city, linked to Brignole and Principe by the Volabus",
    averageSecurityWaitMin: 15,
    recommendedArrivalHours: {
      domestic: 2,
      international: 2.5
    },
    navigationAdvice_it: "Il Volabus AMT parte dagli arrivi e porta in circa 30 minuti a Principe, De Ferrari e Brignole. Con il treno si scende a Genova Sestri Ponente Aeroporto e un bus AMT porta al terminal arrivi in circa 5 minuti. Al controllo valgono le regole ENAC.",
    navigationAdvice_en: "The AMT Volabus leaves from arrivals and reaches Principe, De Ferrari and Brignole in about 30 minutes. By train, get off at Genova Sestri Ponente Aeroporto and an AMT bus takes you to the arrivals terminal in about 5 minutes. ENAC rules apply at security.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Si applicano le regole ENAC: liquidi in un sacchetto da presentare al controllo; portatili e dispositivi elettronici grandi vanno estratti; giacca o soprabito si tolgono e passano a parte.",
      scannersNote_en: "ENAC rules apply: liquids in a bag presented at security; laptops and large electronics must come out; coats and jackets are removed and screened separately.",
      liquidsAllowance_it: "Massimo 100 ml per contenitore in un sacchetto trasparente richiudibile da massimo 1 litro",
      liquidsAllowance_en: "Max 100ml per container in a clear resealable bag of up to 1 litre",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "I liquidi vanno presentati agli addetti ai controlli. Medicinali con prescrizione e alimenti per regimi dietetici speciali, anche per l'infanzia, sono esentati.",
      liquidsNote_en: "Liquids must be presented to security staff. Prescribed medicines and special dietary foods, including baby food, are exempt.",
      electronicsInBag: false,
      electronicsNote_it: "Computer portatili e altri dispositivi elettronici di grandi dimensioni vanno estratti dal bagaglio a mano e controllati separatamente.",
      electronicsNote_en: "Laptops and other large electronic devices must be taken out of your cabin bag and screened separately.",
      droneAllowedInCabin: false,
      droneAllowedInHold: false,
      dronePolicy_it: "La pagina ENAC sui liquidi non tratta i droni: verifica con la compagnia aerea prima di partire.",
      dronePolicy_en: "ENAC's liquids page does not cover drones: check with your airline before travelling.",
      droneUnverified: true,
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Controlla i limiti per i powerbank della tua compagnia aerea prima di partire.",
      powerbankPolicy_en: "Check your airline's power bank limits before travelling.",
      powerbankUnverified: true,
      officialSourceUrl: "https://www.enac.gov.it/passeggeri/cosa-portare-bordo/trasporto-di-lag-liquidi-aerosol-gel",
      lastVerifiedDate: "2026-12-14"
    },
    terminals: [],
    airlines: [],
    amenities: [],
    venues: [],
    transports: [
      {
        id: "goa-volabus",
        type: "bus",
        name_it: "Volabus AMT",
        name_en: "AMT Volabus",
        duration: "circa 30 min",
        frequency: "Tutti i giorni",
        estimatedCost: "Biglietto Met Daily AMT",
        pickupLocation_it: "Fermata Aeroporto Arrivi",
        pickupLocation_en: "Airport Arrivals stop",
        details_it: "Collega l'aeroporto con Genova Principe, Piazza De Ferrari e Genova Brignole in circa 30 minuti, tutti i giorni; serve il biglietto Met Daily, valido 24 ore su tutta la rete AMT.",
        details_en: "Links the airport with Genova Principe, Piazza De Ferrari and Genova Brignole in about 30 minutes, every day; you need a Met Daily ticket, valid for 24 hours on the whole AMT network."
      },
      {
        id: "goa-airlink",
        type: "bus",
        name_it: "Genova Airlink (treno + bus)",
        name_en: "Genova Airlink (train + bus)",
        duration: "circa 5 min dalla stazione",
        frequency: "Vedi trenitalia.com",
        estimatedCost: "2,00 € il bus, più il treno",
        pickupLocation_it: "Terminal arrivi; in stazione via Cibrario",
        pickupLocation_en: "Arrivals terminal; at the station Via Cibrario",
        details_it: "Treno regionale fino a Genova Sestri Ponente Aeroporto, poi bus AMT diretto al terminal arrivi in circa 5 minuti. La fermata in stazione è in via Cibrario, vicino alla passerella pedonale.",
        details_en: "Regional train to Genova Sestri Ponente Aeroporto, then a direct AMT bus to the arrivals terminal in about 5 minutes. The station stop is on Via Cibrario, near the footbridge."
      }
    ],
    lastUpdated: "2026-12-14"
  },

  ZTH: {
    id: "zth",
    iata: "ZTH",
    icao: "LGZA",
    name_it: "Aeroporto Internazionale di Zante Dionysios Solomos",
    name_en: "Zakynthos International Airport Dionysios Solomos",
    name_es: "Aeropuerto Internacional de Zante Dionysios Solomos",
    city_it: "Zante",
    city_en: "Zakynthos",
    city_es: "Zante",
    country_it: "Grecia",
    country_en: "Greece",
    country_es: "Grecia",
    countryCode: "GR",
    officialWebsite: "https://www.zth-airport.gr",
    coordinates: {
      lat: 37.7509,
      lng: 20.8843
    },
    difficultyRating: 1,
    difficultyLabel_it: "Scalo insulare compatto, con bus e taxi davanti al terminal",
    difficultyLabel_en: "Compact island airport, with bus and taxis right outside the terminal",
    averageSecurityWaitMin: 15,
    recommendedArrivalHours: {
      domestic: 1.5,
      international: 2
    },
    navigationAdvice_it: "Terminal unico gestito da Fraport Greece. La fermata del bus per la città di Zante è fuori dal terminal, lato arrivi, e il posteggio taxi è davanti all'edificio. Ai controlli togli dal bagaglio a mano il sacchetto dei liquidi e il portatile. Ai varchi sono possibili attese più lunghe: per gli orari di check-in e imbarco fai riferimento alla compagnia aerea.",
    navigationAdvice_en: "Single terminal run by Fraport Greece. The bus stop for Zakynthos town is outside the terminal on the arrivals side, and the taxi rank is in front of the building. At security take your liquids bag and laptop out of your cabin bag. Longer waits are possible at the checkpoints: check check-in and boarding times with your airline.",
    securityPolicy: {
      has3DScanners: false,
      scannersNote_it: "Controllo con vaschette: liquidi, aerosol e gel vanno estratti dal bagaglio a mano; portatili e altri dispositivi elettronici grandi vanno tolti dalla custodia e messi in una vaschetta a parte.",
      scannersNote_en: "Tray-based screening: liquids, aerosols and gels must come out of your cabin bag; laptops and other large electronics must be taken out of their cases and placed in a separate tray.",
      liquidsAllowance_it: "Massimo 100 ml per contenitore in un solo sacchetto trasparente richiudibile da 1 litro a passeggero",
      liquidsAllowance_en: "Max 100ml per container in one clear resealable 1-litre bag per passenger",
      liquidsMustBeRemoved: true,
      liquidsNote_it: "Medicinali, alimenti per l'infanzia e latte sono ammessi anche oltre i 100 ml. I liquidi del duty free oltre i 100 ml sono ammessi se sigillati nella busta di sicurezza (STEB) intatta con lo scontrino all'interno.",
      liquidsNote_en: "Medicines, baby food and milk are allowed above 100ml. Duty-free liquids above 100ml are allowed if sealed in an intact security tamper-evident bag (STEB) with the receipt inside.",
      electronicsInBag: false,
      electronicsNote_it: "Computer portatili e altri dispositivi elettrici di grandi dimensioni vanno tolti dalla custodia e controllati in una vaschetta separata.",
      electronicsNote_en: "Laptops and other large electrical items must be taken out of their cases and screened in a separate tray.",
      droneAllowedInCabin: false,
      droneAllowedInHold: false,
      dronePolicy_it: "La pagina ufficiale sui controlli non tratta i droni: verifica con la compagnia aerea prima di partire.",
      dronePolicy_en: "The official security page does not cover drones: check with your airline before travelling.",
      droneUnverified: true,
      maxPowerbankWh: 100,
      powerbankPolicy_it: "Per le batterie al litio valgono regole speciali che dipendono dalla compagnia aerea: controlla i limiti prima di partire.",
      powerbankPolicy_en: "Special rules apply to lithium batteries depending on the airline: check the limits before travelling.",
      powerbankUnverified: true,
      officialSourceUrl: "https://www.zth-airport.gr/en/category-detailed/ctg_id-169/nd_id-712",
      lastVerifiedDate: "2026-12-18"
    },
    terminals: [
      {
        id: "main",
        name: "Terminal passeggeri",
        transferInfo_it: "Terminal unico: le partenze hanno un'area Schengen e un'area extra Schengen, con bar e ristoranti in entrambe.",
        transferInfo_en: "Single terminal: departures has a Schengen area and a non-Schengen area, with cafes and restaurants in both."
      }
    ],
    airlines: [],
    amenities: [
      {
        id: "zth-wifi",
        category: "wifi",
        title_it: "Wi-Fi gratuito",
        title_en: "Free Wi-Fi",
        location_it: "Tutto l'aeroporto",
        location_en: "Throughout the airport",
        details_it: "Seleziona la rete Fraport-Free e apri il browser per la pagina di benvenuto. Il servizio è gratuito per tutti i passeggeri e visitatori.",
        details_en: "Select the Fraport-Free network and open your browser for the welcome page. It is free for all travellers and visitors."
      }
    ],
    venues: [],
    transports: [
      {
        id: "zth-ktel",
        type: "bus",
        name_it: "Bus KTEL Zakynthos",
        name_en: "KTEL Zakynthos bus",
        duration: "Variabile",
        frequency: "Vedi ktel-zakynthos.gr",
        estimatedCost: "Vedi ktel-zakynthos.gr",
        pickupLocation_it: "Fuori dal terminal, lato arrivi",
        pickupLocation_en: "Outside the terminal, arrivals side",
        details_it: "Bus tra l'aeroporto e la città di Zante. Orari e tariffe sono sul sito KTEL Zakynthos (ktel-zakynthos.gr).",
        details_en: "Bus between the airport and Zakynthos town. Timetable and fares are on the KTEL Zakynthos website (ktel-zakynthos.gr)."
      },
      {
        id: "zth-taxi",
        type: "taxi",
        name_it: "Taxi",
        name_en: "Taxi",
        duration: "Variabile",
        frequency: "Al posteggio",
        estimatedCost: "Non indicato dall'aeroporto",
        pickupLocation_it: "Posteggio taxi davanti al terminal",
        pickupLocation_en: "Taxi rank in front of the terminal",
        details_it: "Il posteggio dei taxi si trova davanti all'edificio del terminal, all'uscita dagli arrivi.",
        details_en: "The taxi rank is in front of the terminal building, as you leave arrivals."
      }
    ],
    lastUpdated: "2026-12-18"
  },
};


/**
 * Common city name aliases mapped strictly to official 3-letter IATA codes.
 */
export const CITY_TO_IATA: Record<string, string> = {
  // Middle East & Asia
  DUBAI: 'DXB',
  'HONG KONG': 'HKG',
  HONGKONG: 'HKG',
  SINGAPORE: 'SIN',
  BANGKOK: 'BKK',
  DOHA: 'DOH',
  'ABU DHABI': 'AUH',
  ABUDHABI: 'AUH',
  TOKYO: 'HND',

  // Americas & Caribbean
  'NEW YORK': 'JFK',
  NEWYORK: 'JFK',
  MIAMI: 'MIA',
  CHICAGO: 'ORD',
  'LOS ANGELES': 'LAX',
  BAHAMAS: 'NAS',
  NASSAU: 'NAS',
  'THE BAHAMAS': 'NAS',
  MALDIVE: 'MLE',
  MALDIVES: 'MLE',
  MALE: 'MLE',
  SEYCHELLES: 'SEZ',
  MAURITIUS: 'MRU',
  ZANZIBAR: 'ZNZ',
  BARBADOS: 'BGI',
  CUBA: 'HAV',
  HAVANA: 'HAV',
  AVANA: 'HAV',
  JAMAICA: 'KIN',
  KINGSTON: 'KIN',
  CAPOVERDE: 'RAI',
  'CAPO VERDE': 'RAI',
  ISLANDA: 'KEF',
  ICELAND: 'KEF',
  REYKJAVIK: 'KEF',
  MALTA: 'MLA',
  CIPRO: 'LCA',
  CYPRUS: 'LCA',

  // Italy
  ROMA: 'FCO',
  ROME: 'FCO',
  MILANO: 'MXP',
  MILAN: 'MXP',
  NAPOLI: 'NAP',
  NAPLES: 'NAP',
  BARI: 'BRI',
  BOLOGNA: 'BLQ',
  PISA: 'PSA',
  FIRENZE: 'FLR',
  FLORENCE: 'FLR',
  TORINO: 'TRN',
  TURIN: 'TRN',
  PALERMO: 'PMO',
  CATANIA: 'CTA',
  CAGLIARI: 'CAG',
  OLBIA: 'OLB',
  VERONA: 'VRN',
  VENEZIA: 'VCE',
  VENICE: 'VCE',
  TREVISO: 'TSF',
  BRINDISI: 'BDS',
  LAMEZIA: 'SUF',
  TRIESTE: 'TRS',
  ALGHERO: 'AHO',

  // Spain & Islands
  MADRID: 'MAD',
  BARCELLONA: 'BCN',
  BARCELONA: 'BCN',
  IBIZA: 'IBZ',
  PALMA: 'PMI',
  MALLORCA: 'PMI',
  'PALMA DI MAIORCA': 'PMI',
  TENERIFE: 'TFS',
  'TENERIFE SUR': 'TFS',
  'GRAN CANARIA': 'LPA',
  GRANCANARIA: 'LPA',
  'LAS PALMAS': 'LPA',
  LANZAROTE: 'ACE',
  FUERTEVENTURA: 'FUE',
  MALAGA: 'AGP',
  SIVIGLIA: 'SVQ',
  SEVILLA: 'SVQ',
  VALENCIA: 'VLC',
  ALICANTE: 'ALC',

  // Europe Hubs
  LONDRA: 'LHR',
  LONDON: 'LHR',
  PARIGI: 'CDG',
  PARIS: 'CDG',
  BERLINO: 'BER',
  BERLIN: 'BER',
  MONACO: 'MUC',
  MUNICH: 'MUC',
  FRANCOFORTE: 'FRA',
  FRANKFURT: 'FRA',
  AMSTERDAM: 'AMS',
  VIENNA: 'VIE',
  DUBLINO: 'DUB',
  DUBLIN: 'DUB',
  LISBONA: 'LIS',
  LISBON: 'LIS',
  PORTO: 'OPO',
  FARO: 'FAO',
  BRUXELLES: 'BRU',
  BRUSSELS: 'BRU',
  CHARLEROI: 'CRL',
  PRAGA: 'PRG',
  PRAGUE: 'PRG',
  VARSAVIA: 'WAW',
  WARSAW: 'WAW',
  CRACOVIA: 'KRK',
  KRAKOW: 'KRK',
  BUDAPEST: 'BUD',
  ZURIGO: 'ZRH',
  ZURICH: 'ZRH',
  GINEVRA: 'GVA',
  GENEVA: 'GVA',
  COPENAGHEN: 'CPH',
  COPENHAGEN: 'CPH',
  STOCCOLMA: 'ARN',
  STOCKHOLM: 'ARN',
  HELSINKI: 'HEL',
  OSLO: 'OSL',

  // Greece & Mediterranean
  ATENE: 'ATH',
  ATHENS: 'ATH',
  CRETA: 'HER',
  HERAKLION: 'HER',
  RODI: 'RHO',
  RHODES: 'RHO',
  ZANTE: 'ZTH',
  ZACINTO: 'ZTH',
  ZAKYNTHOS: 'ZTH',
  ZAKINTHOS: 'ZTH',
  CORFU: 'CFU',
  CORFÙ: 'CFU',
  SANTORINI: 'JTR',
  MYKONOS: 'JMK',
  ISTANBUL: 'IST',
  TIRANA: 'TIA',

  // Germany additional hubs
  STOCCARDA: 'STR',
  STUTTGART: 'STR',

  // North Africa & Morocco
  MARRACASH: 'RAK',
  MARRAKECH: 'RAK',
  DJANET: 'DJG',

  // Regional & General Aviation
  'ROMA URBE': 'QUR',
  URBE: 'QUR',

  // Additional Curated Airports
  'OPORTO': 'OPO',
  'MÁLAGA': 'AGP',
  'ALACANT': 'ALC',
  'MANCHESTER': 'MAN',
  'EDIMBURGO': 'EDI',
  'EDINBURGH': 'EDI',
  'BIRMINGHAM': 'BHX',
  'NIZZA': 'NCE',
  'NICE': 'NCE',
  'LIONE': 'LYS',
  'LYON': 'LYS',
  'MARSIGLIA': 'MRS',
  'MARSEILLE': 'MRS',
  'MARSELLA': 'MRS',
  'GINEBRA': 'GVA',
  'BASILEA': 'BSL',
  'BASEL': 'BSL',
  'BÂLE': 'BSL',
  'MULHOUSE': 'BSL',
  'AMBURGO': 'HAM',
  'HAMBURG': 'HAM',
  'HAMBURGO': 'HAM',
  'DUSSELDORF': 'DUS',
  'DÜSSELDORF': 'DUS',
  'BERGEN': 'BGO',

};