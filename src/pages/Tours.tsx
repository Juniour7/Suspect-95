import React from 'react';
import { Calendar, MapPin, Clock, Ticket } from 'lucide-react';

const Tours = () => {
  const upcomingShows = [
    {
      id: 1,
      date: '2024-03-15',
      venue: 'Palais de la Culture',
      city: 'Abidjan',
      country: 'Côte d\'Ivoire',
      time: '20:00',
      status: 'available',
      ticketUrl: '#'
    },
    {
      id: 2,
      date: '2024-03-22',
      venue: 'Centre Culturel Français',
      city: 'Dakar',
      country: 'Sénégal',
      time: '19:30',
      status: 'available',
      ticketUrl: '#'
    },
    {
      id: 3,
      date: '2024-04-05',
      venue: 'Salle de Spectacle',
      city: 'Bamako',
      country: 'Mali',
      time: '21:00',
      status: 'sold-out',
      ticketUrl: '#'
    },
    {
      id: 4,
      date: '2024-04-12',
      venue: 'Théâtre National',
      city: 'Ouagadougou',
      country: 'Burkina Faso',
      time: '20:30',
      status: 'available',
      ticketUrl: '#'
    },
    {
      id: 5,
      date: '2024-04-20',
      venue: 'Palais des Congrès',
      city: 'Lomé',
      country: 'Togo',
      time: '19:00',
      status: 'few-left',
      ticketUrl: '#'
    },
    {
      id: 6,
      date: '2024-05-03',
      venue: 'Centre Culturel',
      city: 'Cotonou',
      country: 'Bénin',
      time: '20:00',
      status: 'available',
      ticketUrl: '#'
    }
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'text-green-400 border-green-400';
      case 'few-left':
        return 'text-yellow-400 border-yellow-400';
      case 'sold-out':
        return 'text-red-400 border-red-400';
      default:
        return 'text-gray-400 border-gray-400';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'available':
        return 'Billets disponibles';
      case 'few-left':
        return 'Derniers billets';
      case 'sold-out':
        return 'Complet';
      default:
        return 'À venir';
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative py-32 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 to-orange-900/20"></div>
        <div className="relative max-w-6xl mx-auto text-center">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
            DATES DE TOURNÉE
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            Retrouvez Suspect 95 en live dans toute l'Afrique de l'Ouest
          </p>
        </div>
      </section>

      {/* Tours List */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid gap-6">
            {upcomingShows.map((show) => (
              <div
                key={show.id}
                className="group bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 hover:border-red-500/50 transition-all duration-300 hover:transform hover:scale-[1.02]"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                      <div className="flex items-center gap-2 text-red-400">
                        <Calendar className="w-5 h-5" />
                        <span className="font-semibold text-lg">
                          {formatDate(show.date)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-300">
                        <Clock className="w-4 h-4" />
                        <span>{show.time}</span>
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-red-400 transition-colors">
                      {show.venue}
                    </h3>
                    
                    <div className="flex items-center gap-2 text-gray-400">
                      <MapPin className="w-4 h-4" />
                      <span>{show.city}, {show.country}</span>
                    </div>
                  </div>

                  <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                    <div className={`px-4 py-2 border rounded-full text-sm font-medium ${getStatusColor(show.status)}`}>
                      {getStatusText(show.status)}
                    </div>
                    
                    {show.status !== 'sold-out' && (
                      <button
                        onClick={() => window.open(show.ticketUrl, '_blank')}
                        className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:transform hover:scale-105"
                      >
                        <Ticket className="w-4 h-4" />
                        Acheter billets
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-red-900/30 to-orange-900/30 backdrop-blur-sm border border-red-500/20 rounded-3xl p-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
              Ne ratez aucun concert
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Inscrivez-vous pour être informé en premier des nouvelles dates
            </p>
            <div className="flex flex-col md:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Votre email"
                className="flex-1 px-6 py-4 bg-black/50 border border-gray-700 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-colors"
              />
              <button className="bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:transform hover:scale-105">
                S'inscrire
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Tours;