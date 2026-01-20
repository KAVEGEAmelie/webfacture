# Gestion Facturation - Version Web (Démo)

## 📋 Description

Version web démo de l'application de facturation In-Tel Services. Cette version utilise localStorage pour stocker les données et permet aux clients de tester l'application sans installation.

## 🚀 Déploiement sur Vercel

### 1. Préparer le projet

```bash
# Installer les dépendances
npm install

# Tester localement
npm start
```

### 2. Déployer sur Vercel

#### Option A : Depuis GitHub
1. Push ce code vers un repo GitHub
2. Aller sur [vercel.com](https://vercel.com)
3. Cliquer sur "New Project"
4. Importer le repo GitHub
5. Vercel détectera automatiquement la configuration
6. Cliquer sur "Deploy"

#### Option B : Depuis CLI
```bash
# Installer Vercel CLI
npm i -g vercel

# Se connecter
vercel login

# Déployer
vercel
```

## ⚙️ Caractéristiques

### ✅ Fonctionnalités
- Gestion des clients
- Gestion des produits
- Création de proformas
- Conversion en factures
- Génération de bordereaux de livraison
- Export PDF (proformas, factures, bordereaux)
- Impression directe
- Paramètres entreprise

### ⚠️ Limitations (Version Démo)
- Données stockées dans localStorage (navigateur)
- Données perdues si cache navigateur vidé
- Pas de synchronisation entre appareils
- Parfait pour une **démo client**

## 📦 Technologies

- React 18
- React Router 6
- jsPDF (génération PDF)
- localStorage (stockage)
- Lucide React (icônes)

## 🔄 Différences avec version Desktop

| Fonctionnalité | Desktop | Web (Démo) |
|---|---|---|
| Stockage | SQLite | localStorage |
| Persistance | ✅ Permanente | ⚠️ Temporaire |
| Installation | Requise | Non requise |
| Hors ligne | ✅ | ✅ |
| Multi-utilisateurs | ❌ | ❌ |

## 📝 Notes

- Cette version est destinée à la **démonstration uniquement**
- Pour la production, utilisez la version Desktop avec SQLite
- Les données de démo sont initialisées automatiquement

## 🔗 URL de déploiement

Après déploiement, Vercel fournira une URL du type :
```
https://gestion-facturation-xxx.vercel.app
```

## 📞 Support

Pour la version Desktop ou des questions, contactez In-Tel Services.
