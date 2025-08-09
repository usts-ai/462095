import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'Twitter', icon: 'M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84' },
    { name: 'LinkedIn', icon: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z' },
    { name: 'Facebook', icon: 'M20.64 20.64H16.5V15.47c0-1.54-.03-3.53-2.15-3.53-2.15 0-2.48 1.68-2.48 3.41v5.29H7.74V9.1h3.98v1.82h.06c.56-1.06 1.92-2.17 3.94-2.17 4.22 0 5 2.78 5 6.38v5.51h-.08z' },
  ];

  const footerLinks = [
    { title: 'Ressources', links: ['Manuels', 'Tutoriels', 'FAQ', 'Guides'] },
    { title: 'Application', links: ['Télécharger', 'Fonctionnalités', 'Mises à jour', 'Compatibilité'] },
    { title: 'Entreprise', links: ['À propos', 'Contact', 'Blog', 'Carrières'] },
    { title: 'Juridique', links: ['Conditions', 'Confidentialité', 'Cookies', 'Mentions légales'] },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  return (
    <footer className="bg-gradient-to-r from-blue-900 to-blue-700 text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Info de l'entreprise */}
          <motion.div className="col-span-1 lg:col-span-2" variants={itemVariants}>
            <motion.div 
              className="flex items-center mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div 
                className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-400 to-teal-300 flex items-center justify-center mr-3"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M7 2a1 1 0 00-.707 1.707L7 4.414v3.758a1 1 0 01-.293.707l-4 4C.817 14.769 2.156 18 4.828 18h10.343c2.673 0 4.012-3.231 2.122-5.121l-4-4A1 1 0 0113 8.172V4.414l.707-.707A1 1 0 0013 2H7z" clipRule="evenodd" />
                </svg>
              </motion.div>
              <span className="text-xl font-bold">TechAssist</span>
            </motion.div>
            <p className="text-blue-100 mb-4 max-w-md">
              L'application incontournable pour les techniciens chauffagistes, climaticiens et spécialistes des pompes à chaleur. Accédez à votre base technique, même sans connexion internet.
            </p>
            <div className="flex space-x-4 mb-8">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-full bg-blue-800 hover:bg-blue-600 flex items-center justify-center transition-colors"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-5 w-5 text-white" 
                    fill="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path d={social.icon} />
                  </svg>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Liens du footer */}
          {footerLinks.map((section, idx) => (
            <motion.div key={idx} className="col-span-1" variants={itemVariants}>
              <h3 className="text-lg font-semibold mb-4">{section.title}</h3>
              <ul>
                {section.links.map((link, linkIdx) => (
                  <motion.li key={linkIdx} className="mb-2">
                    <motion.a
                      href="#"
                      className="text-blue-200 hover:text-white transition-colors"
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {link}
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="pt-8 border-t border-blue-800 text-center md:flex md:justify-between md:text-left"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="text-blue-200 text-sm">
            © {currentYear} TechAssist. Tous droits réservés.
          </p>
          <motion.div 
            className="flex justify-center md:justify-start space-x-6 mt-4 md:mt-0"
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <a href="#" className="text-blue-200 hover:text-white text-sm">Conditions d'utilisation</a>
            <a href="#" className="text-blue-200 hover:text-white text-sm">Politique de confidentialité</a>
            <a href="#" className="text-blue-200 hover:text-white text-sm">Cookies</a>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
