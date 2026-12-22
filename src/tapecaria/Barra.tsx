import { useEffect, useRef } from 'react'
import { bordar, numeroDoFio, type Fio } from './fios'

const PASSO = 24
const MOTIVO = [
  '........................',
  'aaaaaaaaaaaaaaaaaaaaaaaa',
  '........................',
  '.....b...........v......',
  '....bbb.........vvv.....',
  '...bbcbb....v..vv.......',
  '..bbcccbb..vv.vv..rr.rr.',
  '.bbcc.ccbbvvvvv..rrrrrrr',
  '..bbcccbb..vv.vv..rrrrr.',
  '...bbcbb....v..vv..rrr..',
  '....bbb.........vvv.r...',
  '.....b...........v......',
  '........................',
  'aaaaaaaaaaaaaaaaaaaaaaaa',
  '........................',
]
const cores: Record<string, Fio> = { '.': 'breu', a: 'girassol', b: 'la', c: 'garanca', r: 'rosa', v: 'folha' }

export function Barra() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const pai = canvas.parentElement!
    const tecer = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2)
      const celula = 4
      const lado = celula * dpr
      const colunas = Math.ceil(pai.clientWidth / celula)
      canvas.width = colunas * lado
      canvas.height = MOTIVO.length * lado
      canvas.style.width = `${colunas * celula}px`
      canvas.style.height = `${MOTIVO.length * celula}px`
      const g = canvas.getContext('2d')!
      const recuo = Math.floor((colunas % PASSO) / 2)
      for (let y = 0; y < MOTIVO.length; y++) {
        for (let x = 0; x < colunas; x++) {
          bordar(g, x, y, numeroDoFio[cores[MOTIVO[y][(x - recuo + PASSO) % PASSO]]], lado)
        }
      }
    }
    const ro = new ResizeObserver(tecer)
    ro.observe(pai)
    return () => ro.disconnect()
  }, [])

  return (
    <div className="barra" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  )
}
