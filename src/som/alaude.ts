let ctx: AudioContext | null = null
const cordas = new Map<number, AudioBuffer>()
let tocando: AudioBufferSourceNode[] = []

function contexto() {
  ctx ??= new AudioContext()
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

// Karplus-Strong: um sopro de ruído circulando num laço curto soa como corda beliscada.
function corda(ac: AudioContext, midi: number) {
  const pronta = cordas.get(midi)
  if (pronta) return pronta

  const taxa = ac.sampleRate
  const periodo = Math.round(taxa / (440 * 2 ** ((midi - 69) / 12)))
  const buffer = ac.createBuffer(1, taxa * 2, taxa)
  const som = buffer.getChannelData(0)
  let anterior = 0
  for (let i = 0; i < periodo; i++) {
    anterior = (anterior + Math.random() * 2 - 1) / 2
    som[i] = anterior
  }
  for (let i = periodo; i < som.length; i++) {
    som[i] = 0.4985 * (som[i - periodo] + (som[i - periodo - 1] ?? 0))
  }
  cordas.set(midi, buffer)
  return buffer
}

export function beliscar(midi: number, daqui = 0, volume = 0.6) {
  const ac = contexto()
  const fonte = ac.createBufferSource()
  const ganho = ac.createGain()
  fonte.buffer = corda(ac, midi)
  ganho.gain.value = volume
  fonte.connect(ganho).connect(ac.destination)
  fonte.start(ac.currentTime + daqui)
  return fonte
}

const pentatonica = [57, 60, 62, 64, 67]

export function notaDaJanela(i: number) {
  beliscar(pentatonica[i % 5] + 12 * Math.floor((i % 15) / 5))
}

// Greensleeves, século XVI. [nota, duração em colcheias], a partir da anacruse.
const melodia: [number, number][] = [
  [69, 1],
  [72, 2], [74, 1], [76, 1.5], [77, 0.5], [76, 1],
  [74, 2], [71, 1], [67, 1.5], [69, 0.5], [71, 1],
  [72, 2], [69, 1], [69, 1.5], [68, 0.5], [69, 1],
  [71, 2], [68, 1], [64, 2], [69, 1],
  [72, 2], [74, 1], [76, 1.5], [77, 0.5], [76, 1],
  [74, 2], [71, 1], [67, 1.5], [69, 0.5], [71, 1],
  [72, 1.5], [71, 0.5], [69, 1], [68, 1.5], [66, 0.5], [68, 1],
  [69, 3], [69, 3],
  [79, 3], [79, 1.5], [78, 0.5], [76, 1],
  [74, 2], [71, 1], [67, 1.5], [69, 0.5], [71, 1],
  [72, 2], [69, 1], [69, 1.5], [68, 0.5], [69, 1],
  [71, 2], [68, 1], [64, 3],
  [79, 3], [79, 1.5], [78, 0.5], [76, 1],
  [74, 2], [71, 1], [67, 1.5], [69, 0.5], [71, 1],
  [72, 1.5], [71, 0.5], [69, 1], [68, 1.5], [66, 0.5], [68, 1],
  [69, 6],
]
const baixos = [45, 43, 41, 40, 45, 43, 40, 45, 48, 43, 45, 40, 48, 43, 40, 45]
const COLCHEIA = 0.27

export function tocarCancao(aoTerminar: () => void) {
  calar()
  let t = 0.1
  for (const [nota, duracao] of melodia) {
    tocando.push(beliscar(nota, t, 0.5))
    t += duracao * COLCHEIA
  }
  baixos.forEach((nota, i) => {
    const inicio = 0.1 + (1 + i * 6) * COLCHEIA
    tocando.push(beliscar(nota, inicio, 0.45))
    tocando.push(beliscar(nota + 7, inicio + 3 * COLCHEIA, 0.25))
  })
  // O último baixo soa depois da última nota da melodia.
  tocando[tocando.length - 1].onended = aoTerminar
}

export function calar() {
  for (const fonte of tocando) {
    fonte.onended = null
    fonte.stop()
  }
  tocando = []
}
