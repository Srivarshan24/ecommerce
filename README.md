# ShopKart Studio (E-Commerce)

Full-stack MERN e-commerce application structured into separate `frontend/` (Vercel) and `backend/` (Render) directories.

## Structure

- `frontend/` — React frontend (deploy on **Vercel**)
- `backend/` — Express + MongoDB backend (deploy on **Render**)

## Deployment

### Backend (Render)
- **Root Directory:** `backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment Variables:**
  - `MONGO_URI` — Your MongoDB Atlas connection string

### Frontend (Vercel)
- **Root Directory:** `frontend`
- **Framework Preset:** Create React App
- **Build Command:** `npm run build`
- **Output Directory:** `build`
- **Environment Variables:**
  - `REACT_APP_API_URL` — Your deployed Render backend URL (e.g. `https://your-backend.onrender.com`)
