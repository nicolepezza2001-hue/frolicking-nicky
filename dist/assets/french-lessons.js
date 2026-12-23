// Nicky’s French notes, imported from her Notion page “French”. Preserve the source wording.
// Each subject is a page on the French path (like the Silver Age lessons); “Past lessons” holds her class notes by date.
// FN_FRENCH_VOCAB seeds the French vocabulary page (her “IMPORTANT” table).
// Vocab rule (Nicky, Nov 2026): examples, alternatives and other French go in "word" (left); "en" (right) holds only the English
// meaning, so hiding one side never gives the answer away. To fix a seed already in her list, keep its old wording in "was".
window.FN_FRENCH_LESSONS = [
  {
    "id": "french-present-continuous",
    "kicker": "Grammar · French",
    "title": "Present continuous",
    "blocks": [
      {
        "type": "note",
        "text": "PRONOUN + être (present, imperfect, future simple) en train de + infinitif"
      },
      {
        "type": "note",
        "text": "ex: quand tu es venu, j'étais entrain de dormir"
      },
      {
        "type": "note",
        "text": "venir de + infinitif"
      },
      {
        "type": "note",
        "text": "quand tu vas venir, je serai entrain de dormir"
      }
    ]
  },
  {
    "id": "french-just-did",
    "kicker": "Grammar · French",
    "title": "Meaning ‘just did something’",
    "blocks": [
      {
        "type": "note",
        "text": "ex. Je viens d'arriver = i just arrived"
      },
      {
        "type": "note",
        "text": "Je viens de terminer = I just finished"
      }
    ]
  },
  {
    "id": "french-futur-proche",
    "kicker": "Grammar · French",
    "title": "Le futur proche",
    "blocks": [
      {
        "type": "note",
        "text": "aller + infinitif"
      },
      {
        "type": "note",
        "text": "ex. Je vais manger = I’m going to eat"
      },
      {
        "type": "note",
        "text": "Nous allons partir = We’re going to leave"
      }
    ]
  },
  {
    "id": "french-subjunctive",
    "kicker": "Grammar · French",
    "title": "The subjunctive",
    "blocks": [
      {
        "type": "link",
        "text": "Subjunctive handout (PDF)",
        "href": "https://ofs-cdn.italki.com/u/8192761/message/d8c9si4p0kec73a5oq5g.pdf"
      },
      {
        "type": "note",
        "text": "3rd person plural + « -e », « -es », « -e », « -ions », « -iez », « -ent »."
      },
      {
        "type": "note",
        "text": "Il faut que + subjunctive (je dorme/tu sois prudent), < falloir"
      },
      {
        "type": "note",
        "text": "After: verbes du cœur, certains verbes « objectifs » à la forme négative, constructions impersonnelles, conjonctions subjective, c’est + adjectif + que"
      },
      {
        "type": "note",
        "text": "pour que — so that, afin que — in order that, bien que — although, avant que — before, jusqu’à ce que — until, à moins que — unless, à condition que — provided that, pourvu que — provided that / hopefully, de peur que — for fear that, de crainte que — out of fear that, en attendant que — while waiting for / until, quoique — although / even though"
      },
      {"type": "heading", "text": "How to build it (study notes)"},
      {"type": "paragraph", "text": "Three steps. 1. Take the ils/elles form of the present. 2. Drop -ent: that is the stem. 3. Add -e, -es, -e, -ions, -iez, -ent."},
      {"type": "table", "head": ["parler", "ils parlent → parl-"], "rows": [["que je", "parle"], ["que tu", "parles"], ["qu’il / qu’elle", "parle"], ["que nous", "parlions"], ["que vous", "parliez"], ["qu’ils / qu’elles", "parlent"]]},
      {"type": "paragraph", "text": "The same three steps for other regular verbs:"},
      {"type": "table", "head": ["Verb", "ils + present → que je…, que nous…"], "rows": [["finir", "ils finissent → finisse, finissions"], ["vendre", "ils vendent → vende, vendions"], ["partir", "ils partent → parte, partions"], ["dormir", "ils dorment → dorme, dormions"], ["écrire", "ils écrivent → écrive, écrivions"], ["lire", "ils lisent → lise, lisions"], ["mettre", "ils mettent → mette, mettions"], ["connaître", "ils connaissent → connaisse, connaissions"]]},
      {"type": "heading", "text": "Verbs with two stems"},
      {"type": "paragraph", "text": "When the present has two stems (ils boivent but nous buvons), the subjunctive keeps both: je, tu, il and ils take the ils stem; nous and vous take the nous stem. Trick: que nous / que vous look just like the imparfait (nous buvions, vous buviez)."},
      {"type": "table", "head": ["Verb", "je, tu, il, nous, vous, ils"], "rows": [["boire", "boive, boives, boive, buvions, buviez, boivent"], ["prendre", "prenne, prennes, prenne, prenions, preniez, prennent"], ["venir", "vienne, viennes, vienne, venions, veniez, viennent"], ["tenir", "tienne, tiennes, tienne, tenions, teniez, tiennent"], ["devoir", "doive, doives, doive, devions, deviez, doivent"], ["recevoir", "reçoive, reçoives, reçoive, recevions, receviez, reçoivent"], ["voir", "voie, voies, voie, voyions, voyiez, voient"], ["croire", "croie, croies, croie, croyions, croyiez, croient"], ["appeler", "appelle, appelles, appelle, appelions, appeliez, appellent"], ["acheter", "achète, achètes, achète, achetions, achetiez, achètent"], ["payer", "paie, paies, paie, payions, payiez, paient"]]},
      {"type": "heading", "text": "The irregular ones (learn these by heart)"},
      {"type": "paragraph", "text": "These don’t follow the ils rule. Être and avoir even change their endings."},
      {"type": "table", "head": ["Verb", "je, tu, il, nous, vous, ils"], "rows": [["être", "sois, sois, soit, soyons, soyez, soient"], ["avoir", "aie, aies, ait, ayons, ayez, aient"], ["aller", "aille, ailles, aille, allions, alliez, aillent"], ["faire", "fasse, fasses, fasse, fassions, fassiez, fassent"], ["pouvoir", "puisse, puisses, puisse, puissions, puissiez, puissent"], ["savoir", "sache, saches, sache, sachions, sachiez, sachent"], ["vouloir", "veuille, veuilles, veuille, voulions, vouliez, veuillent"], ["valoir", "vaille, vailles, vaille, valions, valiez, vaillent"], ["falloir", "qu’il faille"], ["pleuvoir", "qu’il pleuve"]]},
      {"type": "paragraph", "text": "Faire, pouvoir and savoir keep one stem all the way through (fassions, puissions, sachions). Aller, vouloir and valoir go back to their normal stem for nous and vous (allions, voulions, valions)."},
      {"type": "heading", "text": "The past subjunctive"},
      {"type": "paragraph", "text": "Avoir or être in the subjunctive + past participle, for something already done: que j’aie fini, que tu aies vu, qu’elle soit partie, que nous soyons arrivés. With être, the participle agrees."},
      {"type": "heading", "text": "Examples"},
      {"type": "note", "text": "Il faut que tu finisses avant midi. (finir)"},
      {"type": "note", "text": "Je veux que vous veniez dîner samedi. (venir)"},
      {"type": "note", "text": "Bien qu’il fasse froid, on sort quand même. (faire)"},
      {"type": "note", "text": "Je suis contente que tu sois là. (être)"},
      {"type": "note", "text": "Il est possible qu’ils aient raison. (avoir)"},
      {"type": "note", "text": "Je doute qu’il puisse venir ce soir. (pouvoir)"},
      {"type": "note", "text": "Pourvu qu’elle sache la réponse ! (savoir)"},
      {"type": "note", "text": "Je ne crois pas qu’il veuille partir. (vouloir)"},
      {"type": "note", "text": "Il faut qu’on aille à la banque. (aller)"},
      {"type": "note", "text": "Attends ici jusqu’à ce que je revienne. (revenir)"},
      {"type": "note", "text": "Il faut que nous prenions le train de huit heures. (prendre)"},
      {"type": "note", "text": "Je suis triste que vous soyez partis si tôt. (past subjunctive, partir)"},
      {"type": "heading", "text": "Little traps"},
      {"type": "note", "text": "For regular verbs, ils + present and qu’ils + subjunctive are the same word: ils parlent, qu’ils parlent."},
      {"type": "note", "text": "-ier and -yer verbs get a double letter in nous/vous: que nous étudiions, que vous envoyiez, que nous voyions."},
      {"type": "note", "text": "Avoir has no -e in il: qu’il ait (not « aie »). Être: qu’il soit."}
    ]
  },
  {
    "id": "french-hypothesis",
    "kicker": "Grammar · French",
    "title": "L’expression de l’hypothèse",
    "blocks": [
      {
        "type": "note",
        "text": "1. SI + présent de l’indicatif + présent = S’il fait beau, je vais à la mer"
      },
      {
        "type": "note",
        "text": "2. SI + présent de l’indicatif + futur = S’il fait beau aujourd’hui, j’irai à la mer"
      },
      {
        "type": "note",
        "text": "3. SI + présent de l’indicatif + impératif = S’il fait beau, viens à la mer avec nous !"
      },
      {
        "type": "note",
        "text": "1. Si + passé composé + passé composé = S’il est allé à la mer, il a sûrement fait un tour en bateau"
      },
      {
        "type": "note",
        "text": "2. Si + passé composé + présent / futur = Si tu as compris cet exercice, je t’explique /je vais t’expliquer la suite / je t’expliquerai la suite"
      },
      {
        "type": "note",
        "text": "1. Si + imparfait + conditionnel présent = Si j’allais à Paris cet été, je visiterais le nouveau musée du quai Branly (realistic)/Si j’avais de l’argent, je m’achèterais une Ferrari (unrealistic)"
      },
      {
        "type": "note",
        "text": "2. Si + plus-que-parfait + conditionnel passé = S’il avait fait beau, je serais allé à la mer"
      },
      {
        "type": "note",
        "text": "3. Si + plus-que-parfait + conditionnel présent = Si tu avais moins mangé hier soir, ce matin tu ne serais pas malade !"
      },
      {
        "type": "note",
        "text": "N.B.: Si = s’il/ils MAIS si elle/si Emile"
      },
      {
        "type": "note",
        "text": "Locutions: même si (even if), Sauf si (unless), excepté si (except if), comme si (as if)"
      }
    ]
  },
  {
    "id": "french-conditionnel-present",
    "kicker": "Grammar · French",
    "title": "Conditionnel présent",
    "blocks": [
      {
        "type": "note",
        "text": "FUTURE STEM + IMPERFECT ENDINGS"
      },
      {
        "type": "note",
        "text": "Future stem: For -er and -ir verbs, this is usually the infinitive. For -re verbs, drop the final -e."
      },
      {
        "type": "note",
        "text": "Ex: je parlerais, tu parlerais, il parlerait, nous parlerions, vous parleriez, ils parleraient"
      },
      {
        "type": "table",
        "head": [
          "Infinitive",
          "Stem",
          "Example"
        ],
        "rows": [
          [
            "être",
            "ser-",
            "je serais"
          ],
          [
            "avoir",
            "aur-",
            "j'aurais"
          ],
          [
            "aller",
            "ir-",
            "j'irais"
          ],
          [
            "faire",
            "fer-",
            "je ferais"
          ],
          [
            "pouvoir",
            "pourr-",
            "je pourrais"
          ],
          [
            "vouloir",
            "voudr-",
            "je voudrais"
          ],
          [
            "devoir",
            "devr-",
            "je devrais"
          ],
          [
            "venir",
            "viendr-",
            "je viendrais"
          ],
          [
            "voir",
            "verr-",
            "je verrais"
          ],
          [
            "savoir",
            "saur-",
            "je saurais"
          ]
        ]
      }
    ]
  },
  {
    "id": "french-conditionnel-passe",
    "kicker": "Grammar · French",
    "title": "Conditionnel passé",
    "blocks": [
      {
        "type": "note",
        "text": "Conditional of avoir or être + past participle"
      },
      {
        "type": "note",
        "text": "J'aurais parlé. → I would have spoken."
      },
      {
        "type": "note",
        "text": "J'aurais dû parler. → I should have spoken. (dû < devoir)"
      },
      {
        "type": "note",
        "text": "Je serais allé (man) / je serais allée (woman) → I would have gone."
      }
    ]
  },
  {
    "id": "french-pronouns",
    "kicker": "Grammar · French",
    "title": "Pronouns (personal/possessive)",
    "blocks": [
      {
        "type": "table",
        "head": [
          "Person",
          "Subject",
          "Direct object",
          "Indirect object",
          "Prepositional / stressed",
          "Reflexive",
          "Possessive"
        ],
        "rows": [
          [
            "I",
            "je",
            "me",
            "me",
            "moi",
            "moi-même",
            "mon / ma / mes"
          ],
          [
            "You (sing.)",
            "tu",
            "te",
            "te",
            "toi",
            "toi-même",
            "ton / ta / tes"
          ],
          [
            "He",
            "il",
            "le",
            "lui",
            "lui",
            "lui-même",
            "son / sa / ses"
          ],
          [
            "She",
            "elle",
            "la",
            "lui",
            "elle",
            "elle-même",
            "son / sa / ses"
          ],
          [
            "We",
            "nous",
            "nous",
            "nous",
            "nous",
            "nous-mêmes",
            "notre / nos"
          ],
          [
            "You (pl./formal)",
            "vous",
            "vous",
            "vous",
            "vous",
            "vous-même(s)",
            "votre / vos"
          ],
          [
            "They (m.)",
            "ils",
            "les",
            "leur",
            "eux",
            "eux-mêmes",
            "leur / leurs"
          ],
          [
            "They (f.)",
            "elles",
            "les",
            "leur",
            "elles",
            "elles-mêmes",
            "leur / leurs"
          ],
          [
            "General / indefinite",
            "—",
            "—",
            "—",
            "soi",
            "soi-même",
            "—"
          ]
        ]
      }
    ]
  },
  {
    "id": "french-relative-pronouns",
    "kicker": "Grammar · French",
    "title": "Relative pronouns",
    "blocks": [
      {
        "type": "table",
        "head": [
          "Pronome",
          "Quando si usa",
          "In italiano",
          "Esempio"
        ],
        "rows": [
          [
            "qui",
            "Soggetto",
            "che",
            "La fille qui parle."
          ],
          [
            "que / qu’",
            "Complemento oggetto",
            "che",
            "Le livre que je lis."
          ],
          [
            "dont",
            "Sostituisce un complemento introdotto da de",
            "di cui",
            "Le film dont je parle. → Il film di cui parlo."
          ],
          [
            "où",
            "Indica luogo o tempo",
            "dove / in cui",
            "Le jour où je suis arrivée. → Il giorno in cui sono arrivata."
          ],
          [
            "ce qui",
            "“Ciò che” è soggetto",
            "ciò che",
            "Ce qui arrive. → Ciò che succede."
          ],
          [
            "ce que / ce qu’",
            "“Ciò che” è complemento oggetto",
            "ciò che",
            "Ce que tu veux. → Ciò che vuoi."
          ],
          [
            "ce dont",
            "“Ciò” completa un’espressione con de",
            "ciò di cui",
            "Ce dont j’ai besoin. → Ciò di cui ho bisogno."
          ],
          [
            "preposizione + qui",
            "Si riferisce a persone",
            "con/a/per cui",
            "L’amie avec qui je voyage. → L’amica con cui viaggio."
          ],
          [
            "à qui",
            "Verbi costruiti con à, riferito a persone (per le cose: auquel / à laquelle…)",
            "a cui / al quale",
            "L’ami à qui j’ai écrit. → L’amico a cui ho scritto."
          ],
          [
            "preposizione + lequel",
            "Si riferisce soprattutto a cose; concorda con il nome",
            "con/a… il quale",
            "Le stylo avec lequel j’écris. → La penna con cui scrivo."
          ],
          [
            "preposizione + quoi",
            "Riferimento neutro o indefinito",
            "a/con… cui",
            "Voilà ce à quoi je pense. → Ecco ciò a cui penso."
          ]
        ]
      },
      {
        "type": "heading",
        "text": "Forms of lequel"
      },
      {
        "type": "table",
        "head": [
          "",
          "Masculine singular",
          "Feminine singular",
          "Masculine plural",
          "Feminine plural"
        ],
        "rows": [
          [
            "Basic form",
            "lequel",
            "laquelle",
            "lesquels",
            "lesquelles"
          ],
          [
            "à +",
            "auquel",
            "à laquelle",
            "auxquels",
            "auxquelles"
          ],
          [
            "de +",
            "duquel",
            "de laquelle",
            "desquels",
            "desquelles"
          ]
        ]
      },
      {
        "type": "heading",
        "text": "Quick reminders"
      },
      {
        "type": "note",
        "text": "Qui refers to people or things: La voiture qui arrive."
      },
      {
        "type": "note",
        "text": "Que → qu’ before a vowel or silent h. Qui stays unchanged."
      },
      {
        "type": "note",
        "text": "Ce qui / ce que / ce dont can also refer to a whole idea."
      },
      {
        "type": "note",
        "text": "Use dont with parler de, avoir besoin de, se souvenir de."
      },
      {
        "type": "note",
        "text": "After à côté de, use duquel / de laquelle…: la maison à côté de laquelle j’habite."
      },
      {
        "type": "heading",
        "text": "Which compound form?"
      },
      {
        "type": "note",
        "text": "Preposition + lequel for things: le dossier sur lequel je travaille. People: qui, but lequel after parmi / entre: parmi lesquels."
      },
      {
        "type": "note",
        "text": "Verb + à: auquel for things, à qui for people: la décision à laquelle personne ne s’attendait."
      },
      {
        "type": "note",
        "text": "Phrase ending in de (au sein de, au bout de…): duquel: un pont au bout duquel se dresse une tour."
      },
      {
        "type": "note",
        "text": "Dont = de + noun after a verb, noun or adjective (le film dont je parle). Never after a preposition: au sein duquel, not au sein dont."
      }
    ]
  },
  {
    "id": "french-passe-compose-imparfait",
    "kicker": "Study notes · French",
    "title": "Passé composé or imparfait",
    "blocks": [
      {
        "type": "heading",
        "text": "The rule of thumb"
      },
      {
        "type": "note",
        "text": "Passé composé: a finished event, a step in the story. Hier, j’ai vu Marie."
      },
      {
        "type": "note",
        "text": "Imparfait: the background. Descriptions, states, feelings, habits, something in progress. Il pleuvait et j’étais fatiguée."
      },
      {
        "type": "note",
        "text": "Together, the imparfait sets the scene and the passé composé interrupts it. Je dormais quand le téléphone a sonné."
      },
      {
        "type": "note",
        "text": "Habit or one-off: Le dimanche, nous allions chez ma grand-mère. / Dimanche dernier, nous sommes allés chez elle."
      },
      {
        "type": "heading",
        "text": "Signal words"
      },
      {
        "type": "table",
        "head": [
          "Imparfait",
          "Passé composé"
        ],
        "rows": [
          [
            "d’habitude, souvent, tous les jours",
            "hier, un jour, ce matin-là"
          ],
          [
            "autrefois, à l’époque, quand j’étais enfant",
            "soudain, tout à coup, à ce moment-là"
          ],
          [
            "pendant que, en général",
            "deux fois, trois ans (a closed period)"
          ]
        ]
      },
      {
        "type": "heading",
        "text": "The plus-que-parfait"
      },
      {
        "type": "note",
        "text": "Imparfait of avoir or être + past participle: one step further back in the past."
      },
      {
        "type": "note",
        "text": "Quand je suis arrivée, il était déjà parti."
      },
      {
        "type": "note",
        "text": "It is the same tense as in your hypothèse notes: Si j’avais su, je serais venue."
      }
    ]
  },
  {
    "id": "french-avoir-etre-agreement",
    "kicker": "Study notes · French",
    "title": "Avoir or être, and agreement",
    "blocks": [
      {
        "type": "heading",
        "text": "Être"
      },
      {
        "type": "note",
        "text": "The verbs of coming and going: aller / venir, arriver / partir, entrer / sortir, monter / descendre, naître / mourir, rester, tomber, retourner, passer, and their compounds (revenir, devenir, rentrer)."
      },
      {
        "type": "note",
        "text": "Every reflexive verb: Je me suis levée. Ils se sont mariés en Roumanie."
      },
      {
        "type": "note",
        "text": "Everything else takes avoir."
      },
      {
        "type": "heading",
        "text": "Agreement"
      },
      {
        "type": "note",
        "text": "With être, the participle agrees with the subject: Elle est partie. Nous sommes allées à Mostar."
      },
      {
        "type": "note",
        "text": "With avoir, it does not agree, unless the direct object comes before the verb: Je les ai convaincus. La lettre que j’ai écrite."
      },
      {
        "type": "note",
        "text": "Reflexive verbs agree when the reflexive pronoun is the direct object: Elle s’est lavée. But: Elle s’est lavé les mains (the object is les mains), Ils se sont parlé (parler à: indirect, no agreement)."
      },
      {
        "type": "heading",
        "text": "Verbs that take both"
      },
      {
        "type": "note",
        "text": "Monter, descendre, sortir, passer, rentrer and retourner take avoir when they have a direct object."
      },
      {
        "type": "note",
        "text": "Je suis sortie. / J’ai sorti la poubelle."
      },
      {
        "type": "note",
        "text": "Elle est montée. / Elle a monté les valises."
      }
    ]
  },
  {
    "id": "french-y-en",
    "kicker": "Study notes · French",
    "title": "Y and en",
    "blocks": [
      {
        "type": "heading",
        "text": "Y"
      },
      {
        "type": "note",
        "text": "Y replaces à + a thing or a place: Tu penses à ton voyage ? Oui, j’y pense. Je vais à Paris. J’y vais."
      },
      {
        "type": "note",
        "text": "For people, use lui / leur (Je lui parle), or à lui / à elle after penser: Je pense à elle."
      },
      {
        "type": "note",
        "text": "Set phrases: il y a, on y va, ça y est, je n’y suis jamais allée."
      },
      {
        "type": "heading",
        "text": "En"
      },
      {
        "type": "note",
        "text": "En replaces de + noun: J’ai besoin de ce livre. J’en ai besoin. Tu parles de ton voyage ? J’en parle."
      },
      {
        "type": "note",
        "text": "With quantities, en takes the noun and the number stays: Tu as des frères ? J’en ai deux. Je veux du café. J’en veux un peu."
      },
      {
        "type": "note",
        "text": "For people after de, use a stressed pronoun: Je parle de Marie. Je parle d’elle. (The same de that gives dont in your relative pronoun notes.)"
      },
      {
        "type": "note",
        "text": "Set phrases: je m’en vais, j’en ai marre, ne t’en fais pas, s’en sortir."
      }
    ]
  },
  {
    "id": "french-double-pronouns",
    "kicker": "Study notes · French",
    "title": "Two pronouns together",
    "blocks": [
      {
        "type": "heading",
        "text": "Before the verb"
      },
      {
        "type": "note",
        "text": "me / te / se / nous / vous, then le / la / les, then lui / leur, then y, then en."
      },
      {
        "type": "note",
        "text": "Il me le donne. Je le lui ai dit. Il y en a. Je vous en prie."
      },
      {
        "type": "note",
        "text": "In compound tenses, the pronouns go before avoir or être: Je le lui ai donné."
      },
      {
        "type": "heading",
        "text": "Affirmative imperative"
      },
      {
        "type": "note",
        "text": "The verb comes first, then the direct object, then the indirect one, joined by hyphens. Me and te become moi and toi."
      },
      {
        "type": "note",
        "text": "Donne-le-moi. Dis-le-lui. Va-t’en."
      },
      {
        "type": "note",
        "text": "Before en, moi becomes m’: Donne-m’en."
      },
      {
        "type": "heading",
        "text": "Negative imperative"
      },
      {
        "type": "note",
        "text": "Back to the normal order: Ne me le donne pas. Ne le lui dis pas."
      }
    ]
  },
  {
    "id": "french-futur-simple",
    "kicker": "Study notes · French",
    "title": "Futur simple and futur antérieur",
    "blocks": [
      {
        "type": "heading",
        "text": "Futur simple"
      },
      {
        "type": "note",
        "text": "Infinitive (‑re verbs drop the final -e) + -ai, -as, -a, -ons, -ez, -ont: je parlerai, tu finiras, il prendra."
      },
      {
        "type": "note",
        "text": "The irregular stems are the same as in your conditionnel présent table (ser-, aur-, ir-, fer-, pourr-, voudr-, devr-, viendr-, verr-, saur-), plus il faudra, il pleuvra, j’enverrai, je courrai, je recevrai, je tiendrai."
      },
      {
        "type": "note",
        "text": "Futur proche or futur simple: the futur proche is near and already decided (Je vais manger), the futur simple is further off, a promise, a prediction or more formal (Un jour, j’habiterai à Paris)."
      },
      {
        "type": "note",
        "text": "After quand, lorsque, dès que and aussitôt que, French uses the future where English uses the present: Quand tu viendras, on ira au musée."
      },
      {
        "type": "heading",
        "text": "Futur antérieur"
      },
      {
        "type": "note",
        "text": "Futur simple of avoir or être + past participle: done before another moment in the future."
      },
      {
        "type": "note",
        "text": "Quand j’aurai fini, je t’appellerai."
      },
      {
        "type": "note",
        "text": "Dans deux ans, j’aurai terminé mon doctorat."
      }
    ]
  },
  {
    "id": "french-discours-indirect",
    "kicker": "Study notes · French",
    "title": "Le discours indirect",
    "blocks": [
      {
        "type": "heading",
        "text": "The reporting verbs"
      },
      {
        "type": "note",
        "text": "dire que, expliquer que, répondre que, demander si, demander de + infinitif."
      },
      {
        "type": "heading",
        "text": "Questions and orders"
      },
      {
        "type": "note",
        "text": "Est-ce que tu viens ? Il demande si je viens."
      },
      {
        "type": "note",
        "text": "Qu’est-ce que tu fais ? Il demande ce que je fais."
      },
      {
        "type": "note",
        "text": "Où vas-tu ? Il demande où je vais."
      },
      {
        "type": "note",
        "text": "« Viens ! » Il m’a dit de venir."
      },
      {
        "type": "heading",
        "text": "When the reporting verb is in the past"
      },
      {
        "type": "table",
        "head": [
          "Direct speech",
          "Reported speech"
        ],
        "rows": [
          [
            "présent",
            "imparfait"
          ],
          [
            "passé composé",
            "plus-que-parfait"
          ],
          [
            "futur simple",
            "conditionnel présent"
          ],
          [
            "futur proche (je vais partir)",
            "aller à l’imparfait (il allait partir)"
          ],
          [
            "imparfait, plus-que-parfait, conditionnel",
            "no change"
          ]
        ]
      },
      {
        "type": "note",
        "text": "« Je suis fatiguée. » Elle a dit qu’elle était fatiguée."
      },
      {
        "type": "note",
        "text": "« Je viendrai. » Il a dit qu’il viendrait."
      },
      {
        "type": "note",
        "text": "« J’ai perdu mes clés. » Elle a dit qu’elle avait perdu ses clés."
      },
      {
        "type": "heading",
        "text": "Time words move too"
      },
      {
        "type": "note",
        "text": "aujourd’hui → ce jour-là, demain → le lendemain, hier → la veille, la semaine prochaine → la semaine suivante, ici → là."
      }
    ]
  },
  {
    "id": "french-connecteurs",
    "kicker": "Study notes · French",
    "title": "Les connecteurs",
    "blocks": [
      {
        "type": "table",
        "head": [
          "To",
          "Use"
        ],
        "rows": [
          [
            "add",
            "de plus, en outre, d’ailleurs, en plus (spoken)"
          ],
          [
            "contrast",
            "mais, cependant, pourtant, toutefois, par contre, alors que (+ indicatif), bien que (+ subjonctif)"
          ],
          [
            "give a cause",
            "parce que, car, puisque, comme (at the start of the sentence), grâce à (good), à cause de (bad)"
          ],
          [
            "give a result",
            "donc, alors, c’est pourquoi, si bien que, du coup (spoken)"
          ],
          [
            "give a purpose",
            "pour (+ infinitif), pour que and afin que (+ subjonctif)"
          ],
          [
            "conclude",
            "bref, en somme, finalement, en fin de compte"
          ]
        ]
      },
      {
        "type": "heading",
        "text": "Spoken fillers"
      },
      {
        "type": "note",
        "text": "bon, ben, en fait, du coup, quoi (at the end of a sentence), genre (very informal)."
      }
    ]
  },
  {
    "id": "french-slang",
    "kicker": "Study notes · French",
    "title": "Slang and spoken French",
    "dropped": { "verlan-one-table": "More verlan: the Oh là là list" },
    "blocks": [
      {
        "type": "note",
        "text": "Three layers: le français familier (relaxed, with friends), l’argot (slang) and le verlan (words said backwards). All fine with friends, none with your boss."
      },
      {
        "type": "heading",
        "text": "Everyday slang"
      },
      {
        "type": "table",
        "head": [
          "Slang",
          "Standard",
          "English"
        ],
        "rows": [
          [
            "un mec, un gars",
            "un homme, un garçon",
            "a guy"
          ],
          [
            "une meuf",
            "une femme",
            "a woman; my girlfriend (ma meuf)"
          ],
          [
            "un pote",
            "un ami",
            "a mate"
          ],
          [
            "le boulot, bosser",
            "le travail, travailler",
            "work, to work"
          ],
          [
            "le fric, la thune, le pognon, les sous",
            "l’argent",
            "money"
          ],
          [
            "la bouffe, bouffer",
            "la nourriture, manger",
            "food, to eat"
          ],
          [
            "des fringues",
            "des vêtements",
            "clothes"
          ],
          [
            "un truc, un machin",
            "une chose",
            "a thing, a whatsit"
          ],
          [
            "une bagnole, une caisse",
            "une voiture",
            "a car"
          ],
          [
            "un flic, un keuf",
            "un policier",
            "a cop"
          ],
          [
            "le bahut",
            "le lycée",
            "school"
          ],
          [
            "crevé(e)",
            "très fatigué(e)",
            "knackered"
          ],
          [
            "bourré(e)",
            "ivre",
            "drunk"
          ],
          [
            "marrant, se marrer",
            "drôle, rire",
            "funny, to laugh"
          ],
          [
            "chiant",
            "ennuyeux, pénible",
            "boring, annoying"
          ],
          [
            "dingue",
            "fou, incroyable",
            "crazy, amazing (C’est dingue ! Il est dingue de toi.)"
          ],
          [
            "nul",
            "très mauvais",
            "rubbish"
          ],
          [
            "kiffer",
            "aimer bien",
            "to love, to be into"
          ],
          [
            "piger",
            "comprendre",
            "to get it"
          ],
          [
            "galérer, une galère",
            "avoir du mal, un problème",
            "to struggle; a nightmare"
          ],
          [
            "se casser, se tirer",
            "partir",
            "to clear off"
          ],
          [
            "vachement, grave, trop",
            "très",
            "really (C’est trop bien ! Il est grave sympa.)"
          ]
        ]
      },
      {
        "type": "heading",
        "text": "Feelings and states"
      },
      {
        "type": "note",
        "text": "avoir la flemme: can’t be bothered. J’ai la flemme de sortir."
      },
      {
        "type": "note",
        "text": "avoir la dalle: to be starving."
      },
      {
        "type": "note",
        "text": "avoir le cafard: to feel down."
      },
      {
        "type": "note",
        "text": "avoir le seum: to be gutted, sore (young people’s slang)."
      },
      {
        "type": "note",
        "text": "avoir la gueule de bois: to have a hangover."
      },
      {
        "type": "note",
        "text": "être à l’ouest: to be out of it, miles away."
      },
      {
        "type": "note",
        "text": "ça craint: that sucks. C’est le pied ! It’s brilliant!"
      },
      {
        "type": "heading",
        "text": "Le verlan"
      },
      {
        "type": "note",
        "text": "Verlan turns a word inside out by its syllables (l’envers → verlan). Some words are now everyday French."
      },
      {
        "type": "table",
        "head": [
          "Verlan",
          "From",
          "English"
        ],
        "rows": [
          [
            "une meuf",
            "femme",
            "a woman"
          ],
          [
            "ouf",
            "fou",
            "crazy (C’est ouf !)"
          ],
          [
            "relou",
            "lourd",
            "annoying, heavy-going"
          ],
          [
            "chelou",
            "louche",
            "dodgy, weird"
          ],
          [
            "une teuf",
            "fête",
            "a party"
          ],
          [
            "un keuf",
            "flic",
            "a cop"
          ],
          [
            "vénère",
            "énervé",
            "annoyed, wound up"
          ],
          [
            "zarbi",
            "bizarre",
            "weird"
          ],
          [
            "cimer",
            "merci",
            "thanks"
          ],
          [
            "verlan",
            "l’envers",
            "back to front, inside out"
          ],
          [
            "pécho",
            "choper",
            "to pull, to get off with someone; to nab"
          ],
          [
            "teubé",
            "bête",
            "stupid, dim"
          ],
          [
            "la reum",
            "mère",
            "mum, mother"
          ],
          [
            "Laisse béton !",
            "Laisse tomber !",
            "Forget it! Drop it!"
          ]
        ],
        "addedRows": { "verlan-one-table": 5 }
      },
      {
        "type": "heading",
        "text": "How people really speak"
      },
      {
        "type": "note",
        "text": "The ne disappears: Je sais pas. C’est pas grave. Il y a → y a: Y a personne."
      },
      {
        "type": "note",
        "text": "on instead of nous: On y va ? On s’est bien marrés."
      },
      {
        "type": "note",
        "text": "Short forms: t’es (tu es), t’as (tu as), chais pas (je sais pas), ’fin (enfin)."
      },
      {
        "type": "note",
        "text": "Questions by tone alone: Tu viens ? rather than Est-ce que tu viens ?"
      },
      {
        "type": "note",
        "text": "Little words: bah, ben, bon, hein, quoi (C’était nul, quoi.), genre, du coup, en mode (En mode vacances.)."
      },
      {
        "type": "note",
        "text": "Cut-down words: un appart, un resto, la fac, le ciné, l’apéro, sympa, d’acc, à plus, à toute (à tout à l’heure)."
      },
      {
        "added": "stressed-pronouns",
        "type": "heading",
        "text": "Stressing a pronoun: moi je, toi tu"
      },
      {
        "added": "stressed-pronouns",
        "type": "note",
        "text": "Si toi tu sais pas, alors moi non plus. = If YOU don’t know, then neither do I."
      },
      {
        "added": "stressed-pronouns",
        "type": "note",
        "text": "Si toi tu viens pas, moi je serai pas là. = If YOU’RE not coming, I won’t be there either."
      },
      {
        "added": "stressed-pronouns",
        "type": "note",
        "text": "French can’t put weight on a little word like je or tu, so in speech it adds the stressed pronoun (le pronom tonique) in front: toi tu = YOU (as opposed to someone else). It marks a contrast between two people, or simply insists."
      },
      {
        "added": "stressed-pronouns",
        "type": "table",
        "head": [
          "Stressed + subject",
          "Example",
          "English"
        ],
        "rows": [
          ["moi je", "Moi, je reste ici.", "I’m staying here (whatever you do)."],
          ["toi tu", "Toi, tu exagères !", "You’re going too far!"],
          ["lui il", "Lui, il comprend rien.", "He doesn’t understand a thing."],
          ["elle elle", "Elle, elle est toujours en retard.", "She’s always late."],
          ["nous on", "Nous, on part demain.", "We’re leaving tomorrow."],
          ["vous vous", "Vous, vous êtes français ?", "Are YOU French?"],
          ["eux ils, elles elles", "Eux, ils s’en fichent.", "They don’t care."]
        ]
      },
      {
        "added": "stressed-pronouns",
        "type": "note",
        "text": "Nous on is the everyday spoken form; nous nous sounds bookish. The stressed pronoun can also go at the end: Je sais pas, moi. Tu exagères, toi !"
      },
      {
        "added": "stressed-pronouns",
        "type": "note",
        "text": "With no verb after it, the stressed pronoun stands alone: Moi non plus (me neither), Moi aussi (me too), Et toi ? (what about you?), Pas moi (not me), C’est lui ! (it’s him!)."
      },
      {
        "added": "stressed-pronouns",
        "type": "note",
        "text": "Two people at once: Toi et moi, on y va. Lui et sa sœur, ils se parlent plus."
      },
      {
        "added": "stressed-pronouns",
        "type": "note",
        "text": "Mind the trap: never moi aussi after a negative. Je l’aime pas. Moi non plus. (Moi aussi would mean you DO like it.)"
      },
      {
        "added": "stressed-pronouns",
        "type": "note",
        "text": "In writing it is fine too, just a little less common: Moi, je pense que… opens a personal opinion."
      },
      {
        "type": "heading",
        "text": "Set phrases"
      },
      {
        "type": "note",
        "text": "Ça roule ? (how’s it going?) Ça marche ! (OK, deal!)"
      },
      {
        "type": "note",
        "text": "T’inquiète. Don’t worry, no worries."
      },
      {
        "type": "note",
        "text": "Laisse tomber. Forget it. (in verlan: Laisse béton.)"
      },
      {
        "type": "note",
        "text": "Je m’en fiche. I don’t care. (Je m’en fous is ruder.)"
      },
      {
        "type": "note",
        "text": "C’est n’importe quoi. That’s nonsense."
      },
      {
        "type": "note",
        "text": "Poser un lapin à quelqu’un: to stand someone up."
      },
      {
        "type": "note",
        "text": "Coûter les yeux de la tête: to cost an arm and a leg."
      },
      {
        "type": "note",
        "text": "Faire la grasse mat’: to have a lie-in."
      },
      {
        "type": "heading",
        "text": "Texting"
      },
      {
        "type": "note",
        "text": "mdr (mort de rire: lol), tkt (t’inquiète), jsp (je sais pas), cc or slt (coucou, salut), stp (s’il te plaît), bcp (beaucoup), pk (pourquoi), A+ (à plus)."
      }
    ]
  },
  {
    "id": "french-demonstratives",
    "kicker": "Study notes · French",
    "title": "This, that and the whole",
    "blocks": [
      {
        "type": "note",
        "text": "Demonstratives point at something: this, that, these, those, this one, that one. French has three families: adjectives before a noun (ce, cette, ces), pronouns that replace the noun (celui, celle, ceux, celles), and neutral pronouns for a thing or an idea (ça, cela, ceci)."
      },
      {
        "type": "heading",
        "text": "Before a noun: ce, cet, cette, ces"
      },
      {
        "type": "table",
        "head": [
          "",
          "Masculine",
          "Feminine"
        ],
        "rows": [
          [
            "Singular",
            "ce livre; cet ami, cet hôtel (before a vowel or silent h)",
            "cette maison, cette amie"
          ],
          [
            "Plural",
            "ces livres, ces amis",
            "ces maisons, ces amies"
          ]
        ]
      },
      {
        "type": "note",
        "text": "One word does both jobs: ce livre = this book or that book. Context usually decides."
      },
      {
        "type": "note",
        "text": "To insist, put -ci (here, this) or -là (there, that) on the NOUN: ce livre-ci = this book, ce livre-là = that book, cette robe-ci, ces gens-là."
      },
      {
        "type": "note",
        "text": "Never cette-ci or ce-là: ce, cet, cette and ces always need a noun after them."
      },
      {
        "type": "note",
        "text": "Time: ce matin (this morning), ce soir (tonight), cette semaine (this week), cette année (this year); ce jour-là (that day), à ce moment-là (at that moment), cette année-là (that year)."
      },
      {
        "type": "heading",
        "text": "Without a noun: celui, celle, ceux, celles"
      },
      {
        "type": "table",
        "head": [
          "",
          "Masculine",
          "Feminine"
        ],
        "rows": [
          [
            "Singular",
            "celui",
            "celle"
          ],
          [
            "Plural",
            "ceux",
            "celles"
          ]
        ]
      },
      {
        "type": "note",
        "text": "They replace a noun already mentioned, agreeing with it: Quel gâteau ? Celui-ci. (Which cake? This one.) Quelle robe ? Celle-là. (Which dress? That one.)"
      },
      {
        "type": "note",
        "text": "They can never stand alone. They always need one of three things after them:"
      },
      {
        "type": "note",
        "text": "1. -ci or -là: celui-ci (this one), celle-là (that one), ceux-ci (these), celles-là (those). In speech -là is far more common, even for “this one”: Je prends celle-là."
      },
      {
        "type": "note",
        "text": "2. de + noun, for whose: Ce n’est pas mon sac, c’est celui de Marie. (It’s not my bag, it’s Marie’s.) Mes enfants et ceux de ma sœur. (My children and my sister’s.)"
      },
      {
        "type": "note",
        "text": "3. a relative pronoun (qui, que, dont, où): Celui qui parle est mon frère. (The one who is talking is my brother.) Ceux que j’ai vus. (The ones I saw.) Celle dont je t’ai parlé. (The one I told you about.)"
      },
      {
        "type": "note",
        "text": "Ceux qui… = those who, people who: Ceux qui veulent venir peuvent venir."
      },
      {
        "type": "note",
        "text": "Celui-ci… celui-là… = the latter… the former (written French): Pierre et Paul sont arrivés; celui-ci était fatigué (= Paul)."
      },
      {
        "type": "heading",
        "text": "For a thing or an idea: ça, cela, ceci"
      },
      {
        "type": "note",
        "text": "ça is the spoken form of cela: Ça me plaît. (I like that.) C’est ça ! (That’s it!) Ça va ? Qu’est-ce que c’est, ça ?"
      },
      {
        "type": "note",
        "text": "cela is the written, slightly formal version: Cela ne me regarde pas. (That’s none of my business.)"
      },
      {
        "type": "note",
        "text": "ceci = this, mostly in writing, to announce what comes next: Retenez bien ceci : … (Remember this: …)"
      },
      {
        "type": "note",
        "text": "ce + être: C’est vrai. Ce sont mes amis. And ce qui / ce que = what: Ce qui m’énerve, c’est… (What annoys me is…) Je comprends ce que tu dis. (I understand what you’re saying.)"
      },
      {
        "type": "heading",
        "text": "The whole, all, every"
      },
      {
        "type": "table",
        "head": [
          "",
          "Masculine",
          "Feminine"
        ],
        "rows": [
          [
            "Singular",
            "tout le monde, tout le temps",
            "toute la journée, toute la nuit"
          ],
          [
            "Plural",
            "tous les jours, tous les deux",
            "toutes les semaines, toutes les deux"
          ]
        ]
      },
      {
        "type": "note",
        "text": "tout le / toute la + noun = the whole: toute la ville (the whole town), tout le film (the whole film)."
      },
      {
        "type": "note",
        "text": "tous les / toutes les + noun = every, all the: tous les matins (every morning), toutes les filles (all the girls)."
      },
      {
        "type": "note",
        "text": "entier / entière after the noun = whole, entire, a little stronger: la ville entière, le monde entier, une journée entière."
      },
      {
        "type": "note",
        "text": "tout ça = all that, the whole thing: Tout ça pour rien ! (All that for nothing!) Tout ce qui… / tout ce que… = everything that: Tout ce que je veux, c’est dormir."
      },
      {
        "type": "note",
        "text": "Pronunciation: tous on its own as a pronoun sounds the s (Ils sont tous là = tooss); before a noun it doesn’t (tous les jours = too)."
      },
      {
        "type": "heading",
        "text": "Quick check"
      },
      {
        "type": "table",
        "head": [
          "English",
          "French"
        ],
        "rows": [
          [
            "this/that book",
            "ce livre (ce livre-ci / ce livre-là)"
          ],
          [
            "this friend",
            "cet ami"
          ],
          [
            "this one (fem.)",
            "celle-ci (spoken: celle-là)"
          ],
          [
            "the ones who",
            "ceux qui / celles qui"
          ],
          [
            "Marie’s (one)",
            "celui de Marie / celle de Marie"
          ],
          [
            "that (idea)",
            "ça / cela"
          ],
          [
            "what (= the thing that)",
            "ce qui / ce que"
          ],
          [
            "the whole day",
            "toute la journée"
          ],
          [
            "every day",
            "tous les jours"
          ]
        ]
      }
    ]
  },
  {
    "id": "french-past-lessons",
    "kicker": "Class notes · French",
    "title": "Past lessons",
    "blocks": [
      {
        "added": "class-23-december",
        "type": "heading",
        "text": "23 December"
      },
      {
        "added": "class-23-december",
        "type": "note",
        "text": "Il est aveugle = He is blind"
      },
      {
        "added": "class-23-december",
        "type": "note",
        "text": "Il est un peu sourd = He is a bit deaf"
      },
      {
        "added": "class-23-december",
        "type": "note",
        "text": "la Casamance = Casamance (the region in the south of Senegal)"
      },
      {
        "added": "class-23-december",
        "type": "note",
        "text": "eau & assainissement = water and sanitation"
      },
      {
        "added": "class-23-december",
        "type": "note",
        "text": "Un puits = a well"
      },
      {
        "added": "class-23-december",
        "type": "note",
        "text": "Tu as besoin de bouillir l'eau = You need to boil the water"
      },
      {
        "added": "class-23-december",
        "type": "note",
        "text": "Un trou = a hole"
      },
      {
        "added": "class-23-december",
        "type": "note",
        "text": "Pour les champs = for the fields"
      },
      {
        "added": "class-23-december",
        "type": "note",
        "text": "93 = quatre-vingt-treize"
      },
      {
        "added": "class-23-december",
        "type": "note",
        "text": "73 = soixante-treize"
      },
      {
        "added": "class-23-december",
        "type": "note",
        "text": "Il y avait très peu de voitures = There were very few cars"
      },
      {
        "added": "class-23-december",
        "type": "note",
        "text": "Les charrettes = The carts"
      },
      {
        "added": "class-23-december",
        "type": "note",
        "text": "C'était mieux avant = It was better before"
      },
      {
        "added": "class-23-december",
        "type": "note",
        "text": "Elle était très déçue = She was very disappointed"
      },
      {
        "added": "class-23-december",
        "type": "note",
        "text": "L'atmosphère apaisée du Mexique me manque = I miss the calm atmosphere of Mexico"
      },
      {
        "added": "class-23-december",
        "type": "note",
        "text": "SNCF = the French national railway company"
      },
      {
        "added": "class-23-december",
        "type": "note",
        "text": "Ouigo = the SNCF's low-cost high-speed trains"
      },
      {
        "added": "class-23-december",
        "type": "note",
        "text": "Mon colocataire = My flatmate (a man)"
      },
      {
        "added": "class-23-december",
        "type": "note",
        "text": "Ma colocatrice = My flatmate (a woman)"
      },
      {
        "added": "class-23-december",
        "type": "note",
        "text": "Il faut que j'aille à la poste aujourd'hui = I have to go to the post office today"
      },
      {
        "added": "class-23-december",
        "type": "note",
        "text": "J'ai besoin d'aller à la poste cette semaine = I need to go to the post office this week"
      },
      {
        "added": "class-23-december",
        "type": "note",
        "text": "Il fallait que j'aille au supermarché avant qu'il ferme = I had to go to the supermarket before it closed"
      },
      {
        "added": "class-23-december",
        "type": "note",
        "text": "Il faudrait que j'achète une maison avant que les prix augmentent = I should buy a house before prices go up"
      },
      {
        "added": "class-23-december",
        "type": "note",
        "text": "Il aurait fallu que j'achète une maison avant que les prix augmentent = I should have bought a house before prices went up"
      },
      {
        "added": "class-23-december",
        "type": "note",
        "text": "En hiver, il faut chauffer la maison = In winter, you have to heat the house"
      },
      {
        "added": "class-23-december",
        "type": "note",
        "text": "au milieu = in the middle"
      },
      {
        "added": "class-14-december",
        "type": "heading",
        "text": "14 December"
      },
      {
        "added": "class-14-december",
        "type": "note",
        "text": "la dernière fois = the last time"
      },
      {
        "added": "class-14-december",
        "type": "note",
        "text": "la fois précédente = the previous time"
      },
      {
        "added": "class-14-december",
        "type": "note",
        "text": "C'est bientôt = It's soon"
      },
      {
        "added": "class-14-december",
        "type": "note",
        "text": "un canapé = a couch"
      },
      {
        "added": "class-14-december",
        "type": "note",
        "text": "un canapé-lit = a sofa bed"
      },
      {
        "added": "class-14-december",
        "type": "note",
        "text": "Pour le nouvel an = For New Year"
      },
      {
        "added": "class-14-december",
        "type": "note",
        "text": "anesthésiste = anaesthetist"
      },
      {
        "added": "class-14-december",
        "type": "note",
        "text": "J'aurais préféré qu'il soit chirurgien esthétique = I would have preferred him to be a cosmetic surgeon"
      },
      {
        "added": "class-14-december",
        "type": "note",
        "text": "l'après-midi = the afternoon, in the afternoon"
      },
      {
        "added": "class-14-december",
        "type": "note",
        "text": "août = August"
      },
      {
        "added": "class-14-december",
        "type": "note",
        "text": "Ils se disputaient beaucoup = They argued a lot"
      },
      {
        "added": "class-14-december",
        "type": "note",
        "text": "tout le temps = all the time"
      },
      {
        "added": "class-14-december",
        "type": "note",
        "text": "Ma mère voulait prendre soin de mon père = My mother wanted to take care of my father"
      },
      {
        "added": "class-14-december",
        "type": "note",
        "text": "tromper quelqu'un = to cheat on someone"
      },
      {
        "added": "class-14-december",
        "type": "note",
        "text": "Ils aimaient tromper leur mari = They liked cheating on their husband"
      },
      {
        "added": "class-14-december",
        "type": "note",
        "text": "Leçon d'équitation = Horse-riding lesson"
      },
      {
        "added": "class-14-december",
        "type": "note",
        "text": "Son amant = Her/his lover"
      },
      {
        "added": "class-14-december",
        "type": "note",
        "text": "haut-parleur = loudspeaker"
      },
      {
        "added": "class-14-december",
        "type": "note",
        "text": "Enfant avec des handicaps = Child with disabilities"
      },
      {
        "added": "class-14-december",
        "type": "note",
        "text": "lourdeur = heaviness"
      },
      {
        "added": "class-14-december",
        "type": "note",
        "text": "handicap léger = mild disability"
      },
      {
        "added": "class-14-december",
        "type": "note",
        "text": "handicap lourd = severe disability"
      },
      {
        "added": "class-14-december",
        "type": "note",
        "text": "AESH (Accompagnant(e) des élèves en situation de handicap). = AESH = classroom assistant for pupils with disabilities"
      },
      {
        "added": "class-14-december",
        "type": "note",
        "text": "Détruire = To destroy"
      },
      {
        "added": "class-14-december",
        "type": "note",
        "text": "ennuyant = boring"
      },
      {
        "added": "class-14-december",
        "type": "note",
        "text": "embêtant = annoying"
      },
      {
        "added": "class-2-december",
        "type": "heading",
        "text": "2 December"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "Il n'y a personne sauf nous = There's nobody here except us"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "L'actualité = The news, current events"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "tremblement de terre = earthquake"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "séisme = earthquake (more formal)"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "effrayant = frightening, scary"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "le lit = the bed"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "Est-ce que tu secoues = Are you shaking (it)?"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "son copain = her/his boyfriend"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "sa copine = his/her girlfriend"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "La terre a commencé à trembler = The ground started to shake"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "Ils ont un peu été endommagés = They were slightly damaged"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "Sauf la pluie = Except the rain"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "l'eau gazeuse = sparkling water"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "Je n'ai pas envie de = I don't feel like"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "J'ai arrêté de fumer = I stopped smoking, I quit smoking"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "effet secondaire = side effect"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "Nausées = Nausea"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "une aiguille = a needle"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "une seringue = a syringe"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "estomac = stomach"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "ce type de médicament = this type of medicine"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "Tu peux espacer les prises = You can space out the doses"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "Réduire la dose = To reduce the dose"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "le brevet = the patent"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "J'avais un manque de confiance en moi = I lacked self-confidence"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "Ça rend la peau très sèche = It makes the skin very dry"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "Grossesse = Pregnancy"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "Seulement si tu es enceinte = Only if you're pregnant"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "Si tu ne tombes pas enceinte = If you don't get pregnant"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "la dose dépend de ton poids = the dose depends on your weight"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "Ta peau se régénère vite = Your skin regenerates quickly"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "moustiquaire = mosquito net"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "J'ai essayé de les convaincre = I tried to convince them"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "objecteur de conscience = conscientious objector"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "extrême droite = far right"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "jupe = skirt"
      },
      {
        "added": "class-2-december",
        "type": "note",
        "text": "Harcèlement sexuel = Sexual harassment"
      },
      {
        "type": "heading",
        "text": "25 November"
      },
      {
        "type": "note",
        "text": "Auberge de jeunesse = Youth hostel"
      },
      {
        "type": "note",
        "text": "Le toit = The roof"
      },
      {
        "type": "note",
        "text": "6 = six"
      },
      {
        "type": "note",
        "text": "16 = seize"
      },
      {
        "type": "note",
        "text": "Pierre = stone"
      },
      {
        "type": "note",
        "text": "Proche de = Close to, near"
      },
      {
        "type": "note",
        "text": "Prier = to pray"
      },
      {
        "type": "note",
        "text": "Ils s'asseyaient = They used to sit, they were sitting"
      },
      {
        "type": "note",
        "text": "Par terre = On the floor, on the ground"
      },
      {
        "type": "note",
        "text": "Bougie = Candela"
      },
      {
        "type": "note",
        "text": "Une légende / Une rumeur = A legend / A rumour"
      },
      {
        "type": "note",
        "text": "Mauvais = bad"
      },
      {
        "type": "note",
        "text": "Pour purifier leur esprit = To purify their mind (spirit)"
      },
      {
        "type": "note",
        "text": "Saint = Saint, holy"
      },
      {
        "type": "note",
        "text": "Une femme chilienne = A Chilean woman"
      },
      {
        "type": "note",
        "text": "Il est prêtre = He is a priest"
      },
      {
        "type": "note",
        "text": "Supprimer = to cancel"
      },
      {
        "type": "note",
        "text": "Les gens louent ses services = People hire his services"
      },
      {
        "type": "note",
        "text": "Sur son téléphone = On his/her phone"
      },
      {
        "type": "note",
        "text": "Les preuves = The proof, the evidence"
      },
      {
        "type": "note",
        "text": "Très haut = Very high"
      },
      {
        "type": "note",
        "text": "Vierge = Virgo (also: virgin)"
      },
      {
        "type": "note",
        "text": "Sagittaire = Sagittarius"
      },
      {
        "type": "note",
        "text": "J'ai choisi de ne pas l'écouter = I chose not to listen to him/her"
      },
      {
        "type": "note",
        "text": "ça ne devrait pas être une religion = It shouldn't be a religion"
      },
      {
        "type": "note",
        "text": "prédire l'avenir = to predict the future"
      },
      {
        "type": "note",
        "text": "Demander de l'aide = To ask for help"
      },
      {
        "type": "note",
        "text": "Presque = almost"
      },
      {
        "type": "note",
        "text": "Je lui ai dit = I told him/her"
      },
      {
        "type": "note",
        "text": "citation = quote"
      },
      {
        "type": "note",
        "text": "Gorgée = A sip, a gulp"
      },
      {
        "type": "note",
        "text": "suivre = seguire"
      },
      {
        "type": "heading",
        "text": "18 November"
      },
      {
        "type": "note",
        "text": "Équipe = Team"
      },
      {
        "type": "note",
        "text": "Le marketing pour qui ce n'est pas une passion = Marketing, for people who aren't passionate about it"
      },
      {
        "type": "note",
        "text": "Jeux de pouvoirs = Power games (usually written jeux de pouvoir)"
      },
      {
        "type": "note",
        "text": "Comme une pieuvre = Like an octopus"
      },
      {
        "type": "note",
        "text": "La moitié = half"
      },
      {
        "type": "note",
        "text": "Usines de production = Production plants, factories"
      },
      {
        "type": "note",
        "text": "Les coûts de production = Production costs"
      },
      {
        "type": "note",
        "text": "Gratuitement = for free"
      },
      {
        "type": "note",
        "text": "son bras droit = his/her right-hand man (or woman)"
      },
      {
        "type": "note",
        "text": "Ils viennent du monde corporate = They come from the corporate world (more French: du monde de l'entreprise)"
      },
      {
        "type": "note",
        "text": "siège = HQ (in full: le siège social)"
      },
      {
        "type": "note",
        "text": "pot de départ = leaving drinks, a farewell party at work"
      },
      {
        "type": "note",
        "text": "C'est mieux que de rester en France ou en Italie = It's better than staying in France or Italy"
      },
      {
        "type": "note",
        "text": "Tu as fait combien de temps à distance ? = How long did you work remotely? (also: Tu as été en télétravail combien de temps ?)"
      },
      {
        "type": "note",
        "text": "Ils disent des choses très blessantes = They say very hurtful things"
      },
      {
        "type": "note",
        "text": "J'ai essayé d'être ouverte d'esprit = I tried to be open-minded"
      },
      {
        "type": "note",
        "text": "Je ne parlais pas du tout français = I didn't speak French at all"
      },
      {
        "type": "note",
        "text": "Elle n'avait pas une bonne estime d'elle-même = She didn't have good self-esteem"
      },
      {
        "type": "note",
        "text": "avril = April"
      },
      {
        "type": "note",
        "text": "mai = May"
      },
      {
        "type": "note",
        "text": "juin = June"
      },
      {
        "type": "note",
        "text": "Je te dirai = I'll tell you, I'll let you know"
      },
      {
        "type": "note",
        "text": "échange = exchange"
      },
      {
        "type": "note",
        "text": "jumelé = twinned (une ville jumelée = a twin town)"
      },
      {
        "type": "heading",
        "text": "10 November"
      },
      {
        "type": "note",
        "text": "Comment sont les gens ? = What are the people like?"
      },
      {
        "type": "note",
        "text": "C'est vraiment ton choix = It's really your choice"
      },
      {
        "type": "note",
        "text": "Ce sont des travailleurs = They are hard workers"
      },
      {
        "type": "note",
        "text": "Décriminalisé = decriminalised"
      },
      {
        "type": "note",
        "text": "La semaine dernière = last week"
      },
      {
        "type": "note",
        "text": "Nous sommes allées au cimetière = We went to the cemetery"
      },
      {
        "type": "note",
        "text": "Tous les gens avaient mis = Everyone had put"
      },
      {
        "type": "note",
        "text": "Bougie = candle"
      },
      {
        "type": "note",
        "text": "Il y avait des gens qui jouaient de la musique = There were people playing music"
      },
      {
        "type": "note",
        "text": "Beurre = butter"
      },
      {
        "type": "note",
        "text": "Bière = beer"
      },
      {
        "type": "note",
        "text": "Squelettes = skeletons"
      },
      {
        "type": "note",
        "text": "Ils boivent = they drink"
      },
      {
        "type": "note",
        "text": "Alcoolisée / Bourée = tipsy / drunk (spelt bourrée)"
      },
      {
        "type": "note",
        "text": "Elle ne pouvait pas me tirer en dehors de l'eau = She couldn't pull me out of the water (more natural: me sortir de l'eau)"
      },
      {
        "type": "note",
        "text": "Elle a essayé = She tried"
      },
      {
        "type": "note",
        "text": "Ils se sont éloignés de moi = They drifted away from me"
      },
      {
        "type": "note",
        "text": "Ma mère d'accueil = my host mother"
      },
      {
        "type": "note",
        "text": "couvre-feu = curfew"
      },
      {
        "type": "note",
        "text": "l'année à l'étranger = the year abroad"
      },
      {
        "type": "note",
        "text": "Les intérêts = interests"
      },
      {
        "type": "note",
        "text": "une vie = a life"
      },
      {
        "type": "note",
        "text": "Avoir une vie toujours un peu nomade = To always have a somewhat nomadic life"
      },
      {
        "type": "note",
        "text": "Ni moi, ni lui = Neither me nor him"
      },
      {
        "type": "note",
        "text": "le marché immobilier = the property market"
      },
      {
        "type": "note",
        "text": "La sécurité de tes citoyens = the safety of your citizens"
      },
      {
        "type": "note",
        "text": "Tuer = to kill"
      },
      {
        "type": "note",
        "text": "Ils peuvent jouer aux jeux vidéos = They can play video games"
      },
      {
        "type": "note",
        "text": "à distance = remote"
      },
      {
        "type": "note",
        "text": "Quel âge ils ont = How old they are"
      },
      {
        "type": "note",
        "text": "73 = soixante-treize"
      },
      {
        "type": "heading",
        "text": "13 October"
      },
      {
        "type": "note",
        "text": "interurbain"
      },
      {
        "type": "note",
        "text": "confortable"
      },
      {
        "type": "note",
        "text": "deux sièges"
      },
      {
        "type": "note",
        "text": "itinéraires"
      },
      {
        "type": "note",
        "text": "sauvegarder"
      },
      {
        "type": "note",
        "text": "Tu reçois"
      },
      {
        "type": "note",
        "text": "lettre de motivation"
      },
      {
        "type": "note",
        "text": "disputes"
      },
      {
        "type": "note",
        "text": "un rapport"
      },
      {
        "type": "note",
        "text": "J'ai connecté"
      },
      {
        "type": "note",
        "text": "un remboursement = a refund"
      },
      {
        "type": "note",
        "text": "Je n'ai encore jamais atteint les limites"
      },
      {
        "type": "note",
        "text": "Ils se sont enfuis"
      },
      {
        "type": "note",
        "text": "arnaque = scams"
      },
      {
        "type": "heading",
        "text": "7 October"
      },
      {
        "type": "note",
        "text": "Ils sont très chaleureux"
      },
      {
        "type": "note",
        "text": "Je comprends"
      },
      {
        "type": "note",
        "text": "entendre = sentire"
      },
      {
        "type": "note",
        "text": "Je ne pense pas que ça serait aussi épicé"
      },
      {
        "type": "note",
        "text": "ADN = DNA"
      },
      {
        "type": "note",
        "text": "en dehors de France"
      },
      {
        "type": "note",
        "text": "en périphérie de la ville"
      },
      {
        "type": "note",
        "text": "Très bourgeois"
      },
      {
        "type": "note",
        "text": "Les propriétaires"
      },
      {
        "type": "note",
        "text": "il a été expulsé"
      },
      {
        "type": "note",
        "text": "Il volait dans les magasins"
      },
      {
        "type": "note",
        "text": "2 mois et demi"
      },
      {
        "type": "note",
        "text": "midi = mezzogiorno"
      },
      {
        "type": "note",
        "text": "le delta du Sine Saloum"
      },
      {
        "type": "note",
        "text": "les deux"
      },
      {
        "type": "note",
        "text": "faible = weak"
      },
      {
        "type": "note",
        "text": "prendre du poids"
      },
      {
        "type": "note",
        "text": "Je ne suis pas en surpoids"
      },
      {
        "type": "note",
        "text": "obèse"
      },
      {
        "type": "note",
        "text": "régime"
      },
      {
        "type": "note",
        "text": "effets secondaires = side effects"
      },
      {
        "type": "note",
        "text": "muscle"
      },
      {
        "type": "note",
        "text": "sur ton ventre"
      },
      {
        "type": "note",
        "text": "Je suis très gênée"
      },
      {
        "type": "note",
        "text": "semi-marathon"
      },
      {
        "type": "note",
        "text": "Elle est roumaine"
      },
      {
        "type": "note",
        "text": "Ils n'avaient pas l'habitude de voir des étrangers"
      },
      {
        "type": "note",
        "text": "stagiaire"
      },
      {
        "type": "heading",
        "text": "23 September"
      },
      {
        "type": "note",
        "text": "Porridge de semoule"
      },
      {
        "type": "note",
        "text": "Le casque"
      },
      {
        "type": "note",
        "text": "Je porte mon casque"
      },
      {
        "type": "note",
        "text": "beurre de cacachuète"
      },
      {
        "type": "note",
        "text": "graine de chia"
      },
      {
        "type": "note",
        "text": "escale = layover"
      },
      {
        "type": "note",
        "text": "On change d'endroit toutes les deux semaines"
      },
      {
        "type": "note",
        "text": "Quand les portes se referment"
      },
      {
        "type": "note",
        "text": "Il est tombé"
      },
      {
        "type": "note",
        "text": "Quand tu as vécu"
      },
      {
        "type": "note",
        "text": "C'est moins présent en Australie"
      },
      {
        "type": "note",
        "text": "la pire ville"
      },
      {
        "type": "note",
        "text": "le désert"
      },
      {
        "type": "note",
        "text": "Est-ce que tu pourrais aller seule en Inde ?"
      },
      {
        "type": "note",
        "text": "Il est allé en Colombie"
      },
      {
        "type": "note",
        "text": "alcoolisé"
      },
      {
        "type": "note",
        "text": "Tu veux te battre ?"
      },
      {
        "type": "note",
        "text": "Les gens avec lesquels j'habitais"
      },
      {
        "type": "note",
        "text": "embouteillages = traffic"
      },
      {
        "type": "note",
        "text": "Je n'étais pas douée avec le sport"
      },
      {
        "type": "note",
        "text": "J'ai couru"
      },
      {
        "type": "note",
        "text": "Je ne sais pas quel fruit"
      },
      {
        "type": "note",
        "text": "rien de spécial"
      },
      {
        "type": "note",
        "text": "Un doctorat = PhD"
      },
      {
        "type": "note",
        "text": "les sous-entendus"
      },
      {
        "type": "note",
        "text": "Au fil des années, on restera de plus en plus de temps dans chaque pays"
      },
      {
        "type": "note",
        "text": "Les tortues"
      },
      {
        "type": "note",
        "text": "Villes moyennes"
      },
      {
        "type": "note",
        "text": "handicap invisible"
      },
      {
        "type": "heading",
        "text": "16 September"
      },
      {
        "type": "note",
        "text": "Ils crient"
      },
      {
        "type": "note",
        "text": "la Pologne"
      },
      {
        "type": "note",
        "text": "Je ne me sens pas en sécurité"
      },
      {
        "type": "note",
        "text": "Ils semblaient triste"
      },
      {
        "type": "note",
        "text": "échapper = to escape"
      },
      {
        "type": "note",
        "text": "Les fenêtres"
      },
      {
        "type": "note",
        "text": "Je ne l'ai pas vu depuis 2 ans"
      },
      {
        "type": "note",
        "text": "1 an et demi"
      },
      {
        "type": "note",
        "text": "Tu as bien deviné"
      },
      {
        "type": "note",
        "text": "Janvier"
      },
      {
        "type": "note",
        "text": "Il neigeait"
      },
      {
        "type": "note",
        "text": "Pâques = Easter"
      },
      {
        "type": "note",
        "text": "La Hongrie"
      },
      {
        "type": "note",
        "text": "S'il était résident en Hongrie"
      },
      {
        "type": "note",
        "text": "Il devrait rester en Europe"
      },
      {
        "type": "note",
        "text": "équipements de triathlon"
      },
      {
        "type": "note",
        "text": "Fixe"
      },
      {
        "type": "note",
        "text": "le prêt immobilier"
      },
      {
        "type": "note",
        "text": "Ils investissent"
      },
      {
        "type": "note",
        "text": "Conseillers financiers"
      },
      {
        "type": "note",
        "text": "CDI"
      },
      {
        "type": "note",
        "text": "CDD"
      },
      {
        "type": "note",
        "text": "Fonctionnaire"
      },
      {
        "type": "note",
        "text": "Licencier"
      },
      {
        "type": "note",
        "text": "Infirmier / Infirmière"
      },
      {
        "type": "note",
        "text": "impôts"
      },
      {
        "type": "note",
        "text": "J'étais non-imposable"
      },
      {
        "type": "note",
        "text": "Les choses pour lesquelles tu dois payer des taxes"
      },
      {
        "type": "note",
        "text": "Mon rêve"
      },
      {
        "type": "note",
        "text": "95 = Quatre-vingt quinze"
      },
      {
        "type": "heading",
        "text": "9 September"
      },
      {
        "type": "note",
        "text": "Nous nous somme arrêtés"
      },
      {
        "type": "note",
        "text": "autrichien / autrichienne"
      },
      {
        "type": "note",
        "text": "buffet a volonté"
      },
      {
        "type": "note",
        "text": "sushi a volonté"
      },
      {
        "type": "note",
        "text": "le midi / pour le déjeuner"
      },
      {
        "type": "note",
        "text": "le soir / le dîner"
      },
      {
        "type": "note",
        "text": "Une statue"
      },
      {
        "type": "note",
        "text": "couper = to cut"
      },
      {
        "type": "note",
        "text": "Au Maroc"
      },
      {
        "type": "note",
        "text": "cannelle"
      },
      {
        "type": "note",
        "text": "sa soeur habite en Norvège"
      },
      {
        "type": "note",
        "text": "école juive"
      },
      {
        "type": "note",
        "text": "la plupart de la famille = the majority"
      },
      {
        "type": "note",
        "text": "Elle s'est cachée"
      },
      {
        "type": "note",
        "text": "les juifs"
      },
      {
        "type": "note",
        "text": "60 = soixante"
      },
      {
        "type": "note",
        "text": "% = pourcent"
      },
      {
        "type": "note",
        "text": "l'année dernière"
      },
      {
        "type": "note",
        "text": "connaître"
      },
      {
        "type": "note",
        "text": "parler de quelque chose"
      },
      {
        "type": "note",
        "text": "avoir besoin de"
      },
      {
        "type": "note",
        "text": "Je parle plusieurs langues"
      },
      {
        "type": "note",
        "text": "Les langues que je parle"
      },
      {
        "type": "note",
        "text": "Je parle de toutes ces personnes qui ne travaillent pas"
      },
      {
        "type": "note",
        "text": "Les personne dont je parle"
      },
      {
        "type": "heading",
        "text": "4 September"
      },
      {
        "type": "note",
        "text": "jusqu'à = until"
      },
      {
        "type": "note",
        "text": "J'ai vraiment hâte d'y aller"
      },
      {
        "type": "note",
        "text": "croyances païennes"
      },
      {
        "type": "note",
        "text": "nager"
      },
      {
        "type": "note",
        "text": "J'avais besoin de m'améliorer"
      },
      {
        "type": "note",
        "text": "l'ail = garlic"
      },
      {
        "type": "note",
        "text": "plats = dishes"
      },
      {
        "type": "note",
        "text": "Schnitzelwirt"
      },
      {
        "type": "note",
        "text": "Ils sourient"
      },
      {
        "type": "note",
        "text": "feux de forêts"
      },
      {
        "type": "note",
        "text": "le maire"
      },
      {
        "type": "note",
        "text": "sable = sabbia"
      },
      {
        "type": "note",
        "text": "Roumaine"
      },
      {
        "type": "note",
        "text": "l'arabe"
      },
      {
        "type": "note",
        "text": "un tiers"
      },
      {
        "type": "note",
        "text": "entre eux"
      },
      {
        "type": "note",
        "text": "la hierarchie"
      },
      {
        "type": "note",
        "text": "Tu as tout vu"
      },
      {
        "type": "note",
        "text": "Nous sommes allées à Mostar"
      },
      {
        "type": "note",
        "text": "par = by"
      },
      {
        "type": "heading",
        "text": "30 July"
      },
      {
        "type": "note",
        "text": "Je pleure"
      },
      {
        "type": "note",
        "text": "l'activité cérébrale"
      },
      {
        "type": "note",
        "text": "ça devrait aller mieux"
      },
      {
        "type": "note",
        "text": "J'ai rêvé"
      },
      {
        "type": "note",
        "text": "une carte"
      },
      {
        "type": "note",
        "text": "Ils disent vrai"
      },
      {
        "type": "note",
        "text": "ça arrive vraiment"
      },
      {
        "type": "note",
        "text": "une voix"
      },
      {
        "type": "note",
        "text": "rêve prémonitoire"
      },
      {
        "type": "note",
        "text": "faire un prêt"
      },
      {
        "type": "note",
        "text": "mettre en gage ses bijoux"
      },
      {
        "type": "note",
        "text": "Si je pouvais lui prêter ma bague pour une nuit"
      },
      {
        "type": "note",
        "text": "enlever = to take off"
      },
      {
        "type": "note",
        "text": "son doigt"
      },
      {
        "type": "note",
        "text": "casser = to break"
      },
      {
        "type": "note",
        "text": "en or"
      },
      {
        "type": "note",
        "text": "louer / réserver"
      },
      {
        "type": "note",
        "text": "nager = to swim"
      },
      {
        "type": "note",
        "text": "chapeau = hat"
      },
      {
        "type": "note",
        "text": "Elle est allée étudier en Russie"
      },
      {
        "type": "note",
        "text": "sa SIM fonctionne en Russie"
      },
      {
        "type": "note",
        "text": "Ils ne permettent pas que les russes aillent aux Pays-Bas"
      },
      {
        "type": "note",
        "text": "C'est un pays très sûr"
      },
      {
        "type": "note",
        "text": "Il y a beaucoup de bordel"
      },
      {
        "type": "note",
        "text": "psychologue"
      },
      {
        "type": "note",
        "text": "Route de la soie"
      },
      {
        "type": "note",
        "text": "les lacs"
      },
      {
        "type": "note",
        "text": "Les gens sont très accueillants"
      },
      {
        "type": "note",
        "text": "C'est très bon marché"
      },
      {
        "type": "note",
        "text": "C'est vraiment pas cher"
      },
      {
        "type": "heading",
        "text": "22 July"
      },
      {
        "type": "note",
        "text": "prêtres"
      },
      {
        "type": "note",
        "text": "Il y avait = there was"
      },
      {
        "type": "note",
        "text": "Il avait 30 ans"
      },
      {
        "type": "note",
        "text": "Vous étiez combien au total?"
      },
      {
        "type": "note",
        "text": "Les livres sacrés"
      },
      {
        "type": "note",
        "text": "Certains ne veulent pas parler russe"
      },
      {
        "type": "note",
        "text": "esthéticienne"
      },
      {
        "type": "note",
        "text": "la Russie"
      },
      {
        "type": "note",
        "text": "Traductrice (F) / Traducteur (M)"
      },
      {
        "type": "note",
        "text": "C'est son salon"
      },
      {
        "type": "note",
        "text": "Je n'ai pas vu la différence"
      },
      {
        "type": "note",
        "text": "économiser et investir"
      },
      {
        "type": "note",
        "text": "Ils se marient vers quel âge?"
      },
      {
        "type": "note",
        "text": "Le rêve = the dream"
      },
      {
        "type": "note",
        "text": "C'était son rêve"
      },
      {
        "type": "note",
        "text": "sans-abris"
      },
      {
        "type": "note",
        "text": "bidonville = slums"
      },
      {
        "type": "note",
        "text": "Mes camarades de l'université"
      },
      {
        "type": "note",
        "text": "Pour eux"
      },
      {
        "type": "note",
        "text": "le niveau est plus élevé"
      },
      {
        "type": "note",
        "text": "humble"
      },
      {
        "type": "note",
        "text": "Il y a encore de la neige"
      },
      {
        "type": "note",
        "text": "30 degrés"
      },
      {
        "type": "note",
        "text": "sa copine = her girlfriend"
      },
      {
        "type": "note",
        "text": "son copain = his boyfriend"
      },
      {
        "type": "note",
        "text": "Ukrainienne (F) / Ukrainien (M)"
      },
      {
        "type": "note",
        "text": "ça ne devrait pas être politique"
      },
      {
        "type": "note",
        "text": "Ils riaient de moi"
      },
      {
        "type": "note",
        "text": "Je peux comprendre"
      },
      {
        "type": "note",
        "text": "Les langues ne l'intéressent pas"
      },
      {
        "type": "note",
        "text": "Un équilibre entre les deux"
      },
      {
        "type": "note",
        "text": "Tu ne construits"
      },
      {
        "type": "note",
        "text": "mots = parole"
      },
      {
        "type": "note",
        "text": "envoyer = to send"
      },
      {
        "type": "note",
        "text": "Copier"
      },
      {
        "type": "note",
        "text": "Coller"
      },
      {
        "type": "note",
        "text": "surligner = to highlight"
      },
      {
        "type": "note",
        "text": "shadowing"
      },
      {
        "type": "heading",
        "text": "16 June"
      },
      {
        "type": "note",
        "text": "Une semaine plus tôt que prévu"
      },
      {
        "type": "note",
        "text": "Il a commencé à pleurer"
      },
      {
        "type": "note",
        "text": "crier = to shout"
      },
      {
        "type": "note",
        "text": "âne = donkey"
      },
      {
        "type": "note",
        "text": "Classe moyenne"
      },
      {
        "type": "note",
        "text": "même si = even if"
      },
      {
        "type": "note",
        "text": "Ce n'était pas assez"
      },
      {
        "type": "note",
        "text": "trop = too much"
      },
      {
        "type": "note",
        "text": "Ils ne soutiennent pas la guerre"
      },
      {
        "type": "note",
        "text": "très chaleureux"
      },
      {
        "type": "note",
        "text": "très accueillant = welcoming"
      },
      {
        "type": "note",
        "text": "trop vite = too fast"
      },
      {
        "type": "note",
        "text": "J'ai essayé de les convaincre"
      },
      {
        "type": "note",
        "text": "ça sera la troisième fois"
      },
      {
        "type": "note",
        "text": "Je les ai convaincus"
      },
      {
        "type": "note",
        "text": "Je pense qu'ils vont aimer"
      },
      {
        "type": "note",
        "text": "Je pense qu'ils aimeront"
      },
      {
        "type": "note",
        "text": "Il doit passer des examens"
      },
      {
        "type": "note",
        "text": "printemps"
      },
      {
        "type": "note",
        "text": "les huîtres = oysters"
      },
      {
        "type": "note",
        "text": "être = future"
      },
      {
        "type": "note",
        "text": "Je serai, Tu seras, Elle sera, Nous serons, Vous serez, Elles seront"
      },
      {
        "type": "note",
        "text": "être = conditionnel"
      },
      {
        "type": "note",
        "text": "Je serais, Tu serais, Elle serait, Nous serions, Vous seriez, Elles seraient"
      },
      {
        "type": "note",
        "text": "Si j'avais eu plus d'argent, je serais allée en Suisse"
      },
      {
        "type": "heading",
        "text": "3 June"
      },
      {
        "type": "note",
        "text": "Après cette leçon"
      },
      {
        "type": "note",
        "text": "Faire une randonnée"
      },
      {
        "type": "note",
        "text": "Mon chef / Mon boss"
      },
      {
        "type": "note",
        "text": "22h00"
      },
      {
        "type": "note",
        "text": "C'est pas mal = C'est bien"
      },
      {
        "type": "note",
        "text": "C'est pas terrible = It's not really good"
      },
      {
        "type": "note",
        "text": "Ce n'est pas terrible"
      },
      {
        "type": "note",
        "text": "ça aurait pu être pire = It could have been worse"
      },
      {
        "type": "note",
        "text": "une escale"
      },
      {
        "type": "note",
        "text": "Je pourrais y manger"
      },
      {
        "type": "note",
        "text": "Je pense que j'y mangerai"
      },
      {
        "type": "note",
        "text": "On est chanceux"
      },
      {
        "type": "note",
        "text": "Ils m'ont envoyé un email"
      },
      {
        "type": "note",
        "text": "C'est la langue la plus vieille"
      },
      {
        "type": "note",
        "text": "C'est la langue la plus ancienne"
      },
      {
        "type": "note",
        "text": "Aux Pays-Bas"
      },
      {
        "type": "note",
        "text": "C'est le seul"
      },
      {
        "type": "note",
        "text": "C'est un des seuls"
      },
      {
        "type": "note",
        "text": "Je n'y suis jamais allée non plus"
      },
      {
        "type": "note",
        "text": "non plus = neither"
      },
      {
        "type": "note",
        "text": "J'ai réservé un AirBnB"
      },
      {
        "type": "note",
        "text": "Je serai seule"
      },
      {
        "type": "note",
        "text": "porte = door"
      },
      {
        "type": "note",
        "text": "Rideaux"
      },
      {
        "type": "note",
        "text": "partager la chambre"
      },
      {
        "type": "note",
        "text": "72 = Soixante-douze"
      },
      {
        "type": "note",
        "text": "Elle fait tout pour lui"
      },
      {
        "type": "note",
        "text": "droit international"
      },
      {
        "type": "note",
        "text": "bientôt = soon"
      },
      {
        "type": "note",
        "text": "On se retrouvera en Géorgie"
      },
      {
        "type": "note",
        "text": "Nous nous retrouverons en Géorgie"
      },
      {
        "type": "note",
        "text": "Ça ressemble à"
      },
      {
        "type": "note",
        "text": "retour dans le passé"
      },
      {
        "type": "heading",
        "text": "29 May"
      },
      {
        "type": "note",
        "text": "Nager"
      },
      {
        "type": "note",
        "text": "Ils ne nagent pas"
      },
      {
        "type": "note",
        "text": "J'ai payé"
      },
      {
        "type": "note",
        "text": "J'avais payé"
      },
      {
        "type": "note",
        "text": "Clinique privée"
      },
      {
        "type": "note",
        "text": "chambre = room"
      },
      {
        "type": "note",
        "text": "Je ne le referai pas"
      },
      {
        "type": "note",
        "text": "Elle était un peu folle"
      },
      {
        "type": "note",
        "text": "Je devais"
      },
      {
        "type": "note",
        "text": "Tu fais ce que tu veux"
      },
      {
        "type": "note",
        "text": "préjugés"
      },
      {
        "type": "note",
        "text": "Tes parents"
      },
      {
        "type": "note",
        "text": "Les vols = flights"
      },
      {
        "type": "note",
        "text": "Les vols courts"
      },
      {
        "type": "note",
        "text": "Les vols longs"
      },
      {
        "type": "note",
        "text": "Dans deux semaines = in two weeks"
      },
      {
        "type": "note",
        "text": "la cérémonie de remise des diplômes"
      },
      {
        "type": "note",
        "text": "Avec une escale"
      },
      {
        "type": "note",
        "text": "Aller simple = on way"
      },
      {
        "type": "note",
        "text": "aller-retour"
      },
      {
        "type": "note",
        "text": "J'ai commencé à apprendre à conduire"
      },
      {
        "type": "note",
        "text": "le code de la route"
      },
      {
        "type": "note",
        "text": "Fait attention"
      },
      {
        "type": "note",
        "text": "Met un casque"
      },
      {
        "type": "note",
        "text": "Il faut que j'aille au supermarché"
      },
      {
        "type": "note",
        "text": "Si je partais, est-ce que je te manquerais"
      },
      {
        "type": "note",
        "text": "Je pense qu'il va venir"
      },
      {
        "type": "note",
        "text": "Je ne pense pas qu'il vienne"
      },
      {
        "type": "heading",
        "text": "19 May"
      },
      {
        "type": "note",
        "text": "bruyant"
      },
      {
        "type": "note",
        "text": "randonnée = HIKING"
      },
      {
        "type": "note",
        "text": "la coupe du Monde"
      },
      {
        "type": "note",
        "text": "combien de temps"
      },
      {
        "type": "note",
        "text": "L'Australie joue contre..."
      },
      {
        "type": "note",
        "text": "Pourquoi pas = why not"
      },
      {
        "type": "note",
        "text": "marques européennes"
      },
      {
        "type": "note",
        "text": "bagage en soute = check in luggage"
      },
      {
        "type": "note",
        "text": "suivre = to follow"
      },
      {
        "type": "note",
        "text": "C'était une colonie"
      },
      {
        "type": "note",
        "text": "Appartement meublé --> Furnished appartment"
      },
      {
        "type": "note",
        "text": "Il n'y a pas assez d'espace"
      },
      {
        "type": "note",
        "text": "C'est fou = that’s crazy"
      },
      {
        "type": "note",
        "text": "Qui commande à manger"
      },
      {
        "type": "note",
        "text": "Ils prennent des photos"
      },
      {
        "type": "note",
        "text": "Troubles du comportement alimentaire"
      },
      {
        "type": "note",
        "text": "on parie"
      },
      {
        "type": "note",
        "text": "parier = to bet"
      },
      {
        "type": "note",
        "text": "Je voulais acheter une jupe"
      },
      {
        "type": "note",
        "text": "taille = size"
      },
      {
        "type": "note",
        "text": "les publicités (pubs)"
      },
      {
        "type": "note",
        "text": "maquillage"
      },
      {
        "type": "note",
        "text": "pire = worse"
      },
      {
        "type": "note",
        "text": "le chef"
      },
      {
        "type": "note",
        "text": "Quand le chef boit"
      },
      {
        "type": "note",
        "text": "Quand il boit de l'alcool"
      },
      {
        "type": "note",
        "text": "C'est impoli"
      },
      {
        "type": "note",
        "text": "tranquille = chill"
      },
      {
        "type": "note",
        "text": "poulpe"
      },
      {
        "type": "note",
        "text": "Ils venaient de le tuer"
      },
      {
        "type": "note",
        "text": "Il bougeait encore"
      },
      {
        "type": "note",
        "text": "J'ai essayé de"
      },
      {
        "type": "note",
        "text": "bière"
      },
      {
        "type": "note",
        "text": "est-ce que tu essaierais?"
      },
      {
        "type": "note",
        "text": "Les gens ne se marient plus"
      },
      {
        "type": "note",
        "text": "couple = coppia"
      },
      {
        "type": "note",
        "text": "enfant = children"
      },
      {
        "type": "note",
        "text": "poussette = pram"
      },
      {
        "type": "note",
        "text": "Ils se touchent"
      },
      {
        "type": "note",
        "text": "Ils se tiennent la main"
      },
      {
        "type": "note",
        "text": "Ils y vont chaque année"
      },
      {
        "type": "note",
        "text": "Ils vont là-bas chaque année"
      },
      {
        "type": "note",
        "text": "espagnols"
      },
      {
        "type": "note",
        "text": "J'ai essayé"
      },
      {
        "type": "note",
        "text": "Je n'aime pas ça"
      },
      {
        "type": "note",
        "text": "C'est difficile de maintenir l'amitié"
      },
      {
        "type": "note",
        "text": "Je sais pas si je t'ai dit"
      },
      {
        "type": "note",
        "text": "gênant = embarassing"
      },
      {
        "type": "note",
        "text": "en août"
      },
      {
        "type": "note",
        "text": "comprendre"
      },
      {
        "type": "note",
        "text": "Ils se sont mariés en Roumanie"
      },
      {
        "type": "note",
        "text": "enceinte = pregnante"
      },
      {
        "type": "note",
        "text": "Je te verrai dans 1 semaine"
      },
      {
        "type": "note",
        "text": "Il pensait que ma mère l'avait quittée"
      },
      {
        "type": "note",
        "text": "Les gens finissent le lycée"
      },
      {
        "type": "note",
        "text": "J'aimerais qu'il aille --> Subjonctif"
      },
      {
        "type": "note",
        "text": "à l'étranger = abroad"
      },
      {
        "type": "heading",
        "text": "5 May"
      },
      {
        "type": "note",
        "text": "Danse traditionnelle"
      },
      {
        "type": "note",
        "text": "Quelle langue?"
      },
      {
        "type": "note",
        "text": "Tu écris en quelle langue?"
      },
      {
        "type": "note",
        "text": "chapitre"
      },
      {
        "type": "note",
        "text": "les nouvelles"
      },
      {
        "type": "note",
        "text": "le sens caché"
      },
      {
        "type": "note",
        "text": "livre audio"
      },
      {
        "type": "note",
        "text": "langue latine"
      },
      {
        "type": "note",
        "text": "langue slave"
      },
      {
        "type": "note",
        "text": "Il y a 5000 ans"
      },
      {
        "type": "note",
        "text": "Il a reconstruit"
      },
      {
        "type": "note",
        "text": "avant = prima"
      },
      {
        "type": "note",
        "text": "Elle a tout perdu"
      },
      {
        "type": "note",
        "text": "les études"
      },
      {
        "type": "note",
        "text": "En Inde"
      },
      {
        "type": "note",
        "text": "Dans les trains"
      },
      {
        "type": "note",
        "text": "C'est pour ça"
      },
      {
        "type": "note",
        "text": "le triangle d'or"
      },
      {
        "type": "note",
        "text": "Les femmes qui ont survécu aux attaque à l'acide"
      },
      {
        "type": "note",
        "text": "les étrangers = foreigners"
      },
      {
        "type": "note",
        "text": "Quelle est ta cuisine préférée ?"
      },
      {
        "type": "note",
        "text": "Europe"
      },
      {
        "type": "note",
        "text": "En mai dernier"
      },
      {
        "type": "note",
        "text": "Depuis mai"
      },
      {
        "type": "note",
        "text": "Depuis ce moment-là"
      },
      {
        "type": "note",
        "text": "Une promesse"
      },
      {
        "type": "note",
        "text": "Janvier"
      },
      {
        "type": "note",
        "text": "L'Iran a bombardé"
      },
      {
        "type": "note",
        "text": "Journée d'intégration"
      },
      {
        "type": "note",
        "text": "J'avais 21 ans"
      },
      {
        "type": "note",
        "text": "presque 4 ans"
      },
      {
        "type": "note",
        "text": "Sciences Environnementales"
      },
      {
        "type": "note",
        "text": "J'habitais dans un village"
      },
      {
        "type": "note",
        "text": "J'habite dans une petite ville"
      },
      {
        "type": "note",
        "text": "J'ai commencé a détester"
      },
      {
        "type": "note",
        "text": "Ils ne peuvent pas me forcer à rembourser ma dette"
      },
      {
        "type": "note",
        "text": "du plafond"
      },
      {
        "type": "note",
        "text": "--> ceiling"
      },
      {
        "type": "note",
        "text": "Je ne suis jamais allée"
      },
      {
        "type": "note",
        "text": "Je pense que c'est un très beau"
      },
      {
        "type": "note",
        "text": "Naples"
      },
      {
        "type": "note",
        "text": "quatrième"
      },
      {
        "type": "note",
        "text": "l'île Maurice"
      },
      {
        "type": "heading",
        "text": "28 April"
      },
      {
        "type": "note",
        "text": "Je voudrais y habiter"
      },
      {
        "type": "note",
        "text": "vendre = to sell"
      },
      {
        "type": "note",
        "text": "Je travaille pour une entreprise qui vend des suppléments"
      },
      {
        "type": "note",
        "text": "L'entreprise est néo-zélandaise"
      },
      {
        "type": "note",
        "text": "Tu connais UpWork?"
      },
      {
        "type": "note",
        "text": "J'aurais voulu habiter à Almaty"
      },
      {
        "type": "note",
        "text": "Personne ne parlait en dialecte"
      },
      {
        "type": "note",
        "text": "avant le Brexit"
      },
      {
        "type": "note",
        "text": "sauf en Italie"
      },
      {
        "type": "note",
        "text": "Je dois y retourner"
      },
      {
        "type": "note",
        "text": "J'aimerais y retourner"
      },
      {
        "type": "note",
        "text": "D'où viens-tu en France?"
      },
      {
        "type": "note",
        "text": "Ta copine vient d'où ?"
      },
      {
        "type": "note",
        "text": "C'est ma ville préférée"
      },
      {
        "type": "note",
        "text": "la linguistique"
      },
      {
        "type": "note",
        "text": "Le russe me vient à l'esprit (it comes to mind)"
      },
      {
        "type": "note",
        "text": "Quand j'étais enfant"
      }
    ]
  }
];
window.FN_FRENCH_VOCAB = [
  {
  "id": "fr-1",
  "word": "Tu peux répéter, s’il te plaît ?",
  "en": "Can you repeat, please?"
  },
  {
  "id": "fr-2",
  "word": "Tu peux me parler de ça ?",
  "en": "Can you tell me about that?"
  },
  {
  "id": "fr-3",
  "word": "arc-en-ciel",
  "en": "rainbow"
  },
  {
  "id": "fr-4",
  "word": "On s’y fait (on se fe)",
  "en": "You get used to it"
  },
  {
  "id": "fr-5",
  "word": "T’inquiète pas",
  "en": "Don’t worry / no worries"
  },
  {
  "id": "fr-6",
  "word": "bizarre / étrange",
  "en": "weird / strange"
  },
  {
  "id": "fr-7",
  "word": "bruyant",
  "en": "noisy"
  },
  {
  "id": "fr-8",
  "word": "Comment dit-on “weird” en français ?",
  "en": "How do you say “weird” in French?"
  },
  {
  "id": "fr-9",
  "word": "C’est fou",
  "en": "That’s crazy"
  },
  {
  "id": "fr-10",
  "word": "pire",
  "en": "worse"
  },
  {
  "id": "fr-11",
  "word": "Est-ce que tu essaierais ?",
  "en": "Would you try?"
  },
  {
  "id": "fr-12",
  "word": "gênant",
  "en": "embarrassing / awkward"
  },
  {
  "id": "fr-13",
  "word": "à l’étranger",
  "en": "abroad"
  },
  {
  "id": "fr-14",
  "word": "faire une randonnée",
  "en": "to go on a hike"
  },
  {
  "id": "fr-15",
  "word": "souhaiter",
  "en": "to wish / want"
  },
  {
  "id": "fr-16",
  "word": "déçue",
  "en": "disappointed"
  },
  {
  "id": "fr-17",
  "word": "chanceux / chanceuse",
  "en": "lucky"
  },
  {
  "id": "fr-18",
  "word": "envoyer",
  "en": "to send"
  },
  {
  "id": "fr-19",
  "word": "partager",
  "en": "to share"
  },
  {
  "id": "fr-20",
  "word": "Ça ressemble à…",
  "en": "It looks like… / It resembles…"
  },
  {
  "id": "fr-21",
  "word": "Plus tôt que prévu",
  "en": "Earlier than expected"
  },
  {
  "id": "fr-22",
  "word": "assez",
  "en": "enough / quite"
  },
  {
  "id": "fr-23",
  "word": "vite",
  "en": "fast / quickly"
  },
  {
  "id": "fr-24",
  "word": "Je pense qu’ils vont aimer / qu’ils aimeront",
  "en": "I think they’re going to like it / they’ll like it"
  },
  {
  "id": "fr-25",
  "word": "huîtres",
  "en": "oysters"
  },
  {
  "id": "fr-26",
  "word": "Je me suis fait des amis",
  "en": "I made friends"
  },
  {
  "id": "fr-27",
  "word": "se déplacer",
  "en": "to move / get around"
  },
  {
  "id": "fr-28",
  "word": "Du jamais vu",
  "en": "Never seen before / unprecedented"
  },
  {
  "id": "fr-29",
  "word": "porter une veste",
  "en": "to wear a jacket"
  },
  {
  "id": "fr-30",
  "word": "félicitations",
  "en": "congratulations"
  },
  {
  "id": "fr-31",
  "word": "J’ai appris que…",
  "en": "I learned that…"
  },
  {
  "id": "fr-32",
  "word": "le rêve",
  "en": "the dream"
  },
  {
  "id": "fr-33",
  "word": "sans-abri",
  "en": "homeless person"
  },
  {
  "id": "fr-34",
  "word": "se taire",
  "en": "to be quiet / stop talking"
  },
  {
  "id": "fr-35",
  "word": "Tais-toi !",
  "en": "Shut up! / Be quiet!"
  },
  {
  "id": "fr-36",
  "word": "pleurer",
  "en": "to cry / weep"
  },
  {
  "id": "fr-37",
  "word": "prêter",
  "en": "to lend"
  },
  {
  "id": "fr-38",
  "word": "enlever",
  "en": "to take off / remove"
  },
  {
  "id": "fr-39",
  "word": "doigt",
  "en": "finger"
  },
  {
  "id": "fr-40",
  "word": "casser",
  "en": "to break"
  },
  {
  "id": "fr-41",
  "word": "louer",
  "en": "to rent"
  },
  {
  "id": "fr-42",
  "word": "nager",
  "en": "to swim"
  },
  {
  "id": "fr-43",
  "word": "fonctionner",
  "en": "to work / operate"
  },
  {
  "id": "fr-44",
  "word": "bon marché",
  "en": "cheap / inexpensive"
  },
  {
  "id": "fr-45",
  "word": "Mes camarades de l’université",
  "en": "My university classmates"
  },
  {
  "id": "fr-46",
  "word": "surligner",
  "en": "to highlight"
  },
  {
  "id": "fr-47",
  "word": "Ça marche / Ça roule",
  "en": "It works / Okay / Sounds good"
  },
  {
  "id": "fr-48",
  "word": "singe (sange)",
  "en": "monkey"
  },
  {
  "id": "fr-49",
  "word": "Donner un coup de main à quelqu’un",
  "en": "to give someone a hand / help someone out"
  },
  {
  "id": "fr-50",
  "word": "voler",
  "en": "to steal / fly"
  },
  {
  "id": "fr-51",
  "word": "rouler",
  "en": "to drive / travel by vehicle / roll"
  },
  {
  "id": "fr-52",
  "word": "se rappeler",
  "en": "to remember"
  },
  {
  "id": "fr-53",
  "word": "Il faut faire face à…",
  "en": "You have to face / deal with…"
  },
  {
  "id": "fr-54",
  "word": "brosse à dents",
  "en": "toothbrush"
  },
  {
  "id": "fr-55",
  "word": "par",
  "en": "by / through / per"
  },
  {
  "id": "fr-56",
  "word": "le midi / pour le déjeuner",
  "en": "at midday / for lunch"
  },
  {
  "id": "fr-57",
  "word": "le soir / pour le dîner",
  "en": "in the evening / for dinner"
  },
  {
  "id": "fr-58",
  "word": "couper",
  "en": "to cut"
  },
  {
  "id": "fr-59",
  "word": "la plupart de",
  "en": "most of / the majority of"
  },
  {
  "id": "fr-60",
  "word": "cacher",
  "en": "to hide"
  },
  {
  "id": "fr-61",
  "word": "Je ne me sens pas en sécurité",
  "en": "I don’t feel safe"
  },
  {
  "id": "fr-62",
  "word": "comparé à / par rapport à",
  "en": "compared with / compared to"
  },
  {
  "id": "fr-63",
  "word": "suivi de",
  "en": "followed by"
  },
  {
  "id": "fr-64",
  "word": "déclencher",
  "en": "to trigger / set off / provoke"
  },
  {
  "id": "fr-65",
  "word": "voire",
  "en": "or even"
  },
  {
  "id": "fr-66",
  "word": "les vieux",
  "en": "old people / the elderly"
  },
  {
  "id": "fr-67",
  "word": "Je ne veux ni l’un ni l’autre",
  "en": "I want neither one nor the other"
  },
  {
  "id": "fr-68",
  "word": "Je me couche",
  "en": "I go to bed / I’m going to bed"
  },
  {
  "id": "fr-69",
  "word": "avoir confiance en soi",
  "en": "to have confidence in oneself"
  },
  {
  "id": "fr-70",
  "word": "embouteillages",
  "en": "traffic jams"
  },
  {
  "id": "fr-71",
  "word": "Je n’étais pas douée en sport",
  "en": "I wasn’t good at sports"
  },
  {
  "id": "fr-72",
  "word": "au sein de",
  "en": "within, inside (a group or organisation)"
  },
  {
  "id": "fr-73",
  "word": "parmi",
  "en": "among"
  },
  {
  "id": "fr-74",
  "word": "le nord, le sud, l’est, l’ouest",
  "en": "north, south, east, west",
  "was": {
    "word": "le nord, le sud, l’est, l’ouest · le nord-est, le nord-ouest, le sud-est, le sud-ouest",
    "en": "north, south, east, west · north-east, north-west, south-east, south-west"
  }
  },
  {
  "id": "fr-75",
  "word": "faire semblant (de + infinitif) (≠ prétendre, to claim)",
  "en": "to pretend",
  "was": { "word": "faire semblant (de + infinitif)", "en": "to pretend (prétendre means “to claim”)" }
  },
  {
  "id": "fr-76",
  "word": "le pognon (also le fric, la thune)",
  "en": "money (slang)",
  "was": { "word": "le pognon", "en": "money (slang; also le fric, la thune)" }
  },
  {
  "id": "fr-77",
  "word": "dingue (C’est dingue !)",
  "en": "crazy, amazing (slang)",
  "was": { "word": "dingue", "en": "crazy, amazing (slang: C’est dingue !)" }
  },
  {
  "id": "fr-78",
  "word": "le boulot (verb: bosser)",
  "en": "work, a job (slang)",
  "was": { "word": "le boulot", "en": "work, a job (slang; bosser: to work)" }
  },
  {
  "id": "fr-79",
  "word": "un pote",
  "en": "a mate, a friend (slang)"
  },
  {
  "id": "fr-80",
  "word": "un gars (also un mec)",
  "en": "a guy (slang)",
  "was": { "word": "un gars", "en": "a guy (slang; also un mec)" }
  },
  {
  "id": "fr-81",
  "word": "un flic (verlan: un keuf)",
  "en": "a cop (slang)",
  "was": { "word": "un flic", "en": "a cop (slang; verlan: un keuf)" }
  },
  {
  "id": "fr-82",
  "word": "une caisse (also une bagnole)",
  "en": "a car (slang)",
  "was": { "word": "une caisse", "en": "a car (slang; also une bagnole)" }
  },
  {
  "id": "fr-83",
  "word": "des fringues",
  "en": "clothes (slang)"
  },
  {
  "id": "fr-84",
  "word": "s’éloigner de (Ils se sont éloignés de moi)",
  "en": "to drift away from, to move away from",
  "was": { "word": "s’éloigner de", "en": "to drift away from, to move away from (Ils se sont éloignés de moi)" }
  },
  {
  "id": "fr-85",
  "word": "le marché immobilier",
  "en": "the property market"
  },
  {
  "id": "fr-86",
  "word": "un couvre-feu",
  "en": "a curfew"
  },
  {
  "id": "fr-87",
  "word": "tuer",
  "en": "to kill"
  },
  {
  "id": "fr-88",
  "word": "être en colère contre (Je suis en colère contre lui)",
  "en": "to be angry at",
  "was": { "word": "être en colère contre", "en": "to be angry at (Je suis en colère contre lui)" }
  },
  {
  "id": "fr-89",
  "word": "je suis stressée (stressé for a man)",
  "en": "I am stressed",
  "was": { "word": "je suis stressée", "en": "I am stressed (stressé for a man)" }
  },
  {
  "id": "fr-90",
  "word": "blessant(e) (Ils disent des choses très blessantes)",
  "en": "hurtful",
  "was": { "word": "blessant(e)", "en": "hurtful (Ils disent des choses très blessantes)" }
  },
  {
  "id": "fr-91",
  "word": "ouvert(e) d’esprit (J’ai essayé d’être ouverte d’esprit)",
  "en": "open-minded",
  "was": { "word": "ouvert(e) d’esprit", "en": "open-minded (J’ai essayé d’être ouverte d’esprit)" }
  },
  {
  "id": "fr-92",
  "word": "son bras droit",
  "en": "his/her right-hand man (or woman)"
  },
  {
  "id": "fr-93",
  "word": "presque (C’est presque fini)",
  "en": "almost"
  },
  {
  "id": "fr-94",
  "word": "supprimer (J’ai supprimé le message)",
  "en": "to delete, to cancel"
  },
  {
  "id": "fr-95",
  "word": "une preuve (les preuves)",
  "en": "proof, evidence"
  },
  {
  "id": "fr-96",
  "word": "moi non plus (Si toi tu sais pas, alors moi non plus.)",
  "en": "me neither"
  },
  {
  "id": "fr-97",
  "word": "un effet secondaire (les effets secondaires)",
  "en": "a side effect"
  },
  {
  "id": "fr-98",
  "word": "avoir envie de (Je n’ai pas envie de sortir.)",
  "en": "to feel like, to want to"
  },
  {
  "id": "fr-99",
  "word": "sauf (Il n’y a personne sauf nous.)",
  "en": "except"
  },
  {
  "id": "fr-100",
  "word": "tromper quelqu’un (Ils aimaient tromper leur mari.)",
  "en": "to cheat on someone"
  },
  {
  "id": "fr-101",
  "word": "se disputer (Ils se disputaient beaucoup.)",
  "en": "to argue, to fight"
  },
  {
  "id": "fr-102",
  "word": "prendre soin de (Ma mère voulait prendre soin de mon père.)",
  "en": "to take care of"
  },
  {
  "id": "fr-103",
  "gone": true,
  "word": "aveugle (Il est aveugle.)",
  "en": "blind"
  },
  {
  "id": "fr-104",
  "gone": true,
  "word": "sourd (Il est un peu sourd.)",
  "en": "deaf"
  },
  {
  "id": "fr-105",
  "gone": true,
  "word": "un puits (les puits)",
  "en": "a well"
  },
  {
  "id": "fr-106",
  "gone": true,
  "word": "un trou",
  "en": "a hole"
  },
  {
  "id": "fr-107",
  "gone": true,
  "word": "une charrette (les charrettes)",
  "en": "a cart"
  },
  {
  "id": "fr-108",
  "word": "déçu, déçue (Elle était très déçue.)",
  "en": "disappointed"
  },
  {
  "id": "fr-109",
  "word": "manquer à quelqu’un (L’atmosphère apaisée du Mexique me manque.)",
  "en": "to be missed by someone (to miss)"
  },
  {
  "id": "fr-110",
  "gone": true,
  "word": "un colocataire, une colocataire (also une colocatrice)",
  "en": "a flatmate"
  },
  {
  "id": "fr-111",
  "word": "au milieu (au milieu de la nuit)",
  "en": "in the middle"
  }
];
