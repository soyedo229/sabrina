import { useState, type FormEvent } from 'react'
import { ela, ele } from '../conteudo/casal'
import { useGuardado } from '../guardado'

type Estado = 'escrevendo' | 'enviando' | 'entregue' | 'copiado' | 'falhou'

const recados: Partial<Record<Estado, string>> = {
  entregue: `A coruja já voltou. O bilhete está com o ${ele}.`,
  copiado: `Bilhete copiado. Agora é só colar na conversa com o ${ele}.`,
  falhou: `Não deu para enviar. Seu texto continua aqui: copie e mande direto para o ${ele}.`,
}

export function Coruja() {
  const [texto, setTexto] = useGuardado('rascunho', '')
  const [estado, setEstado] = useState<Estado>('escrevendo')
  const vazio = !texto.trim()

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto)
      setEstado('copiado')
    } catch {
      setEstado('falhou')
    }
  }

  async function enviar(e: FormEvent) {
    e.preventDefault()
    if (vazio) return
    if (!__COM_SERVIDOR__) return copiar()
    setEstado('enviando')
    try {
      const r = await fetch('/api/bilhetes', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ texto }),
      })
      if (!r.ok) throw new Error(String(r.status))
      setTexto('')
      setEstado('entregue')
    } catch {
      setEstado('falhou')
    }
  }

  return (
    <section className="coruja">
      <form onSubmit={enviar}>
        <h2>Correio-coruja</h2>
        <label htmlFor="bilhete">Quer responder? Escreva aqui um bilhete para o {ele}.</label>
        <textarea
          id="bilhete"
          rows={5}
          maxLength={2000}
          value={texto}
          onChange={(e) => {
            setTexto(e.target.value)
            setEstado('escrevendo')
          }}
        />
        <div className="acoes">
          <button className="botao" disabled={vazio || estado === 'enviando'}>
            {__COM_SERVIDOR__ ? 'Mandar a coruja' : 'Copiar o bilhete'}
          </button>
          {__COM_SERVIDOR__ && estado === 'falhou' && (
            <button type="button" className="botao vazado" onClick={copiar}>Copiar o bilhete</button>
          )}
        </div>
        <p role="status">{recados[estado]}</p>
      </form>
      <footer>Bordado por {ele}, para {ela}.</footer>
    </section>
  )
}
