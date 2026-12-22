import { ela, ele } from '../conteudo/casal'

function Brasao() {
  const escudo = 'M10 10H190V120C190 178 145 212 100 234C55 212 10 178 10 120Z'
  return (
    <svg className="brasao" viewBox="0 0 200 290" role="img" aria-label={`Brasão com as letras ${ela[0]} e ${ele[0]} unidas por um coração`}>
      <defs>
        <clipPath id="escudo"><path d={escudo} /></clipPath>
        <pattern id="losangos" width="22" height="30" patternUnits="userSpaceOnUse">
          <path d="M11 0L22 15L11 30L0 15Z" fill="#76131f" />
        </pattern>
      </defs>
      <g clipPath="url(#escudo)">
        <path d="M0 0H100V240H0Z" fill="#8f1d2c" />
        <path d="M0 0H100V240H0Z" fill="url(#losangos)" />
        <path d="M100 0H200V240H100Z" fill="#34568c" />
        {[30, 70, 110, 150, 190].map((y) => (
          <path key={y} d={`M100 ${y}q12.5 -12 25 0t25 0t25 0t25 0`} fill="none" stroke="#5479b3" strokeWidth="5" />
        ))}
        <path d="M0 0H200V62H0Z" fill="#dfac35" />
        <path d="M100 0V240" stroke="#f0e4c4" strokeWidth="4" />
        <path d="M0 62H200" stroke="#f0e4c4" strokeWidth="4" />
      </g>
      <path d={escudo} fill="none" stroke="#f0e4c4" strokeWidth="7" />
      <path d="M100 54C78 40 74 22 87 19C94 17 99 22 100 28C101 22 106 17 113 19C126 22 122 40 100 54Z" fill="#8f1d2c" />
      <g fontFamily="Almendra" fontWeight="700" fontSize="92" fill="#f0e4c4" textAnchor="middle">
        <text x="55" y="150">{ela[0]}</text>
        <text x="143" y="150">{ele[0]}</text>
      </g>
      <path d="M4 238L26 232V270L4 276L12 257ZM196 238L174 232V270L196 276L188 257Z" fill="#c8b48a" />
      <path d="M18 240Q100 262 182 240V270Q100 292 18 270Z" fill="#f0e4c4" />
      <path id="lema" d="M24 262Q100 283 176 262" fill="none" />
      <text fontFamily="Almendra" fontWeight="700" fontSize="21" fill="#76131f" textAnchor="middle">
        <textPath href="#lema" startOffset="50%">Semper tecum</textPath>
      </text>
    </svg>
  )
}

export function Nomes() {
  return (
    <section className="nomes">
      <article>
        <h2>{ela}</h2>
        <p>
          Seu nome é medieval de verdade. Está numa crônica do século XII, a de Godofredo de Monmouth: Sabrina era filha
          de um rei da Bretanha, e o rio onde ela se perdeu ficou com o nome dela.
        </p>
        <p>
          O rio existe. Nasce nas montanhas do País de Gales e vai até o mar. Em galês é Hafren, em inglês é Severn, em
          latim é Sabrina. Séculos depois, o poeta Milton escreveu que ela virou a ninfa daquelas águas e que ainda
          atende quem a chama cantando.
        </p>
      </article>
      <figure>
        <Brasao />
        <figcaption>“Sempre contigo”, em latim</figcaption>
      </figure>
      <article>
        <h2>{ele}</h2>
        <p>
          O meu também vem de longe. Em inglês antigo era Ēadweard, a soma de <i>ēad</i>, fortuna, com <i>weard</i>,
          guardião. Quer dizer aquele que toma conta do tesouro.
        </p>
        <p>
          Passei a vida achando que era só um nome. Aí você apareceu e eu entendi que era um cargo.
        </p>
      </article>
    </section>
  )
}
