export interface Equipment {
  id: string;
  name: string;
  category: string;
  image: string;
  documentCount: number;
  hasOfflineContent: boolean;
  isNew?: boolean;
  updatedDaysAgo?: number;
}

export const equipments: Equipment[] = [
  {
    id: 'pac-001',
    name: 'Pompe à Chaleur Air/Eau Altherma 3',
    category: 'Pompe à chaleur',
    image: 'https://images.unsplash.com/photo-1675341336336-557b58b5c101?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80',
    documentCount: 24,
    hasOfflineContent: true,
    isNew: true
  },
  {
    id: 'chaud-001',
    name: 'Chaudière Murale Condensation Vitodens 200',
    category: 'Chaudière',
    image: 'https://images.unsplash.com/photo-1535991444867-ab2918400e2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80',
    documentCount: 18,
    hasOfflineContent: true,
    updatedDaysAgo: 5
  },
  {
    id: 'clim-001',
    name: 'Climatiseur Mural Inverter Série FTXM',
    category: 'Climatisation',
    image: 'https://images.unsplash.com/photo-1628395271482-511d1a38c1d0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80',
    documentCount: 15,
    hasOfflineContent: true,
    updatedDaysAgo: 12
  },
  {
    id: 'vent-001',
    name: 'VMC Double Flux Haut Rendement',
    category: 'Ventilation',
    image: 'https://images.unsplash.com/photo-1675518338309-8d0fc70cdb76?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80',
    documentCount: 10,
    hasOfflineContent: false,
    isNew: true
  },
  {
    id: 'therm-001',
    name: 'Thermostat Intelligent WiFi Netatmo',
    category: 'Régulation',
    image: 'https://images.unsplash.com/photo-1584948528778-3973524c97b3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80',
    documentCount: 8,
    hasOfflineContent: false,
    updatedDaysAgo: 20
  },
  {
    id: 'chauf-001',
    name: 'Chauffe-eau Thermodynamique Aérovoltaïque',
    category: 'Chauffe-eau',
    image: 'https://images.unsplash.com/photo-1562533244-902c6146dec4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80',
    documentCount: 12,
    hasOfflineContent: true,
    updatedDaysAgo: 3
  }
];
