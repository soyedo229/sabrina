export type Idioma = {
  nome: string
  codigo: string
  frase: string
  fala: string
  nota?: string
  rtl?: boolean
}

// Uma janela do castelo para cada item. A primeira é a janela em forma de coração.
export const idiomas: Idioma[] = [
  { nome: 'Português', codigo: 'pt', frase: 'Eu te amo', fala: 'essa você já sabe', nota: 'A janela do coração é a da língua em que eu digo todo dia.' },
  { nome: 'Latim', codigo: 'la', frase: 'Te amo', fala: 'tê á-mo', nota: 'Igualzinho ao nosso, só que com dois mil anos a mais.' },
  { nome: 'Inglês antigo', codigo: 'ang', frase: 'Ic lufie þē', fala: 'itch lú-vie thê', nota: 'A língua de Beowulf. Aquele þ é uma runa que sobrou no alfabeto.' },
  { nome: 'Nórdico antigo', codigo: 'non', frase: 'Ek ann þér', fala: 'ek ann thiér', nota: 'Era assim que se dizia nas sagas dos vikings.' },
  { nome: 'Galês', codigo: 'cy', frase: 'Rwy’n dy garu di', fala: 'rúin dâ gá-ri di', nota: 'A língua do país onde nasce o rio que tem o seu nome.' },
  { nome: 'Irlandês', codigo: 'ga', frase: 'Tá grá agam duit', fala: 'tó gró á-gam ditch', nota: 'Ao pé da letra: tenho em mim um amor para você.' },
  { nome: 'Gaélico escocês', codigo: 'gd', frase: 'Tha gaol agam ort', fala: 'rá gâl á-cam orst', nota: 'Ao pé da letra: há um amor meu sobre você.' },
  { nome: 'Inglês', codigo: 'en', frase: 'I love you', fala: 'ai lâv iú' },
  { nome: 'Francês', codigo: 'fr', frase: 'Je t’aime', fala: 'jê tém' },
  { nome: 'Espanhol', codigo: 'es', frase: 'Te quiero', fala: 'te quiê-ro', nota: 'Quer dizer “te amo” e também “te quero”. Vale pelos dois.' },
  { nome: 'Italiano', codigo: 'it', frase: 'Ti amo', fala: 'ti á-mo' },
  { nome: 'Alemão', codigo: 'de', frase: 'Ich liebe dich', fala: 'ich lí-be dich' },
  { nome: 'Holandês', codigo: 'nl', frase: 'Ik hou van jou', fala: 'ik ráu fan iáu' },
  { nome: 'Sueco', codigo: 'sv', frase: 'Jag älskar dig', fala: 'iá él-skar dêi' },
  { nome: 'Islandês', codigo: 'is', frase: 'Ég elska þig', fala: 'iég él-ska thig' },
  { nome: 'Finlandês', codigo: 'fi', frase: 'Minä rakastan sinua', fala: 'mí-na rá-kas-tan sí-nua' },
  { nome: 'Polonês', codigo: 'pl', frase: 'Kocham cię', fala: 'kó-ram tchiê' },
  { nome: 'Tcheco', codigo: 'cs', frase: 'Miluji tě', fala: 'mí-lu-ii tié' },
  { nome: 'Romeno', codigo: 'ro', frase: 'Te iubesc', fala: 'te iu-bésk' },
  { nome: 'Húngaro', codigo: 'hu', frase: 'Szeretlek', fala: 'sé-ret-lek', nota: 'Uma palavra só dá conta do eu, do te e do amo.' },
  { nome: 'Russo', codigo: 'ru', frase: 'Я тебя люблю', fala: 'iá ti-biá liu-bliú' },
  { nome: 'Grego', codigo: 'el', frase: 'Σ’ αγαπώ', fala: 'sa-ga-pó' },
  { nome: 'Turco', codigo: 'tr', frase: 'Seni seviyorum', fala: 'se-ní se-ví-io-rum' },
  { nome: 'Árabe', codigo: 'ar', frase: 'أُحِبُّكِ', fala: 'u-híb-bu-ki', nota: 'Esse finalzinho, “ki”, só se usa falando com uma mulher.', rtl: true },
  { nome: 'Hebraico', codigo: 'he', frase: 'אני אוהב אותך', fala: 'a-ní o-rêv o-tárr', rtl: true },
  { nome: 'Hindi', codigo: 'hi', frase: 'मैं तुमसे प्यार करता हूँ', fala: 'mém túm-se piár kár-ta rum' },
  { nome: 'Japonês', codigo: 'ja', frase: '愛してる', fala: 'ai-shi-tê-ru', nota: 'No Japão quase não se diz em voz alta. É guardada para quando importa.' },
  { nome: 'Coreano', codigo: 'ko', frase: '사랑해', fala: 'sa-rang-rré' },
  { nome: 'Mandarim', codigo: 'zh', frase: '我爱你', fala: 'uó ái ní' },
  { nome: 'Guarani', codigo: 'gn', frase: 'Rohayhu', fala: 'ro-rái-ru', nota: 'Mais antiga por aqui do que qualquer castelo.' },
]
