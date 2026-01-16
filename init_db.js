const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');

const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);

const dbFile = path.join(dataDir, 'db.sqlite');
const db = new sqlite3.Database(dbFile);

const createUsuario = `
CREATE TABLE IF NOT EXISTS usuario (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE,
  password TEXT
);
`;

const createComunicado = `
CREATE TABLE IF NOT EXISTS comunicado (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  titulo TEXT,
  nota TEXT,
  data TEXT,
  habilitado INTEGER DEFAULT 1
);
`;

db.serialize(() => {
  db.run(createUsuario);
  db.run(createComunicado);

  const adminUser = 'admin';
  const adminPass = 'admin';
  const salt = bcrypt.genSaltSync(8);
  const hash = bcrypt.hashSync(adminPass, salt);

  db.get('SELECT id FROM usuario WHERE username = ?', [adminUser], (err, row) => {
    if (err) {
      console.error(err);
      process.exit(1);
    }
    if (!row) {
      db.run('INSERT INTO usuario (username, password) VALUES (?, ?)', [adminUser, hash], function (e) {
        if (e) console.error('Erro inserindo admin:', e);
        else console.log('Usuário admin criado');
        db.close();
      });
    } else {
      console.log('Usuário admin já existe');
      db.close();
    }
  });
});
