import React, { useState } from 'react';
import { Search, User, Menu, X } from 'lucide-react';

interface HeaderProps {
  onSearch: (query: string) => void;
  onShowLogin: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onSearch, onShowLogin }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim());
    }
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo et nom animé */}
          <div className="flex items-center space-x-3">
           <img
    src="https://autofast-weld.vercel.app/assets/logo-BX4AXf1Z.jpg"
    alt="Logo AutoFast"
    className="w-10 h-10 rounded-lg object-cover"
  />
            <div className="text-2xl font-bold text-blue-600">
              <span className="animate-typewriter">AutoFast</span>
            </div>
          </div>

          {/* Barre de recherche */}
          <div className="flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher par matricule (ex: AB-123-CD)..."
                className="w-full px-4 py-2 pl-10 pr-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <button
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
              >
                Rechercher
              </button>
            </form>
          </div>

          {/* Navigation desktop */}
          <div className="hidden md:flex items-center space-x-6">
            <nav className="flex space-x-6">
              <a href="#pieces" className="text-gray-700 hover:text-blue-600 font-medium">
                Pièces Auto
              </a>
              <a href="#marques" className="text-gray-700 hover:text-blue-600 font-medium">
                Marques
              </a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 font-medium">
                Contact
              </a>
            </nav>
            <button
              onClick={onShowLogin}
              className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              <User className="h-5 w-5" />
              <span>Connexion</span>
            </button>
          </div>

          {/* Menu mobile */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Menu mobile ouvert */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <nav className="flex flex-col space-y-4">
              <a href="#pieces" className="text-gray-700 hover:text-blue-600 font-medium">
                Pièces Auto
              </a>
              <a href="#marques" className="text-gray-700 hover:text-blue-600 font-medium">
                Marques
              </a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 font-medium">
                Contact
              </a>
              <button
                onClick={onShowLogin}
                className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 w-fit"
              >
                <User className="h-5 w-5" />
                <span>Connexion</span>
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};