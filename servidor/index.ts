import { timingSafeEqual } from 'node:crypto'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import express from 'express'

type Bilhete = { texto: string; quando: string }

const PORTA = Number(process.env.PORT ?? 3000)
const CHAVE = process.env.CHAVE ?? ''
const LIMITE = 2000
const pasta = join(process.cwd(), 'dados')
const arquivo = join(pasta, 'bilhetes.json')

async function ler(): Promise<Bilhete[]> {
  try {
    return JSON.parse(await readFile(arquivo, 'utf8'))
  } catch (erro) {
    if ((erro as NodeJS.ErrnoException).code === 'ENOENT') return []
    throw erro
  }
}

// Uma gravação por vez, senão dois bilhetes juntos se atropelam.
let fila: Promise<unknown> = Promise.resolve()

function guardar(texto: string) {
  const gravacao = fila.then(async () => {
    const bilhetes = await ler()
    bilhetes.push({ texto, quando: new Date().toISOString() })
    await mkdir(pasta, { recursive: true })
    await writeFile(arquivo + '.tmp', JSON.stringify(bilhetes, null, 2))
    await rename(arquivo + '.tmp', arquivo)
  })
  fila = gravacao.catch(() => {})
  return gravacao
}

function chaveCerta(recebida: string) {
  const a = Buffer.from(recebida)
  const b = Buffer.from(CHAVE)
  return b.length > 0 && a.length === b.length && timingSafeEqual(a, b)
}

const app = express()
app.disable('x-powered-by')
app.use(express.json({ limit: '16kb' }))

app.post('/api/bilhetes', async (req, res) => {
  const texto = typeof req.body?.texto === 'string' ? req.body.texto.trim() : ''
  if (!texto || texto.length > LIMITE) {
    res.status(400).json({ erro: `O bilhete precisa ter entre 1 e ${LIMITE} caracteres.` })
    return
  }
  await guardar(texto)
  res.status(201).json({ ok: true })
})

app.get('/api/bilhetes', async (req, res) => {
  if (!chaveCerta(String(req.query.chave ?? ''))) {
    res.status(403).json({ erro: 'Chave errada.' })
    return
  }
  res.json(await ler())
})

app.use(express.static(join(process.cwd(), 'dist')))

app.listen(PORTA, () => console.log(`Castelo aberto em http://localhost:${PORTA}`))
