// Las piezas de inglés C1: 14 ciudades, 12 en cada una. Mismo formato que las francesas:
// lo que quieres decir | cómo se dice | un aviso. No son palabras sueltas: son trozos enteros, listos para usar.

const U = (id, ciudad, lat, lon, tema, texto) => ({ id, ciudad, lat, lon, nivel: "C1", tema, texto });

export default [
U("en1", "London", 51.51, -0.13, "Matizar", `
Yo diría que es algo más complicado que eso. | I'd argue it's a bit more complicated than that.
Hasta cierto punto sí, pero no es toda la historia. | To some extent, yes, but it's hardly the whole story.
Que yo sepa, nadie lo ha probado todavía. | As far as I'm aware, nobody has tried it yet.
Se suele sacar de quicio. | It tends to be blown out of proportion.
Dicho esto, entiendo que a la gente le moleste. | That said, I can see why it rubs people up the wrong way. | Británico: rub up the wrong way. En EE. UU., sin up.
No podría estar más de acuerdo. | I couldn't agree more.
No me convence del todo. | I'm not entirely convinced.
Se mire como se mire, es un riesgo. | Whichever way you look at it, it's a gamble.
Es discutible que haya servido de algo. | It's debatable whether it made any difference.
Pensándolo bien, tienes razón. | On reflection, you've got a point.
Algo de verdad hay en eso. | There's a grain of truth in that.
Lo dudo mucho, la verdad. | I very much doubt it, to be honest.`),

U("en2", "Brighton", 50.82, -0.14, "Charla británica", `
¿Te apetece un té? | Do you fancy a cuppa? | Fancy + -ing o nombre. Muy británico.
No puedo con mi alma. | I'm absolutely knackered. | Informal. Con un profesor, exhausted.
No me hace mucha gracia ir. | I can't say I'm keen on going.
Me quedé de piedra. | I was completely gobsmacked.
Qué detalle por tu parte. | That's ever so kind of you.
Tranquilo, no se acaba el mundo. | No worries, it's not the end of the world.
Se me fue por completo de la cabeza. | It completely slipped my mind.
Vamos a dejarlo por hoy. | Let's call it a day.
No es lo mío. | It's not really my cup of tea.
Ya me las apañaré. | I'll muddle through somehow.
Ella estaba que no cabía en sí. | She was over the moon about it.
Menos mal que trajiste paraguas. | Good job you brought an umbrella. | Good job + frase = menos mal que. Solo británico.`),

U("en3", "Bristol", 51.45, -2.59, "Cine y arte", `
La película te atrapa desde el primer plano. | The film grips you from the opening shot.
El guion deja mucho que desear. | The script leaves a lot to be desired.
Es una interpretación llena de matices. | It's a beautifully nuanced performance.
Tira demasiado de nostalgia. | It leans too heavily on nostalgia.
La fotografía quita el aliento. | The cinematography is breathtaking.
Está sobrevaloradísima. | It's vastly overrated.
No está a la altura del bombo que le dieron. | It doesn't live up to the hype.
La trama da un giro inesperado. | The plot takes an unexpected turn.
Se basa vagamente en una historia real. | It's loosely based on a true story.
Te hace dudar de lo que acabas de ver. | It makes you question what you've just seen.
Las dos horas se pasaron volando. | The two hours flew by.
Aborda un tema delicado con mucho tacto. | It tackles a sensitive subject with real tact.`),

U("en4", "Cardiff", 51.48, -3.18, "Esfuerzo", `
Esta temporada no han parado de crecer. | They've gone from strength to strength this season.
Nos costó arrancar. | We got off to a slow start.
Se vino abajo con la presión. | He crumbled under pressure.
Hay que estar a la altura del momento. | You've got to rise to the occasion.
Ella le dio la vuelta al partido. | She turned the match around.
Me dejé la piel. | I gave it everything I had.
Contra todo pronóstico, ganamos. | Against all the odds, we won.
La constancia gana al talento en bruto. | Consistency beats raw talent.
Tirar la toalla no es una opción. | Throwing in the towel isn't an option.
Van empatadísimos. | They're neck and neck.
En equipo doy lo mejor de mí. | I thrive in a team environment.
Fue por los pelos. | It was a close call.`),

U("en5", "Oxford", 51.75, -1.26, "Educación", `
Los exámenes premian la memoria más que el criterio. | Exams reward memory rather than judgement.
Te prepara para la vida fuera del aula. | It equips you for life beyond the classroom.
Me quedé atrás y tuve que ponerme al día. | I fell behind and had to catch up.
Me lo estudié todo la noche antes. | I crammed for it the night before.
Da por hecho que todos aprendemos igual. | It takes for granted that we all learn the same way.
Despierta la curiosidad. | It fosters curiosity.
Hay una brecha enorme entre unos colegios y otros. | There's a yawning gap between schools.
Aprobé por los pelos. | I just about scraped through the exam.
Una carrera no garantiza trabajo, ni mucho menos. | A degree is by no means a guarantee of work.
A la larga compensa. | It pays off in the long run.
Ella aprovechó al máximo cada oportunidad. | She made the most of every opportunity.
Me toca hincar los codos. | I need to knuckle down and revise. | Revise es estudiar para un examen. En EE. UU., study.`),

U("en6", "Birmingham", 52.48, -1.90, "Trabajo y dinero", `
Me gano la vida haciendo vídeos. | I make a living from making videos.
Cada vez cuesta más llegar a fin de mes. | It's getting harder to make ends meet.
Cuesta un ojo de la cara. | It costs an arm and a leg.
Estoy sopesando mis opciones. | I'm weighing up my options.
Trabaja por su cuenta, es su propio jefe. | He works freelance, so he's his own boss.
No compensa el lío. | It's not worth the hassle.
El negocio despegó de la noche a la mañana. | The business took off overnight.
Lee siempre la letra pequeña. | Always read the small print. | En EE. UU., fine print.
Recortaron gastos para mantenerse a flote. | They cut costs to stay afloat.
Cumplir los plazos es fundamental. | Meeting deadlines is crucial.
Ella aceptó más de lo que podía abarcar. | She took on more than she could handle.
Es un nicho con muchísimo futuro. | It's a niche market with huge potential.`),

U("en7", "Cambridge", 52.21, 0.12, "Ciencia y tecnología", `
La tecnología va más rápido que las leyes. | Technology is outpacing the law.
Plantea serias dudas éticas. | It raises serious ethical concerns.
Es un arma de doble filo. | It's a double-edged sword.
Dependemos demasiado de las pantallas. | We've become overly reliant on screens.
Ha transformado la manera en que creamos. | It has transformed the way we create.
Las pruebas son flojas, siendo generosos. | The evidence is shaky at best.
Aún está en pañales. | It's still in its infancy.
Los beneficios pesan más que los riesgos. | The benefits outweigh the risks.
Se quedará obsoleto en nada. | It'll be obsolete in no time.
Marcó un antes y un después. | It marked a turning point.
Nos facilita la vida, al menos en teoría. | It makes life easier, in theory at least.
Esto pide sentido común. | It calls for common sense.`),

U("en8", "Nottingham", 52.95, -1.15, "Lo justo", `
La ley no se aplica a todos por igual. | The law isn't applied evenly.
Hacer la vista gorda no ayuda. | Turning a blind eye doesn't help.
Hay que ir a la raíz del problema. | We need to tackle the root cause.
La distancia entre ricos y pobres aumenta. | The gap between rich and poor is widening.
Se salieron con la suya. | They got away with it.
No es un asunto de blanco o negro. | It's not a black-and-white issue.
La opinión pública está partida en dos. | Public opinion is split down the middle.
Alguien tiene que rendir cuentas. | Someone has to be held accountable.
Es solo la punta del iceberg. | It's only the tip of the iceberg.
Los más vulnerables se llevan la peor parte. | The most vulnerable bear the brunt.
Habría que endurecer las normas. | The rules ought to be tightened.
Es un paso en la buena dirección. | It's a step in the right direction.`),

U("en9", "Liverpool", 53.41, -2.98, "Música", `
Es una melodía pegadiza a más no poder. | It's an incredibly catchy tune.
El estribillo se te queda en la cabeza. | The chorus gets stuck in your head.
Mezcla géneros con total naturalidad. | It blends genres effortlessly.
En directo suenan todavía mejor. | They sound even better live.
Me pone los pelos de punta. | It gives me goosebumps.
Samplea un tema de los setenta. | It samples a track from the seventies.
Iba muy por delante de su tiempo. | He was way ahead of his time.
La letra toca la fibra. | The lyrics strike a chord.
Lo saqué de oído. | I picked it up by ear.
Ella ha influido en toda una generación. | She's influenced an entire generation.
Me dejó huella. | It left a lasting impression on me.
Hay que cogerle el gusto. | It's an acquired taste.`),

U("en10", "Manchester", 53.48, -2.24, "Ciudad", `
Es un barrio que empieza a despuntar. | It's an up-and-coming area.
Vivo a tiro de piedra del centro. | I live a stone's throw from the centre.
Está muy bien comunicado. | It's well connected by public transport.
Los alquileres están por las nubes. | Rents have gone through the roof.
Por la noche hay muchísimo ambiente. | The place is buzzing at night.
Con los años ha perdido su encanto. | It's lost its charm over the years.
Estaba hasta la bandera. | It was absolutely packed.
Me cuesta vivir tan a las afueras. | I find it a struggle living so far out.
Me crie en un pueblo. | I was brought up in a small town. | Brought up, más británico que raised.
Tiene sus altos y sus bajos. | It has its ups and downs.
El edificio se cae a pedazos. | The building is falling apart.
Estuvimos siglos en un atasco. | We got stuck in traffic for ages.`),

U("en11", "Leeds", 53.80, -1.55, "Cabeza y cuerpo", `
Me está pasando factura. | It's taking its toll on me.
Necesito desconectar un rato. | I need to switch off for a bit.
Estoy algo pachucho. | I'm feeling a bit under the weather.
Dormir bien lo cambia todo. | A good night's sleep makes all the difference.
No le des tantas vueltas. | Don't overthink it.
Intento buscar un equilibrio. | I try to strike a balance.
Me subió mucho la confianza. | It gave my confidence a real boost.
Me pone de los nervios. | It gets on my nerves.
Hay que cortarlo de raíz. | You have to nip it in the bud.
Me cuesta decir que no. | I struggle to say no.
Él acabó quemado. | He ended up burning out.
Poco a poco le voy cogiendo el truco. | I'm gradually getting the hang of it.`),

U("en12", "Newcastle", 54.98, -1.61, "Planeta", `
Se nos acaba el tiempo. | We're running out of time.
Todo suma. | Every little helps.
Hay que recortar las emisiones de forma drástica. | Emissions have to be cut drastically.
No es más que un parche. | It's nothing more than a quick fix.
El daño ya no se puede deshacer. | The damage can't be undone.
Muchas empresas se pintan de verde sin serlo. | Many companies are guilty of greenwashing.
Deberíamos predicar con el ejemplo. | We should lead by example.
Tiene consecuencias de largo alcance. | It has far-reaching consequences.
Hemos llegado a un punto crítico. | We've reached a tipping point.
Es más fácil decirlo que hacerlo. | It's easier said than done.
A la gente le cuesta cambiar de hábitos. | People are reluctant to change their habits.
A este paso no llegamos. | At this rate, we'll never make it.`),

U("en13", "Edinburgh", 55.95, -3.19, "Viajes e historia", `
Se remonta al siglo doce. | It dates back to the twelfth century.
Merece de sobra el desvío. | It's well worth the detour.
Queda fuera de las rutas de siempre. | It's off the beaten track.
Me abrió los ojos. | It was a real eye-opener.
Intenté pasar por uno de allí. | I tried to blend in with the locals.
Las fotos no le hacen justicia. | Photos don't do it justice.
Viajar abre la mente. | Travel broadens the mind.
Fuimos improvisando. | We played it by ear.
La ciudad rezuma historia. | The city is steeped in history.
Llevaba años muriéndome de ganas de ir. | I'd been itching to go for years.
El vuelo se retrasó por la niebla. | The flight was held up by fog.
Perdernos resultó ser lo mejor. | Getting lost turned out to be the best part.`),

U("en14", "Glasgow", 55.86, -4.25, "Defender una idea", `
Lo que más me llama la atención es la rapidez. | What strikes me most is the sheer speed of it.
Por poner un ejemplo, el transporte público. | To give you a concrete example, take public transport.
Eso me lleva a otro punto. | That brings me to another point.
Volviendo a lo que decías, no lo tengo tan claro. | Going back to what you said earlier, I'm not so sure.
En general, funciona. | By and large, it works.
No solo es caro: además hace daño. | Not only is it expensive, it's also harmful.
Bien mirado todo, sigo siendo optimista. | All things considered, I remain optimistic.
Dejando eso a un lado, está el tema del precio. | Leaving that aside, there's the question of cost.
Yo lo diría de otra manera. | I'd put it another way.
El artículo pone el acento en la salud. | The article places great emphasis on health.
Según la ponente, hay tres razones principales. | According to the speaker, there are three main reasons.
Al final, todo se reduce a las prioridades. | Ultimately, it all boils down to priorities.`),
];
