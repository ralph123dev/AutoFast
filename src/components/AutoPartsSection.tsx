import React, { useState } from 'react';
import { ChevronRight, Filter, Grid, List } from 'lucide-react';

const categories = [
  {
    name: 'Freinage',
    subcategories: ['Plaquettes de frein', 'Disques de frein', 'Étriers de frein', 'Liquide de frein'],
    icon: '🛑'
  },
  {
    name: 'Moteur',
    subcategories: ['Filtres à huile', 'Bougies', 'Courroies', 'Joints de culasse'],
    icon: '⚙️'
  },
  {
    name: 'Suspension',
    subcategories: ['Amortisseurs', 'Ressorts', 'Silent-blocs', 'Rotules'],
    icon: '🔧'
  },
  {
    name: 'Éclairage',
    subcategories: ['Ampoules', 'Phares', 'Feux arrière', 'Clignotants'],
    icon: '💡'
  },
  {
    name: 'Carrosserie',
    subcategories: ['Pare-chocs', 'Rétroviseurs', 'Ailes', 'Portes'],
    icon: '🚗'
  },
  {
    name: 'Climatisation',
    subcategories: ['Compresseur', 'Condenseur', 'Évaporateur', 'Filtres habitacle'],
    icon: '❄️'
  },
  {
    name: 'Transmission',
    subcategories: ['Embrayage', 'Boîte de vitesses', 'Cardans', 'Différentiel'],
    icon: '⚡'
  },
  {
    name: 'Électrique',
    subcategories: ['Batterie', 'Alternateur', 'Démarreur', 'Fusibles'],
    icon: '🔌'
  }
];

export const AutoPartsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  return (
    <section id="pieces" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Toutes les pièces auto
          </h2>
          <p className="text-xl text-gray-600">
            Plus de 500 000 références pour toutes les marques de véhicules
          </p>
        </div>

        {/* Barre de filtres */}
        <div className="flex flex-wrap items-center justify-between mb-8 bg-white p-4 rounded-lg shadow">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 text-gray-700 hover:text-blue-600"
            >
              <Filter className="h-5 w-5" />
              <span>Filtres</span>
            </button>
            <div className="text-sm text-gray-500">
              {categories.length} catégories disponibles
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-400'}`}
            >
              <Grid className="h-5 w-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded ${viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-400'}`}
            >
              <List className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Grille des catégories */}
        <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4' : 'grid-cols-1'}`}>
          {categories.map((category) => (
            <div
              key={category.name}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <span className="text-3xl">{category.icon}</span>
                  <h3 className="text-xl font-semibold text-gray-900">{category.name}</h3>
                </div>
                
                <ul className="space-y-2">
                  {category.subcategories.slice(0, 4).map((subcategory, index) => (
                    <li key={index} className="flex items-center justify-between text-gray-600 hover:text-blue-600 cursor-pointer">
                      <span className="text-sm">{subcategory}</span>
                      <ChevronRight className="h-4 w-4" />
                    </li>
                  ))}
                </ul>

                {category.subcategories.length > 4 && (
                  <button
                    onClick={() => setSelectedCategory(selectedCategory === category.name ? null : category.name)}
                    className="mt-3 text-blue-600 text-sm font-medium hover:text-blue-700"
                  >
                    {selectedCategory === category.name ? 'Voir moins' : `+${category.subcategories.length - 4} autres`}
                  </button>
                )}

                {selectedCategory === category.name && (
                  <ul className="mt-3 space-y-2 border-t pt-3">
                    {category.subcategories.slice(4).map((subcategory, index) => (
                      <li key={index} className="flex items-center justify-between text-gray-600 hover:text-blue-600 cursor-pointer">
                        <span className="text-sm">{subcategory}</span>
                        <ChevronRight className="h-4 w-4" />
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="bg-gray-50 px-6 py-3">
                <button className="w-full text-blue-600 font-medium text-sm hover:text-blue-700">
                  Voir tous les {category.name.toLowerCase()}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Section avantages */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">✓</span>
            </div>
            <h4 className="text-lg font-semibold mb-2">Pièces garanties</h4>
            <p className="text-gray-600">Toutes nos pièces sont garanties et certifiées conformes</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🚚</span>
            </div>
            <h4 className="text-lg font-semibold mb-2">Livraison rapide</h4>
            <p className="text-gray-600">Livraison en 24-48h partout en France</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💰</span>
            </div>
            <h4 className="text-lg font-semibold mb-2">Meilleurs prix</h4>
            <p className="text-gray-600">Prix compétitifs et promotions régulières</p>
          </div>
        </div>
      </div>
    </section>
  );
};