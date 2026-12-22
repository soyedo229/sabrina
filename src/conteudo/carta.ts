export type Traducao = { codigo: string; lingua: string; paragrafos: string[]; dias: (n: string) => string }

export const carta: Traducao[] = [
  {
    codigo: 'pt',
    lingua: 'Português',
    paragrafos: [
      'Dizem que antigamente uma carta levava semanas para chegar. Atravessava floresta, rio e ponte no bolso de alguém cansado, e mesmo assim quem amava escrevia.',
      'Eu não tenho cavalo nem coruja. Tenho este castelo, que mandei bordar para você, e uma frase que precisei dizer em trinta línguas porque numa só não coube.',
      'Amo você em dia de festa e em dia de pijama. Se existisse um espelho que mostrasse o que a gente mais quer, eu ia me ver exatamente como estou agora: do seu lado.',
      'Fica comigo. O resto a gente inventa.',
    ],
    dias: (n) => `Já são ${n} dias, e eu contaria todos de novo.`,
  },
  {
    codigo: 'es',
    lingua: 'Español',
    paragrafos: [
      'Dicen que antes una carta tardaba semanas en llegar. Cruzaba bosques, ríos y puentes en el bolsillo de alguien cansado, y aun así quien amaba escribía.',
      'Yo no tengo caballo ni lechuza. Tengo este castillo, que mandé bordar para ti, y una frase que tuve que decir en treinta lenguas porque en una sola no cabía.',
      'Te amo en los días de fiesta y en los días de pijama. Si existiera un espejo que mostrara lo que más deseamos, me vería tal como estoy ahora: a tu lado.',
      'Quédate conmigo. Lo demás lo inventamos.',
    ],
    dias: (n) => `Ya son ${n} días, y los contaría todos otra vez.`,
  },
  {
    codigo: 'en',
    lingua: 'English',
    paragrafos: [
      'They say a letter once took weeks to arrive. It crossed forests, rivers and bridges in some tired rider’s pocket, and still, people in love wrote.',
      'I have no horse and no owl. I have this castle, embroidered for you, and one sentence I had to say in thirty languages because it would not fit in one.',
      'I love you on feast days and on pyjama days. If there were a mirror that showed what we want most, I would see myself just as I am now: beside you.',
      'Stay with me. We will make up the rest.',
    ],
    dias: (n) => `It has been ${n} days, and I would count them all again.`,
  },
  {
    codigo: 'fr',
    lingua: 'Français',
    paragrafos: [
      'On dit qu’autrefois une lettre mettait des semaines à arriver. Elle traversait forêts, rivières et ponts dans la poche d’un messager fatigué, et pourtant ceux qui aimaient écrivaient.',
      'Je n’ai ni cheval ni hibou. J’ai ce château, que j’ai fait broder pour toi, et une phrase que j’ai dû dire en trente langues parce qu’une seule ne suffisait pas.',
      'Je t’aime les jours de fête et les jours de pyjama. S’il existait un miroir qui montre ce que l’on désire le plus, je m’y verrais tel que je suis : à tes côtés.',
      'Reste avec moi. Le reste, on l’inventera.',
    ],
    dias: (n) => `Cela fait ${n} jours, et je les recompterais tous.`,
  },
  {
    codigo: 'it',
    lingua: 'Italiano',
    paragrafos: [
      'Dicono che un tempo una lettera impiegasse settimane ad arrivare. Attraversava boschi, fiumi e ponti nella tasca di qualcuno stanco, eppure chi amava scriveva.',
      'Io non ho né cavallo né gufo. Ho questo castello, che ho fatto ricamare per te, e una frase che ho dovuto dire in trenta lingue perché in una sola non ci stava.',
      'Ti amo nei giorni di festa e nei giorni di pigiama. Se esistesse uno specchio che mostra ciò che più desideriamo, mi vedrei proprio come sono ora: accanto a te.',
      'Resta con me. Il resto lo inventiamo.',
    ],
    dias: (n) => `Sono già ${n} giorni, e li riconterei tutti.`,
  },
]
