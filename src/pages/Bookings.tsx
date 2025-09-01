import React, { useState } from 'react';
import { Mail, Phone, MapPin, Calendar, Users, DollarSign, Send } from 'lucide-react';

const Bookings = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    eventType: '',
    eventDate: '',
    location: '',
    expectedAttendance: '',
    budget: '',
    region: 'africa',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('Booking request submitted:', formData);
    alert('Votre demande de booking a été envoyée avec succès !');
  };

  return (
    <div className="pt-20 min-h-screen">
      {/* Header */}
      <section className="py-20 bg-gradient-to-br from-red-900/20 via-black to-orange-900/20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
            Bookings
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Organisez un événement inoubliable avec Suspect 95
          </p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-6">
                    Contactez notre équipe
                  </h2>
                  <p className="text-gray-400 text-lg leading-relaxed">
                    Que ce soit pour un concert, un festival, ou un événement privé, 
                    nous sommes là pour faire de votre projet une réussite.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center">
                      <Phone className="w-6 h-6 text-red-500" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">Téléphone</h3>
                      <p className="text-gray-400">+225 XX XX XX XX XX</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center">
                      <Mail className="w-6 h-6 text-red-500" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">Email</h3>
                      <p className="text-gray-400">booking@suspect95.com</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-red-500" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">Basé à</h3>
                      <p className="text-gray-400">Abidjan, Côte d'Ivoire</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-red-500/10 to-orange-500/10 rounded-xl p-6 border border-red-500/20">
                  <h3 className="text-white font-semibold mb-2">Zones de performance</h3>
                  <p className="text-gray-400 text-sm">
                    Afrique de l'Ouest, Europe, Amérique du Nord. 
                    Nous étudions toutes les propositions sérieuses.
                  </p>
                </div>
              </div>

              {/* Booking Form */}
              <div className="bg-gray-800 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-6">
                  Demande de booking
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="relative">
                      <input
                        type="text"
                        name="name"
                        placeholder="Nom complet"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-colors"
                      />
                    </div>
                    <div className="relative">
                      <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Téléphone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-colors"
                    />
                    <input
                      type="text"
                      name="organization"
                      placeholder="Organisation/Entreprise"
                      value={formData.organization}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <select
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-red-500 transition-colors"
                    >
                      <option value="">Type d'événement</option>
                      <option value="concert">Concert</option>
                      <option value="festival">Festival</option>
                      <option value="private">Événement privé</option>
                      <option value="corporate">Événement corporate</option>
                      <option value="brand-partnership">Partenariat marque</option>
                    </select>
                    <input
                      type="date"
                      name="eventDate"
                      value={formData.eventDate}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-red-500 transition-colors"
                    />
                  </div>

                  <input
                    type="text"
                    name="location"
                    placeholder="Lieu de l'événement (ville, pays)"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-colors"
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="number"
                      name="expectedAttendance"
                      placeholder="Nombre d'invités attendus"
                      value={formData.expectedAttendance}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-colors"
                    />
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-red-500 transition-colors"
                    >
                      <option value="">Budget estimé</option>
                      <option value="1-5M">1-5 millions FCFA</option>
                      <option value="5-10M">5-10 millions FCFA</option>
                      <option value="10-20M">10-20 millions FCFA</option>
                      <option value="20M+">20+ millions FCFA</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-white font-medium mb-2">Région</label>
                    <div className="grid grid-cols-2 gap-4">
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="radio"
                          name="region"
                          value="africa"
                          checked={formData.region === 'africa'}
                          onChange={handleChange}
                          className="w-4 h-4 text-red-500 focus:ring-red-500"
                        />
                        <span className="text-gray-300">Afrique</span>
                      </label>
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="radio"
                          name="region"
                          value="international"
                          checked={formData.region === 'international'}
                          onChange={handleChange}
                          className="w-4 h-4 text-red-500 focus:ring-red-500"
                        />
                        <span className="text-gray-300">International</span>
                      </label>
                    </div>
                  </div>

                  <textarea
                    name="message"
                    placeholder="Décrivez votre projet en détail..."
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-colors resize-none"
                  ></textarea>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white py-4 rounded-lg font-semibold hover:from-red-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-105 flex items-center justify-center shadow-lg"
                  >
                    <Send className="w-5 h-5 mr-2" />
                    Envoyer la demande
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Bookings;