import React from 'react';
import { Trophy, Users, Clock, Star } from 'lucide-react';

const Results = () => {
  const stats = [
    {
      icon: Users,
      number: '50K+',
      label: 'Golfers Improved',
      description: 'Active users seeing measurable results'
    },
    {
      icon: Trophy,
      number: '15pts',
      label: 'Average Score Drop',
      description: 'Improvement in handicap within 3 months'
    },
    {
      icon: Clock,
      number: '2min',
      label: 'Analysis Time',
      description: 'Get instant feedback on your swing'
    },
    {
      icon: Star,
      number: '4.9/5',
      label: 'User Rating',
      description: 'Based on 10,000+ reviews'
    }
  ];

  return (
    <section id="results" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Proven Results That Speak for Themselves
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of golfers who have transformed their game with AI-powered swing analysis. See the difference professional-level feedback can make.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="text-center group">
                <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8 group-hover:shadow-xl transition-all duration-300">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-blue-600 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  
                  <div className="text-4xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors duration-300">
                    {stat.number}
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {stat.label}
                  </h3>
                  
                  <p className="text-gray-600 text-sm">
                    {stat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-16 bg-gradient-to-r from-green-500 to-blue-600 rounded-2xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-white mb-4">
                Ready to Lower Your Handicap?
              </h3>
              <p className="text-green-100 text-lg mb-6">
                Start your journey to better golf today with our AI-powered analysis. Get instant feedback and personalized coaching tips.
              </p>
              <button className="bg-white text-green-600 px-8 py-4 rounded-full font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200">
                Get Started - Free Trial
              </button>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/1325662/pexels-photo-1325662.jpeg" 
                alt="Successful golfer" 
                className="rounded-xl shadow-2xl"
              />
              <div className="absolute -bottom-4 -right-4 bg-white rounded-lg p-4 shadow-lg">
                <div className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-yellow-500 fill-current" />
                  <span className="font-semibold text-gray-900">Pro Level</span>
                </div>
                <p className="text-sm text-gray-600">Swing Quality</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Results;