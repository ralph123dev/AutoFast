import React from 'react';
import { Car, Calendar, Gauge, Settings, AlertTriangle } from 'lucide-react';

interface VehicleData {
  marque: string;
  modele: string;
  annee: string;
  cylindree: string;
  puissance: string;
  carburant: string;
  couleur: string;
}

interface SearchResultsProps {
  query: string;
  vehicleData: VehicleData | null;
  isLoading: boolean;
  error: string | null;
  onClose: () => void;
}

export const SearchResults: React.FC<SearchResultsProps> = ({
  query,
  vehicleData,
  isLoading,
  error,
  onClose
}) => {
  if (!query) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full p-6 max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Résultats pour "{query}"
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            × 
          </button>
        </div>
 
        {isLoading && (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Recherche en cours...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-red-800 mb-2">
              Véhicule non trouvé
            </h3>
            <p className="text-red-600">
              {error}
            </p>
          </div>
        )}

        {vehicleData && (
          <div className="space-y-6">
            {/* En-tête du véhicule */}
            <div className="bg-blue-50 rounded-lg p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                  <Car className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {vehicleData.marque} {vehicleData.modele}
                  </h3>
                  <p className="text-lg text-blue-600 font-medium">
                    Immatriculation: {query}
                  </p>
                </div>
              </div>
            </div>

            {/* Informations détaillées */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <Calendar className="h-5 w-5 text-gray-600" />
                  <span className="font-medium text-gray-700">Année</span>
                </div>
                <p className="text-lg text-gray-900">{vehicleData.annee}</p>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <Gauge className="h-5 w-5 text-gray-600" />
                  <span className="font-medium text-gray-700">Cylindrée</span>
                </div>
                <p className="text-lg text-gray-900">{vehicleData.cylindree}</p>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <Settings className="h-5 w-5 text-gray-600" />
                  <span className="font-medium text-gray-700">Puissance</span>
                </div>
                <p className="text-lg text-gray-900">{vehicleData.puissance}</p>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="text-gray-600">⛽</span>
                  <span className="font-medium text-gray-700">Carburant</span>
                </div>
                <p className="text-lg text-gray-900">{vehicleData.carburant}</p>
              </div>
            </div>

            {/* Actions recommandées */}
            <div className="bg-green-50 rounded-lg p-6">
              <h4 className="font-semibold text-green-800 mb-3">
                Pièces recommandées pour votre véhicule
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button className="text-left p-3 bg-white rounded border hover:border-green-500 transition-colors">
                  <span className="font-medium text-gray-900">Filtres</span>
                  <p className="text-sm text-gray-600">Filtre à huile, air, habitacle</p>
                </button>
                <button className="text-left p-3 bg-white rounded border hover:border-green-500 transition-colors">
                  <span className="font-medium text-gray-900">Freinage</span>
                  <p className="text-sm text-gray-600">Plaquettes et disques</p>
                </button>
                <button className="text-left p-3 bg-white rounded border hover:border-green-500 transition-colors">
                  <span className="font-medium text-gray-900">Éclairage</span>
                  <p className="text-sm text-gray-600">Ampoules et phares</p>
                </button>
                <button className="text-left p-3 bg-white rounded border hover:border-green-500 transition-colors">
                  <span className="font-medium text-gray-900">Entretien</span>
                  <p className="text-sm text-gray-600">Huiles et liquides</p>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};