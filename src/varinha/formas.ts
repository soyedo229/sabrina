export type Ponto = { x: number; y: number }
export type NomeForma = 'coracao' | 'estrela' | 'espiral' | 'infinito'

const N = 96
const volta = (f: (t: number) => Ponto, voltas = 1) =>
  Array.from({ length: N }, (_, i) => f((i / (N - 1)) * voltas * 2 * Math.PI))

const coracao = volta((t) => ({
  x: 16 * Math.sin(t) ** 3,
  y: -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)),
}))

const estrela = [0, 2, 4, 1, 3, 0].map((k) => {
  const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5
  return { x: Math.cos(a) * 16, y: Math.sin(a) * 16 }
})

const infinito = volta((t) => {
  const d = 1 + Math.sin(t) ** 2
  return { x: (20 * Math.cos(t)) / d, y: (22 * Math.sin(t) * Math.cos(t)) / d }
})

export const espiralDe = (voltas: number) =>
  volta((t) => {
    const r = (16 * t) / (voltas * 2 * Math.PI)
    return { x: r * Math.cos(t), y: r * Math.sin(t) }
  }, voltas)

export const formas: Record<NomeForma, Ponto[]> = { coracao, estrela, infinito, espiral: espiralDe(2.5) }

export const caminho = (pontos: Ponto[]) =>
  pontos.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('')
