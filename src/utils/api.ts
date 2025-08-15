// Simulation de l'API de plaques d'immatriculation
// En production, vous devrez utiliser la vraie API https://apiplaqueimmatriculation.com/

export interface VehicleInfo {
  marque: string;
  modele: string;
  annee: string;
  cylindree: string;
  puissance: string;
  carburant: string;
  couleur: string;
}

// Fonction pour valider le format de plaque française
export const isValidFrenchPlate = (plate: string): boolean => {
  const formats = [
    /^[A-Z]{2}-\d{3}-[A-Z]{2}$/, // Format AA-123-AA (nouveau)
    /^\d{1,4}\s?[A-Z]{1,3}\s?\d{2}$/, // Format ancien (123 AB 12)
  ];
  
  return formats.some(format => format.test(plate.replace(/\s+/g, '-').toUpperCase()));
};

export const searchVehicleByPlate = async (plate: string): Promise<VehicleInfo> => {
  // Simulation de l'appel API
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!isValidFrenchPlate(plate)) {
        reject(new Error('Ce véhicule n\'est pas immatriculé en France ou le format de plaque est invalide.'));
        return;
      }

      // Données simulées basées sur la plaque
      const mockData: VehicleInfo = {
        marque: 'Renault',
        modele: 'Clio',
        annee: '2019',
        cylindree: '1.2 TCe',
        puissance: '100 CV',
        carburant: 'Essence',
        couleur: 'Blanc'
      };

      // Simulation de différents véhicules selon la plaque
      const plateUpper = plate.toUpperCase();
      if (plateUpper.includes('AA')) {
        mockData.marque = 'Peugeot';
        mockData.modele = '308';
        mockData.annee = '2020';
      } else if (plateUpper.includes('BB')) {
        mockData.marque = 'Citroën';
        mockData.modele = 'C4';
        mockData.annee = '2021';
      } else if (plateUpper.includes('CC')) {
        mockData.marque = 'Volkswagen';
        mockData.modele = 'Golf';
        mockData.annee = '2018';
      }

      resolve(mockData);
    }, 1500); // Simulation du délai réseau
  });
};

/* 
Pour utiliser la vraie API, remplacez la fonction ci-dessus par :

export const searchVehicleByPlate = async (plate: string): Promise<VehicleInfo> => {
  const response = await fetch(`https://apiplaqueimmatriculation.com/api-plaque-immatriculation-france/?immatriculation=${encodeURIComponent(plate)}`, {
    method: 'GET',
    headers: {
      'Accept': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('Ce véhicule n\'est pas immatriculé en France.');
  }

  const data = await response.json();
  
  return {
    marque: data.marque || 'Non disponible',
    modele: data.modele || 'Non disponible',
    annee: data.annee || 'Non disponible',
    cylindree: data.cylindree || 'Non disponible',
    puissance: data.puissance || 'Non disponible',
    carburant: data.carburant || 'Non disponible',
    couleur: data.couleur || 'Non disponible',
  };
};
*/