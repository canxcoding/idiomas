// Las frases de francés: 20 ciudades, 16 frases en cada una.
// Cada línea es: lo que quieres decir | cómo se dice | un aviso (si hace falta).
// El orden importa: la frase 3 de París se llama "fr1-03" y su audio es audio/fr/fr1-03.mp3. Añade al final, no en medio.

const U = (id, ciudad, lat, lon, nivel, tema, texto) => ({ id, ciudad, lat, lon, nivel, tema, texto });

export default [
U("fr1", "Paris", 48.86, 2.35, "A1", "Decir quién eres", `
Me llamo Álex y tengo diecisiete años. | Je m'appelle Alex et j'ai dix-sept ans. | La edad se tiene: j'ai. Nunca «je suis».
Vengo de España, vivo cerca de Madrid. | Je viens d'Espagne, j'habite près de Madrid.
Estoy en el último curso del instituto. | Je suis en terminale. | Terminale es 2.º de Bachillerato.
¿Cómo te llamas? | Comment tu t'appelles ?
¿Cuántos años tienes? | Tu as quel âge ?
¿De dónde eres? | Tu viens d'où ?
¿Dónde vives? | Tu habites où ?
Tengo un perro, es muy tranquilo. | J'ai un chien, il est très calme.
Encantado, ¿y tú? | Enchanté, et toi ? | En femenino se escribe enchantée. Suena igual.
Aprendo francés desde hace poco. | J'apprends le français depuis peu de temps.
Todavía no hablo muy bien. | Je ne parle pas encore très bien.
¿Puedes repetir, por favor? | Tu peux répéter, s'il te plaît ?
¿Qué quiere decir eso? | Qu'est-ce que ça veut dire ?
¿Cómo se dice eso en francés? | Comment on dit ça en français ?
Más despacio, por favor. | Plus lentement, s'il te plaît.
No lo sé seguro, pero creo que sí. | Je ne suis pas sûr, mais je crois que oui.`),

U("fr2", "Lille", 50.63, 3.06, "A1", "Tu gente", `
Tengo una hermana mayor. | J'ai une grande sœur.
No tengo hermanos. | Je n'ai pas de frères et sœurs. | Después de pas va de, no des.
Mi padre trabaja en un taller. | Mon père travaille dans un garage.
Mis abuelos viven en el campo. | Mes grands-parents vivent à la campagne.
Mi primo vive en Francia. | Mon cousin vit en France.
Nos vemos una vez al año. | On se voit une fois par an. | On es «nosotros» en la calle. El verbo va como con il.
Nos llevamos muy bien. | On s'entend très bien.
Es alto y moreno, con el pelo rizado. | Il est grand et brun, avec les cheveux frisés.
Ella es muy divertida y un poco tímida. | Elle est très drôle et un peu timide.
¿Tienes hermanos? | Tu as des frères et sœurs ?
¿Cómo es tu mejor amigo? | Il est comment, ton meilleur ami ?
Él se parece a su madre. | Il ressemble à sa mère.
Mi amiga siempre me hace reír. | Mon amie me fait toujours rire. | Mon amie, no ma amie: delante de vocal.
Os echo de menos. | Vous me manquez. | Va al revés: «vosotros me faltáis».
Toda la familia viene en mayo. | Toute la famille vient en mai.
Dales recuerdos a tus padres. | Passe le bonjour à tes parents.`),

U("fr3", "Reims", 49.26, 4.03, "A1", "Un día cualquiera", `
Me levanto a las siete. | Je me lève à sept heures.
Desayuno deprisa y me voy. | Je prends vite mon petit-déjeuner et je pars.
Voy al instituto en autobús. | Je vais au lycée en bus.
Las clases empiezan a las ocho y cuarto. | Les cours commencent à huit heures et quart.
Como en casa a las tres. | Je mange à la maison à trois heures.
Por la tarde estudio dos horas. | L'après-midi, je révise pendant deux heures. | Para un examen, réviser. Étudier es cursar unos estudios.
Entreno tres veces por semana. | Je m'entraîne trois fois par semaine.
Saco al perro antes de cenar. | Je sors le chien avant de dîner.
Me acuesto tarde, hacia las doce. | Je me couche tard, vers minuit.
Entre semana nunca tengo tiempo. | Je n'ai jamais le temps en semaine.
¿A qué hora te levantas? | Tu te lèves à quelle heure ?
Normalmente escucho música de camino. | D'habitude, j'écoute de la musique sur le chemin.
A veces me echo la siesta. | Parfois, je fais la sieste.
Tengo sueño, duermo poco. | J'ai sommeil, je dors peu.
Los domingos no hago nada. | Le dimanche, je ne fais rien. | Le dimanche ya quiere decir «todos los domingos».
Me ducho y salgo pitando. | Je me douche et je file.`),

U("fr4", "Strasbourg", 48.58, 7.75, "A1", "Comer y pedir", `
Quería un café, por favor. | Je voudrais un café, s'il vous plaît.
Para mí, el plato del día. | Pour moi, le plat du jour.
¿Qué me recomienda? | Qu'est-ce que vous me conseillez ?
La cuenta, por favor. | L'addition, s'il vous plaît.
¿Se puede pagar con tarjeta? | On peut payer par carte ?
Una jarra de agua, por favor. | Une carafe d'eau, s'il vous plaît. | Es agua del grifo, gratis.
Soy alérgico a los frutos secos. | Je suis allergique aux fruits à coque. | Fruits secs son pasas y orejones.
No como carne. | Je ne mange pas de viande.
¿Queda pan? | Il reste du pain ?
Está riquísimo. | C'est délicieux.
Tengo hambre, ¿comemos algo? | J'ai faim, on mange quelque chose ?
Por la mañana tomo leche con cereales. | Le matin, je prends du lait avec des céréales.
¿Me pasas la sal? | Tu me passes le sel ?
He comido demasiado. | J'ai trop mangé.
Es más barato en el mercado. | C'est moins cher au marché.
Un kilo de manzanas y media docena de huevos. | Un kilo de pommes et une demi-douzaine d'œufs. | En plural, la f de œufs no suena.`),

U("fr5", "Dijon", 47.32, 5.04, "A1", "Gustos y planes", `
Me encanta el cine. | J'adore le cinéma.
No me gusta nada madrugar. | Je n'aime pas du tout me lever tôt.
Prefiero quedarme en casa. | Je préfère rester à la maison.
¿Qué vas a hacer este fin de semana? | Qu'est-ce que tu vas faire ce week-end ?
Voy a ver a unos amigos. | Je vais voir des amis. | Voir des amis, sin à.
Vamos a ir a un concierto. | On va aller à un concert.
Acabo de llegar. | Je viens d'arriver. | Acabar de se dice «venir de».
¿Te apetece venir? | Ça te dit de venir ?
Me apetece salir un rato. | J'ai envie de sortir un peu.
Con mucho gusto. | Avec plaisir.
Lo siento, no puedo, tengo entreno. | Désolé, je ne peux pas, j'ai entraînement.
¿Quedamos a las ocho delante del cine? | On se retrouve à huit heures devant le cinéma ?
Mañana te digo algo. | Je te tiens au courant demain.
Llego tarde, empezad sin mí. | Je suis en retard, commencez sans moi.
Depende del tiempo que haga. | Ça dépend du temps.
Tengo muchas ganas de verte. | J'ai hâte de te voir.`),

U("fr6", "Lyon", 45.76, 4.84, "A1", "Moverte por la ciudad", `
Perdone, ¿dónde está la estación? | Excusez-moi, où est la gare ?
¿Está lejos de aquí? | C'est loin d'ici ?
Sigue todo recto y gira a la derecha. | Va tout droit et tourne à droite. | Droit, recto: la t no suena. Droite, derecha: sí.
Está al lado de la panadería. | C'est à côté de la boulangerie.
Coge la segunda calle a la izquierda. | Prends la deuxième rue à gauche.
Hay una estación de metro enfrente. | Il y a une station de métro en face.
Ida y vuelta a París, por favor. | Un aller-retour pour Paris, s'il vous plaît.
¿De qué andén sale el tren? | Le train part de quel quai ?
El tren lleva veinte minutos de retraso. | Le train a vingt minutes de retard.
¿Cuánto se tarda andando? | Ça prend combien de temps à pied ?
Me he perdido. | Je suis perdu.
Voy en bici todos los días. | J'y vais à vélo tous les jours. | Y es «allí»: en francés no se puede quitar.
Hay que cambiar en la próxima estación. | Il faut changer à la prochaine station.
¿Este sitio está libre? | Cette place est libre ?
Vivo en el tercer piso. | J'habite au troisième étage.
Por aquí no hay nada abierto. | Il n'y a rien d'ouvert par ici.`),

U("fr7", "Grenoble", 45.19, 5.72, "A2", "Deporte y cuerpo", `
Juego al balonmano desde hace ocho años. | Je joue au handball depuis huit ans.
Juego de lateral izquierdo. | Je joue arrière gauche.
Hemos ganado de dos goles. | On a gagné de deux buts.
Perdimos en el último minuto. | On a perdu à la dernière minute.
Me duele la rodilla. | J'ai mal au genou.
Me torcí el tobillo entrenando. | Je me suis tordu la cheville à l'entraînement.
Me duele la cabeza desde ayer. | J'ai mal à la tête depuis hier.
Necesito descansar unos días. | J'ai besoin de me reposer quelques jours.
¿Qué te pasa? | Qu'est-ce qui t'arrive ?
Tengo un buen resfriado. | J'ai un gros rhume.
Hay que calentar antes del partido. | Il faut s'échauffer avant le match.
Estoy en forma, pero me falta resistencia. | Je suis en forme, mais je manque d'endurance.
¿Haces deporte? | Tu fais du sport ?
Mi equipo entrena al aire libre. | Mon équipe s'entraîne en plein air.
Me da miedo lesionarme. | J'ai peur de me blesser.
Lo importante es no rendirse. | L'important, c'est de ne pas abandonner.`),

U("fr8", "Nice", 43.70, 7.27, "A2", "Vacaciones y buen tiempo", `
En verano hace mucho calor. | Il fait très chaud en été.
Ayer llovió todo el día. | Hier, il a plu toute la journée.
Mañana va a hacer buen tiempo. | Demain, il va faire beau.
He reservado una habitación para dos noches. | J'ai réservé une chambre pour deux nuits.
Pasamos una semana junto al mar. | On a passé une semaine au bord de la mer.
Visitamos el casco antiguo. | On a visité la vieille ville.
Perdí las llaves en la playa. | J'ai perdu mes clés à la plage.
Hice un montón de fotos. | J'ai pris plein de photos. | Las fotos se «toman»: prendre.
Nunca he visto la nieve. | Je n'ai jamais vu la neige.
¿Ya has visitado Francia? | Tu as déjà visité la France ?
Comimos marisco en el puerto. | On a mangé des fruits de mer sur le port.
Me dejé el cargador en casa. | J'ai oublié mon chargeur à la maison.
El viaje duró seis horas. | Le voyage a duré six heures.
Dormimos en una tienda de campaña. | On a dormi sous la tente.
Me ha encantado este sitio. | J'ai adoré cet endroit.
Hace viento, coge un abrigo. | Il y a du vent, prends un manteau.`),

U("fr9", "Marseille", 43.30, 5.37, "A2", "Contar lo que hiciste", `
Fuimos al cine el viernes. | On est allés au cinéma vendredi.
Volví a casa a medianoche. | Je suis rentré à minuit.
Mi primo vino a verme. | Mon cousin est venu me voir.
Se fueron sin decir nada. | Ils sont partis sans rien dire.
Nací en un pueblo pequeño. | Je suis né dans un petit village.
Me quedé en casa todo el fin de semana. | Je suis resté chez moi tout le week-end.
Primero comimos y después salimos. | D'abord on a mangé, et après on est sortis. | Manger va con avoir; sortir, con être.
Me caí de la bici. | Je suis tombé de vélo.
¿Qué hiciste ayer? | Qu'est-ce que tu as fait hier ?
Nos lo pasamos muy bien. | On s'est bien amusés.
Llegamos justo a tiempo. | On est arrivés juste à temps.
De repente se fue la luz. | Tout à coup, il y a eu une coupure de courant.
No te lo vas a creer. | Tu ne vas pas me croire.
Al final todo salió bien. | Finalement, tout s'est bien passé.
Me levanté tarde y perdí el autobús. | Je me suis levé tard et j'ai raté le bus.
Subimos hasta arriba del todo. | On est montés tout en haut.`),

U("fr10", "Montpellier", 43.61, 3.88, "A2", "Estudios", `
Este año me presento a la selectividad. | Cette année, je passe le bac. | Passer un examen es presentarse. Aprobar es réussir.
He aprobado el examen de matemáticas. | J'ai réussi mon examen de maths.
He suspendido, pero puedo recuperar. | J'ai raté, mais je peux aller au rattrapage.
Mi asignatura favorita es la historia. | Ma matière préférée, c'est l'histoire.
Me manejo bien con los idiomas. | Je suis à l'aise en langues.
Se me dan fatal las mates. | Je suis nul en maths.
Tengo que sacar buena nota. | Je dois avoir une bonne note.
De pequeño quería ser piloto. | Enfant, je voulais être pilote.
El año que viene voy a la universidad. | L'année prochaine, je vais à la fac.
Todavía no sé qué estudiar. | Je ne sais pas encore quoi faire comme études.
Antes iba a clase andando. | Avant, j'allais en cours à pied.
Teníamos un profesor increíble. | On avait un prof incroyable.
Mi instituto era muy pequeño. | Mon lycée était tout petit.
¿Qué te gustaría hacer después? | Qu'est-ce que tu voudrais faire après ?
Estoy hasta arriba de deberes. | Je croule sous les devoirs.
Me cuesta concentrarme. | J'ai du mal à me concentrer.`),

U("fr11", "Toulouse", 43.60, 1.44, "A2", "Antes y ahora", `
Estaba durmiendo cuando me llamaste. | Je dormais quand tu m'as appelé.
Llovía, así que nos quedamos dentro. | Il pleuvait, alors on est restés à l'intérieur.
Antes no me gustaba leer. | Avant, je n'aimais pas lire.
Empecé con la guitarra el año pasado. | J'ai commencé la guitare l'année dernière.
He dejado el fútbol. | J'ai arrêté le foot.
Con diez años vivía en otro barrio. | Quand j'avais dix ans, j'habitais dans un autre quartier.
Todos los veranos íbamos al pueblo. | Tous les étés, on allait au village.
Un día decidí cambiar. | Un jour, j'ai décidé de changer.
Las cosas han cambiado mucho. | Les choses ont beaucoup changé.
Ya no es como antes. | Ce n'est plus comme avant.
Me acuerdo muy bien de aquel día. | Je me souviens très bien de ce jour-là.
En aquella época no había móviles. | Il n'y avait pas de portables à l'époque.
Mientras cocinaba, ponía música. | Pendant que je cuisinais, je mettais de la musique.
Estaba a punto de salir. | J'étais sur le point de sortir.
Me di cuenta de que me había equivocado. | Je me suis rendu compte que je m'étais trompé.
Echo de menos aquellos años. | Ces années me manquent.`),

U("fr12", "Bordeaux", 44.84, -0.58, "A2", "Comprar", `
¿Cuánto cuesta? | C'est combien ?
Me lo llevo. | Je le prends.
¿Me lo puedo probar? | Je peux l'essayer ?
Me queda grande. | C'est trop grand pour moi.
¿Lo tiene en otra talla? | Vous l'avez dans une autre taille ?
Los probadores están al fondo. | Les cabines sont au fond.
Solo estoy mirando, gracias. | Je regarde juste, merci.
Le he comprado un regalo. | Je lui ai acheté un cadeau.
Se lo doy mañana, a ella. | Je le lui donne demain.
Estaba rebajado. | C'était en solde.
Quería devolver esta camiseta. | Je voudrais rendre ce tee-shirt.
¿Me puede hacer un descuento? | Vous pouvez me faire une remise ?
Las compro de segunda mano. | Je les achète d'occasion.
Te queda muy bien. | Ça te va très bien.
No lo necesito. | Je n'en ai pas besoin. | Avoir besoin de quelque chose → en.
Pregúntale a ella. | Demande-lui. | Lui vale para él y para ella.`),

U("fr13", "La Rochelle", 46.16, -1.15, "A2", "Casa, y lo que no funciona", `
Mi habitación es más pequeña que la tuya. | Ma chambre est plus petite que la tienne.
Es el piso más luminoso del edificio. | C'est l'appartement le plus lumineux de l'immeuble.
El grifo no funciona. | Le robinet ne marche pas.
¿Puede venir a arreglarlo? | Vous pouvez venir le réparer ?
Se ha roto la lavadora. | La machine à laver est en panne.
Comparto habitación con mi hermano. | Je partage ma chambre avec mon frère.
El barrio es tranquilo, pero está lejos de todo. | Le quartier est calme, mais c'est loin de tout.
Prefiero vivir en la ciudad que en el campo. | Je préfère vivre en ville plutôt qu'à la campagne.
Cuesta tanto como el otro. | Ça coûte autant que l'autre.
Así está mucho mejor. | C'est beaucoup mieux comme ça. | Mieux va con verbos; meilleur, con nombres.
Los vecinos hacen mucho ruido. | Les voisins font beaucoup de bruit.
Hay que sacar la basura. | Il faut sortir les poubelles.
No encuentro el enchufe. | Je ne trouve pas la prise.
El alquiler es demasiado caro. | Le loyer est trop cher.
Nos mudamos hace dos años. | On a déménagé il y a deux ans. | Hace dos años: il y a. Desde hace dos años: depuis.
Ponte a gusto, estás en tu casa. | Mets-toi à l'aise, fais comme chez toi.`),

U("fr14", "Nantes", 47.22, -1.55, "B1", "Dar tu opinión", `
En mi opinión, es una buena idea. | À mon avis, c'est une bonne idée.
Creo que tienes razón. | Je pense que tu as raison.
No estoy nada de acuerdo. | Je ne suis pas du tout d'accord.
Depende, hay ventajas e inconvenientes. | Ça dépend, il y a des avantages et des inconvénients.
Por un lado es práctico, por otro es caro. | D'un côté c'est pratique, de l'autre c'est cher.
Por eso prefiero esperar. | C'est pour ça que je préfère attendre.
No creo que sea tan fácil. | Je ne pense pas que ce soit si facile. | Je pense que + indicativo. En negativo, subjuntivo.
Sin embargo, hay un problema. | Pourtant, il y a un problème.
Además, es gratis. | En plus, c'est gratuit.
Lo que me molesta es el ruido. | Ce qui me gêne, c'est le bruit.
Me parece injusto. | Je trouve ça injuste.
Hablando de eso, ¿has visto las noticias? | En parlant de ça, tu as vu les infos ?
¿Tú qué opinas? | Qu'est-ce que tu en penses ?
No tiene nada que ver. | Ça n'a rien à voir.
En resumen, vale la pena. | En résumé, ça vaut le coup.
Entiendo tu punto de vista, pero no lo comparto. | Je comprends ton point de vue, mais je ne le partage pas.`),

U("fr15", "Rennes", 48.11, -1.68, "B1", "Cine y música", `
Es una película que hace pensar. | C'est un film qui fait réfléchir.
Es el director que más admiro. | C'est le réalisateur que j'admire le plus.
Es el barrio donde se rodó la película. | C'est le quartier où le film a été tourné.
Es la canción de la que te hablé. | C'est la chanson dont je t'ai parlé.
La historia transcurre en los años ochenta. | L'histoire se passe dans les années quatre-vingt.
Va de una familia que lo pierde todo. | Ça parle d'une famille qui perd tout.
Los actores actúan de maravilla. | Les acteurs jouent super bien.
El final me decepcionó un poco. | La fin m'a un peu déçu.
Te la recomiendo sin dudarlo, la peli. | Je te le conseille sans hésiter, ce film.
Engancha desde la primera escena. | Ça accroche dès la première scène.
La vi en versión original con subtítulos. | Je l'ai vu en version originale sous-titrée.
Lo que más me gusta es la luz. | Ce que je préfère, c'est la lumière.
Estoy montando un vídeo. | Je suis en train de monter une vidéo.
¿Qué tipo de música escuchas? | Tu écoutes quel genre de musique ?
Este tema se me queda en la cabeza. | Ce morceau me reste en tête.
Se nota que le apasiona. | On sent que ça le passionne.`),

U("fr16", "Brest", 48.39, -4.49, "B1", "Lo que viene", `
El año que viene viviré en otra ciudad. | L'année prochaine, je vivrai dans une autre ville.
Te llamaré cuando llegue. | Je t'appellerai quand j'arriverai. | Después de quand va futuro, no subjuntivo.
Si hace bueno, iremos a la playa. | S'il fait beau, on ira à la plage.
Si apruebo, lo celebraremos. | Si je réussis, on fêtera ça.
Un día haré una película. | Un jour, je ferai un film.
Habrá que tener paciencia. | Il faudra être patient.
Dentro de diez años todo será distinto. | Dans dix ans, tout sera différent.
Nos veremos en primavera. | On se verra au printemps.
No sé si podré ir. | Je ne sais pas si je pourrai venir.
En cuanto termine, te escribo. | Dès que j'aurai fini, je t'écrirai.
Espero que todo vaya bien. | J'espère que tout ira bien. | Espérer que + indicativo.
Habrá menos trabajo en ese sector. | Il y aura moins de travail dans ce secteur.
Pienso estudiar en Madrid. | Je compte étudier à Madrid.
Me sacaré el carné este verano. | Je passerai le permis cet été.
Haré todo lo que pueda. | Je ferai de mon mieux.
Ya veremos. | On verra bien.`),

U("fr17", "Saint-Malo", 48.65, -2.01, "B1", "Consejos y deseos", `
Me gustaría vivir en el extranjero. | J'aimerais vivre à l'étranger.
Deberías descansar un poco. | Tu devrais te reposer un peu.
Yo que tú, hablaría con ella. | À ta place, je lui parlerais.
¿Podría ayudarme, por favor? | Vous pourriez m'aider, s'il vous plaît ?
Si tuviera más tiempo, leería más. | Si j'avais plus de temps, je lirais davantage. | Si + imparfait. Nunca condicional detrás de si.
Sería una pena no ir. | Ce serait dommage de ne pas y aller.
¿Y si diéramos una vuelta? | Et si on allait faire un tour ?
Podríamos vernos el sábado. | On pourrait se voir samedi.
Más vale prevenir que curar. | Il vaut mieux prévenir que guérir.
Habría que avisarles. | Il faudrait les prévenir.
Te aconsejo reservar con tiempo. | Je te conseille de réserver à l'avance.
Si pudiera, me iría mañana mismo. | Si je pouvais, je partirais dès demain.
¿Qué harías en mi lugar? | Qu'est-ce que tu ferais à ma place ?
Ni se me pasaría por la cabeza. | Ça ne me viendrait même pas à l'idée.
Me haría ilusión, pero no puedo. | Ça me ferait plaisir, mais je ne peux pas.
No te preocupes, todo se arregla. | Ne t'inquiète pas, tout s'arrange.`),

U("fr18", "Rouen", 49.44, 1.10, "B1", "El mundo de fuera", `
Tenemos que reducir los residuos. | Il faut qu'on réduise nos déchets.
Es importante que todo el mundo participe. | Il est important que tout le monde participe.
Las redes ocupan demasiado sitio en nuestra vida. | Les réseaux sociaux prennent trop de place dans nos vies.
Según un estudio reciente, los jóvenes leen menos. | Selon une étude récente, les jeunes lisent moins.
El transporte público debería ser gratis. | Les transports en commun devraient être gratuits.
Cada vez más gente compra ropa usada. | De plus en plus de gens achètent des vêtements d'occasion.
La contaminación es un problema grave. | La pollution est un problème grave.
Me alegra que lo menciones. | Ça me fait plaisir que tu en parles.
Hay que actuar antes de que sea tarde. | Il faut agir avant qu'il soit trop tard.
Aunque es difícil, merece la pena. | Même si c'est difficile, ça vaut la peine. | Même si + indicativo. Bien que + subjuntivo.
No es seguro que funcione. | Je ne suis pas sûr que ça marche.
Gracias a la tecnología, todo va más rápido. | Grâce à la technologie, tout va plus vite.
Por culpa del ruido no he dormido. | À cause du bruit, je n'ai pas dormi.
La inteligencia artificial cambiará muchos oficios. | L'intelligence artificielle va changer beaucoup de métiers.
No basta con hablar, hay que actuar. | Il ne suffit pas de parler, il faut agir.
Cada uno puede poner su granito de arena. | Chacun peut apporter sa pierre à l'édifice.`),

U("fr19", "Tours", 47.39, 0.69, "B1", "Cartas y recados", `
Le escribo para pedir información. | Je vous écris pour demander des renseignements.
A la espera de su respuesta, un cordial saludo. | Dans l'attente de votre réponse, cordialement.
Gracias por tu mensaje, me ha alegrado mucho. | Merci pour ton message, ça m'a fait très plaisir.
Perdona por no haber contestado antes. | Désolé de ne pas avoir répondu plus tôt.
Me dijo que llegaría tarde. | Il m'a dit qu'il serait en retard.
Ella me preguntó si quería ir. | Elle m'a demandé si je voulais venir.
¿Qué tal todo por allí? | Comment ça se passe chez vous ?
Le adjunto el documento. | Vous trouverez le document en pièce jointe.
¿Podrías darme más detalles? | Tu pourrais me donner plus de détails ?
Me apunto al viaje. | Je m'inscris au voyage.
Me temo que no podré estar. | Je crains de ne pas pouvoir être là.
Lo he hablado con mis padres. | J'en ai parlé avec mes parents. | Parler de → en.
Pienso en ello todos los días. | J'y pense tous les jours. | Penser à → y.
Tengo tres, ¿quieres uno? | J'en ai trois, tu en veux un ?
Dile que luego le llamo. | Dis-lui que je le rappelle plus tard.
Un beso, hasta pronto. | Je t'embrasse, à bientôt.`),

U("fr20", "Versailles", 48.80, 2.12, "B1", "Defenderte en el examen", `
Voy a hablarles de un tema que me interesa mucho. | Je vais vous parler d'un sujet qui m'intéresse beaucoup.
En primer lugar, hay que entender el problema. | Tout d'abord, il faut comprendre le problème.
Después me gustaría hablar de las ventajas. | Ensuite, j'aimerais parler des avantages.
Por ejemplo, en mi instituto ya está prohibido. | Par exemple, dans mon lycée, c'est déjà interdit.
Para terminar, diría que es cuestión de equilibrio. | Pour conclure, je dirais que c'est une question d'équilibre.
El texto habla de los jóvenes y el deporte. | Le texte parle des jeunes et du sport.
El autor explica que la situación mejora. | L'auteur explique que la situation s'améliore.
Perdone, no he entendido la pregunta. | Pardon, je n'ai pas compris la question.
¿Podría repetir la pregunta? | Vous pourriez répéter la question ?
Lo que quiero decir es que nos afecta a todos. | Ce que je veux dire, c'est que tout le monde est concerné.
Déjeme pensar un segundo. | Laissez-moi réfléchir une seconde.
¿Estás de acuerdo conmigo? | Tu es d'accord avec moi ?
Tienes razón, pero también hay que pensar en el precio. | Tu as raison, mais il faut aussi penser au prix.
¿Y si hiciéramos las dos cosas? | Et si on faisait les deux ?
Vale, entonces quedamos en eso. | Bon, on fait comme ça alors.
He olvidado la palabra, es para abrir botellas. | J'ai oublié le mot, c'est pour ouvrir les bouteilles. | Rodear la palabra que falta también puntúa.`),
];
