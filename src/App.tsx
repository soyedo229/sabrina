import { Carta } from './secoes/Carta'
import { Castelo } from './secoes/Castelo'
import { Coruja } from './secoes/Coruja'
import { Nomes } from './secoes/Nomes'
import { Varinha } from './secoes/Varinha'
import { Barra } from './tapecaria/Barra'

export function App() {
  return (
    <main>
      <Castelo />
      <Barra />
      <Nomes />
      <Barra />
      <Carta />
      <Barra />
      <Varinha />
      <Barra />
      <Coruja />
    </main>
  )
}
