import express from 'express';
import { db, initDb } from './db.js';
import posts from './routes/posts.js';

const app = express();
app.use(express.json());
app.use('/api/posts', posts);


app.use((err, req, res, next) => {
  const status = err.status ?? 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ error: status >= 500 ? 'Error interno' : 'Solicitud inválida' });
});

await initDb();

const PORT = process.env.PORT ?? 3000;
const server = app.listen(PORT, (error) => {
  if (error) throw error;
});


for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => {
    server.close();
    db.close().finally(() => process.exit(0));
  });
}
