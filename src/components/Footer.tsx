import React from 'react';
import { Facebook, Instagram, Music, Youtube } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: Facebook, url: 'https://www.facebook.com/Suspect95', label: 'Facebook' },
    { icon: Instagram, url: 'https://www.instagram.com/suspect95_/', label: 'Instagram' },
    { icon: Youtube, url: 'https://www.youtube.com/@suspect95officiel96', label: 'YouTube' },
    { icon: Music, url: 'https://www.tiktok.com/@suspect95officiel', label: 'TikTok' },
  ];

  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Music className="w-8 h-8 text-red-500" />
              <span className="text-2xl font-bold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
                SUSPECT 95
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Artiste ivoirien passionné, créateur de musique authentique qui touche les cœurs et fait danser les âmes.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Navigation</h3>
            <div className="grid grid-cols-2 gap-2">
              <a href="/" className="text-gray-400 hover:text-red-500 transition-colors text-sm">Accueil</a>
              <a href="/projets" className="text-gray-400 hover:text-red-500 transition-colors text-sm">Projets</a>
              <a href="/tours" className="text-gray-400 hover:text-red-500 transition-colors text-sm">Tours</a>
              <a href="/merch" className="text-gray-400 hover:text-red-500 transition-colors text-sm">Merch</a>
              <a href="/bookings" className="text-gray-400 hover:text-red-500 transition-colors text-sm">Bookings</a>
            </div>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Suivez-moi</h3>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-500 transition-all duration-300 group"
                >
                  <social.icon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 Suspect 95. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;