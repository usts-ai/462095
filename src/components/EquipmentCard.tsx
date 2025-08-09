import React from 'react';
import { motion } from 'framer-motion';

interface EquipmentCardProps {
  id: string;
  name: string;
  category: string;
  image: string;
  documentCount: number;
  hasOfflineContent: boolean;
  isNew?: boolean;
  updatedDaysAgo?: number;
}

const EquipmentCard: React.FC<EquipmentCardProps> = ({
  id,
  name,
  category,
  image,
  documentCount,
  hasOfflineContent,
  isNew = false,
  updatedDaysAgo,
}) => {
  return (
    <motion.div
      className="bg-white rounded-xl shadow-md overflow-hidden h-full"
      whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(59, 130, 246, 0.1), 0 8px 10px -6px rgba(59, 130, 246, 0.1)' }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
    >
      <div className="relative">
        <motion.div 
          className="h-48 bg-blue-50 flex items-center justify-center overflow-hidden"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
          />
        </motion.div>
        
        {/* Badge pour nouveau contenu */}
        {isNew && (
          <motion.div
            className="absolute top-4 right-4 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              type: 'spring',
              stiffness: 500,
              damping: 30,
              delay: 0.2
            }}
          >
            NOUVEAU
          </motion.div>
        )}
        
        {/* Badge pour contenu hors ligne disponible */}
        {hasOfflineContent && (
          <motion.div
            className="absolute bottom-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full flex items-center"
            whileHover={{ scale: 1.1 }}
          >
            <svg 
              className="w-3 h-3 mr-1" 
              fill="currentColor" 
              viewBox="0 0 20 20" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm0 2a6 6 0 110 12 6 6 0 010-12zm-.707 10.707a1 1 0 01-1.414-1.414L9.586 12H7a1 1 0 110-2h2.586l-1.293-1.293a1 1 0 111.414-1.414l3 3a1 1 0 010 1.414l-3 3z" />
            </svg>
            Disponible hors ligne
          </motion.div>
        )}
      </div>

      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <span className="text-xs font-semibold text-blue-600 block mb-1">
              {category}
            </span>
            <h3 className="text-lg font-bold text-gray-800 leading-tight">
              {name}
            </h3>
          </div>
          
          <motion.button
            className="p-2 rounded-full hover:bg-blue-50 text-blue-500"
            whileHover={{ rotate: 15 }}
            whileTap={{ scale: 0.9 }}
          >
            <svg 
              className="w-5 h-5" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" 
              />
            </svg>
          </motion.button>
        </div>

        <div className="mt-4 flex items-center text-sm text-gray-600">
          <svg 
            className="w-4 h-4 mr-1" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
            />
          </svg>
          <span>{documentCount} documents</span>
          
          {updatedDaysAgo !== undefined && (
            <span className="ml-4 text-gray-500 text-xs">
              Mis à jour il y a {updatedDaysAgo} jours
            </span>
          )}
        </div>
      </div>

      <div className="p-4 pt-0 flex justify-between items-center">
        <motion.button
          className="text-blue-600 text-sm font-medium flex items-center hover:text-blue-800"
          whileHover={{ x: 3 }}
          whileTap={{ scale: 0.97 }}
        >
          Voir les détails
          <svg 
            className="w-4 h-4 ml-1" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M9 5l7 7-7 7" 
            />
          </svg>
        </motion.button>

        <motion.button
          className="p-2 rounded-full bg-blue-50 text-blue-600 hover:bg-blue-100"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <svg 
            className="w-4 h-4" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" 
            />
          </svg>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default EquipmentCard;
