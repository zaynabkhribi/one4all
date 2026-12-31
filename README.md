# One4All

Plateforme web de gestion d'un club universitaire (stack MERN).
c 
## Fonctionnalités

Les visiteurs consultent les événements. Les membres créent un compte, reçoivent une carte de membre, s'inscrivent aux événements, donnent un avis et interrogent un assistant Gemini. L'administrateur gère les événements, les ateliers et les membres.

## Structure

- `backend/` : API Express, Mongoose, JWT (routes, controllers, models, middlewares)
- `frontend/` : application React (Vite, React Router, Redux Toolkit, Context, Axios)

## Modèles

`User`, `MemberCard` (1:1), `Event` (N:N avec `User`), `Workshop` (1:N avec `Event`), `Review`.

## Lancer en local

```bash
cd backend
npm install
cp .env.example .env   # puis remplir les valeurs
npm run seed
npm run dev
```

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## En ligne

- Front : https://one4all-91pc.vercel.app
- API : https://one4all-leur.onrender.com

