// Las catorce estructuras que separan un B2 de un C1. Mismo formato que la gramática francesa.
// Aquí casi todo es transformar: te doy la frase normal y tú la subes de nivel.

const G = (id, unidad, titulo, regla, ejemplos, trampa, ejercicios) => ({ id, unidad, titulo, regla, ejemplos, trampa, ejercicios });

export default [
G("e-hedging", "en1", "Hedging: decir sin pillarte los dedos",
`Un C1 no afirma a lo bruto. Mete un amortiguador: **It would seem that…**, **arguably**, **tends to**, **to some extent**, **is likely to**, **there is little doubt that…**
*Social media is bad* → *Social media tends to do more harm than good.*`,
["It would seem that things are improving.", "This is arguably his best film.", "Prices are likely to rise."],
"Uno por frase. «It would perhaps arguably seem» suena a miedo, no a nivel.",
["This is ___ the best album of the decade. (se podría decir) | arguably |", "Exams ___ to reward memory. (suelen) | tend |", "It ___ seem that nobody was told. | would |", "Prices are ___ to go up. (es probable) | likely |", "You're right to some ___. | extent |"]),

G("e-fancy-gerunds", "en2", "Verbo + ing, verbo + to",
`Cambian de sentido: **stop to smoke** (paro para fumar) / **stop smoking** (lo dejo). **Remember to call** (no olvides) / **remember calling** (me acuerdo de haberlo hecho). **Try to open** (inténtalo) / **try opening** (prueba a ver).
Después de preposición, siempre -ing: *I'm keen **on going***, *I look forward **to seeing** you*.`,
["I regret telling him.", "I regret to tell you…", "She's used to getting up early."],
"*I look forward to see you* es el error español número uno. Aquí *to* es preposición.",
["I look forward to ___ from you. | hearing | hear", "Do you fancy ___ out? | going | go", "Remember ___ the door when you leave. | to lock | lock", "I'm not used to ___ up so early. | getting | get", "I'll never forget ___ her for the first time. | meeting | meet"]),

G("e-participios", "en3", "Participle clauses",
`Comprimen dos frases en una. Activa: **-ing**. *Because he felt tired, he left* → ***Feeling** tired, he left.*
Pasiva: **participio**. ***Shot** in black and white, the film feels timeless.*
Algo anterior: **having + participio**. ***Having** finished, I went home.*`,
["Set in Bristol, the story follows two brothers.", "Not knowing what to say, I kept quiet."],
"Los dos trozos comparten sujeto. *Walking home, the rain started* dice que la lluvia iba andando.",
["___ in 1960, the film still feels modern. | Shot / Made / Filmed / Released | rodada", "Not ___ what to do, I called her. | knowing | know", "___ finished the script, she took a week off. | Having | haber", "___ from outside, the building looks abandoned. | Seen / Viewed | visto", "___ tired, he went to bed. | Feeling / Being | sentirse"]),

G("e-mixed", "en4", "Mixed conditionals",
`Mezclan tiempos: algo del pasado que cambia el presente. **If + had + participio, would + infinitivo**: *If I had trained harder, I **would be** playing today.*
Y al revés: **If + pasado, would have**: *If I **were** braver, I would have said it.*`,
["If she hadn't left, we'd still be friends.", "If I weren't so stubborn, I'd have asked for help."],
"Nunca *if I would have*. El *would* vive en la otra mitad.",
["If I ___ slept, I wouldn't be so tired now. | had | have", "If I had listened, I ___ be in this mess. | wouldn't / would not | would, negativo", "If he ___ taller, he would have made the team. | were / was | be", "If we had left earlier, we would ___ there by now. | be | estar", "If I spoke German, I would ___ taken the job. | have | haber"]),

G("e-inversion", "en5", "Inversion",
`Pones delante algo negativo o limitador y el orden pasa a ser de pregunta: **Never have I…**, **Rarely do we…**, **Not only did she…, but…**, **No sooner had I… than…**, **Only then did I…**, **Under no circumstances should you…**
Una por redacción. Es sal, no plato.`,
["Never have I seen such a mess.", "Only later did I realise.", "Not only is it cheap, but it also works."],
"Hace falta auxiliar: *Rarely **do** we see*, no «Rarely we see».",
["Never ___ I felt so tired. | have |", "Not only ___ she win, but she broke the record. | did |", "Rarely ___ teenagers read for pleasure. | do |", "No sooner had I sat down ___ the phone rang. | than |", "Only then ___ I understand. | did |"]),

G("e-cleft", "en6", "Cleft sentences",
`Parten la frase para poner el foco donde quieres. ***What** I need **is** time.* ***It was** the noise **that** bothered me.* ***All** I want **is**…* ***The reason** I left **was that**…*
Es la manera inglesa de subrayar sin levantar la voz.`,
["What worries me is the cost.", "It was only then that I noticed.", "All you have to do is ask."],
"*What* + frase + **is**. No metas otro sujeto: «What I need it is» no.",
["___ I really need is a break. | What |", "It was the ending ___ let me down. | that / which |", "___ I'm saying is that it's risky. | What / All |", "The ___ I called was to say sorry. | reason |", "It ___ only when I left that I understood. | was |"]),

G("e-pasivas", "en7", "Passive reporting",
`Para contar lo que se dice sin firmarlo: **It is said that he…** o, mejor, **He is said to…**
Si es anterior: **to have + participio**: *She is believed **to have left** the country.*
También: *is thought to, is expected to, is known to, is reported to*.`,
["The drug is thought to be safe.", "He is said to have written it in one night."],
"Es el tono exacto de un informe. En una charla con amigos, suena a telediario.",
["He is ___ to be a genius. (dicen) | said |", "The painting is believed to ___ been stolen. | have |", "It is widely ___ that sleep helps. (creer) | believed / thought / accepted |", "The company is expected ___ close. | to |", "She is reported to have ___ last night. | left / resigned | irse"]),

G("e-cond-inv", "en8", "Condicionales sin if",
`Registro formal. **Had** I known = if I had known. **Should** you need = if you need. **Were** I to… = if I were to…
Perfecto para cartas: *Should you require further information, please do not hesitate to contact me.*
Y otras maneras de decir si: **provided that**, **unless**, **as long as**, **otherwise**.`,
["Had we known, we would have waited.", "Were it not for you, I'd have given up."],
"En negativo no se contrae: ***Had I not** seen it*, nunca «Hadn't I».",
["___ you need any help, let me know. | Should |", "___ I known, I would have called. | Had |", "___ it not for music, I'd be lost. | Were |", "You can go, ___ you're back by ten. (siempre que) | provided / as long as / so long as |", "We won't win ___ we train. (a menos que) | unless |"]),

G("e-concesion", "en9", "Aunque, pero con clase",
`**Much as** I like it, I can't afford it. **However** hard I try… **Despite / in spite of** + nombre o -ing. **Even though** + frase. **…, albeit** slowly. **While** I agree…
*Despite the rain* sí; *despite it rained*, no.`,
["Much as I admire her, I disagree.", "Despite being tired, we played on.", "It worked, albeit briefly."],
"*Although* y *but* no van juntos: elige uno.",
["Much ___ I love it, it's too long. | as |", "___ being tired, she won. | Despite |", "___ hard I try, I can't sleep. | However |", "It's improving, ___ slowly. (aunque) | albeit / though |", "In ___ of the weather, we went. | spite |"]),

G("e-so-such", "en10", "So y such al principio",
`Para que se note la intensidad: ***So** crowded **was** the street that we turned back.* ***Such** was the noise **that** I left.*
Versión normal: *The street was **so** crowded that… / It was **such a** crowded street that…*
**So** + adjetivo. **Such** + (a) + nombre.`,
["Such is the pressure that many give up.", "It was such an odd place."],
"*So* nunca va con nombre: «so good film» no. *Such a good film*.",
["It was ___ a good night that nobody left. | such |", "___ loud was the music that I couldn't think. | So |", "___ was his anger that he walked out. | Such |", "I've never seen ___ beautiful streets. | such |", "She was so tired ___ she fell asleep. | that |"]),

G("e-relativas", "en11", "Relativas que resumen",
`**…, which** resume toda la frase anterior: *He quit, **which** surprised us all.*
**…, most of whom / both of which / none of whom**: *We met ten artists, **most of whom** were self-taught.*
**…, at which point**: y en ese momento. **…, in which case**: y en ese caso.`,
["I failed twice, neither of which was my fault.", "It may rain, in which case we'll stay in."],
"Después de coma, nunca *that*. Personas con preposición: *whom*.",
["She got the job, ___ made us very happy. | which |", "There were ten players, most of ___ were injured. | whom |", "It may snow, in ___ case we'll cancel. | which |", "He read two books, both of ___ were awful. | which |", "The lights went out, at which ___ everybody screamed. | point |"]),

G("e-modales", "en12", "Lo que debió de pasar",
`**must have** + participio = seguro que fue. **can't have** = imposible que fuera. **might / could have** = quizá. **should have** = debería, y no. **needn't have** = lo hizo y no hacía falta.
Al hablar: *must've, should've, can't have* → /ˈmʌstəv/, /ˈʃʊdəv/.`,
["She must have forgotten.", "He can't have seen us.", "You should have told me."],
"Lo contrario de *must have* es **can't have**, no «mustn't have».",
["He's not here. He must ___ left. | have |", "She ___ have known: nobody told her. (imposible) | can't / cannot / couldn't |", "You ___ have warned me! (debiste) | should / could / might |", "It ___ have been worse. (podría) | could / might |", "You needn't have ___ so much food. (traer) | brought |"]),

G("e-wish", "en13", "Wish, if only, it's time",
`Ahora: **I wish I knew** (pasado para hablar del presente). Antes: **I wish I had known**. Que otro cambie: **I wish you would listen**.
**It's (high) time we left**: ya va siendo hora. **I'd rather you didn't**: preferiría que no.`,
["If only I had more time.", "I'd rather you came tomorrow.", "It's high time we left."],
"*I wish I would* no existe. De ti mismo: *I wish I could*.",
["I wish I ___ more time. (ahora) | had | have", "I wish I ___ studied harder. (antes) | had |", "It's high time we ___. | left / went | irse", "I'd rather you ___ tell anyone. | didn't / did not | negativo", "I wish it ___ stop raining. | would |"]),

G("e-nominal", "en14", "Nominalisation",
`Convertir verbos en nombres sube el registro de golpe: *Prices rose, so people protested* → ***The rise in** prices **led to** protests.*
Parejas útiles: grow → growth, choose → choice, lack → a lack of, decide → decision, fail → failure, rely → reliance on.
Es la estructura de los informes y de la mediación escrita.`,
["There has been a sharp decline in sales.", "The lack of sleep affects concentration."],
"Uno o dos por párrafo. Si todo son nombres, nadie se entera.",
["There has been a sharp ___ in prices. (rise) | rise / increase |", "The ___ of trees is a problem. (faltar) | lack |", "Our ___ on phones is worrying. (rely) | reliance |", "Population ___ has slowed down. (grow) | growth |", "It led to the ___ of the project. (fail) | failure |"]),
];
