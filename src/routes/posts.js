import { Router } from 'express';
import { db } from '../db.js';

const router = Router();

// Validar que id sea entero
router.param('id', (req, res, next, id) => {
  if (!/^[1-9]\d{0,8}$/.test(id)) {
    return res.status(400).json({ error: 'id inválido' });
  }
  next();
});


const notFound = (res) => res.status(404).json({ error: 'No encontrado' });

// Listar todos los post
router.get('/', async (req, res) => {
  const { rows } = await db.query('SELECT * FROM post ORDER BY id');
  res.json(rows);
});

// Listar 1 post
router.get('/:id', async (req, res) => {
  const { rows } = await db.query('SELECT * FROM post WHERE id = $1', [req.params.id]);
  rows[0] ? res.json(rows[0]) : notFound(res);
});

// Crear un post
router.post('/', async (req, res) => {
  const { name, description = '' } = req.body ?? {};
  const { rows } = await db.query(
    'INSERT INTO post (name, description) VALUES ($1, $2) RETURNING *',
    [name, description]
  );
  res.status(201).json(rows[0]);
});

// Eliminar un post
router.delete('/:id', async (req, res) => {
  const { rows } = await db.query('DELETE FROM post WHERE id = $1 RETURNING id', [req.params.id]);
  rows[0] ? res.status(204).end() : notFound(res);
});

export default router;
