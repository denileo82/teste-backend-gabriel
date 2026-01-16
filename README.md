# Backend Node.js simples

Instruções rápidas:

- Instalar dependências:

```bash
npm install
```

- Inicializar banco SQLite e criar usuário admin/admin:

```bash
npm run init-db
```

- Iniciar servidor:

```bash
npm start
```

Endpoints principais:

- `POST /login` { "username", "password" } → retorna `{ token }`
- `GET /comunicados` (protegido, enviar header `Authorization: Bearer <token>`) 
- `POST /comunicados` { titulo, nota, data, habilitado }
- `PUT /comunicados/:id` { titulo, nota, data, habilitado }
- `DELETE /comunicados/:id`

Observações:
- Banco local em `data/db.sqlite`.
- Troque a variável de ambiente `JWT_SECRET` em produção.
