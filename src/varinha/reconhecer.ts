import { espiralDe, formas, type NomeForma, type Ponto } from './formas'

// Reconhecedor $1 (Wobbrock, Wilson e Li, 2007), com modelos em vários pontos de partida.
const N = 64

const distancia = (a: Ponto, b: Ponto) => Math.hypot(a.x - b.x, a.y - b.y)

export function comprimento(pts: Ponto[]) {
  let total = 0
  for (let i = 1; i < pts.length; i++) total += distancia(pts[i - 1], pts[i])
  return total
}

export function reamostrar(pts: Ponto[], n = N): Ponto[] {
  const passo = comprimento(pts) / (n - 1)
  const saida = [pts[0]]
  let sobra = 0
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1]
    const b = pts[i]
    const d = distancia(a, b)
    let andado = passo - sobra
    while (andado <= d && saida.length < n) {
      const t = andado / d
      saida.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
      andado += passo
    }
    sobra = d - (andado - passo)
  }
  while (saida.length < n) saida.push(pts[pts.length - 1])
  return saida
}

function enquadrar(pts: Ponto[]): Ponto[] {
  const xs = pts.map((p) => p.x)
  const ys = pts.map((p) => p.y)
  const largura = Math.max(...xs) - Math.min(...xs) || 1
  const altura = Math.max(...ys) - Math.min(...ys) || 1
  const mx = xs.reduce((s, v) => s + v, 0) / pts.length
  const my = ys.reduce((s, v) => s + v, 0) / pts.length
  return pts.map((p) => ({ x: (p.x - mx) / largura, y: (p.y - my) / altura }))
}

type Modelo = { nome: NomeForma | null; ideal: Ponto[]; quadro: Ponto[] }

function modelo(nome: NomeForma | null, pts: Ponto[]): Modelo[] {
  return [pts, [...pts].reverse()].map((p) => {
    const ideal = reamostrar(p)
    return { nome, ideal, quadro: enquadrar(ideal) }
  })
}

function fechada(nome: NomeForma | null, forma: Ponto[]): Modelo[] {
  const base = reamostrar(forma, 121).slice(0, -1)
  return Array.from({ length: 20 }, (_, k) => {
    const giro = [...base.slice(k * 6), ...base.slice(0, k * 6)]
    return modelo(nome, [...giro, giro[0]])
  }).flat()
}

function espirais(): Modelo[] {
  return [1.75, 2.25, 2.75, 3.5].flatMap((voltas) =>
    [1, -1].flatMap((sentido) =>
      Array.from({ length: 8 }, (_, k) => {
        const a = (k * Math.PI) / 4
        const pts = espiralDe(voltas).map(({ x, y }) => ({
          x: x * Math.cos(a) - y * sentido * Math.sin(a),
          y: x * Math.sin(a) + y * sentido * Math.cos(a),
        }))
        return modelo('espiral', pts)
      }).flat(),
    ),
  )
}

const circulo = Array.from({ length: 49 }, (_, i) => ({ x: Math.cos((i * Math.PI) / 24), y: Math.sin((i * Math.PI) / 24) }))

const modelos = [
  ...fechada('coracao', formas.coracao),
  ...fechada('estrela', formas.estrela),
  ...fechada('infinito', formas.infinito),
  ...espirais(),
  // Não é feitiço. Está aqui para que uma roda não passe por coração.
  ...fechada(null, circulo),
]

const INCLINACOES = [-24, -12, 0, 12, 24].map((g) => (g * Math.PI) / 180)
const ACEITAVEL = 0.8

export type Resultado = { nome: NomeForma; ideal: Ponto[] }

export function reconhecer(tracado: Ponto[]): Resultado | null {
  const pts = reamostrar(tracado)
  let melhor: { modelo: Modelo; nota: number } | null = null
  for (const a of INCLINACOES) {
    const q = enquadrar(pts.map(({ x, y }) => ({ x: x * Math.cos(a) - y * Math.sin(a), y: x * Math.sin(a) + y * Math.cos(a) })))
    for (const m of modelos) {
      let soma = 0
      for (let i = 0; i < N; i++) soma += distancia(q[i], m.quadro[i])
      const nota = 1 - soma / N / Math.SQRT1_2
      if (!melhor || nota > melhor.nota) melhor = { modelo: m, nota }
    }
  }
  if (!melhor || melhor.nota < ACEITAVEL || !melhor.modelo.nome) return null
  return { nome: melhor.modelo.nome, ideal: melhor.modelo.ideal }
}
