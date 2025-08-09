import React, { useState } from 'react';
import { motion } from 'framer-motion';

const SearchBar: React.FC = () => {
  const [isFocused, setIsFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleFocus = () => setIsFocused(true);
  const handleBlur = () => setIsFocused(false);

  const containerVariants = {
    initial: { scale: 1 },
    focused: { scale: 1.02 },
  };

  const searchSuggestions = [
    'Pompe à chaleur Daikin',
    'Chaudière Viessmann erreur F5',
    'Calibrage thermostat Nest',
    'Ventilation VMC double flux',
    'Entretien climatisation'
  ];

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <motion.div
        className={`flex items-center bg-white rounded-xl shadow-lg ${isFocused ? 'ring-2 ring-blue-500' : ''}`}
        variants={containerVariants}
        animate={isFocused ? 'focused' : 'initial'}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <div className="pl-4 pr-2">
          <motion.svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-blue-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            animate={{ scale: isFocused ? 1.1 : 1 }}
            transition={{ duration: 0.2 }}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </motion.svg>
        </div>
        <input
          type="text"
          placeholder="Rechercher un équipement, un manuel ou une procédure..."
          className="py-3 px-2 w-full outline-none text-gray-700 bg-transparent"
          onFocus={handleFocus}
          onBlur={handleBlur}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <motion.button
            className="mr-2 p-1 rounded-full hover:bg-gray-100"
            onClick={() => setSearchQuery('')}
            whileTap={{ scale: 0.9 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </motion.button>
        )}
        <motion.button
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-r-xl"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Rechercher
        </motion.button>
      </motion.div>

      {/* Suggestions de recherche */}
      {isFocused && (
        <motion.div
          className="absolute top-full left-0 right-0 mt-2 p-3 bg-white rounded-lg shadow-lg z-10"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          <p className="text-sm text-gray-500 mb-2">Recherches populaires</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {searchSuggestions.map((suggestion, index) => (
              <motion.div
                key={index}
                className="flex items-center p-2 rounded-md cursor-pointer hover:bg-blue-50"
                whileHover={{ x: 5 }}
                onClick={() => setSearchQuery(suggestion)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-blue-500 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="text-gray-700">{suggestion}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default SearchBar;
