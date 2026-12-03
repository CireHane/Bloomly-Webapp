# Bloomly

Online bouquet and hamper shop. Next.js frontend, FastAPI backend, Supabase database.

## Frontend

```
npm install
npm run dev
```

Open http://localhost:3000

## Backend

```
cd backend
Start Backend.bat
```

Double click `Start Backend.bat` also works. It makes the venv, installs the requirements, asks for the Supabase keys if `.env` is empty, then starts the server.

- API: http://127.0.0.1:8000
- API docs: http://127.0.0.1:8000/docs
- Get a login token for the docs page: run `python get_token.py`

## Backend files

```
backend/
├── main.py          # the app
├── supadb.py        # Supabase connection and login check
├── routers/         # products, profile, cart, orders, payments, admin
├── requirements.txt
└── .env.example     # copy to .env and fill in the keys
```
