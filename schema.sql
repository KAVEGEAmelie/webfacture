-- Script SQL pour créer les tables dans Vercel Postgres

CREATE TABLE IF NOT EXISTS clients (
  id SERIAL PRIMARY KEY,
  nom TEXT NOT NULL,
  adresse TEXT,
  telephone TEXT,
  email TEXT,
  nif TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS produits (
  id SERIAL PRIMARY KEY,
  designation TEXT NOT NULL,
  prix_unitaire REAL NOT NULL,
  unite TEXT DEFAULT 'Unité',
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS proformas (
  id SERIAL PRIMARY KEY,
  numero TEXT UNIQUE NOT NULL,
  date DATE NOT NULL,
  client_id INTEGER NOT NULL,
  objet TEXT,
  total_materiel_ht REAL DEFAULT 0,
  prestations REAL DEFAULT 0,
  remise REAL DEFAULT 0,
  total_ht REAL NOT NULL,
  tva REAL NOT NULL,
  total_ttc REAL NOT NULL,
  statut TEXT DEFAULT 'en_attente',
  facture_id INTEGER,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  FOREIGN KEY (client_id) REFERENCES clients(id)
);

CREATE TABLE IF NOT EXISTS proforma_lignes (
  id SERIAL PRIMARY KEY,
  proforma_id INTEGER NOT NULL,
  produit_id INTEGER NOT NULL,
  designation TEXT NOT NULL,
  unite TEXT NOT NULL,
  quantite REAL NOT NULL,
  prix_unitaire REAL NOT NULL,
  montant REAL NOT NULL,
  ordre INTEGER DEFAULT 0,
  FOREIGN KEY (proforma_id) REFERENCES proformas(id) ON DELETE CASCADE,
  FOREIGN KEY (produit_id) REFERENCES produits(id)
);

CREATE TABLE IF NOT EXISTS parametres (
  cle TEXT PRIMARY KEY,
  valeur TEXT NOT NULL
);

-- Insertion des paramètres par défaut
INSERT INTO parametres (cle, valeur) VALUES 
  ('entreprise_nom', 'In-Tel Services'),
  ('entreprise_rccm', 'TG-LOM 2013 A 6170'),
  ('entreprise_nif', '1000278436'),
  ('entreprise_tel', '+228 22 51 66 86'),
  ('entreprise_cel', '90 11 66 86'),
  ('entreprise_adresse', '04BP144 LOME ADIDOGOME-TOGO'),
  ('entreprise_email', 'infos_its@gmail.com'),
  ('entreprise_utb', '010350245170210119'),
  ('tva_taux', '18'),
  ('proforma_compteur', '5'),
  ('facture_compteur', '17'),
  ('bordereau_compteur', '4')
ON CONFLICT (cle) DO NOTHING;
