const express = require('express');
const router = express.Router();
const db = require('../db');

function authMiddleware(req, res, next) {
  if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
  next();
}

router.use(authMiddleware);

router.get('/', (req, res) => {
  db.all('SELECT * FROM comunicado', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

router.get('/:id', (req, res) => {
  db.get('SELECT * FROM comunicado WHERE id = ?', [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Not found' });
    res.json(row);
  });
});

router.post('/', (req, res) => {
  const { titulo, nota, data, habilitado } = req.body;
  db.run(
    'INSERT INTO comunicado (titulo, nota, data, habilitado) VALUES (?, ?, ?, ?)',
    [titulo, nota, data, habilitado ? 1 : 0],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      db.get('SELECT * FROM comunicado WHERE id = ?', [this.lastID], (e, row) => {
        if (e) return res.status(500).json({ error: e.message });
        res.status(201).json(row);
      });
    }
  );
});

router.put('/:id', (req, res) => {
  const { titulo, nota, data, habilitado } = req.body;
  db.run(
    'UPDATE comunicado SET titulo = ?, nota = ?, data = ?, habilitado = ? WHERE id = ?',
    [titulo, nota, data, habilitado ? 1 : 0, req.params.id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      if (this.changes === 0) return res.status(404).json({ error: 'Not found' });
      db.get('SELECT * FROM comunicado WHERE id = ?', [req.params.id], (e, row) => {
        if (e) return res.status(500).json({ error: e.message });
        res.json(row);
      });
    }
  );
});

router.delete('/:id', (req, res) => {
  db.run('DELETE FROM comunicado WHERE id = ?', [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true });
  });
});

module.exports = router;
