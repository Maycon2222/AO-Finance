# Finora Backend

API inicial para autenticacao e dashboard financeiro.

## Como rodar

1. Instale as dependencias:

```powershell
npm install
```

2. Crie o `.env` a partir do `.env.example` e troque `JWT_SECRET`.

3. Crie o banco SQLite inicial:

```powershell
npm run db:generate
npm run db:init
```

4. Inicie a API e o frontend estatico:

```powershell
npm run dev
```

Abra `http://localhost:4173`.
