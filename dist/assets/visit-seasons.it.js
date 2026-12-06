// Jan–Dec, in order. Ratings are editorial judgments for the itinerary shown,
// informed by the sources below; they are not weather forecasts.
export const visitSeasons = {
  vienna: {
    scope: 'Per passeggiate in città, giardini di palazzi e pomeriggi al museo.',
    ratings: ['Okay','Okay','Good','Good','Best','Best','Good','Good','Best','Good','Okay','Good'],
    note: 'La mia scelta: maggio–giugno o settembre, quando lunghe passeggiate e un caffè all’aperto sono il programma più ovvio. Luglio e agosto possono essere caldi e affollati; l’inverno è più freddo e con giornate più corte, ma dicembre si guadagna il suo posto con i mercatini di Natale. Aspettati folla e prezzi più alti per dormire intorno a Natale e Capodanno.',
    reasons: ['Freddo, giornate corte; tanta cultura al chiuso.','Ancora invernale; meglio i musei dei giardini.','Fresco e variabile, con la primavera in arrivo.','Giardini primaverili; porta qualche strato in più e metti in conto la folla di Pasqua.','Tempo ideale per camminare e giardini in fiore.','Serate lunghe; giornate più calde e qualche temporale.','Ondate di caldo, turisti estivi e temporali.','Caldo estivo e attrazioni affollate; programma pause all’ombra.','Giornate più miti per camminare e per gite tra i vigneti.','Colori d’autunno; serate più fresche e giornate più corte.','Spesso grigio e freddino; i mercatini iniziano più avanti nel mese.','I mercatini di Natale compensano il freddo; cresce la domanda per le feste.'],
    sources: [['Turismo di Vienna · clima e stagioni','https://www.wien.info/en/travel-info/tourist-info/climate-and-weather-in-vienna-709530']]
  },
  'mexico-city': {
    scope: 'Per Città del Messico e le gite in giornata di questo itinerario.',
    ratings: ['Good','Best','Best','Good','Okay','Okay','Okay','Okay','Okay','Good','Best','Good'],
    note: 'La mia scelta: febbraio–marzo o novembre dopo il Día de Muertos, per girare i quartieri senza organizzare ogni pomeriggio intorno alla pioggia. Ad aprile e maggio al sole può fare caldo; da giugno a settembre conviene uscire presto e passare i pomeriggi al chiuso. Porta uno strato in più per le serate fresche e prenota in anticipo intorno al Día de Muertos e a Natale, quando la domanda può far salire i prezzi.',
    reasons: ['Per lo più asciutto; mattine e serate fredde.','Giornate asciutte e piacevoli per girare.','Giornate asciutte e sempre più calde; un mese bellissimo per camminare.','Pomeriggi più caldi; la Pasqua può cambiare gli orari di apertura.','Spesso il periodo più caldo; le piogge iniziano ad aumentare.','Stagione delle piogge; tieni i programmi all’aperto per la mattina.','Pioggia frequente nel pomeriggio; lascia margine per riorganizzare le uscite.','La pioggia continua; i musei sono utili per i pomeriggi.','Il tempo resta umido; il Giorno dell’Indipendenza porta festeggiamenti.','Di solito la pioggia cala; gli eventi di fine mese fanno salire la domanda.','Più asciutto e mite; il Día de Muertos porta folla.','Giornate asciutte, notti fredde e domanda natalizia.'],
    sources: [['Lonely Planet · Città del Messico durante l’anno','https://www.lonelyplanet.com/articles/best-time-to-visit-mexico-city']]
  },
  'san-miguel': {
    scope: 'Per San Miguel de Allende e le gite in giornata a Guanajuato e alle terme di questo itinerario.',
    ratings: ['Good','Best','Best','Good','Okay','Okay','Okay','Okay','Okay','Good','Best','Good'],
    note: 'La mia scelta: novembre, oppure febbraio–marzo, per giornate asciutte e soleggiate e serate sulle terrazze. Aprile e maggio sono i mesi più caldi; da giugno a settembre arrivano i temporali pomeridiani, quindi tieni le uscite per la mattina. Da dicembre a febbraio le notti sono fredde, quindi porta qualcosa di pesante, e prenota in anticipo intorno alla Semana Santa, al Día de Muertos e a Natale.',
    reasons: ['Asciutto e soleggiato; notti e mattine fredde.','Giornate asciutte e miti; tempo ideale per camminare.','Giornate calde e asciutte; la Semana Santa o il festival del cinema possono portare folla.','Caldo e molto asciutto; in alcuni anni c’è la domanda di Pasqua.','Il mese più caldo, ancora per lo più asciutto.','Inizia la stagione delle piogge; temporali pomeridiani.','Il periodo più piovoso; programma le mattine all’aperto.','Pioggia frequente nel pomeriggio, colline più verdi.','La pioggia continua; feste del santo patrono a fine mese.','La pioggia cala; giornate più fresche e frizzanti.','Asciutto e limpido; il Día de Muertos porta visitatori.','Notti asciutte e fredde e domanda natalizia.'],
    sources: [['Falling in Love with San Miguel · meteo mese per mese','https://fallinginlovewithsanmiguel.com/san-miguel-de-allende-monthly-weather-guide/']]
  },
  vietnam: {
    scope: 'Un compromesso per questo percorso sud–nord–centro; le stagioni cambiano da regione a regione.',
    ratings: ['Good','Good','Best','Best','Okay','Okay','Okay','Okay','Avoid','Avoid','Okay','Good'],
    note: 'La mia scelta: marzo–aprile, per il miglior equilibrio tra giorni d’isola, paesaggi del nord e serate a Hoi An. A marzo il nord può essere ancora nebbioso. L’estate porta caldo e pioggia; settembre–ottobre è la scelta meno flessibile per questo percorso, perché tempeste e alluvioni al centro possono stravolgere i programmi. Il Tết, a gennaio o febbraio, significa trasporti pieni, tariffe più alte e alcune attività chiuse.',
    reasons: ['Sud asciutto; nord freddo, costa centrale più piovosa.','Il tempo migliora al centro; controlla le date del Tết.','Buon equilibrio tra le regioni; possibile nebbia al nord.','Per lo più favorevole su tutto il percorso; il caldo aumenta.','Più caldo; iniziano le piogge al sud.','Pioggia al nord e al sud; le spiagge del centro se la cavano meglio.','Caldo e umido; le strade di montagna al nord richiedono attenzione.','Nord e sud piovosi; caldo al centro.','Rischio tempeste al centro; tempo piovoso altrove.','Il tempo migliora al nord; le alluvioni al centro possono ostacolare gli spostamenti.','Torna il sud asciutto; la pioggia al centro resta un compromesso.','Buone spiagge al sud; nord freddo, centro più piovoso.'],
    sources: [['Turismo del Vietnam · meteo per regione','https://vietnam.travel/things-to-do/weather-and-climate-vietnam'],['Turismo del Vietnam · viaggiare durante il Tết','https://vietnam.travel/faqs']]
  },
  japan: {
    scope: 'Per Tokyo, Kyoto, Osaka e Takayama, non per tutto il Giappone.',
    ratings: ['Okay','Okay','Best','Best','Best','Okay','Avoid','Avoid','Okay','Best','Best','Good'],
    note: 'La mia scelta: la stagione dei ciliegi in fiore, senza dubbio. Sì, c’è più gente e dormire costa di più, ma ne vale la pena: organizzerei volentieri un viaggio intorno alla fioritura. I tempi della fioritura cambiano da posto a posto e di anno in anno, quindi tieni le date flessibili e prenota in anticipo. Metà–fine maggio, dopo la Golden Week, e ottobre–novembre sono belle alternative. Porta vestiti più caldi per Takayama.',
    reasons: ['Freddo; Takayama innevata e chiusure per il Capodanno.','Giornate fredde in città; neve a Takayama.','Ideale per la fioritura dei ciliegi di fine mese; all’inizio di marzo fa più fresco. La folla e i prezzi più alti valgono la pena.','I ciliegi in fiore lo rendono una scelta top nonostante folla e prezzi più alti. I tempi della fioritura variano; la Golden Week inizia a fine aprile.','Ideale dopo la Golden Week, prima delle piogge principali.','Stagione delle piogge; tieni flessibili i programmi all’aperto.','La pioggia lascia il posto a caldo e umidità intensi.','Molto caldo e umido; i viaggi per l’Obon aumentano la domanda.','Caldo persistente e rischio più alto di disagi per i tifoni.','Più piacevole da esplorare; Takayama più fresca e domanda autunnale.','Giornate frizzanti e foliage; i posti più famosi di Kyoto restano affollati.','Spesso asciutto in città; montagne fredde e chiusure di fine anno.'],
    sources: [['JNTO · maggio e Golden Week','https://www.japan.travel/en/guide/may/'],['JNTO · estate','https://www.japan.travel/en/guide/summer-guide/'],['JNTO · settembre','https://www.japan.travel/en/guide/september/'],['JNTO · stagioni di viaggio e festività','https://www.japan.travel/en/gc/tips/']]
  },
  'merida': {
      "scope": "Per Mérida e le gite di questo itinerario.",
      "ratings": [
            "Best",
            "Best",
            "Good",
            "Okay",
            "Avoid",
            "Okay",
            "Okay",
            "Okay",
            "Okay",
            "Okay",
            "Good",
            "Best"
      ],
      "note": "La mia scelta: da dicembre a febbraio, il periodo più asciutto e meno caldo, con i fenicotteri a Celestún. Fa caldo tutto l’anno: da marzo a maggio è il momento peggiore, e da giugno a ottobre è umido e piovoso, con i temporali più probabili a settembre.",
      "reasons": [
            "Asciutto, il mese meno caldo.",
            "Giornate asciutte e calde.",
            "Asciutto, e il caldo aumenta.",
            "Molto caldo e asciutto.",
            "Il mese più caldo: spesso 37°C o più.",
            "Iniziano le piogge; umido.",
            "Caldo, con acquazzoni il pomeriggio.",
            "Caldo, con acquazzoni il pomeriggio.",
            "Il mese più piovoso; stagione delle tempeste.",
            "Le piogge calano; ancora umido.",
            "Più asciutto e un po’ meno caldo.",
            "Asciutto e caldo; affollato a Natale."
      ],
      "sources": [
            [
                  "Climates to Travel · Mérida",
                  "https://climatestotravel.com/climate/mexico/mérida"
            ],
            [
                  "Lonely Planet · Best time to visit Mérida",
                  "https://www.lonelyplanet.com/articles/best-time-to-visit-merida"
            ]
      ]
  },
  'playa-del-carmen': {
      "scope": "Per Playa del Carmen e Cozumel.",
      "ratings": [
            "Best",
            "Best",
            "Best",
            "Good",
            "Okay",
            "Okay",
            "Okay",
            "Okay",
            "Avoid",
            "Okay",
            "Good",
            "Best"
      ],
      "note": "La mia scelta: febbraio, per le giornate asciutte, il mare calmo e le spiagge pulite. La stagione secca va da novembre ad aprile. Il sargasso aumenta più o meno da aprile a ottobre, e settembre è il picco della stagione degli uragani.",
      "reasons": [
            "Asciutto, caldo e affollato.",
            "Asciutto, con mare caldo e poco sargasso.",
            "Asciutto e caldo; folla dello spring break.",
            "Ancora asciutto; può iniziare il sargasso.",
            "Più caldo e più umido; il sargasso aumenta.",
            "Iniziano le piogge; sargasso sulle spiagge.",
            "Caldo e umido, con pioggia il pomeriggio; sargasso.",
            "Caldo e umido, con pioggia il pomeriggio; sargasso.",
            "Picco della stagione degli uragani; il mese più economico.",
            "Pioggia e rischio di tempeste calano nel corso del mese.",
            "Le piogge finiscono e la folla non è ancora arrivata.",
            "Asciutto e caldo; affollato e più caro da metà mese."
      ],
      "sources": [
            [
                  "Lonely Planet · Best time to visit Playa del Carmen",
                  "https://www.lonelyplanet.com/articles/best-time-to-visit-playa-del-carmen"
            ],
            [
                  "Mexico Travel & Leisure · mese per mese",
                  "https://www.mexicotravelandleisure.com/blog/best-time-to-visit-playa-del-carmen/"
            ]
      ]
  },
  'san-cristobal-de-las-casas': {
      "scope": "Per San Cristóbal de las Casas e le gite di questo itinerario.",
      "ratings": [
            "Good",
            "Best",
            "Best",
            "Good",
            "Okay",
            "Okay",
            "Okay",
            "Okay",
            "Okay",
            "Good",
            "Best",
            "Good"
      ],
      "note": "La mia scelta: novembre, quando le piogge sono appena finite e le colline sono ancora verdi. La stagione secca va da novembre ad aprile, con giornate limpide e notti fredde. Da maggio a ottobre è la stagione delle piogge, più intense da giugno a settembre, di solito il pomeriggio.",
      "reasons": [
            "Asciutto e soleggiato; le notti più fredde.",
            "Giornate asciutte e limpide.",
            "Asciutto, il mese con più sole.",
            "Caldo e asciutto; la Settimana Santa è affollata.",
            "Iniziano le piogge.",
            "Il mese più piovoso.",
            "Pioggia il pomeriggio quasi ogni giorno.",
            "Pioggia il pomeriggio quasi ogni giorno.",
            "Ancora piovoso; più probabili le strade bloccate.",
            "Le piogge calano.",
            "Inizia la stagione secca; colline verdi.",
            "Asciutto e freddo di notte; affollato a Natale."
      ],
      "sources": [
            [
                  "Climates to Travel · San Cristóbal de las Casas",
                  "https://climatestotravel.com/climate/mexico/san-cristóbal"
            ],
            [
                  "BestDateWeather · San Cristóbal month by month",
                  "https://bestdateweather.com/en/best-time-to-visit-san-cristobal"
            ]
      ]
  },
  'puerto-escondido': {
      "scope": "Per le spiagge di Puerto Escondido e la gita a Mazunte di questo itinerario.",
      "ratings": [
          "Best",
          "Best",
          "Good",
          "Good",
          "Okay",
          "Okay",
          "Okay",
          "Okay",
          "Okay",
          "Good",
          "Best",
          "Good"
      ],
      "note": "La mia scelta: novembre, quando inizia la stagione secca, le colline sono ancora verdi e si liberano le ultime tartarughine. Da dicembre a marzo è secco e soleggiato, con le megattere al largo, ma dicembre è affollato. Da giugno a settembre fa caldo e piove, con le onde più grandi.",
      "reasons": [
          "Secco e soleggiato; stagione delle balene.",
          "Secco, caldo, mare calmo.",
          "Secco; meno balene; la Settimana Santa può essere affollata.",
          "Caldo e secco; buon rapporto qualità-prezzo.",
          "Il mese più caldo prima delle piogge.",
          "Iniziano le piogge; mareggiate.",
          "Temporali il pomeriggio; stagione del surf.",
          "Umido e piovoso; picco della nidificazione delle tartarughe.",
          "Il mese più piovoso.",
          "Le piogge calano; colline verdi; si liberano tartarughe.",
          "Inizia la stagione secca; ultime tartarughine.",
          "Secco e soleggiato, ma affollato e più caro."
      ],
      "sources": [
          [
              "Champion Traveler · best time to visit Puerto Escondido",
              "https://championtraveler.com/dates/best-time-to-visit-puerto-escondido-mx/"
          ],
          [
              "Mexico Daily Post · whale season in Oaxaca",
              "https://mexicodailypost.news/2025/11/22/where-and-when-can-you-see-whales-in-oaxaca/"
          ]
      ]
  },
  oaxaca: {
    scope: "Per Oaxaca città e le gite nella valle di questo itinerario.",
    ratings: ["Good", "Good", "Good", "Okay", "Okay", "Okay", "Good", "Okay", "Okay", "Best", "Best", "Good"],
    note: "La mia scelta: fine ottobre e novembre, per il Día de Muertos e l’inizio della stagione secca. Per quelle date prenota l’alloggio presto. Da dicembre a marzo è secco e soleggiato, con notti fresche; aprile e maggio sono i mesi più caldi. Da giugno a settembre piove il pomeriggio, ma a luglio c’è la festa della Guelaguetza.",
    reasons: ["Giornate asciutte e soleggiate, notti fresche.", "Asciutto e piacevole; strade più tranquille.", "Caldo e asciutto; ottimo per i mercati.", "Pomeriggi caldi; la Settimana Santa può essere affollata.", "Il mese più caldo, prima delle piogge.", "Iniziano le piogge; temporali il pomeriggio.", "Pioggia il pomeriggio, ma la Guelaguetza riempie la città.", "Le piogge continuano; meglio uscire la mattina.", "Umido e verde; alcune strade per i paesi sono più lente.", "Le piogge calano; a fine mese compaiono gli altari.", "Día de Muertos e giornate asciutte: prenota presto.", "Asciutto e più fresco; Noche de Rábanos e feste di Natale."],
    sources: [['Mexico Travel & Leisure · Day of the Dead in Oaxaca','https://www.mexicotravelandleisure.com/blog/day-of-the-dead-oaxaca/'],['Mexico Travel & Leisure · Hierve el Agua','https://www.mexicotravelandleisure.com/blog/hierve-el-agua-oaxaca/']]
  },
  bratislava: {
    scope: 'Per questa giornata a piedi, con soste nei caffè e vista dal castello.',
    ratings: ['Okay','Okay','Okay','Good','Best','Best','Good','Good','Best','Good','Okay','Good'],
    note: 'La mia scelta: maggio–giugno o settembre per una giornata lenta a piedi, con il tempo di sedersi fuori tra la Città Vecchia e il castello. Luglio e agosto possono essere caldi e più affollati; in autunno c’è meno gente e le giornate si rinfrescano. Dicembre è bellissimo per i mercatini di Natale, ma servono vestiti caldi e una partenza più presto per sfruttare la luce.',
    reasons: ['Freddo e poca luce per una giornata a piedi.','Tempo invernale; programma tante soste al chiuso.','Inizio primavera variabile; tieni a portata di mano qualcosa di caldo.','Il verde della primavera e passeggiate sempre più piacevoli.','Ideale per esplorare all’aperto e per i dehors dei caffè.','Giornate lunghe; iniziano gli eventi estivi.','Da caldo a molto caldo; strade più affollate d’estate.','Caldo e turisti estivi; a mezzogiorno fai una pausa al chiuso.','Passeggiate più miti, meno turisti ed eventi della vendemmia.','Colori d’autunno; il tempo si rinfresca e le giornate si accorciano.','Giornate fredde e più corte; meno tempo nei dehors.','I mercatini di Natale rendono il mese bello nonostante il freddo.'],
    sources: [['Visit Bratislava · stagioni','https://www.visitbratislava.com/your-trip/season/']]
  }
};
