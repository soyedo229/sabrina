// A Jacquard 24 é desenhada numa grade: com corpo 43, um quadradinho da fonte vira um ponto do bordado.
const CORPO = 43

export async function pontosDoTexto(texto: string): Promise<[number, number][]> {
  await document.fonts.load(`${CORPO}px "Jacquard 24"`, texto)
  const c = document.createElement('canvas')
  c.width = texto.length * CORPO
  c.height = CORPO
  const g = c.getContext('2d', { willReadFrequently: true })!
  g.font = `${CORPO}px "Jacquard 24"`
  g.textBaseline = 'alphabetic'
  g.fillText(texto, 0, 27)
  const { data } = g.getImageData(0, 0, c.width, c.height)
  const pontos: [number, number][] = []
  for (let i = 3; i < data.length; i += 4) {
    if (data[i] > 127) pontos.push([((i - 3) / 4) % c.width, Math.floor((i - 3) / 4 / c.width)])
  }
  return pontos
}
