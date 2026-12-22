import type { Fio } from './fios'

export type Desenho = string[]

export const mudas: Desenho[] = [
  [' pp pp ', ' ppppp ', '  pcp  ', ' ppppp ', ' pp pp ', '   v   ', ' v v v ', '  vvv  ', '   v   '],
  ['  p  ', ' pcp ', '  p  ', '  v  ', 'v v v', ' vvv ', '  v  '],
  ['   p   ', '  ppp  ', 'pppcppp', '  ppp  ', '   p   ', '   v v ', ' v vv  ', '  vv   ', '   v   '],
  ['p p p', 'ppppp', ' ppp ', '  c  ', '  v  ', 'v v  ', ' vv v', '  vv ', '  v  '],
  ['  p   p  ', ' pcp pcp ', '  p   p  ', '   v v   ', ' v  v  v ', '  v v v  ', '   vvv   ', '    v    '],
]

export const coresDeFlor: Fio[] = ['la', 'rosa', 'ceu', 'girassol', 'la', 'rosa']

export const coruja: Desenho = [
  ' m     m ',
  ' mm   mm ',
  ' mmmmmmm ',
  ' wwmmmww ',
  ' wkwcwkw ',
  ' mwwcwwm ',
  'mmwmwmwmm',
  'mmmwmwmmm',
  'mmwmwmwmm',
  ' mmwmwmm ',
  '  mmmmm  ',
  '  c   c  ',
]

export const coelho: Desenho = [
  '       w w ',
  '       w w ',
  '       www ',
  '      wwkww',
  '   wwwwwww ',
  ' wwwwwwww  ',
  'wwwwwwwww  ',
  ' wwwwwww   ',
  '  ww  ww   ',
]

export const vela: Desenho = [' f ', ' f ', 'fgf', ' k ', 'www', 'wws', 'wws', 'wws', 'wws']

export const coracao: Desenho = [' xxx xxx ', 'xxxxxxxxx', 'xxxxxxxxx', 'xxxxxxxxx', ' xxxxxxx ', '  xxxxx  ', '   xxx   ', '    x    ']
