export const fios = {
  garanca: '#8f1d2c',
  garancaEscura: '#76131f',
  la: '#f0e4c4',
  laSombra: '#c8b48a',
  pastel: '#34568c',
  pastelClaro: '#5479b3',
  pastelEscuro: '#223c68',
  breu: '#121b33',
  chama: '#ffd35c',
  chamaClara: '#fff1b8',
  mato: '#234a3a',
  matoClaro: '#336450',
  folha: '#6d9a62',
  rosa: '#ec9a90',
  ceu: '#8fb3dc',
  girassol: '#dfac35',
  couro: '#a8703a',
} as const

export type Fio = keyof typeof fios

const nomes = Object.keys(fios) as Fio[]
export const numeroDoFio = Object.fromEntries(nomes.map((n, i) => [n, i])) as Record<Fio, number>

const VARIACOES = 3
const tingidos = new Map<string, HTMLCanvasElement>()

function clarear(hex: string, fator: number) {
  const n = parseInt(hex.slice(1), 16)
  const canais = [n >> 16, (n >> 8) & 255, n & 255].map((c) => Math.min(255, Math.round(c * fator)))
  return `rgb(${canais.join()})`
}

function tingir(fio: number, variacao: number, lado: number) {
  const chave = `${fio}/${variacao}/${lado}`
  let ponto = tingidos.get(chave)
  if (ponto) return ponto

  ponto = document.createElement('canvas')
  ponto.width = ponto.height = lado
  const g = ponto.getContext('2d')!
  const cor = fios[nomes[fio]]
  const tom = 0.95 + variacao * 0.05
  g.fillStyle = clarear(cor, 0.74)
  g.fillRect(0, 0, lado, lado)
  g.lineCap = 'round'
  g.lineWidth = lado * 0.4
  const a = lado * 0.18
  const b = lado - a
  g.strokeStyle = clarear(cor, tom * 0.92)
  g.beginPath()
  g.moveTo(b, a)
  g.lineTo(a, b)
  g.stroke()
  g.strokeStyle = clarear(cor, tom * 1.05)
  g.beginPath()
  g.moveTo(a, a)
  g.lineTo(b, b)
  g.stroke()
  tingidos.set(chave, ponto)
  return ponto
}

/** Borda um ponto em cruz. `lado` é o tamanho da célula em pixels do dispositivo e pode ser fracionário. */
export function bordar(g: CanvasRenderingContext2D, x: number, y: number, fio: number, lado: number) {
  const variacao = (x * 7 + y * 13 + ((x * y) % 5)) % VARIACOES
  g.drawImage(tingir(fio, variacao, Math.ceil(lado)), Math.round(x * lado), Math.round(y * lado))
}
