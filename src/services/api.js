// Service API unifié pour la version web (localStorage)
import {
  clientsAPI,
  produitsAPI,
  proformasAPI,
  facturesAPI,
  bordereauxAPI,
  parametresAPI
} from './localStorageAPI';

// Helper pour enrichir les données avec les relations
const enrichWithRelations = (item, type) => {
  if (!item) return null;

  switch(type) {
    case 'proforma':
    case 'facture':
    case 'bordereau':
      // Ajouter les infos du client
      const clients = clientsAPI.getAll();
      const client = clients.find(c => c.id === item.client_id);
      if (client) {
        item.client_nom = client.nom;
        item.client_adresse = client.adresse;
        item.client_telephone = client.telephone;
        item.client_email = client.email;
      }
      
      // Enrichir les lignes avec les données produits si nécessaire
      if (item.lignes) {
        item.lignes = item.lignes.map(ligne => ({
          ...ligne
        }));
      }
      break;
    default:
      break;
  }
  
  return item;
};

// API complète compatible avec l'ancienne structure
export const api = {
  clients: {
    getAll: () => clientsAPI.getAll(),
    create: (data) => clientsAPI.create(data),
    update: (id, data) => clientsAPI.update(id, data),
    delete: (id) => clientsAPI.delete(id)
  },
  
  produits: {
    getAll: () => produitsAPI.getAll(),
    create: (data) => produitsAPI.create(data),
    update: (id, data) => produitsAPI.update(id, data),
    delete: (id) => produitsAPI.delete(id)
  },
  
  proformas: {
    getAll: () => {
      const proformas = proformasAPI.getAll();
      return proformas.map(p => enrichWithRelations(p, 'proforma'));
    },
    getById: (id) => {
      const proformas = proformasAPI.getAll();
      const proforma = proformas.find(p => p.id === id);
      return enrichWithRelations(proforma, 'proforma');
    },
    create: (data) => {
      const result = proformasAPI.create(data);
      return enrichWithRelations(result, 'proforma');
    },
    update: (id, data) => proformasAPI.update(id, data),
    delete: (id) => proformasAPI.delete(id)
  },
  
  factures: {
    getAll: () => {
      const factures = facturesAPI.getAll();
      return factures.map(f => enrichWithRelations(f, 'facture'));
    },
    getById: (id) => {
      const factures = facturesAPI.getAll();
      const facture = factures.find(f => f.id === id);
      return enrichWithRelations(facture, 'facture');
    },
    create: (data) => {
      const result = facturesAPI.create(data);
      return enrichWithRelations(result, 'facture');
    },
    update: (id, data) => facturesAPI.update(id, data),
    delete: (id) => facturesAPI.delete(id)
  },
  
  bordereaux: {
    getAll: () => {
      const bordereaux = bordereauxAPI.getAll();
      return bordereaux.map(b => enrichWithRelations(b, 'bordereau'));
    },
    getById: (id) => {
      const bordereaux = bordereauxAPI.getAll();
      const bordereau = bordereaux.find(b => b.id === id);
      return enrichWithRelations(bordereau, 'bordereau');
    },
    create: (data) => {
      const result = bordereauxAPI.create(data);
      return enrichWithRelations(result, 'bordereau');
    },
    update: (id, data) => bordereauxAPI.update(id, data),
    delete: (id) => bordereauxAPI.delete(id)
  },
  
  parametres: {
    getAll: () => parametresAPI.get(),
    update: (data) => parametresAPI.update(data)
  }
};

export default api;
