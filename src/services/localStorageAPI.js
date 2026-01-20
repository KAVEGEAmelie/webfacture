// Service API qui utilise localStorage au lieu d'Electron
// Pour la version web démo

const STORAGE_KEYS = {
  CLIENTS: 'facturation_clients',
  PRODUITS: 'facturation_produits',
  PROFORMAS: 'facturation_proformas',
  FACTURES: 'facturation_factures',
  BORDEREAUX: 'facturation_bordereaux',
  PARAMETRES: 'facturation_parametres'
};

// Helper pour obtenir les données
const getData = (key) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

// Helper pour sauvegarder les données
const setData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Initialiser les données par défaut
const initDefaultData = () => {
  // Paramètres par défaut
  if (!localStorage.getItem(STORAGE_KEYS.PARAMETRES)) {
    const defaultParams = {
      entreprise_nom: 'In-Tel Services',
      entreprise_adresse: 'ADIDOGOME-TOGO',
      entreprise_tel: '+228 22 51 66 86',
      entreprise_cel: '90 11 66 86',
      entreprise_email: 'infos_its@gmail.com',
      entreprise_nif: '1000278436',
      entreprise_rccm: 'TG-LOM 2013 A 6170',
      entreprise_utb: '010350245170210119',
      tva_taux: 18
    };
    localStorage.setItem(STORAGE_KEYS.PARAMETRES, JSON.stringify(defaultParams));
  }
};

// API Clients
export const clientsAPI = {
  getAll: () => {
    return getData(STORAGE_KEYS.CLIENTS);
  },
  
  create: (client) => {
    const clients = getData(STORAGE_KEYS.CLIENTS);
    const newClient = {
      id: Date.now(),
      ...client,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    clients.push(newClient);
    setData(STORAGE_KEYS.CLIENTS, clients);
    return newClient;
  },
  
  update: (id, client) => {
    const clients = getData(STORAGE_KEYS.CLIENTS);
    const index = clients.findIndex(c => c.id === id);
    if (index !== -1) {
      clients[index] = {
        ...clients[index],
        ...client,
        updated_at: new Date().toISOString()
      };
      setData(STORAGE_KEYS.CLIENTS, clients);
      return clients[index];
    }
    return null;
  },
  
  delete: (id) => {
    const clients = getData(STORAGE_KEYS.CLIENTS);
    const filtered = clients.filter(c => c.id !== id);
    setData(STORAGE_KEYS.CLIENTS, filtered);
    return true;
  }
};

// API Produits
export const produitsAPI = {
  getAll: () => {
    return getData(STORAGE_KEYS.PRODUITS);
  },
  
  create: (produit) => {
    const produits = getData(STORAGE_KEYS.PRODUITS);
    const newProduit = {
      id: Date.now(),
      ...produit,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    produits.push(newProduit);
    setData(STORAGE_KEYS.PRODUITS, produits);
    return newProduit;
  },
  
  update: (id, produit) => {
    const produits = getData(STORAGE_KEYS.PRODUITS);
    const index = produits.findIndex(p => p.id === id);
    if (index !== -1) {
      produits[index] = {
        ...produits[index],
        ...produit,
        updated_at: new Date().toISOString()
      };
      setData(STORAGE_KEYS.PRODUITS, produits);
      return produits[index];
    }
    return null;
  },
  
  delete: (id) => {
    const produits = getData(STORAGE_KEYS.PRODUITS);
    const filtered = produits.filter(p => p.id !== id);
    setData(STORAGE_KEYS.PRODUITS, filtered);
    return true;
  }
};

// API Proformas
export const proformasAPI = {
  getAll: () => {
    return getData(STORAGE_KEYS.PROFORMAS);
  },
  
  create: (proforma) => {
    const proformas = getData(STORAGE_KEYS.PROFORMAS);
    const newProforma = {
      id: Date.now(),
      ...proforma,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    proformas.push(newProforma);
    setData(STORAGE_KEYS.PROFORMAS, proformas);
    return newProforma;
  },
  
  update: (id, proforma) => {
    const proformas = getData(STORAGE_KEYS.PROFORMAS);
    const index = proformas.findIndex(p => p.id === id);
    if (index !== -1) {
      proformas[index] = {
        ...proformas[index],
        ...proforma,
        updated_at: new Date().toISOString()
      };
      setData(STORAGE_KEYS.PROFORMAS, proformas);
      return proformas[index];
    }
    return null;
  },
  
  delete: (id) => {
    const proformas = getData(STORAGE_KEYS.PROFORMAS);
    const filtered = proformas.filter(p => p.id !== id);
    setData(STORAGE_KEYS.PROFORMAS, filtered);
    return true;
  }
};

// API Factures
export const facturesAPI = {
  getAll: () => {
    return getData(STORAGE_KEYS.FACTURES);
  },
  
  create: (facture) => {
    const factures = getData(STORAGE_KEYS.FACTURES);
    const newFacture = {
      id: Date.now(),
      ...facture,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    factures.push(newFacture);
    setData(STORAGE_KEYS.FACTURES, factures);
    return newFacture;
  },
  
  update: (id, facture) => {
    const factures = getData(STORAGE_KEYS.FACTURES);
    const index = factures.findIndex(f => f.id === id);
    if (index !== -1) {
      factures[index] = {
        ...factures[index],
        ...facture,
        updated_at: new Date().toISOString()
      };
      setData(STORAGE_KEYS.FACTURES, factures);
      return factures[index];
    }
    return null;
  },
  
  delete: (id) => {
    const factures = getData(STORAGE_KEYS.FACTURES);
    const filtered = factures.filter(f => f.id !== id);
    setData(STORAGE_KEYS.FACTURES, filtered);
    return true;
  }
};

// API Bordereaux
export const bordereauxAPI = {
  getAll: () => {
    return getData(STORAGE_KEYS.BORDEREAUX);
  },
  
  create: (bordereau) => {
    const bordereaux = getData(STORAGE_KEYS.BORDEREAUX);
    const newBordereau = {
      id: Date.now(),
      ...bordereau,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    bordereaux.push(newBordereau);
    setData(STORAGE_KEYS.BORDEREAUX, bordereaux);
    return newBordereau;
  },
  
  update: (id, bordereau) => {
    const bordereaux = getData(STORAGE_KEYS.BORDEREAUX);
    const index = bordereaux.findIndex(b => b.id === id);
    if (index !== -1) {
      bordereaux[index] = {
        ...bordereaux[index],
        ...bordereau,
        updated_at: new Date().toISOString()
      };
      setData(STORAGE_KEYS.BORDEREAUX, bordereaux);
      return bordereaux[index];
    }
    return null;
  },
  
  delete: (id) => {
    const bordereaux = getData(STORAGE_KEYS.BORDEREAUX);
    const filtered = bordereaux.filter(b => b.id !== id);
    setData(STORAGE_KEYS.BORDEREAUX, filtered);
    return true;
  }
};

// API Paramètres
export const parametresAPI = {
  get: () => {
    const params = localStorage.getItem(STORAGE_KEYS.PARAMETRES);
    return params ? JSON.parse(params) : {};
  },
  
  update: (parametres) => {
    localStorage.setItem(STORAGE_KEYS.PARAMETRES, JSON.stringify(parametres));
    return parametres;
  }
};

// Initialiser au chargement
initDefaultData();

// Export par défaut pour compatibilité
const api = {
  clients: clientsAPI,
  produits: produitsAPI,
  proformas: proformasAPI,
  factures: facturesAPI,
  bordereaux: bordereauxAPI,
  parametres: parametresAPI
};

export default api;
