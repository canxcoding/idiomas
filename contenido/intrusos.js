// Los cruces entre italiano y francés. español | lo que se cuela | lo que va
export default `
pero | però | mais
también | anche | aussi
así que | quindi | donc
con | con | avec
sin | senza | sans
siempre | sempre | toujours
nunca | mai | jamais
ahora | adesso | maintenant
mañana | domani | demain
ayer | ieri | hier
después | dopo | après
antes | prima | avant
ya | già | déjà
muy | molto | très
mucho | molto | beaucoup
demasiado | troppo | trop
¿dónde? | dove | où
¿cuándo? | quando | quand
¿por qué? | perché | pourquoi
porque | perché | parce que
¿cuánto? | quanto | combien
yo tengo | ho | j'ai
yo soy | sono | je suis
quiero | voglio | je veux
puedo | posso | je peux
tengo que | devo | je dois
me gusta | mi piace | j'aime
algo | qualcosa | quelque chose
alguien | qualcuno | quelqu'un
nada | niente | rien
aquí | qui | ici
trabajo | lavoro | travail
semana | settimana | semaine
hoy | oggi | aujourd'hui
juntos | insieme | ensemble
todavía | ancora | encore
hermano | fratello | frère
dinero | soldi | argent
chico | ragazzo | garçon
comer | mangiare | manger
esta noche | stasera | ce soir
bastante | abbastanza | assez
`.trim().split("\n").map((l) => { const [es, it, fr] = l.split("|").map((s) => s.trim()); return { es, it, fr }; });
