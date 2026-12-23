/* Frolicking Nicky: the study, Nicky's private learning hub (/hub/, English only: Nicky doesn't want an Italian copy).
   Reached only through the secret first letter of the footer tagline on every page; the pages are noindex.
   The landing page is Nicky's painting alone (full screen); each object links to a topic view (#opera, #new…).
   Topics live in TOPICS below (English and Italian side by side). Ticks, notes, vocabulary, extra steps and new topics are kept
   in this browser only (localStorage key "fn-study-v1", shared by both languages), like the itinerary checklists.
   These pages load neither motion.js nor the site's header and footer: nothing but the painting (Nicky's call). */
(() => {
  const it = document.documentElement.lang === 'it';
  const L = (en, itx) => (it ? itx : en);

  // [title, note] pairs; titles that are names of works stay the same in both languages
  const TOPICS = [
    {
      id: 'opera',
      name: ['Opera', 'Opera lirica'],
      why: ['Learning to listen: the big works, how the voices work, and what’s actually happening on stage.',
            'Imparare ad ascoltare: le grandi opere, come funzionano le voci e cosa succede davvero sul palco.'],
      path: [
        ['Monteverdi, L’Orfeo (1607)', 'Where it starts. Notice how the music follows the words.', 'Dove comincia tutto. Nota come la musica segue le parole.'],
        ['Mozart, Le nozze di Figaro', 'Comedy, ensembles, and arias that reveal character.', 'Commedia, pezzi d’insieme e arie che rivelano i personaggi.'],
        ['Rossini, Il barbiere di Siviglia', 'Bel canto fireworks. Listen for the coloratura.', 'Fuochi d’artificio del bel canto. Ascolta le colorature.'],
        ['Verdi, La traviata', 'The perfect first tragic opera. Follow Violetta through three acts.', 'La prima tragedia perfetta. Segui Violetta nei tre atti.'],
        ['Bizet, Carmen', 'French opéra comique, with spoken dialogue in the original.', 'Opéra comique francese, con i dialoghi parlati nell’originale.'],
        ['Puccini, La bohème', 'Verismo: everyday people, huge melodies.', 'Verismo: gente comune, melodie enormi.'],
        ['Wagner, Tristan und Isolde', 'Prelude and Act 2 first. Leitmotifs and the “Tristan chord”.', 'Prima il Preludio e il secondo atto. Leitmotiv e l’“accordo del Tristano”.'],
        [['Learn the voice types', 'Impara i tipi di voce'], 'Soprano to bass, plus Fach: lyric, dramatic, coloratura.', 'Dal soprano al basso, e i Fach: lirico, drammatico, di coloratura.'],
        ['Strauss, Der Rosenkavalier', 'Waltzes, nostalgia, and the trio at the end.', 'Valzer, nostalgia e il terzetto finale.'],
        ['Britten, Peter Grimes', 'Twentieth-century English opera, and the Sea Interludes.', 'Opera inglese del Novecento e i Sea Interludes.'],
        [['See one live', 'Vederne una dal vivo'], 'Palacio de Bellas Artes, or wherever the travels land.', 'Al Palacio de Bellas Artes, o dovunque mi portino i viaggi.']
      ],
      // The page each step opens: study notes where Nicky's First Nights notes don't cover it, her Voices page for voice types
      pages: ['opera-study-orfeo', 'opera-study-figaro', 'opera-study-barbiere', 'opera-study-traviata', 'opera-study-carmen', 'opera-study-boheme',
              'opera-study-tristan', 'opera-notes-voices', 'opera-study-rosenkavalier', 'opera-study-grimes', 'opera-study-live'],
      shelf: [
        ['Notes', 'Appunti', 'HarvardX — First Nights at the Opera', 'Your original course notes on Google Docs.', 'Your original course notes on Google Docs.', 'https://docs.google.com/document/d/1uYMWWloAr8SI9c-R5tkKnQGvnSvEsFLu7tJfS_EISx0/edit'],
        ['Watch', 'Guarda', 'OperaVision', 'Free full productions from European houses.', 'Produzioni complete e gratuite dei teatri europei.', 'https://operavision.eu/'],
        ['Watch', 'Guarda', 'The Met Opera', 'Live in HD screenings and the on-demand archive.', 'Le dirette Live in HD e l’archivio on demand.', 'https://www.metopera.org/'],
        ['Book', 'Libro', 'Kobbé’s Complete Opera Book', 'Plot by plot, for almost everything.', 'Trama per trama, quasi tutto il repertorio.'],
        ['Book', 'Libro', 'Abbate & Parker, A History of Opera', 'A readable overview of four hundred years.', 'Quattrocento anni raccontati in modo leggibile.']
      ]
    },
    {
      id: 'silver-age',
      name: ['Silver Age poetry', 'La poesia dell’Età d’argento'],
      why: ['Russian poetry from about 1890 to the 1920s: Symbolists, Acmeists, Futurists, and the cafés where they argued.',
            'La poesia russa dal 1890 circa agli anni Venti: simbolisti, acmeisti, futuristi e i caffè dove litigavano.'],
      path: [
        ['Introduction', 'Lesson 1 · The Silver Age, its movements and historical context.', 'Lesson 1 · The Silver Age, its movements and historical context.'],
        ['Symbolism', 'Lesson 2 · European roots, Russian Symbolists and the invisible world.', 'Lesson 2 · European roots, Russian Symbolists and the invisible world.'],
        ['Alexander Blok', 'Lesson 3 · Lyubov and the Beautiful Lady, the city, Russia as a woman, The Twelve.', 'Lesson 3 · Lyubov and the Beautiful Lady, the city, Russia as a woman, The Twelve.'],
        ['Andrey Bely', 'Lesson 4 · The mathematician’s son, Sophia, The Silver Dove and Petersburg.', 'Lesson 4 · The mathematician’s son, Sophia, The Silver Dove and Petersburg.'],
        ['Ivan Bunin', 'Lesson 5 · The lost estate, Antonov Apples, The Village, love, exile and the Nobel Prize.', 'Lesson 5 · The lost estate, Antonov Apples, The Village, love, exile and the Nobel Prize.'],
        ['Gippius & Merezhkovsky', 'Lesson 6 · Life as a work of art, the salon, Christ and Antichrist, the Religious-Philosophical Meetings, exile.', 'Lesson 6 · Life as a work of art, the salon, Christ and Antichrist, the Religious-Philosophical Meetings, exile.'],
        ['Nikolai Gumilev & Acmeism', 'Lesson 7 · The poet as traveller, the Guild of Poets, Africa and The Giraffe, the war, The Lost Tram, 1921.', 'Lesson 7 · The poet as traveller, the Guild of Poets, Africa and The Giraffe, the war, The Lost Tram, 1921.'],
        ['Anna Akhmatova: a life in poetry', 'Lesson 8 · Acmeism and the glove, the female voice, why she stayed, Requiem, Courage, Poem Without a Hero, memory as an ethical act.', 'Lesson 8 · Acmeism and the glove, the female voice, why she stayed, Requiem, Courage, Poem Without a Hero, memory as an ethical act.'],
        ['Andrei Bely & Vyacheslav Ivanov', 'Symbolism at its most mystical, and Ivanov’s Tower salon.', 'Il simbolismo più mistico e il salotto della Torre di Ivanov.'],
        ['Nikolai Gumilev', 'The Poets’ Guild and the Acmeist manifesto: clarity, the thing itself.', 'La Corporazione dei poeti e il manifesto acmeista: chiarezza, la cosa in sé.'],
        ['Anna Akhmatova', 'The early lyrics (Evening, Rosary), then Requiem.', 'Le prime liriche (La sera, Il rosario), poi Requiem.'],
        ['Osip Mandelstam', 'Stone, then the Voronezh notebooks.', 'La pietra, poi i Quaderni di Voronež.'],
        ['Marina Tsvetaeva', '“Poems to Akhmatova” and “Poem of the End”.', '“Versi ad Achmatova” e il “Poema della fine”.'],
        [['The Futurists', 'I futuristi'], 'Mayakovsky’s “A Cloud in Trousers” and Khlebnikov’s zaum.', '“La nuvola in calzoni” di Majakovskij e lo zaum’ di Chlebnikov.'],
        ['Boris Pasternak', 'My Sister, Life (1917).', 'Mia sorella, la vita (1917).'],
        [['The Stray Dog cabaret', 'Il cabaret del Cane randagio'], 'The St Petersburg basement where everyone met.', 'Lo scantinato di San Pietroburgo dove si incontravano tutti.'],
        [['One poem in Russian', 'Una poesia in russo'], 'Side by side with a translation, then learn it by heart.', 'Con la traduzione accanto, poi impararla a memoria.']
      ],
      shelf: [
        ['Slides', 'Slide', 'Silver Age — lecture PowerPoints', 'The course presentation folder on Google Drive.', 'The course presentation folder on Google Drive.', 'https://drive.google.com/drive/folders/10sDBq52kFID5SfPzkNKeHnEyfLD7ZX0I'],
        ['Memoir', 'Memorie', 'Nadezhda Mandelstam, Hope Against Hope', 'The essential memoir of the end of the era.', 'Le memorie essenziali sulla fine di quell’epoca.'],
        ['Memoir', 'Memorie', 'Nina Berberova, The Italics Are Mine', 'The whole generation, seen from emigration.', 'Tutta una generazione, vista dall’emigrazione.'],
        ['Poems', 'Poesie', 'Akhmatova, Complete Poems (tr. Judith Hemschemeyer)', 'Thorough, and easy to read beside the Russian.', 'Completa, e facile da leggere accanto al russo.'],
        ['Online', 'Online', 'Russian Wikisource', 'The original texts, free.', 'I testi originali, gratis.', 'https://ru.wikisource.org/']
      ]
    },
    {
      id: 'russian',
      name: ['Russian', 'Russo'],
      why: ['B2 and climbing: my own notes and words, then the finer points (participles, prefixes, register).',
            'B2 e oltre: i miei appunti e le mie parole, poi le finezze (participi, prefissi, registro).'],
      // The book Nicky is reading (she asked, Nov 2026); a gentle once-a-day reminder on the painting points here too
      reading: { id: 'gogol-nose', title: 'Gogol, «Нос»', sub: 'The Nose', note: 'Russian beside English, page by page.',
                 href: 'https://bilinguator.com/en/online?book=1&page=1' },
      path: [ // Each opens its page in FN_RUSSIAN_LESSONS (russian-lessons.js), in order: Nicky's three Notion pages, then study notes
        ['Wishing someone well', 'Хороших выходных! Хорошего дня!'],
        ['Describing a picture', 'На картине изображено…'],
        ['Дискурсивные слова: «ну» и «ведь»', 'Small words that carry a lot of feeling.'],
        ['Причастия: participles', 'Читающий, прочитавший, читаемый, прочитанный.'],
        ['Деепричастия: verbal adverbs', 'Читая, прочитав: while doing, having done.'],
        ['Prefixed verbs of motion, figuratively', 'Прийти в себя, выйти замуж, перейти на «ты».'],
        ['Aspect in the finer cases', 'Imperatives, negation, and “не надо было”.'],
        ['Must, need, should have', 'Должен, нужен, надо было, пришлось, зря.'],
        ['Word building', 'Prefixes and suffixes that change meaning.'],
        ['Numerals and their cases', 'Два рубля, пять рублей, с двумя друзьями.'],
        ['Bookish and spoken Russian', 'Является or это, приобрести or купить.']
      ],
      shelf: [
        ['Book', 'Libro', 'Terence Wade, A Comprehensive Russian Grammar', 'The reference to keep on the desk.', 'Il riferimento da tenere sulla scrivania.'],
        ['Book', 'Libro', 'Wade & Gilbert, Russian in Use', 'Exercises for upper-intermediate and advanced learners.', 'Esercizi per livello intermedio-avanzato e avanzato.'],
        ['Online', 'Online', 'Arzamas', 'Courses on Russian language, literature and history, in Russian.', 'Corsi di lingua, letteratura e storia russa, in russo.', 'https://arzamas.academy/'],
        ['Online', 'Online', 'Russian National Corpus', 'See how any word is really used.', 'Per vedere come si usa davvero una parola.', 'https://ruscorpora.ru/'],
        ['Online', 'Online', 'Forvo', 'Native speakers pronouncing words.', 'Parole pronunciate da madrelingua.', 'https://forvo.com/languages/ru/']
      ]
    },
    {
      id: 'french',
      name: ['French', 'Francese'],
      why: ['French classical culture, art and ideas, and the language to read them in.',
            'La cultura classica francese, l’arte e le idee, e la lingua per leggerle.'],
      path: [ // Nicky's Notion subjects, then study notes, then her class notes; each opens its page in FN_FRENCH_LESSONS (french-lessons.js)
        ['Present continuous', 'Être en train de + infinitif.'],
        ['Meaning ‘just did something’', 'Venir de + infinitif.'],
        ['Le futur proche', 'Aller + infinitif.'],
        ['The subjunctive', 'Il faut que, bien que, avant que.'],
        ['L’expression de l’hypothèse', 'Si + présent, imparfait or plus-que-parfait.'],
        ['Conditionnel présent', 'Future stem + imperfect endings.'],
        ['Conditionnel passé', 'Conditional of avoir or être + past participle.'],
        ['Pronouns (personal/possessive)', 'Every pronoun in one table.'],
        ['Relative pronouns', 'Qui, que, dont, où, lequel.'],
        ['Passé composé or imparfait', 'Telling a story: the event and its background.'],
        ['Avoir or être, and agreement', 'Which auxiliary, and when the participle agrees.'],
        ['Y and en', 'Two little pronouns that replace à and de.'],
        ['Two pronouns together', 'The order: me le, le lui, y en.'],
        ['Futur simple and futur antérieur', 'Promises, plans, and “when I’ve finished”.'],
        ['Le discours indirect', 'Reporting what someone said.'],
        ['Les connecteurs', 'Linking ideas when you speak and write.'],
        ['Slang and spoken French', 'Verlan, argot and how people really talk.'],
        ['This, that and the whole', 'Ce, cette, celui-ci, ça, tout le.'],
        ['Past lessons', 'Class notes, newest first.']
      ],
      shelf: [
        ['Book', 'Libro', 'Bescherelle: La conjugaison pour tous', 'Every verb, conjugated.', 'Tutti i verbi, coniugati.'],
        ['Book', 'Libro', 'Grevisse, Le Bon Usage', 'The great grammar, for settling arguments.', 'La grande grammatica, per risolvere le dispute.'],
        ['Online', 'Online', 'TV5Monde Apprendre', 'Free lessons built on real news and TV.', 'Lezioni gratuite costruite su notizie e TV vere.', 'https://apprendre.tv5monde.com/'],
        ['Online', 'Online', 'Le Robert', 'The dictionary, online.', 'Il dizionario, online.', 'https://dictionnaire.lerobert.com/'],
        ['Podcast', 'Podcast', 'Little Talk in Slow French', 'Everyday French, spoken slowly.', 'Francese di tutti i giorni, parlato lentamente.', 'https://www.spreaker.com/podcast/little-talk-in-slow-french--6084166']
      ]
    },
    {
      id: 'linguistics',
      name: ['Linguistics', 'Linguistica'],
      why: ['How language works: sounds, words, grammar and meaning, and how languages change and branch into families.',
            'Come funziona il linguaggio: suoni, parole, grammatica e significato, e come le lingue cambiano e si ramificano in famiglie.'],
      path: [ // Each opens its page in FN_LINGUISTICS_LESSONS (linguistics-lessons.js), in order
        ['Phonetics and the IPA', 'How speech sounds are made, and one alphabet for all of them.'],
        ['Phonology', 'The sound system of a language: which differences count.'],
        ['Morphology', 'How words are built from smaller pieces.'],
        ['Syntax', 'How words combine into sentences.'],
        ['Alignment', 'Your notes on Harris & Campbell: how ergative, active and accusative systems arise and change.'],
        ['Comparative syntax and Universal Grammar', 'What all grammars share, and the switches that make them differ.'],
        ['Semantics and pragmatics', 'What words mean, and what speakers mean.'],
        ['Historical linguistics and sound change', 'How languages change, and how we can tell.'],
        ['Language families and typology', 'Kinship and resemblance: two ways to group languages.'],
        ['Sociolinguistics', 'Language in society: who speaks how, and why.'],
        ['Writing systems', 'How languages are written down.']
      ],
      shelf: [
        ['Book', 'Libro', 'David Crystal, The Cambridge Encyclopedia of Language', 'The whole field, beautifully illustrated.', 'Tutto il campo, splendidamente illustrato.'],
        ['Book', 'Libro', 'Fromkin, Rodman & Hyams, An Introduction to Language', 'The classic first textbook.', 'Il manuale introduttivo classico.'],
        ['Book', 'Libro', 'Lyle Campbell, Historical Linguistics: An Introduction', 'How languages change, and how we know.', 'Come cambiano le lingue, e come lo sappiamo.'],
        ['Online', 'Online', 'WALS, the World Atlas of Language Structures', 'Maps of grammar across 2,600 languages.', 'Mappe della grammatica in 2.600 lingue.', 'https://wals.info/'],
        ['Online', 'Online', 'Glottolog', 'Every language family, as a tree.', 'Ogni famiglia linguistica, come un albero.', 'https://glottolog.org/']
      ]
    },
    {
      id: 'hittite', name: ['Hittite', 'Ittita'],
      why: ['Your Leiden summer course: Hittite grammar, cuneiform, translation exercises and reading.', 'Your Leiden summer course: Hittite grammar, cuneiform, translation exercises and reading.'],
      path: [],
      shelf: [['Notes', 'Appunti', 'Hittite — Leiden Summer Course 2026', 'Your original Google Doc.', 'Your original Google Doc.', 'https://docs.google.com/document/d/1mu5T3T9sjJw9dXamgjeZwOdi7HPemsGta1UVkwWLns4/edit']]
    },
    {
      id: 'tocharian',
      name: ['Tocharian', 'Tocario'],
      why: ['The easternmost Indo-European language: Buddhist manuscripts from the Tarim Basin, in two dialects, A and B.',
            'La lingua indoeuropea più orientale: manoscritti buddhisti dal bacino del Tarim, in due varietà, A e B.'],
      path: [
        [['The big picture', 'Il quadro generale'], 'Who wrote it, where (Kucha, Turfan), when (roughly the 5th to 8th centuries) and why it surprised everyone.', 'Chi lo scriveva, dove (Kucha, Turfan), quando (circa tra il V e l’VIII secolo) e perché ha sorpreso tutti.'],
        [['Learn the Brāhmī script', 'Impara la scrittura brāhmī'], 'The northern Turkestan variety, with its extra “Fremdzeichen” signs.', 'La varietà del Turkestan settentrionale, con i segni aggiuntivi “Fremdzeichen”.'],
        [['Tocharian A and B', 'Tocario A e B'], 'Agnean (Turfan, Karashahr) and Kuchean. Most texts are in B.', 'L’agneo (Turfan, Karashahr) e il kucheo. La maggior parte dei testi è in B.'],
        [['Sound changes from Proto-Indo-European', 'I cambiamenti fonetici dal protoindoeuropeo'], 'The vowel shifts and palatalisations that make it look so strange.', 'Gli spostamenti vocalici e le palatalizzazioni che lo rendono così strano.'],
        [['Nouns', 'I nomi'], 'Primary and secondary cases, and the agglutinative “Gruppenflexion”.', 'Casi primari e secondari, e la “Gruppenflexion” agglutinante.'],
        [['Verbs', 'I verbi'], 'Present and subjunctive classes, the preterite, the causative.', 'Classi del presente e del congiuntivo, il preterito, il causativo.'],
        [['Read a short B text', 'Leggere un breve testo in B'], 'A monastery record or a caravan pass first, then a short verse.', 'Prima un registro di monastero o un lasciapassare da carovana, poi qualche verso.'],
        [['Read from the Puṇyavanta-jātaka (A)', 'Leggere dal Puṇyavanta-jātaka (A)'], 'A classic teaching text.', 'Un classico testo di insegnamento.'],
        [['Browse real manuscripts', 'Sfogliare i manoscritti veri'], 'Fragments with images and translations on CEToM.', 'Frammenti con immagini e traduzioni su CEToM.']
      ],
      shelf: [
        ['Notes', 'Appunti', 'Tocharian — your source document', 'Your original Google Doc.', 'Your original Google Doc.', 'https://docs.google.com/document/d/1Dbb-s5NyicOzyp6c_fUuomNx3vvULJQTEJYH0D2hV-0/edit'],
        ['Online', 'Online', 'CEToM', 'The Comprehensive Edition of Tocharian Manuscripts: texts, images, glossary.', 'L’edizione completa dei manoscritti tocari: testi, immagini, glossario.', 'https://cetom.univie.ac.at/'],
        ['Online', 'Online', 'TITUS', 'Frankfurt’s Indo-European text archive, Tocharian included.', 'L’archivio di testi indoeuropei di Francoforte, tocario compreso.', 'https://titus.uni-frankfurt.de/'],
        ['Book', 'Libro', 'Krause & Thomas, Tocharisches Elementarbuch', 'The classic grammar and reader, in German.', 'La grammatica e antologia classica, in tedesco.'],
        ['Book', 'Libro', 'Pinault, Chrestomathie tokharienne', 'Grammar plus annotated texts, in French.', 'Grammatica e testi commentati, in francese.'],
        ['Book', 'Libro', 'Adams, A Dictionary of Tocharian B', 'The standard B dictionary, in English.', 'Il dizionario di riferimento del tocario B, in inglese.'],
        ['Book', 'Libro', 'Malzahn, The Tocharian Verbal System', 'For when the verbs get serious.', 'Per quando i verbi si fanno seri.']
      ]
    },
    {
      id: 'avestan',
      name: ['Avestan', 'Avestico'],
      why: ['The language of the Avesta, the Zoroastrian scriptures: ritual fire, the Gathas of Zarathustra, and a close cousin of Vedic Sanskrit.',
            'La lingua dell’Avesta, le scritture zoroastriane: il fuoco rituale, le Gāthā di Zarathuštra e un cugino stretto del sanscrito vedico.'],
      path: [
        [['The big picture', 'Il quadro generale'], 'Old Avestan (the Gathas) and Young Avestan, and how the texts survived.', 'L’antico avestico (le Gāthā) e l’avestico recente, e come i testi sono sopravvissuti.'],
        [['The Avestan script', 'La scrittura avestica'], 'Written right to left, created centuries later to record the recitation exactly.', 'Si scrive da destra a sinistra, creata secoli dopo per fissare esattamente la recitazione.'],
        [['Sounds', 'I suoni'], 'A rich vowel system and the sound changes from Indo-Iranian.', 'Un sistema vocalico ricchissimo e i cambiamenti fonetici dall’indoiranico.'],
        [['Avestan beside Vedic', 'L’avestico accanto al vedico'], 'Haoma and soma, asha and ṛta: the same words, a sound shift apart.', 'Haoma e soma, aša e ṛta: le stesse parole, a un cambiamento fonetico di distanza.'],
        [['Nouns and verbs', 'Nomi e verbi'], 'Eight cases, three numbers, and the verb system.', 'Otto casi, tre numeri e il sistema verbale.'],
        [['Read the Ahuna Vairya', 'Leggere l’Ahuna Vairya'], 'The most sacred prayer, word by word.', 'La preghiera più sacra, parola per parola.'],
        [['A stanza of the Gathas', 'Una strofa delle Gāthā'], 'Start with Yasna 28.', 'Cominciare dallo Yasna 28.'],
        [['A Yasht hymn', 'Un inno Yašt'], 'The hymns to the yazatas, in Young Avestan.', 'Gli inni agli yazata, in avestico recente.']
      ],
      shelf: [
        ['Notes', 'Appunti', 'Avestan — your source document', 'Your original Google Doc.', 'Your original Google Doc.', 'https://docs.google.com/document/d/17DqT6nBK3E5q1y-7QaTUzW5LI-5gP5erfUiB4NF7ab0/edit'],
        ['Book', 'Libro', 'Skjærvø, An Introduction to Old Avestan', 'A full course with texts and glossary.', 'Un corso completo con testi e glossario.'],
        ['Book', 'Libro', 'Beekes, A Grammar of Gatha-Avestan', 'Compact and clear.', 'Compatta e chiara.'],
        ['Book', 'Libro', 'Hoffmann & Forssman, Avestische Laut- und Flexionslehre', 'The standard reference, in German.', 'Il riferimento classico, in tedesco.'],
        ['Online', 'Online', 'Avesta: Zoroastrian Archives', 'Texts and translations.', 'Testi e traduzioni.', 'https://www.avesta.org/'],
        ['Online', 'Online', 'TITUS', 'The Avestan texts in Frankfurt’s archive.', 'I testi avestici nell’archivio di Francoforte.', 'https://titus.uni-frankfurt.de/']
      ]
    },
    {
      id: 'pie',
      name: ['Proto-Indo-European', 'Protoindoeuropeo'],
      why: ['The reconstructed ancestor of them all, from Tocharian to French, and the poetry and ritual that left traces in its daughters.',
            'L’antenato ricostruito di tutte, dal tocario al francese, e la poesia e i riti che hanno lasciato tracce nelle lingue figlie.'],
      path: [ // Nicky's own notes are listed above; these study notes cover what they don't (pie-study-lessons.js)
        ['Pronouns, numerals and adjectives', 'The small words that survive almost everywhere.'],
        ['Syntax', 'Word order, clitics in second place, and relative clauses.'],
        ['Grimm’s and Verner’s laws', 'How pater became father, and why father has a d.'],
        ['Indo-Iranian', 'Satem, the ruki rule and Brugmann’s law.'],
        ['Greek', 'From Linear B to Homer.'],
        ['Italic', 'Latin and the Sabellic languages.'],
        ['Celtic', 'From Gaulish to Old Irish and Welsh.'],
        ['Germanic', 'Gothic, Old Norse, Old English and their kin.'],
        ['Balto-Slavic', 'Lithuanian, Old Church Slavonic, Russian and their cousins.'],
        ['Armenian and Albanian', 'Two one-language branches.'],
        ['Schleicher’s fable', 'The sheep and the horses, then and now.']
      ],
      pages: ['pie-study-pronouns', 'pie-study-syntax', 'pie-study-grimm', 'pie-study-indo-iranian', 'pie-study-greek', 'pie-study-italic', 'pie-study-celtic', 'pie-study-germanic', 'pie-study-balto-slavic', 'pie-study-armenian-albanian', 'pie-study-schleicher'],
      shelf: [
        ['Notes', 'Appunti', 'Indo-European Language and Culture — source document', 'Your original Google Doc.', 'Your original Google Doc.', 'https://docs.google.com/document/d/1MXldDHErDOBBTdOoZGTa6bRrHNsOXaXUIvW5W6_-CG0/edit'],
        ['Book', 'Libro', 'Fortson, Indo-European Language and Culture', 'The best introduction, branch by branch.', 'La migliore introduzione, ramo per ramo.'],
        ['Book', 'Libro', 'Mallory & Adams, The Oxford Introduction to Proto-Indo-European', 'Words, culture and the world they describe.', 'Le parole, la cultura e il mondo che descrivono.'],
        ['Book', 'Libro', 'Watkins, How to Kill a Dragon', 'Indo-European poetics, myth and formula.', 'La poetica indoeuropea, il mito e le formule.'],
        ['Book', 'Libro', 'Clackson, Indo-European Linguistics', 'A clear look at what we know, and how.', 'Uno sguardo chiaro su ciò che sappiamo, e come.']
      ]
    }
  ];

  const T = {
    path: L('The path', 'Il percorso'), shelf: L('The shelf', 'Lo scaffale'), notes: L('My notes', 'I miei appunti'),
    notesPh: L('Words, questions, favourite lines…', 'Parole, domande, versi preferiti…'),
    saved: L('Saved on this device', 'Salvato su questo dispositivo'),
    addStep: L('Add a step', 'Aggiungi una tappa'), add: L('Add', 'Aggiungi'), remove: L('Remove', 'Togli'),
    removeTopic: L('Remove this topic', 'Togli questo argomento'),
    confirmTopic: n => L(`Remove “${n}” and its notes from this device?`, `Togliere “${n}” e i suoi appunti da questo dispositivo?`),
    done: L('done', 'fatte'), back: L('← Back to the study', '← Torna allo studio')
  };

  // Device-only storage (wrapped: private windows can refuse it)
  const KEY = 'fn-study-v1';
  let state = {};
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_) {}
  state.done ||= {}; state.notes ||= {}; state.custom ||= []; state.extra ||= {}; state.vocab ||= {};
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); window.fnStudyChanged?.(); } catch (_) {} };
  // Ticks are kept by step number: "Must, need, should have" went in as Russian step 8, so later ticks move down one (once)
  if (!state.moved?.ruModality) {
    [9, 8, 7].forEach(i => { if (state.done['russian:' + i]) { state.done['russian:' + (i + 1)] = true; delete state.done['russian:' + i]; } });
    (state.moved ||= {}).ruModality = 1; save();
  }
  // Same for "Slang and spoken French", French step 17: Past lessons moves down one (once)
  if (!state.moved.frSlang) {
    if (state.done['french:16']) { state.done['french:17'] = true; delete state.done['french:16']; }
    state.moved.frSlang = 1; save();
  }
  // And for "This, that and the whole", French step 18: Past lessons moves down one again (once)
  if (!state.moved.frDemonstratives) {
    if (state.done['french:17']) { state.done['french:18'] = true; delete state.done['french:17']; }
    state.moved.frDemonstratives = 1; save();
  }
  // And for "Alexander Blok", Silver Age step 3 (lesson 3): the steps after Symbolism move down one (once)
  if (!state.moved.saBlok) {
    for (let i = 10; i >= 2; i--) if (state.done['silver-age:' + i]) { state.done['silver-age:' + (i + 1)] = true; delete state.done['silver-age:' + i]; }
    state.moved.saBlok = 1; save();
  }
  // And for "Andrey Bely", Silver Age step 4 (lesson 4): the steps after Blok move down one (once)
  if (!state.moved.saBely) {
    for (let i = 11; i >= 3; i--) if (state.done['silver-age:' + i]) { state.done['silver-age:' + (i + 1)] = true; delete state.done['silver-age:' + i]; }
    state.moved.saBely = 1; save();
  }
  // And for "Ivan Bunin", Silver Age step 5 (lesson 5): the steps after Bely move down one (once)
  if (!state.moved.saBunin) {
    for (let i = 12; i >= 4; i--) if (state.done['silver-age:' + i]) { state.done['silver-age:' + (i + 1)] = true; delete state.done['silver-age:' + i]; }
    state.moved.saBunin = 1; save();
  }
  // And for "Gippius & Merezhkovsky", Silver Age step 6 (lesson 6): the steps after Bunin move down one (once)
  if (!state.moved.saGippius) {
    for (let i = 13; i >= 5; i--) if (state.done['silver-age:' + i]) { state.done['silver-age:' + (i + 1)] = true; delete state.done['silver-age:' + i]; }
    state.moved.saGippius = 1; save();
  }
  // And for "Nikolai Gumilev & Acmeism", Silver Age step 7 (lesson 7): the steps after Gippius & Merezhkovsky move down one (once)
  if (!state.moved.saGumilev) {
    for (let i = 15; i >= 6; i--) if (state.done['silver-age:' + i]) { state.done['silver-age:' + (i + 1)] = true; delete state.done['silver-age:' + i]; }
    state.moved.saGumilev = 1; save();
  }
  // And for "Anna Akhmatova: a life in poetry", Silver Age step 8 (lesson 8): the steps after Gumilev & Acmeism move down one (once)
  if (!state.moved.saAkhmatova) {
    for (let i = 16; i >= 7; i--) if (state.done['silver-age:' + i]) { state.done['silver-age:' + (i + 1)] = true; delete state.done['silver-age:' + i]; }
    state.moved.saAkhmatova = 1; save();
  }

  const LESSONS = [
    { topic: 'hittite', name: 'Hittite', lessons: window.FN_HITTITE_LESSONS || [] },
    { topic: 'opera', name: 'Opera', lessons: window.FN_OPERA_LESSONS || [] },
    { topic: 'opera', name: 'Opera', lessons: window.FN_OPERA_STUDY_LESSONS || [] }, // path pages; lessonsOf('opera') stays her notes
    { topic: 'silver-age', name: 'Silver Age poetry', lessons: window.FN_SILVER_AGE_LESSONS || [] },
    { topic: 'french', name: 'French', lessons: window.FN_FRENCH_LESSONS || [] },
    { topic: 'russian', name: 'Russian', lessons: window.FN_RUSSIAN_LESSONS || [] },
    { topic: 'pie', name: 'Proto-Indo-European', lessons: window.FN_PIE_LESSONS || [] },
    { topic: 'pie', name: 'Proto-Indo-European', lessons: window.FN_PIE_STUDY_LESSONS || [] }, // path pages; lessonsOf('pie') stays her notes
    { topic: 'linguistics', name: 'Linguistics', lessons: window.FN_LINGUISTICS_LESSONS || [] },
    { topic: 'tocharian', name: 'Tocharian', lessons: window.FN_TOCHARIAN_LESSONS || [] },
    { topic: 'avestan', name: 'Avestan', lessons: window.FN_AVESTAN_LESSONS || [] },
    { topic: 'quotes', name: 'Quotes', lessons: window.FN_QUOTE_BOOKS || [] } // one page per book (quote-books.js, built by tools/sync-quotes.mjs)
  ];
  const lessonsOf = id => LESSONS.find(x => x.topic === id)?.lessons || [];
  const pick = v => (Array.isArray(v) ? L(v[0], v[1]) : v);
  const topics = () => TOPICS.concat(state.custom.map(c => ({ ...c, custom: true, path: [], shelf: [] })));
  const steps = t => t.path.map((s, i) => ({ key: `${t.id}:${i}`, title: pick(s[0]), note: s[2] ? L(s[1], s[2]) : s[1], href: t.pages ? t.pages[i] && '#' + t.pages[i] : !['pie', 'opera', 'hittite'].includes(t.id) && lessonsOf(t.id)[i] && '#' + lessonsOf(t.id)[i].id }))
    .concat(t.id === 'french' ? [{ key: 'french:verbs', title: 'Irregular verbs', note: 'Every tense, and tests to type the forms.', href: '#french-verbs' }] : [])
    .concat(VOCAB[t.id] ? [{ key: `${t.id}:vocab`, title: 'Vocabulary', note: VOCAB[t.id][0] + ' on one side, English on the other.', href: `#${t.id}-vocabulary` }] : [])
    .concat((state.extra[t.id] || []).map(s => ({ key: `${t.id}:x${s.id}`, title: s.text, note: '', extra: s.id })));
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  // The study is one page that stays open for days: when Nicky comes back to it (or moves between topics, at most every
  // 5 minutes) it checks whether a newer version was published and, if so, reloads at the same spot.
  let lastCheck = Date.now();
  const scriptsOf = html => (html.match(/<script src="[^"]+"/g) || []).join('|');
  const mineNow = () => [...document.querySelectorAll('script[src]')].map(x => '<script src="' + x.getAttribute('src') + '"').join('|');
  const checkFresh = async () => {
    if (Date.now() - lastCheck < 5 * 60 * 1000 || !navigator.onLine) return; lastCheck = Date.now();
    try {
      const res = await fetch(location.pathname, { cache: 'no-store' }); if (!res.ok) return;
      const theirs = scriptsOf(await res.text());
      if (theirs && theirs !== mineNow() && !document.querySelector('.fn-lesson-editor:not([hidden]), dialog[open]')) location.reload();
    } catch (_) {}
  };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkFresh(); });
  window.addEventListener('hashchange', checkFresh);

  const root = document.getElementById('fn-study');
  const mine = document.getElementById('fn-study-mine'); // topics Nicky adds, listed on the crystal's page
  if (!root) return;

  const count = (t, out) => {
    const s = steps(t), n = s.filter(x => state.done[x.key]).length;
    out.textContent = s.length ? `${n} / ${s.length} ${T.done}` : '';
  };

  const stepRow = (t, s, counter) => {
    const li = el('li');
    const label = el(s.href ? 'div' : 'label', 'fn-study-step');
    const box = el('input'); box.type = 'checkbox'; box.checked = !!state.done[s.key];
    box.id = 'st-' + s.key.replace(/[^a-z0-9-]/gi, '-');
    const text = el('span', 'fn-study-step-text');
    const title = el('strong', null, s.title);
    if (s.href) {
      // Keep reading navigation separate from the completion checkbox.
      const link = el('a', 'fn-study-lesson-link'); link.href = s.href;
      link.append(title); text.append(link);
      box.setAttribute('aria-label', 'Mark ' + s.title + ' as complete');
    } else text.append(title);
    if (s.note) text.append(el('small', null, s.note));
    label.append(box, text); li.append(label);
    li.classList.toggle('is-done', box.checked);
    box.addEventListener('change', () => {
      if (box.checked) state.done[s.key] = true; else delete state.done[s.key];
      li.classList.toggle('is-done', box.checked); save(); count(t, counter);
    });
    if (s.extra != null) {
      const x = el('button', 'fn-study-x', '×'); x.type = 'button'; x.setAttribute('aria-label', `${T.remove}: ${s.title}`);
      x.addEventListener('click', () => {
        state.extra[t.id] = (state.extra[t.id] || []).filter(e => e.id !== s.extra);
        delete state.done[s.key]; save(); li.remove(); count(t, counter);
      });
      li.append(x);
    }
    return li;
  };

  // Typed quiz answers count if they match the whole answer or any one of its alternatives (split on `sep`),
  // ignoring case, accents, stress marks, punctuation, anything in brackets and a leading "to".
  const plain = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\(.*?\)/g, ' ')
    .replace(/[.,!?…;:«»“”"'’‘—–-]/g, ' ').replace(/^\s*to\s+/, '').replace(/\s+/g, ' ').trim();
  // Russian answers may also be typed in Latin letters: both sides are folded so zh/ž, kh/h/x, y/j/i and so on agree.
  const LATIN = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ж: 'zh', з: 'z', и: 'i', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya' };
  const fold = t => t.replace(/shch/g, 'sch').replace(/kh|x/g, 'h').replace(/tz/g, 'ts').replace(/[yj]/g, 'i').replace(/\s/g, '');
  const sameWord = (a, t) => a === t || (/[а-я]/.test(a) && /[a-z]/.test(t) && fold([...a].map(c => LATIN[c] ?? c).join('')) === fold(t));
  const matches = (typed, answer, sep = /[\/,;]/) => !!plain(typed) && [answer, ...answer.split(sep)].some(a => sameWord(plain(a), plain(typed)));

  // A row of Cyrillic letters under Russian answer boxes, for keyboards without a Russian layout (not on phones,
  // which have their own). A letter goes in where the cursor is; the box keeps focus.
  const CYRILLIC = ['йцукенгшщзхъ', 'фывапролджэ', 'ячсмитьбюё'];
  const cyrillicKeys = input => {
    if (input.lang !== 'ru' || !matchMedia('(pointer: fine)').matches) return null;
    const keys = el('div', 'fn-cyr-keys'); keys.setAttribute('role', 'group'); keys.setAttribute('aria-label', 'Cyrillic letters');
    CYRILLIC.forEach(line => {
      const r = el('div', 'fn-cyr-row');
      [...line].forEach(ch => {
        const k = el('button', 'fn-cyr-key', ch); k.type = 'button'; k.tabIndex = -1;
        k.addEventListener('pointerdown', e => e.preventDefault());
        k.addEventListener('click', () => {
          if (input.disabled) return;
          input.setRangeText(ch, input.selectionStart ?? input.value.length, input.selectionEnd ?? input.value.length, 'end');
          input.dispatchEvent(new Event('input', { bubbles: true })); input.focus();
        });
        r.append(k);
      });
      keys.append(r);
    });
    return keys;
  };

  // Hear a Russian or French word in the browser's own voice
  const VOICE = { ru: 'ru-RU', fr: 'fr-FR' };
  const speak = (text, code) => {
    const u = new SpeechSynthesisUtterance(text); u.lang = VOICE[code]; u.rate = .9;
    const v = speechSynthesis.getVoices().find(x => x.lang.toLowerCase().startsWith(code)); if (v) u.voice = v;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  };
  const listen = (text, code) => {
    if (!VOICE[code] || !('speechSynthesis' in window)) return null;
    const word = typeof text === 'function' ? text : () => text;
    const b = el('button', 'fn-listen'); b.type = 'button'; b.setAttribute('aria-label', 'Listen: ' + word());
    // A small speaker in fine candle-yellow lines (Nicky preferred it to the word "listen")
    b.innerHTML = '<svg viewBox="0 0 24 24" width="1.15em" height="1.15em" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z"/><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.6 6.8a7.4 7.4 0 0 1 0 10.4"/></svg>';
    b.addEventListener('click', () => speak(word(), code));
    return b;
  };

  // Vocabulary for the language pages: the word on one side, English on the other. Veil either side to test
  // yourself both ways; a tap on a veiled word lifts the veil. Words live in state.vocab (so backups include them).
  const VOCAB = { russian: ['Russian', 'ru'], french: ['French', 'fr'] };
  const SEED = { french: window.FN_FRENCH_VOCAB || [], russian: window.FN_RUSSIAN_VOCAB || [] };
  // Imported words join the list once; a word Nicky removes or edits afterwards stays that way
  Object.entries(SEED).forEach(([id, seed]) => {
    const list = (state.vocab[id] ||= []), done = (state.seeded ||= {})[id] || [];
    seed.forEach(w => { if (!w.gone && !done.includes(w.id) && !list.some(v => v.id === w.id)) list.push({ id: w.id, word: w.word, en: w.en }); });
    // A seed taken back (`gone`, e.g. too many words from one class) leaves her list, unless she changed or starred it
    seed.forEach(w => { if (!w.gone) return; const i = list.findIndex(v => v.id === w.id && v.word === w.word && v.en === w.en && !v.star); if (i >= 0) list.splice(i, 1); });
    // A seed word corrected later (its old wording kept in `was`) is updated too, unless Nicky changed it herself
    seed.forEach(w => list.forEach(v => { if (w.was && v.id === w.id && v.word === w.was.word && v.en === w.was.en) { v.word = w.word; v.en = w.en; } }));
    state.seeded[id] = seed.map(w => w.id); save();
  });
  const vocab = (id, [lang, code]) => {
    const box = el('div', 'fn-vocab'), words = (state.vocab[id] ||= []);
    const head = el('div', 'fn-vocab-head'), label = el('p', 'fn-study-label', 'Test yourself');
    const modes = el('div', 'fn-vocab-modes'); modes.setAttribute('role', 'group'); modes.setAttribute('aria-label', 'Test yourself');
    let mode = 'both', order = null, onlyStarred = false;
    const btns = [['both', 'Show both'], ['word', 'Hide ' + lang], ['en', 'Hide English']].map(([m, txt]) => {
      const b = el('button', 'fn-vocab-mode', txt); b.type = 'button'; b.dataset.mode = m;
      b.addEventListener('click', () => { mode = m; draw(); }); modes.append(b); return b;
    });
    const shuffle = el('button', 'fn-vocab-mode', 'Shuffle'); shuffle.type = 'button';
    shuffle.addEventListener('click', () => { order = words.map(w => w.id).sort(() => Math.random() - .5); draw(); });
    modes.append(shuffle);
    // Stars mark the words Nicky wants to learn first; "Starred" narrows the list to them
    const starred = () => words.filter(w => w.star);
    const starBtn = el('button', 'fn-vocab-mode', 'Starred'); starBtn.type = 'button';
    starBtn.addEventListener('click', () => { onlyStarred = !onlyStarred; draw(); });
    modes.append(starBtn);
    head.append(label, modes);
    // Search: narrows the list as she types, on either side, ignoring case, accents and ё/е;
    // Russian words can also be found by typing them in Latin letters
    const find = el('input', 'fn-vocab-search'); find.type = 'search'; find.placeholder = 'Find a word…';
    find.setAttribute('aria-label', 'Find a word'); find.autocomplete = 'off'; find.spellcheck = false;
    const loose = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
    const latin = t => fold([...t].map(c => LATIN[c] ?? c).join(''));
    const hit = (w, term) => loose(w.word).includes(term) || loose(w.en).includes(term);
    // Latin letters are only read as Russian when nothing matches as typed (so "to" doesn't find густой)
    const sounds = (w, term) => /[а-я]/.test(loose(w.word)) && /^[a-z ]+$/.test(term) && latin(loose(w.word)).includes(fold(term));
    find.addEventListener('input', () => draw());
    const cols = el('div', 'fn-vocab-row fn-vocab-cols'); cols.append(el('span', null, lang), el('span'), el('span', null, 'English'), el('span'), el('span'));
    const list = el('ul', 'fn-vocab-list'), tally = el('p', 'fn-study-saved');
    const cell = (w, side, hide) => {
      const text = side === 'word' ? w.word : w.en;
      if (!hide) {
        // Shown words can be corrected in place
        const c = el('span', 'fn-vocab-cell', text); c.contentEditable = 'true'; c.spellcheck = false;
        if (side === 'word') c.lang = code;
        c.setAttribute('aria-label', (side === 'word' ? lang : 'English') + ' word');
        c.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); c.blur(); } });
        c.addEventListener('blur', () => { const v = c.textContent.trim(); if (v && v !== text) { w[side] = v; save(); } else c.textContent = text; });
        return c;
      }
      const c = el('button', 'fn-vocab-cell is-veiled', text); c.type = 'button';
      if (side === 'word') c.lang = code;
      c.setAttribute('aria-label', 'Reveal'); c.setAttribute('aria-pressed', 'false');
      c.addEventListener('click', () => { const on = c.classList.toggle('is-veiled'); c.setAttribute('aria-pressed', String(!on)); c.setAttribute('aria-label', on ? 'Reveal' : text); });
      return c;
    };
    const draw = () => {
      btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
      list.replaceChildren();
      starBtn.setAttribute('aria-pressed', String(onlyStarred));
      const every = order ? order.map(i => words.find(w => w.id === i)).filter(Boolean).concat(words.filter(w => !order.includes(w.id))) : words;
      const all = onlyStarred ? every.filter(w => w.star) : every;
      const term = loose(find.value), direct = term ? all.filter(w => hit(w, term)) : all;
      const shown = term && !direct.length ? all.filter(w => sounds(w, term)) : direct;
      shown.forEach(w => {
        const li = el('li', 'fn-vocab-row');
        const x = el('button', 'fn-study-x', '×'); x.type = 'button'; x.setAttribute('aria-label', `${T.remove}: ${w.word}`);
        x.addEventListener('click', () => { words.splice(words.indexOf(w), 1); save(); li.remove(); cols.hidden = !words.length; tell(); });
        // No listening while the word itself is hidden: it would give the answer away
        const ear = mode === 'word' ? el('span') : listen(() => w.word, code) || el('span');
        const star = el('button', 'fn-vocab-star', w.star ? '★' : '☆'); star.type = 'button';
        const mark = () => { star.textContent = w.star ? '★' : '☆'; star.classList.toggle('is-on', !!w.star); star.setAttribute('aria-pressed', String(!!w.star)); };
        star.setAttribute('aria-label', `Star: ${w.word}`); mark();
        star.addEventListener('click', () => {
          if (w.star) delete w.star; else w.star = true; save(); mark();
          if (onlyStarred && !w.star) { li.remove(); cols.hidden = !list.children.length; }
          tell();
        });
        li.append(cell(w, 'word', mode === 'word'), ear, cell(w, 'en', mode === 'en'), star, x); list.append(li);
      });
      cols.hidden = !shown.length; tell(term || onlyStarred ? shown.length : null);
    };
    const tell = (n = loose(find.value) || onlyStarred ? list.children.length : null) => {
      const stars = starred().length, of = stars ? ` · ${stars} starred` : '';
      if (n !== null) {
        tally.textContent = n ? `${n} of ${words.length} ${words.length === 1 ? 'word' : 'words'}` + (onlyStarred ? '' : of)
          : onlyStarred && !loose(find.value) ? 'No starred words yet. Tap ☆ beside a word to star it.' : 'No word matches. Add it below?';
        return;
      }
      tally.textContent = words.length ? `${words.length} ${words.length === 1 ? 'word' : 'words'}${of}` : 'No words yet. Add the first one below.'; };
    const form = el('form', 'fn-study-add fn-vocab-add');
    const a = el('input'); a.type = 'text'; a.placeholder = lang + '…'; a.lang = code; a.setAttribute('aria-label', lang + ' word');
    const b = el('input'); b.type = 'text'; b.placeholder = 'English…'; b.setAttribute('aria-label', 'English meaning');
    const go = el('button', 'fn-study-btn', T.add); go.type = 'submit';
    form.append(a, b, go);
    const addKeys = cyrillicKeys(a); if (addKeys) form.append(addKeys);
    form.addEventListener('submit', e => {
      e.preventDefault(); const word = a.value.trim(), en = b.value.trim();
      if (!word || !en) { (word ? b : a).focus(); return; }
      words.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), word, en }); find.value = ''; save(); draw();
      a.value = b.value = ''; a.focus();
    });
    // Quiz: up to ten words; Nicky types the translation and checks it. Words missed before come up more often.
    const misses = ((state.quiz ||= {})[id] ||= {});
    const quiz = el('div', 'fn-quiz'); quiz.hidden = true;
    const quizBtn = el('button', 'fn-vocab-mode', 'Quiz me'); quizBtn.type = 'button'; modes.append(quizBtn);
    const listView = [find, cols, list, tally, form, shuffle, starBtn, ...btns];
    const close = () => { quiz.hidden = true; listView.forEach(e => { e.hidden = false; }); quizBtn.setAttribute('aria-pressed', 'false'); draw(); };
    const button = (cls, text, on) => { const b = el('button', cls, text); b.type = 'button'; b.addEventListener('click', on); return b; };
    const row = (...items) => { const r = el('div', 'fn-vocab-modes'); r.append(...items); return r; };
    const start = () => {
      if (!quiz.hidden) return close();
      if (words.length < 4) { tally.textContent = 'Add at least four words to take a quiz.'; return; }
      listView.forEach(e => { e.hidden = true; }); quiz.hidden = false; quizBtn.setAttribute('aria-pressed', 'true');
      const way = pool => quiz.replaceChildren(el('p', 'fn-quiz-progress', 'Which way?'), row(
        button('fn-vocab-mode', lang + ' → English', () => run('word', pool)),
        button('fn-vocab-mode', 'English → ' + lang, () => run('en', pool)),
        button('fn-vocab-mode', 'Both, mixed', () => run('mix', pool))));
      // First: the starred words or the whole list
      const stars = starred().length;
      quiz.replaceChildren(el('p', 'fn-quiz-progress', 'Starred words or all words?'), row(
        ...(stars ? [button('fn-vocab-mode', `Starred words (${stars})`, () => way('starred'))] : []),
        button('fn-vocab-mode', `All words (${words.length})`, () => way('all'))));
      if (!stars) quiz.append(el('p', 'fn-quiz-progress', 'No starred words yet: tap ☆ beside a word in the list to star it.'));
    };
    quizBtn.addEventListener('click', start);
    const run = (dir, pool = 'all') => {
      // Weighted draw without repeats: each miss makes a word three times as likely to come back
      const bag = pool === 'starred' && starred().length ? starred() : words;
      const round = bag.map(w => [Math.random() ** (1 / (1 + 2 * (misses[w.id] || 0))), w]).sort((x, y) => y[0] - x[0]).slice(0, 10).map(x => x[1]);
      let i = 0, score = 0; const missed = [];
      const ask = () => {
        if (i === round.length) return finish();
        const w = round[i], from = dir === 'mix' ? (Math.random() < .5 ? 'word' : 'en') : dir, to = from === 'word' ? 'en' : 'word';
        const q = el('p', 'fn-quiz-q', w[from]); if (from === 'word') { q.lang = code; const ear = listen(w.word, code); if (ear) q.append(' ', ear); }
        const form = el('form', 'fn-study-add fn-quiz-answer'), input = el('input');
        input.type = 'text'; input.autocomplete = 'off'; input.spellcheck = false; input.setAttribute('autocapitalize', 'off');
        input.placeholder = (to === 'word' ? lang : 'English') + '…'; input.setAttribute('aria-label', 'Your translation');
        if (to === 'word') input.lang = code;
        const check = el('button', 'fn-study-btn', 'Check'); check.type = 'submit';
        form.append(input, check);
        const keys = cyrillicKeys(input); if (keys) form.append(keys);
        const result = el('div', 'fn-quiz-result'); result.setAttribute('aria-live', 'polite');
        const next = () => { i++; ask(); };
        const tally = right => {
          if (right) { score++; if (misses[w.id] > 1) misses[w.id]--; else delete misses[w.id]; }
          else { misses[w.id] = (misses[w.id] || 0) + 1; missed.push(w); }
          save();
        };
        form.addEventListener('submit', e => {
          e.preventDefault(); if (input.disabled) return;
          const right = matches(input.value, w[to]);
          input.disabled = check.disabled = true; tally(right);
          const answer = el('p', 'fn-quiz-solution', w[to]); if (to === 'word') { answer.lang = code; const ear = listen(w.word, code); if (ear) answer.append(' ', ear); }
          result.replaceChildren(el('p', 'fn-quiz-verdict', right ? 'Right.' : input.value.trim() ? 'Not quite. The answer:' : 'The answer:'), answer);
          const go = button('fn-study-btn', i + 1 === round.length ? 'See my score' : 'Next', next);
          const buttons = [go];
          // Typed answers can be right in other words: one tap counts it
          if (!right) buttons.push(button('fn-vocab-mode', 'I was right', () => {
            missed.pop(); if (misses[w.id] > 1) misses[w.id]--; else delete misses[w.id]; score++; save(); next();
          }));
          result.append(row(...buttons)); go.focus();
        });
        quiz.replaceChildren(el('p', 'fn-quiz-progress', `${i + 1} of ${round.length}`), q, form, result);
        input.focus();
      };
      const finish = () => {
        quiz.replaceChildren(el('p', 'fn-quiz-q', `${score} / ${round.length}`),
          el('p', 'fn-quiz-progress', missed.length ? 'To look at again:' : 'Every one right.'));
        if (missed.length) {
          const ul = el('ul', 'fn-quiz-missed');
          missed.forEach(w => { const li = el('li'), a = el('span', null, w.word); a.lang = code; li.append(a, el('span', null, w.en)); ul.append(li); });
          quiz.append(ul);
        }
        quiz.append(row(button('fn-vocab-mode', 'Another round', () => run(dir, pool)), button('fn-vocab-mode', 'Back to the list', close)));
      };
      ask();
    };
    box.append(head, find, quiz, cols, list, tally, form); draw();
    return box;
  };

  const section = t => {
    const sec = el('section', 'fn-study-topic fn-study-view'); sec.id = t.id; sec.hidden = true;
    const bar = el('div', 'fn-study-bar');
    const back = el('a', 'fn-study-back', T.back); back.href = '#';
    bar.append(back); sec.append(bar);
    const head = el('div', 'fn-study-head');
    const h2 = el('h2', null, pick(t.name));
    const counter = el('p', 'fn-study-count group-count');
    head.append(h2, counter); sec.append(head);
    const why = pick(t.why); if (why) sec.append(el('p', 'fn-study-why', why));
    if (t.reading) {
      const r = t.reading, box = el('div', 'fn-reading');
      box.append(el('p', 'fn-study-label', state.remind?.[r.id]?.done ? 'Read' : 'Reading now'));
      const a = el('a', 'fn-reading-title'); a.href = r.href; a.target = '_blank'; a.rel = 'noopener noreferrer';
      const ru = el('span', null, r.title); ru.lang = 'ru';
      a.append(ru, el('em', null, ' · ' + r.sub + ' ↗︎'));
      box.append(a, el('small', null, r.note)); sec.append(box);
    }

    const grid = el('div', 'fn-study-grid');
    const left = el('div');
    if (['pie', 'opera', 'hittite', 'tocharian', 'avestan'].includes(t.id)) {
      left.append(el('h3', 'fn-study-label', 'Your course notes'));
      // Same rows as the path below (tick circle, title, italic note), as Nicky asked
      const notesList = el('ol', 'fn-study-path fn-pie-course-notes');
      lessonsOf(t.id).filter(lesson => !['tocharian', 'avestan'].includes(t.id) || lesson.courseNotes).forEach(lesson =>
        notesList.append(stepRow(t, { key: `${t.id}:notes:${lesson.id}`, title: lesson.title, note: lesson.kicker, href: '#' + lesson.id }, counter)));
      left.append(notesList);
    }
    const pathless = !t.path.length && !(state.extra[t.id] || []).length; // PIE: course notes only
    if (!pathless) left.append(el('p', 'fn-study-label', ['pie', 'opera'].includes(t.id) ? 'Further study' : T.path));
    const list = el('ol', 'fn-study-path');
    steps(t).forEach(s => list.append(stepRow(t, s, counter)));
    const form = el('form', 'fn-study-add');
    const input = el('input'); input.type = 'text'; input.placeholder = T.addStep + '…'; input.setAttribute('aria-label', T.addStep);
    const go = el('button', 'fn-study-btn', T.add); go.type = 'submit';
    form.append(input, go);
    form.addEventListener('submit', e => {
      e.preventDefault(); const v = input.value.trim(); if (!v) return;
      const item = { id: Date.now().toString(36), text: v };
      (state.extra[t.id] ||= []).push(item); save();
      list.append(stepRow(t, { key: `${t.id}:x${item.id}`, title: v, note: '', extra: item.id }, counter));
      input.value = ''; count(t, counter); input.focus();
    });
    if (!pathless) left.append(list, form);
    // French: a search box above the path finds topics by title, and words inside their pages (Nicky asked, Dec 2026)
    if (t.id === 'french' && !pathless) {
      const plain = v => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'").toLowerCase();
      const blockText = b => b.type === 'table' ? [b.head, ...b.rows].map(r => r.join(' · ')).join(' · ') : (b.text || '');
      const rows = steps(t).map((st, i) => {
        const lesson = st.href && lessonsOf(t.id).find(l => '#' + l.id === st.href);
        const parts = lesson ? lesson.blocks.map(blockText).filter(Boolean) : [];
        return { li: list.children[i], head: plain(st.title + ' ' + (st.note || '')), parts, plainParts: parts.map(plain) };
      });
      const find = el('input', 'fn-vocab-search fn-topic-search'); find.type = 'search';
      find.placeholder = 'Find a topic or a word…'; find.setAttribute('aria-label', 'Find a topic or a word');
      const none = el('p', 'fn-topic-search-none', 'Nothing found.'); none.hidden = true;
      find.addEventListener('input', () => {
        const q = plain(find.value.trim()); let shown = 0;
        rows.forEach(r => {
          if (!r.li) return;
          r.li.querySelector('.fn-topic-hit')?.remove();
          if (!q) { r.li.hidden = false; return; }
          let ok = r.head.includes(q);
          if (!ok) {
            const k = r.plainParts.findIndex(x => x.includes(q));
            if (k >= 0) {
              ok = true; const text = r.parts[k], at = r.plainParts[k].indexOf(q);
              const from = Math.max(0, at - 40), to = Math.min(text.length, at + q.length + 50);
              const hit = el('small', 'fn-topic-hit');
              hit.append((from ? '…' : '') + text.slice(from, at), el('mark', null, text.slice(at, at + q.length)), text.slice(at + q.length, to) + (to < text.length ? '…' : ''));
              r.li.querySelector('.fn-study-step-text')?.append(hit);
            }
          }
          r.li.hidden = !ok; if (ok) shown++;
        });
        none.hidden = !q || shown > 0;
      });
      list.before(find); list.after(none);
    }

    const right = el('div');
    if (t.shelf.length) {
      right.append(el('p', 'fn-study-label', T.shelf));
      const ul = el('ul', 'fn-study-shelf');
      t.shelf.forEach(r => {
        const li = el('li'); li.append(el('span', 'fn-study-kind', L(r[0], r[1])));
        if (r[5]) { const a = el('a', null, r[2] + ' ↗︎'); a.href = r[5]; a.target = '_blank'; a.rel = 'noopener noreferrer'; li.append(a); }
        else li.append(el('span', 'fn-study-title', r[2]));
        li.append(el('small', null, L(r[3], r[4]))); ul.append(li);
      });
      right.append(ul);
    }
    right.append(el('p', 'fn-study-label', T.notes));
    const notes = el('textarea'); notes.placeholder = T.notesPh; notes.setAttribute('aria-label', `${T.notes}: ${pick(t.name)}`);
    notes.value = state.notes[t.id] || '';
    const ok = el('p', 'fn-study-saved'); ok.setAttribute('aria-live', 'polite');
    let timer;
    notes.addEventListener('input', () => {
      state.notes[t.id] = notes.value; clearTimeout(timer);
      timer = setTimeout(() => { save(); ok.textContent = T.saved; }, 400);
    });
    right.append(notes, ok);
    if (t.custom) {
      const rm = el('button', 'fn-study-remove', T.removeTopic); rm.type = 'button';
      rm.addEventListener('click', () => {
        if (!confirm(T.confirmTopic(pick(t.name)))) return;
        state.custom = state.custom.filter(c => c.id !== t.id);
        delete state.notes[t.id]; delete state.extra[t.id];
        Object.keys(state.done).forEach(k => { if (k.startsWith(t.id + ':')) delete state.done[k]; });
        save(); sec.remove(); mine?.querySelector(`a[href="#${t.id}"]`)?.closest('li')?.remove(); location.hash = 'new';
      });
      right.append(rm);
    }
    grid.append(left, right); sec.append(grid);
    count(t, counter);
    return sec;
  };

  const pill = t => { const li = el('li'), a = el('a', null, pick(t.name)); a.href = '#' + t.id; li.append(a); return li; };
  topics().forEach(t => { if (t.custom && mine) mine.append(pill(t)); root.append(section(t)); });

  // Each language's vocabulary is its own page on the path, like a lesson (but in the dark study colours)
  Object.entries(VOCAB).forEach(([id, info]) => {
    const t = TOPICS.find(x => x.id === id), sec = el('section', 'fn-study-topic fn-study-view fn-vocab-page'); sec.id = id + '-vocabulary'; sec.hidden = true;
    const bar = el('div', 'fn-study-bar'), back = el('a', 'fn-study-back', '← ' + pick(t.name)); back.href = '#' + id;
    bar.append(back); sec.append(bar, el('h2', null, 'Vocabulary'), el('p', 'fn-study-why', pick(t.name) + ' on one side, English on the other. Hide either side to test yourself.'), vocab(id, info));
    root.append(sec);
  });

  // A short quiz at the end of a lesson (FN_LESSON_QUIZZES in lesson-quizzes.js): up to ten of its questions in a
  // random order, typed answers checked like the vocabulary quiz (alternatives separated by " / ").
  // A lesson-quiz question she got wrong comes back after a few days (2, then 4, then 8) until she has it right three
  // times running; state.review[lesson] keeps them, and the Today page (today.js) lists the lessons with some due
  const DAY = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5), AGAIN = [0, 2, 4, 8];
  // Lesson quizzes are multiple choice and true/false, not typed (Nicky, Dec 2026: "not a memorising lines competition").
  // The wrong options are hand-written where FN_QUIZ_CHOICES (lesson-quizzes.js) has them, keyed by lesson and question,
  // or a third item [question, answer, [wrong, wrong, wrong]]; otherwise they are drawn from the other answers of the
  // same lesson and topic, the ones most like the right answer (same script, same kind of thing, similar length), and a
  // year gets nearby years.
  const QSEP = /\s\/\s/, firstAnswer = a => a.split(QSEP)[0].trim();
  const topicKey = id => (id || '').split('-')[0];
  const choicesFor = (quizId, [question, answer, own]) => {
    const alts = new Set(answer.split(QSEP).map(plain)), first = firstAnswer(answer), taken = new Set(alts), out = [];
    const add = c => { const k = plain(c || ''); if (k && !taken.has(k)) { taken.add(k); out.push(c.trim()); } };
    const hand = own || window.FN_QUIZ_CHOICES?.[quizId]?.[question];
    if (hand) { hand.forEach(add); if (out.length >= 3) return out.slice(0, 3); }
    if (/^\d{3,4}$/.test(first)) {
      const y = +first, steps = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15].flatMap(d => [y - d, y + d]).sort(() => Math.random() - .5);
      steps.forEach(v => out.length < 3 && add(String(v))); return out;
    }
    const all = window.FN_LESSON_QUIZZES || {}, words = t => t.split(/\s+/).length, cyr = t => /[а-яё]/i.test(t);
    const shape = t => [cyr(t), /^\d/.test(t), /^[A-ZÀ-ÖА-ЯЁ]/.test(t), /^(the|a|an|le|la|les|un|une)\s/i.test(t), /^-/.test(t)];
    const me = shape(first), pool = [];
    Object.entries(all).forEach(([id, list]) => {
      const same = id === quizId; if (!same && topicKey(id) !== topicKey(quizId)) return;
      list.forEach(([q, a]) => { if (q !== question) pool.push([firstAnswer(a), same]); });
    });
    const score = ([c, same]) => {
      const s = shape(c); if (s[0] !== me[0]) return -1e3;
      return (same ? 3 : 0) + s.reduce((n, v, k) => n + (v === me[k] ? [0, 4, 1.5, .8, 6][k] : 0), 0)
        - Math.abs(words(c) - words(first)) * 1.2 - Math.abs(Math.log((c.length + 2) / (first.length + 2))) * 3 + Math.random() * 1.5;
    };
    pool.map(p => [score(p), p[0]]).filter(p => p[0] > -100).sort((a, b) => b[0] - a[0]).forEach(([, c]) => out.length < 3 && add(c));
    return out;
  };
  const lessonQuiz = (items, code, lesson = {}) => {
    const due = () => { const r = state.review?.[lesson.id]?.q || {}; return items.filter(([q]) => r[q] && r[q].d <= DAY()); };
    const remember = (question, right) => {
      if (!lesson.id) return;
      const rec = (state.review ||= {})[lesson.id] ||= { title: lesson.title, q: {} }, q = rec.q[question];
      rec.title = lesson.title;
      if (!right) rec.q[question] = { b: 1, d: DAY() + AGAIN[1] };
      else if (q) { if (q.b + 1 >= AGAIN.length) delete rec.q[question]; else rec.q[question] = { b: q.b + 1, d: DAY() + AGAIN[q.b + 1] }; }
      if (!Object.keys(rec.q).length) delete state.review[lesson.id];
      save();
    };
    const box = el('section', 'fn-lesson-quiz'), h = el('h3', null, 'Quiz'), body = el('div', 'fn-quiz');
    box.setAttribute('aria-label', 'Quiz on this lesson');
    // While the quiz runs the notes are hidden, so the answers aren't just above; "Show my notes" brings them back
    const peek = el('button', 'fn-highlight-mode fn-quiz-peek', 'Show my notes'); peek.type = 'button'; peek.hidden = true;
    const page = () => box.closest('.fn-lesson');
    const only = on => { page()?.classList.toggle('fn-quiz-only', on); peek.textContent = on ? 'Show my notes' : 'Hide my notes'; };
    peek.addEventListener('click', () => { only(!page()?.classList.contains('fn-quiz-only')); box.scrollIntoView({ block: 'start' }); });
    const head = el('div', 'fn-quiz-head'); head.append(h, peek); box.append(head, body);
    const button = (cls, text, on) => { const b = el('button', cls, text); b.type = 'button'; b.addEventListener('click', on); return b; };
    const row = (...items) => { const r = el('div', 'fn-vocab-modes'); r.append(...items); return r; };
    const n = Math.min(items.length, 10), sep = /\s\/\s/;
    const intro = () => (only(false), peek.hidden = true, body.replaceChildren(el('p', 'fn-quiz-progress', `${n} questions on this page: pick the right answer, or say whether it’s true or false.`
      + (due().length ? ` ${due().length === 1 ? 'One you missed before comes' : due().length + ' you missed before come'} first.` : '')),
      row(button('fn-study-btn', 'Start the quiz', run))));
    const run = () => {
      const back = due(), round = back.concat(items.filter(x => !back.includes(x)).map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1])).slice(0, Math.max(n, back.length));
      let i = 0, score = 0; const missed = [];
      only(true); peek.hidden = false; box.scrollIntoView({ block: 'start' });
      const ask = () => {
        if (i === round.length) return finish();
        const [question, answer] = round[i], [first, ...also] = answer.split(sep).map(x => x.trim());
        const others = choicesFor(lesson.quiz, round[i]);
        // About one question in three is true or false: the statement shows the right answer or one of the wrong ones
        const tf = others.length && Math.random() < 1 / 3, claim = tf && Math.random() < .5 ? first : others[0];
        const result = el('div', 'fn-quiz-result'); result.setAttribute('aria-live', 'polite');
        const picks = el('div', 'fn-quiz-choices' + (tf ? ' fn-quiz-tf' : ''));
        const next = () => { i++; ask(); };
        const answered = (right, chosen, correctButton) => {
          [...picks.children].forEach(b => b.disabled = true);
          chosen.classList.add(right ? 'fn-quiz-right' : 'fn-quiz-wrong'); if (!right) correctButton?.classList.add('fn-quiz-right');
          if (right) score++; else missed.push(round[i]);
          remember(question, right);
          const sol = el('p', 'fn-quiz-solution', first); sol.lang = code;
          result.replaceChildren(el('p', 'fn-quiz-verdict', right ? 'Right.' : 'Not quite. The answer:'), sol);
          const more = also.filter(a => plain(a) !== plain(first)).slice(0, 4);
          if (more.length) { const p = el('p', 'fn-quiz-verdict', 'Also said: ' + more.join(' · ')); p.lang = code; result.append(p); }
          const go = button('fn-study-btn', i + 1 === round.length ? 'See my score' : 'Next', next);
          result.append(row(go)); go.focus({ preventScroll: true });
        };
        const ask_ = el('p', 'fn-quiz-q');
        if (tf) {
          // a question with a blank (…) is filled in; any other shows its question with the proposed answer under it
          const blank = /\s*(?:…|\.\.\.)\s*\??/;
          if (blank.test(question)) ask_.textContent = question.replace(blank, (m, at, all) => ' ' + claim + (/^[\s]*[^\s,.;:!?)]/.test(all.slice(at + m.length)) ? ' ' : '')).trim();
          else { ask_.textContent = question; const c = el('span', 'fn-quiz-claim', claim); c.lang = code; ask_.append(c); }
          const yes = button('fn-quiz-choice', 'True', () => answered(claim === first, yes, claim === first ? null : no));
          const no = button('fn-quiz-choice', 'False', () => answered(claim !== first, no, claim === first ? yes : null));
          // when the statement was true, a wrong "False" lights up "True" as the right one, and the other way round
          picks.append(yes, no);
        } else {
          ask_.textContent = question;
          const opts = [first, ...others].map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
          let right;
          opts.forEach(o => { const b = button('fn-quiz-choice', o, () => answered(o === first, b, right)); b.lang = code; if (o === first) right = b; picks.append(b); });
        }
        body.replaceChildren(el('p', 'fn-quiz-progress', `${i + 1} of ${round.length}` + (tf ? ' · true or false?' : '')), ask_, picks, result);
        box.scrollIntoView({ block: 'nearest' });
      };
      const finish = () => {
        only(false); peek.hidden = true; // the notes come back to look things up
        body.replaceChildren(el('p', 'fn-quiz-q', `${score} / ${round.length}`),
          el('p', 'fn-quiz-progress', missed.length ? 'To look at again:' : 'Every one right.'));
        if (missed.length) {
          const ul = el('ul', 'fn-quiz-missed');
          missed.forEach(([q, a]) => { const li = el('li'), s = el('span', null, a.split(sep)[0]); s.lang = code; li.append(el('span', null, q), s); ul.append(li); });
          body.append(ul);
        }
        body.append(row(button('fn-study-btn', 'Another round', run), button('fn-highlight-mode', 'Close the quiz', intro)));
      };
      ask();
    };
    intro();
    return box;
  };

  // Lesson text, shared with the lesson editor so Nicky can edit any lesson: "# heading", "- note", "| a | b" table rows
  // (the first row is the head), "[text](https://…)" links, "![alt](src)" built-in pictures, "[image:id]" pasted
  // pictures, anything else a paragraph. Line breaks inside a table cell (poem stanzas) are written as <br>, so each row
  // stays on one line (Dec 2026: editing the Akhmatova poem broke its table). An edited copy lives on her device (overrides in fn-study-lessons-v1).
  const lessonText = {
    toText: lesson => lesson.blocks.map(b => b.type === 'heading' ? '# ' + b.text
      : b.type === 'table' ? [b.head, ...b.rows].map(r => '| ' + r.map(c => c.replace(/\|/g, '\\|').replace(/\n/g, ' <br> ')).join(' | ')).join('\n')
      : b.type === 'link' ? `[${b.text}](${b.href})`
      : b.type === 'image' ? (b.image ? `[image:${b.image}]` : `![${b.alt || ''}](${b.src})`)
      : b.type === 'paragraph' ? b.text : '- ' + b.text).join('\n\n'),
    parse: raw => raw.replace(/[ \t]*(\[image:[a-z0-9]+\])[ \t]*/g, '\n\n$1\n\n').split(/\n\s*\n|\n(?=#+\s|[-*]\s)/)
      .map(v => v.trim()).filter(Boolean).map(v => {
        let m;
        if ((m = v.match(/^\[image:([a-z0-9]+)\]$/))) return { type: 'image', image: m[1], text: '' };
        if ((m = v.match(/^!\[([^\]]*)\]\((\S+)\)$/))) return { type: 'image', src: m[2], alt: m[1], text: '' };
        if ((m = v.match(/^\[([^\]]+)\]\((https?:\/\/\S+)\)$/))) return { type: 'link', text: m[1], href: m[2] };
        if (v.split('\n').every(l => l.trim().startsWith('|'))) {
          const rows = v.split('\n').map(l => l.trim().replace(/^\|\s?/, '').replace(/\s*(?<!\\)\|$/, '').split(/\s*(?<!\\)\|\s*/).map(c => c.replace(/\\\|/g, '|').replace(/\s*<br\s*\/?>\s*/gi, '\n')));
          return { type: 'table', head: rows[0], rows: rows.slice(1) };
        }
        if (/^#+\s/.test(v)) return { type: 'heading', text: v.replace(/^#+\s/, '') };
        if (/^[-*]\s/.test(v)) return { type: 'note', text: v.replace(/^[-*]\s/, '') };
        return { type: 'paragraph', text: v };
      })
  };
  window.fnLessonText = lessonText;
  const edited = id => { try { return JSON.parse(localStorage.getItem('fn-study-lessons-v1'))?.overrides?.[id]; } catch (_) { return null; } };
  // A section Claude adds later to a built-in lesson carries "added": "<key>" on its blocks. If Nicky has an edited copy of
  // that lesson, the new section is written into her copy once (before the heading that follows it in the original, else at
  // the end) and the key remembered in "merged", so her edits stay and deleting the section later sticks.
  // An edited copy that came out broken is thrown away once, as if she pressed Restore original (Nicky asked, Dec 2026:
  // her edit of the Akhmatova poem flattened its table before line breaks in cells were written as <br>).
  const RESET_EDITS = { 'quote-akhmatova': 'akhmatova-table-dec13' };
  const mergeAdded = original => {
    let saved; try { saved = JSON.parse(localStorage.getItem('fn-study-lessons-v1')); } catch (_) { return; }
    const reset = RESET_EDITS[original.id];
    if (reset && saved && !(saved.resets || []).includes(reset)) {
      saved.resets = [...(saved.resets || []), reset];
      if (saved.overrides) delete saved.overrides[original.id];
      try { localStorage.setItem('fn-study-lessons-v1', JSON.stringify(saved)); window.fnStudyChanged?.(); } catch (_) {}
      return;
    }
    const o = saved?.overrides?.[original.id]; if (!o || typeof o.text !== 'string') return;
    const merged = o.merged || [], keys = [...new Set(original.blocks.map(b => b.added).filter(Boolean))].filter(k => !merged.includes(k));
    // A section later taken out ("dropped": {key: heading}) is removed from her copy once, up to the next heading
    const drops = Object.entries(original.dropped || {}).filter(([k]) => !merged.includes(k));
    // Rows added later to a table ("addedRows": {key: how many, at its end}) go in after the row before them, once
    const rowAdds = original.blocks.filter(b => b.type === 'table' && b.addedRows)
      .flatMap(b => Object.entries(b.addedRows).filter(([k]) => !merged.includes(k)).map(([k, n]) => [k, b, n]));
    if (!keys.length && !drops.length && !rowAdds.length) return;
    const rowLine = r => '| ' + r.map(c => c.replace(/\|/g, '\\|').replace(/\n/g, ' <br> ')).join(' | ');
    drops.forEach(([key, heading]) => {
      const lines = o.text.split('\n'), isHead = l => /^#+\s/.test(l), at = lines.findIndex(l => isHead(l) && l.replace(/^#+\s/, '').trim() === heading);
      if (at >= 0) { let to = lines.findIndex((l, i) => i > at && isHead(l)); if (to < 0) to = lines.length; lines.splice(at, to - at); o.text = lines.join('\n'); }
      merged.push(key);
    });
    rowAdds.forEach(([key, table, n]) => {
      const lines = o.text.split('\n'), before = table.rows[table.rows.length - n - 1], fresh = table.rows.slice(-n).map(rowLine);
      const at = before ? lines.findIndex(l => l.trim() === rowLine(before)) : -1;
      if (at >= 0) { let end = at; while (end + 1 < lines.length && lines[end + 1].trim().startsWith('|')) end++;
        lines.splice(end + 1, 0, ...fresh.filter(f => !lines.some(l => l.trim() === f))); o.text = lines.join('\n'); }
      merged.push(key);
    });
    keys.forEach(key => {
      const run = original.blocks.filter(b => b.added === key), piece = lessonText.toText({ blocks: run });
      const lastIndex = original.blocks.lastIndexOf(run[run.length - 1]);
      const next = original.blocks.slice(lastIndex + 1).find(b => b.type === 'heading' && !b.added);
      const already = run[0].type === 'heading' && o.text.split('\n').some(l => l.replace(/^#+\s/, '').trim() === run[0].text);
      if (!already) {
        const lines = o.text.split('\n'), at = next ? lines.findIndex(l => /^#+\s/.test(l) && l.replace(/^#+\s/, '').trim() === next.text) : -1;
        if (at >= 0) { lines.splice(at, 0, piece, ''); o.text = lines.join('\n'); }
        else o.text = o.text.replace(/\s*$/, '') + '\n\n' + piece;
      }
      merged.push(key);
    });
    o.merged = [...new Set(merged)];
    try { localStorage.setItem('fn-study-lessons-v1', JSON.stringify(saved)); window.fnStudyChanged?.(); } catch (_) {}
  };

  // Readable lesson views use the same hash navigation as the study topics.
  // Silver Age poetry and French (imported from Nicky's notes) share one reading layout.
  // The small window with a verse's background (her Bible page in Quotes)
  let verseDialog;
  const verseWindow = verse => {
    if (!verseDialog) {
      verseDialog = el('dialog', 'fn-verse-dialog'); verseDialog.setAttribute('aria-labelledby', 'fn-verse-dialog-ref');
      verseDialog.addEventListener('click', e => { if (e.target === verseDialog) verseDialog.close(); });
      document.body.append(verseDialog);
    }
    const close = el('button', 'fn-verse-close', '×'); close.type = 'button'; close.setAttribute('aria-label', 'Close');
    close.addEventListener('click', () => verseDialog.close());
    const head = el('h3', null, verse.ref); head.id = 'fn-verse-dialog-ref';
    const inner = el('div', 'fn-verse-inner');
    inner.append(close, head, el('blockquote', null, verse.text), el('p', null, verse.about));
    if (verse.chapter) {
      const more = el('p', 'fn-verse-more'), a = el('a', null, 'Read the whole chapter ↗︎');
      a.href = verse.chapter; a.target = '_blank'; a.rel = 'noopener noreferrer'; more.append(a); inner.append(more);
    }
    verseDialog.replaceChildren(inner); verseDialog.showModal(); close.focus();
  };
  const renderLesson = (topic, name, lessons, index) => {
    const original = lessons[index]; mergeAdded(original); const o = edited(original.id);
    const lesson = o ? { ...original, title: o.title || original.title, blocks: lessonText.parse(o.text || ''), images: o.images || {}, originalBlocks: original.blocks } : original;
    const sec = el('article', 'fn-study-view fn-lesson'); sec.id = lesson.id; sec.hidden = true;
    const back = el('a', 'fn-study-back', '← ' + name); back.href = '#' + topic;
    const bar = el('nav', 'fn-study-bar'); bar.setAttribute('aria-label', 'Lesson navigation'); bar.append(back);
    const edit = el('button', 'fn-highlight-mode', 'Edit lesson'); edit.type = 'button';
    edit.addEventListener('click', () => window.fnEditBuiltinLesson?.({ id: original.id, topic, title: original.title, editedTitle: o?.title,
      text: o ? o.text : lessonText.toText(original), images: o?.images || {}, edited: !!o }));
    bar.append(edit);
    const title = el('h2', null, lesson.title); title.id = lesson.id + '-title';
    sec.setAttribute('aria-labelledby', title.id);
    const kicker = lesson.kicker || 'Lesson ' + lesson.number + ' · ' + name;
    sec.append(bar, el('p', 'fn-lesson-number', o ? kicker + ' · Edited on this device' : kicker), title);
    const notes = el('div', 'fn-lesson-notes'); let list;
    lesson.blocks.forEach((block, blockIndex) => {
      if (block.type === 'heading') { list = null; const heading = el('h3', null, block.text); heading.dataset.noteBlock = blockIndex; notes.append(heading); }
      else if (block.type === 'table') {
        list = null; const wrap = el('div', 'fn-lesson-table'), table = el('table'), head = el('tr');
        // Each cell is its own highlightable block, keyed "table.row.column" (row "h" is the head)
        const cell = (tag, text, key) => { const c = el(tag, null, text); c.dataset.noteBlock = blockIndex + '.' + key; return c; };
        block.head.forEach((c, i) => head.append(cell('th', c, 'h.' + i))); table.append(head);
        block.rows.forEach((r, ri) => { const tr = el('tr'); r.forEach((c, i) => tr.append(cell('td', c, ri + '.' + i))); table.append(tr); });
        wrap.append(table); notes.append(wrap);
      } else if (block.type === 'image') {
        list = null; const src = block.image ? lesson.images?.[block.image] : block.src; if (!src) return;
        const figure = el('figure', 'fn-lesson-figure' + (block.image ? '' : ' fn-course-diagram')), image = el('img');
        image.src = src; image.alt = block.alt || ''; image.loading = 'lazy';
        figure.append(image); notes.append(figure);
      } else if (block.type === 'link') {
        list = null; const p = el('p', 'fn-lesson-link'), a = el('a', null, block.text + ' ↗︎');
        a.href = block.href; a.target = '_blank'; a.rel = 'noopener noreferrer'; p.append(a); notes.append(p);
      } else if (block.type === 'paragraph') {
        list = null; const paragraph = el('p', null, block.text); paragraph.dataset.noteBlock = blockIndex;
        // A quote with a reference and background (her Bible verses): the reference sits above it, and clicking either
        // opens the background in a small window (kept on an edited page by matching the words)
        const known = block.about ? block : (original.blocks || []).find(b => b.about && b.text === block.text);
        if (known) {
          const ref = el('p', 'fn-verse-ref'), open = el('button', null, known.ref); open.type = 'button';
          open.addEventListener('click', () => verseWindow(known)); ref.append(open); notes.append(ref);
          paragraph.classList.add('fn-verse');
          paragraph.addEventListener('click', e => {
            const marking = sec.querySelector('.fn-highlight-mode[aria-pressed="true"]');
            if (!marking && !e.target.closest('mark') && (getSelection()?.isCollapsed ?? true)) verseWindow(known);
          });
        }
        notes.append(paragraph);
      } else {
        if (!list) { list = el('ul'); notes.append(list); }
        const paragraph = el('li', null, block.text); paragraph.dataset.noteBlock = blockIndex; list.append(paragraph);
      }
    });
    const workspace = el('div', 'fn-lesson-workspace');
    const margin = el('aside', 'fn-lesson-margin'); margin.setAttribute('aria-label', 'Your margin notes');
    workspace.append(notes, margin); sec.append(workspace);
    window.fnAnnotateLesson?.(lesson, notes, margin, sec);
    // Exercises her teachers gave for this lesson, each its own page (french-exercises.js)
    ((window.FN_LESSON_EXERCISES || {})[original.id] || []).forEach(x => {
      const p = el('p', 'fn-lesson-exercise'), a = el('a', null, x.text + ' →'); a.href = x.href; p.append(a); sec.append(p);
    });
    const quiz = (window.FN_LESSON_QUIZZES || {})[lesson.id];
    if (quiz?.length) sec.append(lessonQuiz(quiz, VOCAB[topic]?.[1] || 'en', { id: original.id, quiz: lesson.id, title: lesson.title + ' · ' + name }));
    const footer = el('nav', 'fn-lesson-footer'); footer.setAttribute('aria-label', 'Other lessons');
    const prev = lessons[index - 1], next = lessons[index + 1];
    if (prev) { const link = el('a', 'fn-study-back', '← Previous: ' + prev.title); link.href = '#' + prev.id; footer.append(link); }
    if (next) { const link = el('a', 'fn-study-back', 'Next: ' + next.title + ' →'); link.href = '#' + next.id; footer.append(link); }
    sec.append(footer);
    return sec;
  };
  LESSONS.forEach(({ topic, name, lessons }) => lessons.forEach((lesson, index) => root.append(renderLesson(topic, name, lessons, index))));
  // The editor calls this after saving or restoring an edited lesson, to redraw it in place
  window.fnRedrawLesson = id => {
    for (const { topic, name, lessons } of LESSONS) {
      const index = lessons.findIndex(l => l.id === id); if (index < 0) continue;
      const old = document.getElementById(id), sec = renderLesson(topic, name, lessons, index);
      sec.hidden = old ? old.hidden : true; if (old) old.replaceWith(sec); else root.append(sec);
      return true;
    }
    return false;
  };

  // One room at a time: the study (no hash) or a single topic page (#opera, #new…)
  const scene = document.getElementById('fn-scene'), newBox = document.getElementById('new');
  const show = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    const view = id && document.getElementById(id);
    const isView = view && view.classList.contains('fn-study-view');
    document.querySelectorAll('.fn-study-view').forEach(v => { v.hidden = v !== view; });
    if (scene) scene.hidden = !!isView;
    document.body.classList.toggle('fn-study-open', !!isView);
    document.body.classList.toggle('fn-lesson-open', !!isView && view.classList.contains('fn-lesson'));
    scrollTo(0, 0);
    // On a narrow (portrait) screen the painting is wider than the screen: start in the middle, swipe for the rest
    if (scene && !isView) requestAnimationFrame(() => { scene.scrollLeft = (scene.scrollWidth - scene.clientWidth) / 2; });
  };
  // A gentle reminder on the painting, at most once a day, for the book she is reading (Russian page, "Reading now").
  // Nicky asked for it; "Done, stop reminding me" ends it. Kept in fn-study-v1 under remind, so it syncs.
  const reminder = (() => {
    const r = TOPICS.find(t => t.reading)?.reading; if (!r || !scene) return null;
    state.remind ||= {};
    const mem = () => (state.remind[r.id] ||= {});
    const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
    let card = null;
    const close = () => { if (!card) return; const c = card; card = null; c.classList.remove('is-shown'); setTimeout(() => c.remove(), 600); };
    const open = () => {
      if (card || mem().done || mem().day === today()) return;
      mem().day = today(); save();
      card = el('aside', 'fn-reminder'); card.setAttribute('role', 'status'); card.setAttribute('aria-label', 'A reminder');
      const line = el('p'); const ru = el('span', null, r.title); ru.lang = 'ru';
      line.append('A few pages of ', ru, ' today?');
      const go = el('a', 'fn-reminder-go', 'Read ' + r.sub + ' ↗︎'); go.href = r.href; go.target = '_blank'; go.rel = 'noopener noreferrer';
      go.addEventListener('click', close);
      const later = el('button', 'fn-reminder-btn', 'Not now'); later.type = 'button'; later.addEventListener('click', close);
      const done = el('button', 'fn-reminder-btn', 'Done, stop reminding me'); done.type = 'button';
      done.addEventListener('click', () => {
        mem().done = true; save(); close();
        const label = document.querySelector('#russian .fn-reading .fn-study-label'); if (label) label.textContent = 'Read';
      });
      const row = el('div', 'fn-reminder-row'); row.append(go, later, done);
      card.append(line, row); document.body.append(card);
      setTimeout(() => card?.classList.add('is-shown'), 900); // after the painting settles
    };
    return { open, close };
  })();
  const showWithReminder = () => { show(); if (scene && !scene.hidden) reminder?.open(); else reminder?.close(); };
  addEventListener('hashchange', showWithReminder); showWithReminder();

  // A new topic: a name and, optionally, one line on why
  const nf = document.getElementById('fn-study-new');
  if (nf) nf.addEventListener('submit', e => {
    e.preventDefault();
    const name = nf.elements.name.value.trim(), why = nf.elements.why.value.trim(); if (!name) return;
    const t = { id: 'c-' + Date.now().toString(36), name, why };
    state.custom.push(t); save();
    const full = { ...t, custom: true, path: [], shelf: [] };
    mine?.append(pill(full)); root.append(section(full));
    nf.reset(); location.hash = '#' + t.id;
  });
})();
