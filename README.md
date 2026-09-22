# FBCOM — Refonte Web & Plateforme d'Administration

Projet moderne et complet pour l'agence **FBCOM** (Casablanca, Maroc), combinant un frontend haute performance Next.js et une API REST Laravel.

## 📁 Structure du Projet

`	ext
fbcom/
├── frontend/    # Application Next.js 16 (App Router, Tailwind CSS, Lucide Icons)
└── backend/     # API REST Laravel 12 (SQLite/MySQL, Sanctum, Seeders)
`

## 🚀 Démarrage Rapide

### 1. Backend (Laravel API)
`ash
cd backend
composer install
cp .env.example .env
php artisan key:generate
touch database/database.sqlite
php artisan migrate --seed
php artisan serve --port=8000
`

### 2. Frontend (Next.js)
`ash
cd frontend
npm install
npm run dev
# ou pour le build de production :
npm run build
npm run start -- -p 3000
`

## 🔐 Accès Administration
- **URL Dashboard :** http://localhost:3000/admin/dashboard
- **Email :** dmin@fbcom.ma
- **Mot de passe :** AdminFBCOM2026!
