import type { NomeForma } from '../varinha/formas'

export type Feitico = { forma: NomeForma; palavras: string; gesto: string; efeito: string }

export const feiticos: Feitico[] = [
  {
    forma: 'coracao',
    palavras: 'Cor meum',
    gesto: 'um coração',
    efeito: 'Significa “meu coração”. Já era seu antes do feitiço, mas agora está registrado.',
  },
  {
    forma: 'estrela',
    palavras: 'Stella mea',
    gesto: 'uma estrela de cinco pontas',
    efeito: 'Vale uma noite sem celular, nós dois procurando constelação e inventando o nome das que a gente não souber.',
  },
  {
    forma: 'espiral',
    palavras: 'Redi ad me',
    gesto: 'uma espiral',
    efeito: '“Volta para mim.” Vale um abraço que só termina quando você soltar.',
  },
  {
    forma: 'infinito',
    palavras: 'In perpetuum',
    gesto: 'um oito deitado',
    efeito: 'Para sempre, em latim. Esse feitiço não tem contrafeitiço conhecido.',
  },
]
