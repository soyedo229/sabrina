import { useRef, useState } from 'react'
import { carta } from '../conteudo/carta'
import { desde, ela, ele } from '../conteudo/casal'
import { beliscar } from '../som/alaude'

function diasJuntos(inicio: string) {
  const [ano, mes, dia] = inicio.split('-').map(Number)
  const hoje = new Date()
  const ms = Date.UTC(hoje.getFullYear(), hoje.getMonth(), hoje.getDate()) - Date.UTC(ano, mes - 1, dia)
  return Math.round(ms / 86_400_000)
}

export function Carta() {
  const [aberta, setAberta] = useState(false)
  const [codigo, setCodigo] = useState('pt')
  const folha = useRef<HTMLElement>(null)
  const texto = carta.find((c) => c.codigo === codigo)!

  function romper() {
    setAberta(true)
    beliscar(45, 0, 0.5)
    beliscar(57, 0.12, 0.4)
    beliscar(64, 0.24, 0.4)
    requestAnimationFrame(() => folha.current?.focus({ preventScroll: true }))
  }

  return (
    <section className="carta" data-aberta={aberta}>
      <h2>Chegou uma carta</h2>
      {!aberta && (
        <button type="button" className="envelope" onClick={romper}>
          <svg viewBox="0 0 480 300" aria-hidden="true">
            <path d="M0 0H480V300H0Z" fill="#f0e4c4" />
            <path d="M0 300L190 140H290L480 300Z" fill="#e4d4ab" />
            <path d="M0 0L240 186L480 0Z" fill="#f7eed6" stroke="#c8b48a" strokeWidth="2" />
            <path d="M240 128c18-6 31 3 38 14c14 6 20 20 15 34c1 17-10 28-25 31c-13 9-30 8-42-1c-16-2-27-14-26-30c-6-15 1-29 15-35c5-8 13-13 25-13Z" fill="#a32133" />
            <circle cx="240" cy="168" r="29" fill="#8f1d2c" stroke="#c03a4b" strokeWidth="3" />
            <path d="M240 186C219 172 217 156 228 154C235 153 239 158 240 162C241 158 245 153 252 154C263 156 261 172 240 186Z" fill="#e98a86" />
          </svg>
          <span>Romper o selo</span>
        </button>
      )}
      {aberta && (
        <article className="folha" ref={folha} tabIndex={-1} lang={codigo}>
          <div className="linguas" role="group" aria-label="Idioma da carta">
            {carta.map((c) => (
              <button key={c.codigo} type="button" lang={c.codigo} aria-pressed={c.codigo === codigo} onClick={() => setCodigo(c.codigo)}>
                {c.lingua}
              </button>
            ))}
          </div>
          <p className="vocativo">{ela},</p>
          {texto.paragrafos.map((p) => <p key={p}>{p}</p>)}
          {desde && <p>{texto.dias(diasJuntos(desde).toLocaleString(codigo))}</p>}
          <p className="assinatura">{ele}</p>
        </article>
      )}
    </section>
  )
}
