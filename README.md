# Sabrina

Uma tapeçaria medieval com "eu te amo" em trinta línguas.

## Rodar

Precisa do Node 22 ou mais novo.

    npm install
    npm run dev

Abra http://localhost:5173.

## Mudar os textos

| O quê | Onde |
| --- | --- |
| Nomes e data do namoro | `src/conteudo/casal.ts` |
| Carta | `src/conteudo/carta.ts` |
| Idiomas das janelas | `src/conteudo/idiomas.ts` (sempre 30, uma por janela) |
| Feitiços | `src/conteudo/feiticos.ts` |

Com a data preenchida em `casal.ts`, a carta passa a contar os dias.

## Publicar

    npm run build
    CHAVE=uma-senha-so-sua npm start

O servidor entrega o site e guarda as respostas dela em `dados/bilhetes.json`. Para ler, abra
`/api/bilhetes?chave=uma-senha-so-sua`. Sem `CHAVE` definida, a leitura fica fechada.
Na hospedagem, a pasta `dados` precisa ficar num disco permanente.

`npm run build:unico` gera `dist-unico/index.html`, o site inteiro num arquivo só, sem servidor.
Nessa versão o correio-coruja copia o bilhete em vez de enviar.

### GitHub Pages

Em Settings > Pages, escolha "GitHub Actions" como fonte. Cada push na `main` publica a versão sem servidor.
