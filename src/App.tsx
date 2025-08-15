import React, { useState } from 'react';
import { Header } from './components/Header';
import { AutoPartsSection } from './components/AutoPartsSection';
import { LoginModal } from './components/LoginModal';
import { SearchResults } from './components/SearchResults';
import { Footer } from './components/Footer';
import { searchVehicleByPlate, VehicleInfo } from './utils/api';

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [vehicleData, setVehicleData] = useState<VehicleInfo | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    setIsLoading(true);
    setSearchError(null);
    setVehicleData(null);

    try {
      const data = await searchVehicleByPlate(query);
      setVehicleData(data);
    } catch (error) {
      setSearchError(error instanceof Error ? error.message : 'Une erreur est survenue');
    } finally {
      setIsLoading(false);
    }
  };

  const closeSearchResults = () => {
    setSearchQuery('');
    setVehicleData(null);
    setSearchError(null);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header onSearch={handleSearch} onShowLogin={() => setShowLogin(true)} />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Trouvez vos pièces auto
            <span className="block text-3xl md:text-5xl text-blue-200 mt-2">
              avec votre matricule
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Plus de 500 000 références de pièces automobiles. 
            Recherchez simplement avec votre plaque d'immatriculation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="bg-white p-2 rounded-lg shadow-lg flex items-center max-w-md w-full">
              <input
                type="text"
                placeholder="Ex: AA-123-BB ou 123 AB 45"
                className="flex-1 px-4 py-3 text-gray-900 rounded-l focus:outline-none"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    const target = e.target as HTMLInputElement;
                    if (target.value.trim()) {
                      handleSearch(target.value.trim());
                    }
                  }
                }}
              />
              <button 
                className="bg-blue-600 text-white px-6 py-3 rounded-r hover:bg-blue-700 font-medium"
                onClick={(e) => {
                  const input = (e.target as HTMLButtonElement).previousElementSibling as HTMLInputElement;
                  if (input.value.trim()) {
                    handleSearch(input.value.trim());
                  }
                }}
              >
                Rechercher
              </button>
            </div>
          </div>
          <p className="text-blue-200 text-sm mt-4">
            ✓ Recherche instantanée ✓ Pièces compatibles ✓ Prix compétitifs
          </p>
        </div>
      </section>

      {/* Section des statistiques */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">500K+</div>
              <div className="text-gray-600">Pièces disponibles</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600 mb-2">24h</div>
              <div className="text-gray-600">Livraison rapide</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600 mb-2">50+</div>
              <div className="text-gray-600">Marques partenaires</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 mb-2">98%</div>
              <div className="text-gray-600">Clients satisfaits</div>
            </div>
          </div>
        </div>
      </section>

      <AutoPartsSection />
      <Footer />

      <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} />
      
      <SearchResults
        query={searchQuery}
        vehicleData={vehicleData}
        isLoading={isLoading}
        error={searchError}
        onClose={closeSearchResults}
      />
    </div>
  );
}

export default App;