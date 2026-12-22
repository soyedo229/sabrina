import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { feiticos } from '../conteudo/feiticos'
import { semMovimento, useGuardado } from '../guardado'
import { beliscar } from '../som/alaude'
import { caminho, formas, type NomeForma, type Ponto } from '../varinha/formas'
import { comprimento, reamostrar, reconhecer } from '../varinha/reconhecer'

type Faisca = Ponto & { vx: number; vy: number; vida: number; cor: string }

const cores = ['#ffd35c', '#fff1b8', '#ec9a90', '#8fb3dc']
const acorde = [57, 64, 69, 72, 76]

export function Varinha() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const tracado = useRef<Ponto[]>([])
  const desenhando = useRef(false)
  const faiscas = useRef<Faisca[]>([])
  const bordado = useRef<{ de: Ponto[]; para: Ponto[]; inicio: number } | null>(null)
  const quadro = useRef(0)

  const [feitos, setFeitos] = useGuardado<NomeForma[]>('feiticos', [])
  const [lancado, setLancado] = useState<NomeForma | null>(null)
  const [falhou, setFalhou] = useState(false)
  const [usada, setUsada] = useState(false)

  const feitico = feiticos.find((f) => f.forma === lancado)

  function cruz(g: CanvasRenderingContext2D, p: Ponto, r: number) {
    g.beginPath()
    g.moveTo(p.x - r, p.y - r)
    g.lineTo(p.x + r, p.y + r)
    g.moveTo(p.x + r, p.y - r)
    g.lineTo(p.x - r, p.y + r)
    g.stroke()
  }

  function pintar(agora: number) {
    quadro.current = 0
    const c = canvas.current
    if (!c) return
    const g = c.getContext('2d')!
    const dpr = c.width / c.clientWidth
    g.setTransform(dpr, 0, 0, dpr, 0, 0)
    g.clearRect(0, 0, c.clientWidth, c.clientHeight)
    g.lineCap = 'round'

    let seguir = false
    const linha = tracado.current
    if (linha.length > 1) {
      g.strokeStyle = '#ffd35c'
      g.lineWidth = 2.4
      for (const p of reamostrar(linha, Math.max(2, Math.round(comprimento(linha) / 11)))) cruz(g, p, 3.4)
    }

    const b = bordado.current
    if (b) {
      const t = semMovimento() ? 1 : Math.min(1, (agora - b.inicio) / 650)
      const s = 1 - (1 - t) ** 3
      const pts = b.para.map((p, i) => ({ x: b.de[i].x + (p.x - b.de[i].x) * s, y: b.de[i].y + (p.y - b.de[i].y) * s }))
      g.lineWidth = 2.8
      reamostrar(pts, Math.max(2, Math.round(comprimento(pts) / 12))).forEach((p, i) => {
        g.strokeStyle = i % 6 === 0 ? '#ec9a90' : '#ffd35c'
        cruz(g, p, 4)
      })
      seguir ||= t < 1
    }

    g.lineWidth = 2
    faiscas.current = faiscas.current.filter((f) => f.vida > 0)
    for (const f of faiscas.current) {
      f.x += f.vx
      f.y += f.vy
      f.vy += 0.05
      f.vida -= 0.02
      g.globalAlpha = Math.max(0, Math.min(1, f.vida * 1.6))
      g.strokeStyle = f.cor
      cruz(g, f, 2.6)
    }
    g.globalAlpha = 1
    if (seguir || faiscas.current.length) animar()
  }

  function animar() {
    quadro.current ||= requestAnimationFrame(pintar)
  }

  function soltarFaiscas(p: Ponto, quantas: number, forca: number) {
    if (semMovimento()) return
    for (let i = 0; i < quantas; i++) {
      const a = Math.random() * Math.PI * 2
      const v = Math.random() * forca
      faiscas.current.push({
        ...p,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - forca * 0.3,
        vida: 0.5 + Math.random() * 0.6,
        cor: cores[Math.floor(Math.random() * cores.length)],
      })
    }
  }

  useEffect(() => {
    const c = canvas.current!
    const ro = new ResizeObserver(() => {
      const dpr = Math.min(devicePixelRatio || 1, 2)
      c.width = c.clientWidth * dpr
      c.height = c.clientHeight * dpr
      animar()
    })
    ro.observe(c)
    return () => {
      ro.disconnect()
      cancelAnimationFrame(quadro.current)
      quadro.current = 0
    }
  }, [])

  function lancar(nome: NomeForma, ideal: Ponto[], de?: Ponto[]) {
    const c = canvas.current!
    const escala = (Math.min(c.clientWidth, c.clientHeight) * 0.34) / 16
    const meio = { x: c.clientWidth / 2, y: c.clientHeight / 2 }
    const para = ideal.map((p) => ({ x: meio.x + p.x * escala, y: meio.y + p.y * escala }))
    bordado.current = { de: de ?? para.map(() => meio), para, inicio: performance.now() }
    tracado.current = []
    for (let i = 0; i < para.length; i += 3) soltarFaiscas(para[i], 3, 2.4)
    acorde.forEach((n, i) => beliscar(n, i * 0.07, 0.35))
    setLancado(nome)
    setFalhou(false)
    setUsada(true)
    if (!feitos.includes(nome)) setFeitos([...feitos, nome])
    animar()
  }

  function posicao(e: PointerEvent): Ponto {
    const r = canvas.current!.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }

  function encostar(e: PointerEvent) {
    if (e.button !== 0 || desenhando.current) return
    canvas.current!.setPointerCapture(e.pointerId)
    desenhando.current = true
    bordado.current = null
    tracado.current = [posicao(e)]
    setUsada(true)
    setFalhou(false)
    setLancado(null)
    animar()
  }

  function mover(e: PointerEvent) {
    if (!desenhando.current) return
    const p = posicao(e)
    const ultimo = tracado.current[tracado.current.length - 1]
    if (Math.hypot(p.x - ultimo.x, p.y - ultimo.y) < 3) return
    tracado.current.push(p)
    soltarFaiscas(p, 1, 1.2)
    animar()
  }

  function soltar() {
    if (!desenhando.current) return
    desenhando.current = false
    const linha = tracado.current
    const achado = comprimento(linha) > 120 ? reconhecer(linha) : null
    if (achado) {
      lancar(achado.nome, achado.ideal, reamostrar(linha))
      return
    }
    tracado.current = []
    setFalhou(true)
    animar()
  }

  return (
    <section className="varinha">
      <div className="grimorio">
        <h2>Feitiços para nós dois</h2>
        <p>
          Seu dedo é a varinha. Desenhe no pano um destes gestos, sem levantar, e o feitiço acontece. Se preferir, toque
          no nome dele.
        </p>
        <ul>
          {feiticos.map((f) => (
            <li key={f.forma}>
              <button
                type="button"
                aria-pressed={lancado === f.forma}
                data-feito={feitos.includes(f.forma)}
                onClick={() => lancar(f.forma, reamostrar(formas[f.forma]))}
              >
                <svg viewBox="-24 -20 48 42" aria-hidden="true">
                  <path d={caminho(formas[f.forma])} />
                </svg>
                <span><strong lang="la">{f.palavras}</strong><br />{f.gesto}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="pano">
        <canvas
          ref={canvas}
          aria-hidden="true"
          onPointerDown={encostar}
          onPointerMove={mover}
          onPointerUp={soltar}
          onPointerCancel={soltar}
        />
        {!usada && <p className="dica">Desenhe aqui</p>}
        <div className="efeito" aria-live="polite">
          {feitico && <p><strong lang="la">{feitico.palavras}!</strong> {feitico.efeito}</p>}
          {falhou && <p>Quase. A varinha não entendeu o gesto, tente maior e num traço só.</p>}
        </div>
      </div>
    </section>
  )
}
