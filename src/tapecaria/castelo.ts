import { coracao } from './desenhos'
import type { Fio } from './fios'

export const LARGURA = 105
export const ALTURA = 106
const CHAO = ALTURA

type Torre = { x: number; largura: number; topo: number; telhado: number; portas: number[]; fileiras: number[] }

const torres: Torre[] = [
  { x: 0, largura: 20, topo: 52, telhado: 25, portas: [3, 12], fileiras: [58, 72, 86] },
  { x: 85, largura: 20, topo: 52, telhado: 25, portas: [3, 12], fileiras: [58, 72, 86] },
  { x: 20, largura: 14, topo: 37, telhado: 27, portas: [5], fileiras: [43, 57, 71, 85] },
  { x: 71, largura: 14, topo: 37, telhado: 27, portas: [5], fileiras: [43, 57, 71, 85] },
  { x: 34, largura: 37, topo: 38, telhado: 34, portas: [5, 16, 27], fileiras: [44, 58, 72] },
]

const CORACAO = { x: 48, y: 25 }

export type Janela = { x: number; y: number; largura: number; altura: number }

const emOrdem = torres.flatMap((t) =>
  t.fileiras.flatMap((y) => t.portas.map((p): Janela => ({ x: t.x + p, y, largura: 5, altura: 9 }))),
)

// Embaralha para que idiomas vizinhos na lista acendam longe um do outro.
export const janelas: Janela[] = [
  { ...CORACAO, largura: 9, altura: 8 },
  ...emOrdem.map((_, i) => emOrdem[(i * 11 + 4) % emOrdem.length]),
]

type Pintar = (x: number, y: number, fio: Fio) => void

function erguer({ x, largura, topo, telhado }: Torre, pintar: Pintar) {
  for (let j = 0; j < telhado; j++) {
    const meia = ((j + 1) / telhado) * (largura / 2 + 1)
    const centro = x + (largura - 1) / 2
    for (let i = Math.ceil(centro - meia); i <= centro + meia; i++) {
      const sombra = i - centro > meia * 0.35 || (j % 4 === 3 && (i + j) % 3 !== 0)
      pintar(i, topo - telhado + j, sombra ? 'laSombra' : 'la')
    }
  }
  for (let y = topo; y < CHAO; y++) {
    for (let i = 0; i < largura; i++) {
      const lado = i / largura
      const junta = y % 4 === 0 && (i + (y % 8 === 0 ? 0 : 3)) % 6 < 3
      let fio: Fio = lado < 0.16 ? 'pastelClaro' : lado > 0.8 ? 'pastelEscuro' : 'pastel'
      if (junta && lado <= 0.8) fio = lado < 0.16 ? 'pastel' : 'pastelEscuro'
      if (y - topo < 2) fio = 'la'
      if (y - topo === 2) fio = i % 3 === 0 ? 'la' : 'pastelEscuro'
      pintar(x + i, y, fio)
    }
  }
}

function abrirPortao(pintar: Pintar) {
  const centro = 52
  for (let y = 86; y < CHAO; y++) {
    for (let x = centro - 9; x <= centro + 9; x++) {
      const dx = Math.abs(x - centro)
      const arco = y < 94 ? Math.sqrt(Math.max(0, 81 - ((94 - y) * 9 / 8) ** 2)) : 9
      if (dx > arco) continue
      const moldura = dx > arco - 2 || y === 86
      const grade = dx % 3 === 0 || y % 4 === 0
      pintar(x, y, moldura ? 'la' : grade ? 'couro' : 'breu')
    }
  }
}

function abrirJanela(i: number, acesa: boolean, pintar: Pintar) {
  const { x, y, largura, altura } = janelas[i]
  const luz = (dx: number, dy: number): Fio => {
    if (!acesa) return 'breu'
    return dy > altura / 2 && dx > 0 && dx < largura - 1 ? 'chamaClara' : 'chama'
  }

  if (i === 0) {
    coracao.forEach((linha, dy) => {
      ;[...linha].forEach((c, dx) => {
        if (c !== 'x') return
        for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
          if (coracao[dy + b]?.[dx + a] !== 'x') pintar(x + dx + a, y + dy + b, 'garanca')
        }
      })
    })
    coracao.forEach((linha, dy) => {
      ;[...linha].forEach((c, dx) => c === 'x' && pintar(x + dx, y + dy, luz(dx, dy)))
    })
    return
  }

  for (let dy = -1; dy <= altura; dy++) {
    for (let dx = -1; dx <= largura; dx++) {
      const quina = dx < 0 || dx >= largura
      if (dy < 0 && (dx < 1 || dx > largura - 2)) continue
      if (dy === 0 && quina) continue
      const borda = quina || dy < 0 || dy === altura || (dy === 0 && (dx === 0 || dx === largura - 1))
      if (borda) {
        if (acesa || dy === altura) pintar(x + dx, y + dy, acesa ? 'girassol' : 'la')
        else pintar(x + dx, y + dy, 'pastelClaro')
      } else {
        const caixilho = dx === 2 || dy === 4
        pintar(x + dx, y + dy, caixilho && acesa ? 'girassol' : luz(dx, dy))
      }
    }
  }
}

export function pintarCastelo(acesas: ReadonlySet<number>, pintar: Pintar) {
  for (const torre of torres) erguer(torre, pintar)
  abrirPortao(pintar)
  janelas.forEach((_, i) => abrirJanela(i, acesas.has(i), pintar))
}
