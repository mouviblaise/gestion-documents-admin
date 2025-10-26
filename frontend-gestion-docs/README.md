# 🎓 DocManager - Application de gestion de demandes administratives

DocManager est une application web complète permettant aux étudiants de faire des demandes de documents (attestation, relevé de notes, etc.), et aux administrateurs de les traiter efficacement.

---

## 🚀 Fonctionnalités principales

### 👤 Authentification
- Connexion sécurisée via JWT
- Gestion des rôles : `admin` et `demandeur`

### 📝 Gestion des demandes
- Création de demandes avec fichiers joints
- Statut des demandes : en attente, en cours, traitée, refusée
- Message de l'administration en cas de refus
- Possibilité de téléchargement du fichier final traité

### 📊 Tableau de bord
- Affichage des demandes avec recherche, tri, filtre, pagination
- Dashboard adapté selon le rôle (admin/demandeur)

### ⚙️ Interface
- Interface moderne avec React + Bootstrap
- Toasts de confirmation et d'erreur
- Responsive sur mobile et desktop


## 🛠️ Technologies utilisées

### Backend
- Node.js + Express
- Sequelize + MySQL
- JWT, Multer (pour upload), Bcrypt

### Frontend
- React.js (Vite)
- Bootstrap 5
- Axios
- React Hot Toast



## 📁 Structure du projet
backend/
├── controllers/
├── models/
├── routes/
├── uploads/
├── server.js
frontend/
├── src/
├── pages/
├── components/
├── services/
├── App.jsx

---

## ⚙️ Installation (développement local)

### 1. Cloner le projet
```bash
git clone https://github.com/tonpseudo/docmanager.git
cd docmanager

###2.// Configurer le backend
bash
Copier
Modifier
cd backend
npm install
cp .env.example .env  # puis configure les infos (DB, PORT, etc.)
npx sequelize db:migrate
npm run dev

## 3. Configurer le frontend
bash
Copier
Modifier
cd frontend
npm install
npm run dev

🔐 Admin de test
bash
Copier
Modifier
Email : admin@admin.com
Mot de passe : admin123

💡 Un compte admin peut voir toutes les demandes, les traiter et uploader les documents finaux.

📌 Auteur
Développé avec ❤️ par Blaise kokou MOUVI
Stage de fin de formation – 2025
Projet : Application de gestion des documents administratifs