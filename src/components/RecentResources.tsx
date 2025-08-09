import React from 'react';
import { motion } from 'framer-motion';

interface Resource {
  id: string;
  title: string;
  type: 'manuel' | 'guide' | 'fiche' | 'depannage';
  manufacturer: string;
  dateAdded: string;
  isDownloaded: boolean;
  isBookmarked: boolean;
}

const resources: Resource[] = [
  {
    id: '1',
    title: 'Manuel d\'installation Pompe à Chaleur Air/Eau',
    type: 'manuel',
    manufacturer: 'Daikin',
    dateAdded: '15/07/2025',
    isDownloaded: true,
    isBookmarked: true
  },
  {
    id: '2',
    title: 'Guide de dépannage des erreurs F-series',
    type: 'depannage',
    manufacturer: 'Viessmann',
    dateAdded: '02/08/2025',
    isDownloaded: true,
    isBookmarked: false
  },
  {
    id: '3',
    title: 'Fiche technique unité intérieure murale',
    type: 'fiche',
    manufacturer: 'Mitsubishi Electric',
    dateAdded: '28/07/2025',
    isDownloaded: false,
    isBookmarked: false
  },
  {
    id: '4',
    title: 'Guide d\'entretien préventif chaudière gaz condensation',
    type: 'guide',
    manufacturer: 'Saunier Duval',
    dateAdded: '08/08/2025',
    isDownloaded: false,
    isBookmarked: true
  },
];

const getResourceTypeStyles = (type: string) => {
  const styles = {
    'manuel': 'bg-blue-50 text-blue-600',
    'guide': 'bg-green-50 text-green-600',
    'fiche': 'bg-purple-50 text-purple-600',
    'depannage': 'bg-red-50 text-red-600',
  };
  return styles[type as keyof typeof styles] || styles.manuel;
};

const RecentResources: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 300, damping: 24 }
    }
  };

  return (
    <section className="mb-10">
      <motion.div
        className="flex justify-between items-center mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Ressources récentes</h2>
          <p className="text-gray-600">Documents consultés et mis à jour récemment</p>
        </div>
        
        <motion.button
          className="bg-blue-50 hover:bg-blue-100 text-blue-600 font-medium py-2 px-4 rounded-lg flex items-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Voir tout
          <svg 
            className="w-4 h-4 ml-2" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </motion.button>
      </motion.div>

      <motion.div
        className="space-y-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {resources.map((resource) => (
          <motion.div
            key={resource.id}
            className="bg-white rounded-xl shadow-sm p-4 md:p-5"
            variants={itemVariants}
            whileHover={{ 
              y: -3,
              boxShadow: '0 10px 25px -5px rgba(59, 130, 246, 0.1), 0 8px 10px -6px rgba(59, 130, 246, 0.1)'
            }}
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="flex-1">
                <div className="flex items-center flex-wrap gap-2 mb-2">
                  <span className={`px-2 py-1 text-xs font-medium rounded-md ${getResourceTypeStyles(resource.type)}`}>
                    {resource.type === 'manuel' && 'Manuel technique'}
                    {resource.type === 'guide' && 'Guide utilisateur'}
                    {resource.type === 'fiche' && 'Fiche technique'}
                    {resource.type === 'depannage' && 'Procédure dépannage'}
                  </span>
                  <span className="text-xs text-gray-500">
                    {resource.manufacturer}
                  </span>
                  <span className="text-xs text-gray-500">
                    Ajouté le {resource.dateAdded}
                  </span>
                </div>
                
                <h3 className="font-semibold text-gray-800 mb-1">
                  {resource.title}
                </h3>
              </div>
              
              <div className="flex items-center mt-4 md:mt-0 ml-auto">
                {resource.isDownloaded && (
                  <motion.div
                    className="text-green-600 mr-4 flex items-center text-sm"
                    whileHover={{ scale: 1.1 }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="hidden sm:inline">Disponible hors ligne</span>
                  </motion.div>
                )}
                
                <motion.button
                  className={`p-2 rounded-full mr-2 ${resource.isBookmarked ? 'text-yellow-500' : 'text-gray-400 hover:text-yellow-500'}`}
                  whileTap={{ scale: 0.8 }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" />
                  </svg>
                </motion.button>
                
                <motion.button
                  className={`p-2 rounded-full ${!resource.isDownloaded ? 'text-blue-500' : 'text-gray-400'}`}
                  whileTap={{ scale: 0.8 }}
                  whileHover={{ scale: 1.2 }}
                  disabled={resource.isDownloaded}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </motion.button>
                
                <motion.button
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg ml-3 flex items-center text-sm"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="hidden sm:inline">Consulter</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:ml-1" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                  </svg>
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default RecentResources;
