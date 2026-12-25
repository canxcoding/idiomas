// Una lección corta de gramática por ciudad: la regla, ejemplos, la trampa y seis huecos.
// Ejercicio: "frase con ___ | respuesta (o respuestas separadas por /) | pista". Si hay "·" en la pista, son opciones para elegir.

const G = (id, unidad, titulo, regla, ejemplos, trampa, ejercicios) => ({ id, unidad, titulo, regla, ejemplos, trampa, ejercicios });

export default [
G("g-etre-avoir", "fr1", "Être y avoir",
`**Être**: je suis, tu es, il est, on est, nous sommes, vous êtes, ils sont.
**Avoir**: j'ai, tu as, il a, on a, nous avons, vous avez, ils ont.
El sujeto se dice siempre: *je*, *tu*, *il*… En francés el verbo solo no basta, porque casi todas las formas suenan igual.`,
["J'ai dix-sept ans.", "Je suis en terminale.", "Il est très calme."],
"En italiano dices *sono* y *ho* sin sujeto. En francés, sin *je* la frase no existe.",
["Je ___ espagnol. | suis | être", "Tu ___ quel âge ? | as | avoir", "Ils ___ un chien. | ont | avoir", "On ___ en retard. | est | être", "Vous ___ d'où ? | êtes | être", "J'___ faim. | ai | tener hambre"]),

G("g-negacion", "fr2", "Decir que no, y de quién es",
`**Negar**: ne + verbo + pas. *Je ne sais pas.* En la calle el *ne* casi desaparece: *je sais pas*. En el examen, escríbelo.
Después de *pas*, los artículos un, une, des y du se quedan en **de**: *je n'ai pas de chien*.
**Posesivos**: mon père, ma mère, mes parents. Delante de vocal, siempre *mon*: *mon amie*.`,
["Je n'ai pas de frères.", "Mon amie habite à Lyon.", "Leur maison est grande."],
"*Leur* se parece a *loro*, pero en plural lleva s: *leurs parents*.",
["Je n'ai pas ___ sœur. | de | un · de · une", "___ amie est drôle. | Mon | Mon · Ma · Mes", "Il ___ travaille pas. | ne | negación", "C'est ___ mère (de él). | sa | son · sa · ses", "Je ne mange pas ___ viande. | de | de · de la · la", "Ils aiment ___ enfants. | leurs | leur · leurs · ses"]),

G("g-presente", "fr3", "El presente, y los verbos con se",
`Los verbos en **-er** (casi todos): je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent. Cuatro de las seis suenan igual: *parl*.
**Reflexivos**: je me lève, tu te lèves, il se lève, nous nous levons.
Muy usados e irregulares: je vais, je fais, je prends, je sors, je viens, je peux, je veux, je dois.`,
["Je me lève à sept heures.", "Ils parlent vite.", "Tu sors ce soir ?"],
"*Ils parlent* no se dice «parlen»: la **-ent** final del verbo es muda.",
["Je ___ couche tard. | me | se coucher", "Nous ___ au lycée. | allons | aller", "Tu ___ quoi ? | fais | faire", "Ils ___ le bus. | prennent | prendre", "Elle se ___ à huit heures. | lève | se lever", "Vous ___ français ? | parlez | parler"]),

G("g-partitivos", "fr4", "Du, de la, des: comer en francés",
`Si no cuentas cuánto, el francés lo dice: **du** pain (masculino), **de la** salade (femenino), **de l'**eau (vocal), **des** frites (plural).
Con cantidad, solo **de**: *un kilo de pommes*, *beaucoup de sel*, *un peu de lait*.
Con gustos, artículo normal: *j'aime le fromage*.`,
["Je prends du lait.", "Un verre d'eau.", "J'adore le chocolat."],
"En italiano dices *molta acqua*. En francés, **beaucoup d'eau**: siempre con *de*, nunca *beaucoup de l'eau*.",
["Je voudrais ___ pain. | du | du · de · le", "Il y a beaucoup ___ monde. | de | de · du · des", "Tu veux ___ salade ? | de la | du · de la · des", "J'aime ___ fromage. | le | du · le · de", "Un verre ___ eau. | d' / d’ | d' · de l' · du", "On mange ___ frites. | des | des · les · de"]),

G("g-futur-proche", "fr5", "Voy a… y acabo de…",
`**Futur proche**: aller + infinitivo, sin *à*. *Je vais manger*, no «je vais à manger».
**Passé récent**: venir de + infinitivo. *Je viens de manger* = acabo de comer.
Con las dos cosas ya hablas de ayer y de mañana sin saber más tiempos.`,
["On va partir.", "Je viens de rentrer.", "Tu vas voir."],
"*Vengo da Parigi* / *je viens de Paris*: cuidado, *je viens de* + verbo ya no es «venir», es «acabar de».",
["Je ___ sortir. | vais | ir a", "Il ___ d'arriver. | vient | acabar de", "On va ___ un film. | regarder | mirar", "Tu ___ faire quoi ? | vas | ir a", "Nous venons ___ manger. | de | acabar de", "Ils ___ partir demain. | vont | ir a"]),

G("g-lugar", "fr6", "Estar, ir, y el pequeño y",
`Ciudad: **à** Paris. País femenino (acaba en e): **en** France, en Espagne. Masculino: **au** Portugal. Plural: **aux** États-Unis.
À + le = **au**; à + les = **aux**. À la y à l' no cambian.
**Y** sustituye al lugar: *Tu vas au marché ? Oui, j'y vais.*
Órdenes: *prends*, *tourne* (sin s en los -er), *va*.`,
["J'habite en Espagne.", "J'y vais à pied.", "Tourne à gauche."],
"*Ci vado* = *j'**y** vais*. Mismo hueco, otra palabra: si te sale «ci», es el italiano.",
["Je vais ___ France. | en | en · à · au", "On va ___ cinéma. | au | à le · au · en", "Tu vas au lycée ? Oui, j'___ vais. | y | lugar", "___ la première rue. | Prends | prendre, tú", "Il habite ___ Lyon. | à | à · en · au", "Elle travaille ___ Portugal. | au | en · au · à"]),

G("g-jouer-faire", "fr7", "Jouer à, faire de, avoir mal à",
`Deportes con pelota o reglas: **jouer à** (au handball, aux cartes). Cualquier deporte: **faire de** (du vélo, de la natation).
Instrumentos: **jouer de** (de la guitare, du piano).
Dolor: **avoir mal à** (au dos, à la tête, aux jambes).
Tiempo que dura y sigue: **depuis** + presente. *Je joue depuis huit ans.*`,
["Je joue au handball.", "Elle fait de la natation.", "J'ai mal au dos."],
"En español «he jugado desde hace ocho años»; en francés, presente: *je joue depuis huit ans*.",
["Je joue ___ handball. | au | au · du · le", "Il joue ___ piano. | du | au · du · le", "J'ai mal ___ tête. | à la | à la · au · la", "On fait ___ vélo. | du | du · au · de", "J'habite ici ___ dix ans. | depuis | depuis · pendant · il y a", "Tu as mal ___ jambes ? | aux | aux · des · les"]),

G("g-pc-avoir", "fr8", "El pasado, primera parte",
`**Passé composé** = avoir en presente + participio. Sirve para «hice» y para «he hecho».
-er → **é** (mangé), -ir → **i** (fini, dormi), -re → **u** (perdu, vendu).
Los que más vas a usar no siguen la regla: fait, pris, mis, vu, lu, bu, eu, été, dit, écrit, ouvert, pu, voulu, dû.
En negativo, *pas* va en medio: *je n'ai pas vu*.`,
["J'ai pris des photos.", "On a perdu.", "Je n'ai pas compris."],
"*Ho preso* = *j'ai **pris***. *Ho fatto* = *j'ai **fait***. La máquina es la misma; el participio, no.",
["J'ai ___ une photo. | pris | prendre", "Il a ___ hier. | plu | pleuvoir", "On a ___ le match. | perdu | perdre", "Tu as ___ ce film ? | vu | voir", "Je n'ai pas ___ mes devoirs. | fait | faire", "Vous ___ mangé ? | avez | auxiliar"]),

G("g-pc-etre", "fr9", "El pasado, segunda parte",
`Van con **être** los verbos de ir, venir y cambiar de estado: aller, venir, arriver, partir, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, rentrer, devenir. Y **todos** los que llevan *se*: *je me suis levé*.
Con être el participio concuerda: *elle est parti**e***, *ils sont parti**s***.`,
["Je suis allé au cinéma.", "Elle est restée chez elle.", "On s'est bien amusés."],
"Coincide casi del todo con el italiano (*sono andato*). Excepción que pica: *ho/sono corso*, pero *j'**ai** couru*; *sono stato* → *j'**ai** été*.",
["Je ___ allé au match. | suis | auxiliar", "Elle est ___ hier. | partie | partir", "Ils ___ arrivés tard. | sont | auxiliar", "Je me ___ couché tôt. | suis | auxiliar", "On ___ mangé dehors. | a | auxiliar", "Marie est ___ en 2009. | née | naître"]),

G("g-imparfait", "fr10", "El imparfait",
`Se saca del *nous* del presente: nous **av**ons → j'**av**ais. Terminaciones: -ais, -ais, -ait, -ions, -iez, -aient. Solo falla être: **j'étais**.
Es tu «jugaba, era, había»: costumbres, descripciones, cómo estaban las cosas.
Lo oirás todo el rato: *c'était*, *il y avait*, *je voulais*.`,
["C'était génial.", "Il y avait du monde.", "J'allais à l'école à pied."],
"*Andavo, avevo, ero* → *j'allais, j'avais, j'étais*. La **v** del italiano no existe aquí.",
["C'___ super. | était | être", "J'___ dix ans. | avais | avoir", "On ___ à la plage tous les étés. | allait | aller", "Ils ___ beaucoup. | parlaient | parler", "Tu ___ quoi ? | faisais | faire", "Il y ___ trop de bruit. | avait | haber"]),

G("g-imp-pc", "fr11", "¿Hacía o hizo?",
`**Imparfait** = el decorado: qué tiempo hacía, qué estaba pasando, qué solías hacer.
**Passé composé** = lo que pasa y mueve la historia.
*Je dormais* (decorado) *quand tu as appelé* (pasa algo).
Pistas: *tous les jours, avant, d'habitude* → imparfait. *Hier, un jour, tout à coup* → passé composé.`,
["Il pleuvait, alors on est restés.", "Avant je jouais au foot, puis j'ai arrêté."],
"Va como en español: si dirías «hacía», imparfait; si dirías «hizo» o «ha hecho», passé composé.",
["Je ___ quand il est arrivé. | dormais | dormir", "Un jour, elle ___ de partir. | a décidé | décider", "Avant, on ___ ici. | habitait | habiter", "Tout à coup, il ___ à pleuvoir. | a commencé | commencer", "Il ___ beau, on est sortis. | faisait | faire", "Hier, j'___ un film. | ai vu | voir"]),

G("g-pronombres", "fr12", "Lo, la, le: dónde van",
`**Le, la, l', les** = lo, la, los (a quién, qué). **Lui, leur** = le, les (a él, a ellos).
Van delante del verbo: *je le prends*. Con infinitivo, delante del infinitivo: *je peux l'essayer*.
**En** sustituye *de* + algo: *j'en ai besoin*, *j'en veux deux*.
En las órdenes, detrás y con guion: *prends-le*, *demande-lui*.`,
["Je les achète d'occasion.", "Je lui ai acheté un cadeau.", "Tu en veux ?"],
"Italiano y español pegan el pronombre al final: *posso provarlo*. El francés no: *je peux **l'**essayer*.",
["Ce pull ? Je ___ prends. | le | le · lui · en", "Je ___ téléphone (a ella). | lui | la · lui · le", "Tu veux du pain ? Oui, j'___ veux. | en | le · en · y", "Je peux ___ essayer ? (la veste) | l' / l’ | la · l' · lui", "Je ___ ai dit (a ellos). | leur | leur · les · lui", "Ces chaussures, je ___ adore. | les | les · leur · en"]),

G("g-comparar", "fr13", "Más, menos, mejor",
`**Plus / moins / aussi** + adjetivo + **que**. *Elle est plus grande que moi.*
Con nombres: **plus de / moins de / autant de**. *Autant de travail que toi.*
Lo mejor: **meilleur** (con nombre: *un meilleur film*) y **mieux** (con verbo: *je joue mieux*).
**Il y a** deux ans = hace dos años (acabado). **Depuis** deux ans = desde hace dos años (sigue).`,
["C'est moins cher que l'autre.", "C'est le plus beau.", "Ça va mieux."],
"*Più bello **di** te* → *plus beau **que** toi*. Al comparar, nunca «de».",
["Il est plus grand ___ moi. | que | que · de · comme", "Je dors ___ qu'avant. | mieux | mieux · meilleur · bon", "C'est le ___ film de l'année. | meilleur | mieux · meilleur · plus bon", "J'ai autant ___ devoirs que toi. | de | de · que · des", "On est arrivés ___ deux jours. | il y a | il y a · depuis · pendant", "Elle est ___ rapide que lui (igual). | aussi | aussi · autant · si"]),

G("g-opinar", "fr14", "Opinar sin tropezar",
`*Je pense que, je crois que, je trouve que* + indicativo: *je pense qu'il **a** raison*.
En negativo, subjuntivo: *je ne pense pas qu'il **ait** raison*.
**Ce qui / ce que** = lo que. *Ce **qui** me plaît* (sujeto), *ce **que** j'aime* (objeto).
Para unir: d'abord, ensuite, en plus, par contre, pourtant, donc, c'est pour ça que.`,
["Ce qui me gêne, c'est le bruit.", "Je trouve ça injuste.", "Par contre, c'est cher."],
"*Però* → *mais* o *par contre*. *Quindi* → *donc*. *Anche* → *aussi*. Son los intrusos que más se cuelan hablando.",
["Ce ___ me plaît, c'est la mer. | qui | qui · que", "Ce ___ je veux, c'est dormir. | que | qui · que", "Je ne pense pas que ce ___ vrai. | soit | est · soit · sera", "C'est cher. ___, c'est joli. | Par contre | Par contre · Donc · D'abord", "Il pleut, ___ on reste. | donc | donc · pourtant · mais", "Je crois qu'il ___ raison. | a | a · ait · est"]),

G("g-relativos", "fr15", "Qui, que, où, dont",
`**Qui** = que, sujeto (después va el verbo): *un film qui fait peur*.
**Que** = que, objeto (después va una persona): *un film que j'adore*.
**Où** = donde y cuando: *la ville où je vis*, *le jour où je suis parti*.
**Dont** = de quien, del que, cuyo: *le film dont je t'ai parlé*.`,
["C'est une amie qui chante.", "Le livre que je lis.", "Le film dont tout le monde parle."],
"El italiano usa *che* para todo. El francés te obliga a decidir: ¿viene un verbo? *qui*. ¿Viene alguien? *que*.",
["C'est un film ___ fait rire. | qui | qui · que · dont", "Le livre ___ j'ai lu. | que | qui · que · où", "La ville ___ il habite. | où | où · dont · que", "Le film ___ je t'ai parlé. | dont | que · dont · qui", "Le jour ___ on s'est vus. | où | où · quand · que", "C'est l'actrice ___ j'admire. | que | qui · que · dont"]),

G("g-futur", "fr16", "El futuro de verdad",
`Infinitivo + **-ai, -as, -a, -ons, -ez, -ont**: je parler**ai**, tu finir**as**. Los en -re pierden la e: je prendr**ai**.
Raíces que hay que saberse: **ser-** (être), **aur-** (avoir), **ir-** (aller), **fer-** (faire), **pourr-**, **voudr-**, **devr-**, **verr-**, **viendr-**, **saur-**.
**Si** + presente, futuro: *s'il fait beau, on ira*.
Después de **quand**, futuro.`,
["On verra.", "Je serai là.", "Quand tu viendras, on sortira."],
"*Quando arrivo ti chiamo* → *quand j'**arriverai**, je t'appellerai*: los dos en futuro.",
["Demain, je ___ là. | serai | être", "On ___ en France. | ira | aller", "S'il ___ beau, on sortira. | fait | fait · fera · ferait", "Tu ___ le voir. | pourras | pouvoir", "Quand je ___ riche… | serai | être", "Ils ___ une surprise. | auront | avoir"]),

G("g-condicional", "fr17", "Si pudiera…",
`Raíz del futuro + terminaciones del imparfait: je ser**ais**, j'aur**ais**, on pourr**ait**, tu devr**ais**.
Para pedir con educación: *je voudrais*, *vous pourriez…?*
Hipótesis: **si + imparfait, condicional**. *Si j'avais le temps, je voyagerais.*
Proponer: *Et si on allait… ?*`,
["Tu devrais dormir.", "J'aimerais essayer.", "Si je pouvais, je viendrais."],
"*Se avessi tempo, andrei* lleva subjuntivo, igual que en español. El francés, no: *si j'**avais***. Ni «si j'aurais».",
["Je ___ un café. | voudrais | vouloir", "Tu ___ te reposer. | devrais | devoir", "Si j'___ de l'argent, je partirais. | avais | avais · aurais · ai", "On ___ aller au cinéma. | pourrait | pouvoir", "Si tu venais, ce ___ super. | serait | être", "Et si on ___ dehors ? | mangeait | manger"]),

G("g-subjuntivo", "fr18", "El subjuntivo, lo justo",
`Sale detrás de **il faut que**, **il est important que**, **avant que**, **pour que**, **bien que**, *je veux que*, *je ne pense pas que*.
Se saca de *ils* del presente: ils **prenn**ent → que je **prenn**e. Con -er suena igual que el presente.
Irregulares: que je **sois**, que j'**aie**, que je **fasse**, que j'**aille**, que je **puisse**, que je **sache**.
Con *j'espère que* y *même si*, indicativo.`,
["Il faut que tu viennes.", "Pour que ça marche.", "Bien qu'il soit tard."],
"*Spero che sia* → *j'espère que c'**est***. En francés esperar no pide subjuntivo.",
["Il faut que je ___ mes devoirs. | fasse | faire", "Il faut que tu ___ là. | sois | être", "J'espère qu'il ___ venir. | peut / pourra | pouvoir", "Pour qu'on ___ gagner. | puisse | pouvoir", "Il est important qu'ils ___ du temps. | aient | avoir", "Même si c'___ cher. | est | est · soit"]),

G("g-indirecto", "fr19", "Contar lo que dijo otro",
`**Il dit que**… Si el verbo está en pasado, todo baja un escalón: *« Je suis fatigué »* → *il a dit qu'il **était** fatigué*. *« Je viendrai »* → *il a dit qu'il **viendrait***.
Preguntas: *il m'a demandé **si** je venais*, *… **ce que** je faisais*.
Órdenes: *il m'a dit **de** venir*.
**En** = de eso. **Y** = en eso, a eso.`,
["Elle a dit qu'elle venait.", "Il m'a demandé si j'étais prêt.", "Dis-lui de m'appeler."],
"Este ejercicio **es** la mediación del examen: contar con tus palabras lo que pone o dice otro.",
["Il a dit qu'il ___ malade. | était | était · est · serait", "Elle m'a demandé ___ je voulais venir. | si | si · que · ce que", "Il m'a dit ___ attendre. | d' / d’ | d' · que · à", "Tu penses à l'examen ? J'___ pense. | y | y · en · le", "Il parle de son film ? Il ___ parle. | en | y · en · le", "Elle m'a demandé ce ___ je faisais. | que | que · qui · si"]),

G("g-gerundio", "fr20", "Sonar a B1",
`**En + -ant**: mientras o haciendo. *J'apprends en écoutant.* Se saca de *nous*: nous écout**ons** → écout**ant**.
**Être en train de** = estar haciendo algo ahora.
**Avant de** + infinitivo; **après avoir** + participio: *après avoir mangé, je suis sorti*.
Cuatro de estas en un texto de 120 palabras ya suben la nota.`,
["Je travaille en écoutant de la musique.", "Après avoir fini, on est sortis.", "Je suis en train de lire."],
"*Sto leggendo* → *je suis **en train de** lire*. No existe «je suis lisant».",
["J'écoute de la musique en ___. | marchant | marcher", "Je suis en train ___ cuisiner. | de | de · à · en", "Avant ___ partir, ferme la porte. | de | de · que · à", "Après ___ mangé, il a dormi. | avoir | avoir · être · avant", "Il s'est blessé en ___. | tombant | tomber", "Après ___ rentrée, elle a appelé. | être | être · avoir"]),
];
