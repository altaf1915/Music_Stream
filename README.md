# MUSIC-STREAM

A full-stack music streaming/admin upload project using React, Tailwind CSS, Express, MongoDB and Multer.

## Setup

### Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Fill `.env` with your MongoDB URI and JWT secret.

### Frontend
```bash
cd frontend
npm install
npm run dev
```

If your backend is not running on `http://localhost:4000`, create `frontend/.env`:
```env
VITE_BACKEND_URL=http://localhost:4000
```

## Main routes
- Frontend home: `/`
- Admin upload: `/add-music`
- Admin song list: `/list-songs`
- Backend health check: `GET /`
- Upload song: `POST /api/admin/add-music`
- Get songs: `GET /api/admin/get-music`
- Delete song: `DELETE /api/admin/delete-music/:id`
