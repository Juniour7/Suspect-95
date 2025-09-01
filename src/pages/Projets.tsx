import React, { useState } from 'react';
import { Play, ExternalLink, Music, Video, Headphones, Apple, Youtube, ShoppingBag, Radio } from 'lucide-react';

const Projets = () => {
  const [activeTab, setActiveTab] = useState('music');

  const streamingPlatforms = [
    {
      name: 'Spotify',
      url: 'https://open.spotify.com/artist/1iOxNiCG89VJAPdTzJKKQ9?si=-wgeBa58TTyt7jBzrWzlUQ',
      icon: Headphones,
      color: 'hover:text-green-500',
    },
    {
      name: 'Apple Music',
      url: 'https://music.apple.com/ie/artist/suspect-95/1072181934',
      icon: Apple,
      color: 'hover:text-gray-300',
    },
    {
      name: 'YouTube',
      url: 'https://www.youtube.com/@suspect95officiel96',
      icon: Youtube,
      color: 'hover:text-red-500',
    },
    {
      name: 'Amazon Music',
      url: 'https://music.amazon.com/artists/B01A7MXITU/suspect-95',
      icon: ShoppingBag,
      color: 'hover:text-orange-500',
    },
    {
      name: 'BoomPlay',
      url: 'https://boomplay.com/artists/2911613',
      icon: Radio,
      color: 'hover:text-blue-500',
    },
  ];

  const musicTracks = [
    {
      title: 'Monalisa',
      url: 'https://open.spotify.com/track/55UrNTlMsd1ADUZ4kzriV7?si=592766d7019744fa',
      image: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      title: 'Gater Nanina',
      url: 'https://open.spotify.com/track/1ghljLUuCt8ddIF74HGIqk?si=6ae90ca20aaa45b6',
      image: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      title: 'Promesses',
      url: 'https://open.spotify.com/track/0aAja4XDXlfjqwYhoC67Cd?si=fdd6452539ff4cc2',
      image: 'https://images.pexels.com/photos/1699161/pexels-photo-1699161.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      title: 'E.T.T.E',
      url: 'https://open.spotify.com/track/7jrClCByvnAbD4WY8wFkcl?si=2d6b4cb5d0d94638',
      image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
  ];

  const videos = [
    {
      title: 'Suspect 95 feat Himra - Monalisa',
      url: 'https://youtu.be/_Ke1TAqjDNo?si=A_6m3_MNELcJzYvJ',
      thumbnail: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      title: 'Suspect 95 ft. Mix Premier - J\'ai Envie',
      url: 'https://youtu.be/0IxxjqgXqN4?si=JuWGOhB_5DXoYIyT',
      thumbnail: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      title: 'Suspect 95 Feat Josey - Fan ou Amoureux',
      url: 'https://youtu.be/8ClxHzbeY_M?si=1Zg4JLUgjOW4GigW',
      thumbnail: 'https://images.pexels.com/photos/1699161/pexels-photo-1699161.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      title: 'Suspect 95 - Mercon',
      url: 'https://youtu.be/YYYdIYT2p_o?si=wTB8sKHiJGvRjU2D',
      thumbnail: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ];

  return (
    <div className="pt-20 min-h-screen">
      {/* Header */}
      <section className="py-20 bg-gradient-to-br from-red-900/20 via-black to-orange-900/20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
            Mes Projets
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Découvrez ma discographie et mes clips vidéos
          </p>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-12 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="flex justify-center mb-12">
            <div className="bg-gray-800 rounded-full p-1 flex">
              <button
                onClick={() => setActiveTab('music')}
                className={`flex items-center px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeTab === 'music'
                    ? 'bg-red-500 text-white shadow-lg'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Music className="w-5 h-5 mr-2" />
                Musique
              </button>
              <button
                onClick={() => setActiveTab('videos')}
                className={`flex items-center px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeTab === 'videos'
                    ? 'bg-red-500 text-white shadow-lg'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Video className="w-5 h-5 mr-2" />
                Vidéos
              </button>
            </div>
          </div>

          {/* Music Section */}
          {activeTab === 'music' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in duration-500">
              {musicTracks.map((track, index) => (
                <div
                  key={index}
                  className="group bg-gray-800 rounded-xl overflow-hidden hover:bg-gray-700 transition-all duration-300 transform hover:scale-105"
                >
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={track.image}
                      alt={track.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <Play className="w-12 h-12 text-white" />
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-white mb-2">{track.title}</h3>
                    <a
                      href={track.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-red-500 hover:text-red-400 transition-colors text-sm font-medium"
                    >
                      Écouter sur Spotify
                      <ExternalLink className="w-4 h-4 ml-1" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Videos Section */}
          {activeTab === 'videos' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in duration-500">
              {videos.map((video, index) => (
                <div
                  key={index}
                  className="group bg-gray-800 rounded-xl overflow-hidden hover:bg-gray-700 transition-all duration-300 transform hover:scale-105"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center">
                        <Play className="w-8 h-8 text-white ml-1" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-white mb-3">{video.title}</h3>
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-red-500 hover:text-red-400 transition-colors font-medium"
                    >
                      Regarder sur YouTube
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Streaming Platforms */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">
            Écoutez-moi sur vos plateformes préférées
          </h2>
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
                <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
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
              Envie de voir Suspect 95 en live ?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Vivez la magie de ces titres en concert ! Organisez un événement avec Suspect 95 dans votre ville.
            </p>
            <a
              href="/bookings"
              className="inline-flex items-center px-10 py-5 bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold text-lg rounded-full hover:from-red-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-105 shadow-2xl"
            >
              Organiser un concert
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projets;