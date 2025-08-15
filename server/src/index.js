
import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { Pool } from 'pg'
import multer from 'multer'
import { v4 as uuidv4 } from 'uuid'
import path from 'path'
import fs from 'fs'

const app = express()
const PORT = process.env.PORT || 4000
const PUBLIC_BASE_URL = process.env.PUBLIC_BASE_URL || `http://localhost:${PORT}`

app.use(cors({ origin: true }))
app.use(express.json({ limit: '10mb' }))

const pool = new Pool({ connectionString: process.env.DATABASE_URL })

async function init(){
  await pool.query(`
    CREATE TABLE IF NOT EXISTS tables (
      id UUID PRIMARY KEY,
      title TEXT NOT NULL,
      data JSONB NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `)
  await pool.query(`
    CREATE TABLE IF NOT EXISTS photos (
      id UUID PRIMARY KEY,
      url TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `)
}
init().catch(console.error)

const uploadsDir = path.join(process.cwd(), 'public', 'uploads')
if(!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true })
app.use('/uploads', express.static(uploadsDir))

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => cb(null, uuidv4() + path.extname(file.originalname).toLowerCase())
})
const upload = multer({ storage })

app.get('/api/tables', async (req,res)=>{
  const { rows } = await pool.query('SELECT id, title, data FROM tables ORDER BY created_at DESC')
  res.json(rows)
})

app.post('/api/tables', async (req,res)=>{
  const { title, data } = req.body
  if(!title || !Array.isArray(data)) return res.status(400).json({ error:'Invalid payload'})
  const id = uuidv4()
  await pool.query('INSERT INTO tables (id, title, data) VALUES ($1,$2,$3)', [id, title, JSON.stringify(data)])
  res.json({ id, ok:true })
})

app.delete('/api/tables/:id', async (req,res)=>{
  const id = req.params.id
  await pool.query('DELETE FROM tables WHERE id=$1', [id])
  res.json({ ok:true })
})

app.delete('/api/tables', async (req,res)=>{
  await pool.query('DELETE FROM tables')
  res.json({ ok:true })
})

app.get('/api/photos', async (req,res)=>{
  const { rows } = await pool.query('SELECT id, url FROM photos ORDER BY created_at DESC')
  res.json(rows)
})

app.post('/api/photos', upload.array('files', 20), async (req,res)=>{
  const files = req.files || []
  const urls = []
  for(const f of files){
    const publicUrl = `${PUBLIC_BASE_URL}/uploads/${f.filename}`
    const id = uuidv4()
    await pool.query('INSERT INTO photos (id, url) VALUES ($1,$2)', [id, publicUrl])
    urls.push(publicUrl)
  }
  res.json({ uploaded: urls.length, urls })
})

app.listen(PORT, ()=> console.log(`Server listening on ${PORT}`))
