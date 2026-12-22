import { useEffect, useState } from 'react'

/** useState que sobrevive a recarregar a página, quando o navegador deixa. */
export function useGuardado<T>(chave: string, inicial: T) {
  const [valor, setValor] = useState<T>(() => {
    try {
      const salvo = localStorage.getItem(chave)
      return salvo === null ? inicial : (JSON.parse(salvo) as T)
    } catch {
      return inicial
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(chave, JSON.stringify(valor))
    } catch {
      // aba anônima ou armazenamento cheio: segue só na memória
    }
  }, [chave, valor])
  return [valor, setValor] as const
}

export const semMovimento = () => matchMedia('(prefers-reduced-motion: reduce)').matches
