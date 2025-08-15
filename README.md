
# Touch Switzerland — Full-stack (client + server)

- **client/** : Vite + React
- **server/** : Express + PostgreSQL + Multer

## Démarrage local
### 1) Base PostgreSQL
```bash
createdb tsdb
```

### 2) Serveur
```bash
cd server
cp .env.example .env
npm i
npm run dev
```

### 3) Client
```bash
cd client
npm i
echo "VITE_API_URL=http://localhost:4000" > .env.local
npm run dev
```

## Déploiement
- Serveur: Render/Railway (Node) + Postgres managé. ENV: `DATABASE_URL`, `PUBLIC_BASE_URL`, `PORT`.
- Client: Vercel/Netlify. ENV: `VITE_API_URL` (URL publique de l'API).
