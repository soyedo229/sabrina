import { ALTURA, LARGURA, pintarCastelo } from './castelo'
import { coelho, coresDeFlor, coruja, mudas, vela, type Desenho } from './desenhos'
import { numeroDoFio, type Fio } from './fios'

export type Area = { x: number; y: number; largura: number; altura: number }

export type Planta = {
  colunas: number
  linhas: number
  castelo: { x: number; y: number }
  titulo: { x: number; y: number; pontos: [number, number][] }
  reservado: Area[]
}

function sorteio(semente: number) {
  return () => {
    semente = (semente + 0x6d2b79f5) | 0
    let t = Math.imul(semente ^ (semente >>> 15), 1 | semente)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const folga = (a: Area, b: Area, m: number) =>
  a.x < b.x + b.largura + m && b.x < a.x + a.largura + m && a.y < b.y + b.altura + m && b.y < a.y + a.altura + m

export type Enfeite = Area & { desenho: Desenho; fios: Record<string, Fio>; desabrocha: number }

const vivos: Record<string, Fio> = {
  w: 'la', s: 'laSombra', k: 'breu', m: 'couro', c: 'girassol', f: 'chama', g: 'chamaClara',
}

function area(desenho: Desenho, x: number, y: number): Area {
  return { x, y, largura: desenho[0].length, altura: desenho.length }
}

const chaoDe = (p: Planta) => p.castelo.y + ALTURA - 7

/** Sorteia onde fica cada flor, vela e bicho. `desabrocha` é quantas janelas precisam estar acesas. */
export function plantar(p: Planta): Enfeite[] {
  const rnd = sorteio(1137)
  const chao = chaoDe(p)
  const torre: Area = { x: p.castelo.x, y: p.castelo.y + 26, largura: LARGURA, altura: ALTURA - 26 }
  const telhados: Area = { x: p.castelo.x + 20, y: p.castelo.y, largura: 65, altura: 40 }
  const ocupado: Area[] = [torre, telhados, ...p.reservado]
  const enfeites: Enfeite[] = []

  const pousar = (desenho: Desenho, x: number, y: number, fios: Record<string, Fio>, desabrocha: number, m: number) => {
    const a = area(desenho, x, y)
    if (a.x < 1 || a.x + a.largura >= p.colunas || a.y < 1 || a.y + a.altura >= p.linhas) return
    if (a.y < chao && a.y + a.altura > chao - 1) return
    if (ocupado.some((o) => folga(a, o, m))) return
    ocupado.push(a)
    enfeites.push({ ...a, desenho, fios, desabrocha })
  }

  const cx = p.castelo.x
  const cy = p.castelo.y
  const naTorre = area(coruja, cx + 90, cy + 16)
  ocupado.push(naTorre)
  enfeites.push({ ...naTorre, desenho: coruja, fios: vivos, desabrocha: 0 })

  pousar(coelho, cx - 16, chao + 2, vivos, 0, 1)
  pousar(coelho, Math.round(p.colunas * 0.12), chao + 4, vivos, 0, 1)

  for (let i = 0, postas = 0; i < 300 && postas < p.colunas / 22; i++) {
    const antes = enfeites.length
    pousar(vela, Math.floor(rnd() * p.colunas), Math.floor(rnd() * chao * 0.7), vivos, 0, 5)
    postas += enfeites.length - antes
  }

  const noGramado = p.colunas * 4
  for (let i = 0; i < p.colunas * 14; i++) {
    const desenho = mudas[Math.floor(rnd() * mudas.length)]
    const y = i < noGramado ? chao + 1 + Math.floor(rnd() * (p.linhas - chao)) : Math.floor(rnd() * p.linhas)
    const petala = coresDeFlor[Math.floor(rnd() * coresDeFlor.length)]
    const miolo: Fio = petala === 'girassol' ? 'couro' : 'girassol'
    const quando = y >= chao || rnd() < 0.4 ? 0 : 1 + Math.floor(rnd() * 30)
    pousar(desenho, Math.floor(rnd() * p.colunas), y, { p: petala, c: miolo, v: 'folha' }, quando, 2)
  }
  return enfeites
}

export function tecerCena(p: Planta, enfeites: Enfeite[], acesas: ReadonlySet<number>) {
  const tela = new Uint8Array(p.colunas * p.linhas).fill(numeroDoFio.garanca)
  const pintar = (x: number, y: number, fio: Fio) => {
    if (x >= 0 && y >= 0 && x < p.colunas && y < p.linhas) tela[y * p.colunas + x] = numeroDoFio[fio]
  }

  const chao = chaoDe(p)
  for (let x = 0; x < p.colunas; x++) {
    const relevo = chao + Math.round(Math.sin(x / 17) * 1.4 + Math.sin(x / 7) * 0.6)
    for (let y = relevo; y < p.linhas; y++) {
      const tufo = (x * 5 + y * 3) % 11 === 0 || y === relevo
      pintar(x, y, tufo ? 'matoClaro' : 'mato')
    }
  }

  for (const e of enfeites) {
    const aberta = acesas.size >= e.desabrocha
    e.desenho.forEach((linha, dy) => {
      ;[...linha].forEach((c, dx) => {
        if (c !== ' ') pintar(e.x + dx, e.y + dy, aberta ? e.fios[c] : 'garancaEscura')
      })
    })
  }

  pintarCastelo(acesas, (x, y, fio) => pintar(p.castelo.x + x, p.castelo.y + y, fio))

  for (const [x, y] of p.titulo.pontos) pintar(p.titulo.x + x + 1, p.titulo.y + y + 1, 'garancaEscura')
  for (const [x, y] of p.titulo.pontos) pintar(p.titulo.x + x, p.titulo.y + y, 'la')
  return tela
}
