import React from 'react';
import { Play, ExternalLink, AlignJustify as Spotify, Music, Youtube } from 'lucide-react';

const Accueil = () => {
  const streamingPlatforms = [
    { name: 'Spotify', icon: Spotify, url: 'https://open.spotify.com/artist/1iOxNiCG89VJAPdTzJKKQ9?si=-wgeBa58TTyt7jBzrWzlUQ', color: 'hover:text-green-500' },
    { name: 'Apple Music', icon: Music, url: 'https://music.apple.com/ie/artist/suspect-95/1072181934', color: 'hover:text-gray-300' },
    { name: 'YouTube', icon: Youtube, url: 'https://www.youtube.com/@suspect95officiel96', color: 'hover:text-red-500' },
    { name: 'Amazon Music', icon: Music, url: 'https://music.amazon.com/artists/B01A7MXITU/suspect-95', color: 'hover:text-blue-400' },
    { name: 'BoomPlay', icon: Music, url: 'https://boomplay.com/artists/2911613', color: 'hover:text-orange-500' },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 via-black to-orange-900/20"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage: `url('/Suspect 1.jpg')`,
          }}
        ></div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent animate-in slide-in-from-bottom duration-1000">
            SUSPECT 95
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 animate-in slide-in-from-bottom duration-1000 delay-300">
            L'authenticité au service de la musique ivoirienne
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in slide-in-from-bottom duration-1000 delay-500">
            <a
              href="https://youtu.be/SgPVwm9HCko?si=tfM2AmwHYvgboPbp"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold rounded-full hover:from-red-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <Play className="w-5 h-5 mr-2" />
              Dernier Clip
            </a>
            <a
              href="/projets"
              className="inline-flex items-center px-8 py-4 border-2 border-red-500 text-red-500 font-semibold rounded-full hover:bg-red-500 hover:text-white transition-all duration-300 transform hover:scale-105"
            >
              Découvrir mes projets
            </a>
          </div>
        </div>
      </section>

      {/* Latest Project Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Dernier Projet
            </h2>
            <p className="text-gray-400 text-lg">Découvrez ma dernière création</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl group">
              <iframe
                src="https://www.youtube.com/embed/SgPVwm9HCko"
                title="Latest Project"
                className="w-full h-full"
                allowFullScreen
              ></iframe>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div className="text-center mt-6">
              <a
                href="https://youtu.be/SgPVwm9HCko?si=tfM2AmwHYvgboPbp"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-red-500 hover:text-red-400 transition-colors font-medium"
              >
                Voir sur YouTube
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Streaming Platforms */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Écoutez-moi partout
            </h2>
            <p className="text-gray-400 text-lg">Disponible sur toutes les plateformes</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 max-w-4xl mx-auto">
            {streamingPlatforms.map((platform) => (
              <a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex flex-col items-center p-6 bg-gray-900 rounded-xl hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 ${platform.color}`}
              >
                <platform.icon className="w-12 h-12 text-gray-400 group-hover:text-current transition-colors mb-3" />
                <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors text-center">
                  {platform.name}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-red-900/30 to-orange-900/30">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Prêt à vivre l'expérience Suspect 95 ?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Organisez un concert inoubliable dans votre ville. Contactez notre équipe pour une expérience musicale authentique.
            </p>
            <a
              href="/bookings"
              className="inline-flex items-center px-10 py-5 bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold text-lg rounded-full hover:from-red-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-105 shadow-2xl"
            >
              Réserver maintenant
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Accueil;