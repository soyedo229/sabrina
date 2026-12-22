import { useEffect, useMemo, useRef, useState } from 'react'
import { ela } from '../conteudo/casal'
import { idiomas } from '../conteudo/idiomas'
import { semMovimento, useGuardado } from '../guardado'
import { calar, notaDaJanela, tocarCancao } from '../som/alaude'
import { ALTURA, janelas, LARGURA } from '../tapecaria/castelo'
import { plantar, tecerCena, type Area, type Enfeite, type Planta } from '../tapecaria/cena'
import { bordar } from '../tapecaria/fios'
import { pontosDoTexto } from '../tapecaria/letras'

type Obra = { planta: Planta; enfeites: Enfeite[]; lado: number; tela: Uint8Array | null }

export function Castelo() {
  const secao = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const titulo = useRef<HTMLHeadingElement>(null)
  const vao = useRef<HTMLDivElement>(null)
  const texto = useRef<HTMLDivElement>(null)
  const obra = useRef<Obra | null>(null)
  const quadro = useRef(0)

  const [lista, setLista] = useGuardado<number[]>('janelas-acesas', [])
  const acesas = useMemo(() => new Set(lista.filter((i) => i < idiomas.length)), [lista])
  const [atual, setAtual] = useState<number | null>(null)
  const [cantando, setCantando] = useState(false)
  const acesasAgora = useRef(acesas)
  acesasAgora.current = acesas

  function atualizar(origem: { x: number; y: number } | null, duracao: number) {
    const o = obra.current
    const g = canvas.current?.getContext('2d')
    if (!o || !g) return
    const { colunas } = o.planta
    const nova = tecerCena(o.planta, o.enfeites, acesasAgora.current)
    const antiga = o.tela
    o.tela = nova

    const mudou: number[] = []
    for (let i = 0; i < nova.length; i++) if (!antiga || antiga[i] !== nova[i]) mudou.push(i)
    if (origem) {
      const d = (i: number) => Math.hypot((i % colunas) - origem.x, Math.floor(i / colunas) - origem.y)
      mudou.sort((a, b) => d(a) - d(b))
    }

    cancelAnimationFrame(quadro.current)
    const inicio = performance.now()
    let feitos = 0
    const passo = (agora: number) => {
      const t = duracao ? Math.min(1, (agora - inicio) / duracao) : 1
      const ate = Math.ceil(mudou.length * t)
      for (; feitos < ate; feitos++) {
        const i = mudou[feitos]
        bordar(g, i % colunas, Math.floor(i / colunas), nova[i], o.lado)
      }
      if (t < 1) quadro.current = requestAnimationFrame(passo)
      // Se outra janela interromper esta animação, o que faltou ainda precisa ser bordado.
      pendente.current = t < 1 ? () => mudou.slice(feitos).forEach((i) => bordar(g, i % colunas, Math.floor(i / colunas), nova[i], o.lado)) : null
    }
    pendente.current?.()
    passo(inicio)
  }
  const pendente = useRef<(() => void) | null>(null)

  useEffect(() => {
    let vivo = true
    let ro: ResizeObserver | undefined

    void pontosDoTexto(ela).then((pontos) => {
      if (!vivo) return
      let primeira = true

      const medir = () => {
        const s = secao.current!
        const c = canvas.current!
        const largura = s.clientWidth
        const lado = window.innerWidth >= 900 ? Math.min(largura / 244, Math.max(window.innerHeight, 620) / 124) : Math.min(largura / 124, 5.4)
        s.style.setProperty('--ponto', `${lado}px`)

        const base = s.getBoundingClientRect()
        const emPontos = (el: Element): Area => {
          const r = el.getBoundingClientRect()
          return {
            x: Math.round((r.left - base.left) / lado),
            y: Math.round((r.top - base.top) / lado),
            largura: Math.ceil(r.width / lado),
            altura: Math.ceil(r.height / lado),
          }
        }
        const t = emPontos(titulo.current!)
        const v = emPontos(vao.current!)
        const planta: Planta = {
          colunas: Math.ceil(largura / lado),
          linhas: Math.ceil(base.height / lado),
          castelo: { x: v.x, y: v.y },
          titulo: { x: t.x, y: t.y, pontos },
          reservado: [t, emPontos(texto.current!)],
        }
        const dpr = Math.min(devicePixelRatio || 1, 2)
        c.width = Math.round(largura * dpr)
        c.height = Math.round(base.height * dpr)
        pendente.current = null
        obra.current = { planta, enfeites: plantar(planta), lado: lado * dpr, tela: null }
        atualizar(null, primeira && !semMovimento() ? 1400 : 0)
        primeira = false
      }

      let ultima = 0
      ro = new ResizeObserver(() => {
        const s = secao.current!
        const medida = s.clientWidth * 10000 + s.clientHeight
        if (medida === ultima) return
        medir()
        ultima = s.clientWidth * 10000 + s.clientHeight
      })
      ro.observe(secao.current!)
    })

    return () => {
      vivo = false
      ro?.disconnect()
      cancelAnimationFrame(quadro.current)
      calar()
    }
  }, [])

  const contagem = useRef(acesas.size)
  useEffect(() => {
    if (contagem.current === acesas.size) return
    contagem.current = acesas.size
    const c = obra.current?.planta.castelo
    const j = atual === null ? null : janelas[atual]
    atualizar(c && j ? { x: c.x + j.x + 2, y: c.y + j.y + 4 } : null, semMovimento() ? 0 : 900)
  }, [acesas, atual])

  function acender(i: number) {
    setAtual(i)
    if (!cantando) notaDaJanela(i)
    if (!acesas.has(i)) setLista([...acesas, i])
  }

  function proxima() {
    const apagada = idiomas.findIndex((_, i) => !acesas.has(i))
    acender(apagada >= 0 ? apagada : ((atual ?? -1) + 1) % idiomas.length)
  }

  function alaude() {
    if (cantando) calar()
    else tocarCancao(() => setCantando(false))
    setCantando(!cantando)
  }

  function apagarTudo() {
    setLista([])
    setAtual(null)
  }

  const idioma = atual === null ? null : idiomas[atual]
  const completo = acesas.size === idiomas.length

  return (
    <section className="castelo" ref={secao}>
      <canvas ref={canvas} aria-hidden="true" />
      <h1 ref={titulo}>{ela}</h1>

      <div className="vao" ref={vao} role="group" aria-label="Janelas do castelo">
        {janelas.map((j, i) => (
          <button
            key={idiomas[i].codigo}
            type="button"
            aria-label={idiomas[i].nome}
            aria-pressed={acesas.has(i)}
            title={idiomas[i].nome}
            onClick={() => acender(i)}
            style={{
              left: `${((j.x - 2) / LARGURA) * 100}%`,
              top: `${((j.y - 2) / ALTURA) * 100}%`,
              width: `${((j.largura + 4) / LARGURA) * 100}%`,
              height: `${((j.altura + 4) / ALTURA) * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="fala" ref={texto}>
        <div className="dito" aria-live="polite">
          {idioma ? (
            <>
              <p className="frase" lang={idioma.codigo} dir={idioma.rtl ? 'rtl' : undefined} data-longa={idioma.frase.length > 14}>
                {idioma.frase}
              </p>
              <p>
                <strong>{idioma.nome}</strong>, {atual === 0 ? idioma.fala : <>lê-se <i>{idioma.fala}</i></>}
              </p>
              {idioma.nota && <p>{idioma.nota}</p>}
            </>
          ) : (
            <>
              <p className="convite">Este castelo é seu.</p>
              <p>Em cada janela mora um “eu te amo” numa língua diferente. Toque numa delas para acender, e veja o que acontece com o jardim.</p>
            </>
          )}
        </div>
        <div className="acoes">
          <button type="button" className="botao" onClick={proxima}>
            {completo ? 'Próxima língua' : 'Acender janela'}
          </button>
          <button type="button" className="botao vazado" aria-pressed={cantando} onClick={alaude}>
            {cantando ? 'Calar o alaúde' : 'Tocar o alaúde'}
          </button>
        </div>
        <p className="conta">
          {completo ? (
            <>
              O castelo inteiro está aceso, e o jardim todo em flor.{' '}
              <button type="button" className="link" onClick={apagarTudo}>Apagar e recomeçar</button>
            </>
          ) : (
            <>{acesas.size} de {idiomas.length} janelas acesas</>
          )}
        </p>
      </div>
    </section>
  )
}
