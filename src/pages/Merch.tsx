import React from 'react';
import { ShoppingCart, Star, Truck } from 'lucide-react';

const Merch = () => {
  const products = [
    {
      id: 1,
      name: 'T-Shirt Suspect 95 Classic',
      price: '25,000 FCFA',
      image: 'https://images.pexels.com/photos/1020585/pexels-photo-1020585.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 5,
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    },
    {
      id: 2,
      name: 'Casquette Suspect 95',
      price: '15,000 FCFA',
      image: 'https://images.pexels.com/photos/1124465/pexels-photo-1124465.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 5,
      sizes: ['Unique'],
    },
    {
      id: 3,
      name: 'Hoodie Suspect 95 Premium',
      price: '45,000 FCFA',
      image: 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 5,
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    },
    {
      id: 4,
      name: 'Poster Suspect 95 Collector',
      price: '8,000 FCFA',
      image: 'https://images.pexels.com/photos/1762851/pexels-photo-1762851.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 4,
      sizes: ['A3', 'A2'],
    },
    {
      id: 5,
      name: 'Sac Suspect 95 Tote',
      price: '20,000 FCFA',
      image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 5,
      sizes: ['Unique'],
    },
    {
      id: 6,
      name: 'CD Album Dédicacé',
      price: '12,000 FCFA',
      image: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 5,
      sizes: ['Standard'],
    },
  ];

  return (
    <div className="pt-20 min-h-screen">
      {/* Header */}
      <section className="py-20 bg-gradient-to-br from-red-900/20 via-black to-orange-900/20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
            Boutique
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Portez les couleurs de Suspect 95 avec style
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-gray-800 rounded-xl overflow-hidden hover:bg-gray-700 transition-all duration-300 transform hover:scale-105 group"
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <div className="bg-black/70 rounded-full px-3 py-1 flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 mr-1" />
                      <span className="text-white text-sm">{product.rating}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-red-500 transition-colors">
                    {product.name}
                  </h3>
                  
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-red-500">{product.price}</span>
                    <div className="flex flex-wrap gap-1">
                      {product.sizes.map((size) => (
                        <span
                          key={size}
                          className="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded"
                        >
                          {size}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white py-3 rounded-lg font-semibold hover:from-red-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Ajouter au panier
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Shipping Info */}
          <div className="mt-16 bg-gradient-to-r from-red-500/10 to-orange-500/10 rounded-2xl p-8 border border-red-500/20">
            <div className="text-center">
              <Truck className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-4">Livraison gratuite</h3>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Livraison gratuite en Côte d'Ivoire pour toute commande supérieure à 30,000 FCFA. 
                Expédition internationale disponible.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Merch;