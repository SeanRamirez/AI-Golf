import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Michael Rodriguez',
      role: 'Amateur Golfer',
      handicap: 'Handicap: 18 → 12',
      image: 'https://images.pexels.com/photos/1300402/pexels-photo-1300402.jpeg',
      rating: 5,
      text: "SwingAI Pro completely transformed my game. The detailed analysis helped me identify issues I never knew I had. My handicap dropped 6 points in just 4 months!"
    },
    {
      name: 'Sarah Chen',
      role: 'Weekend Warrior',
      handicap: 'Handicap: 22 → 16',
      image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg',
      rating: 5,
      text: "The instant feedback is incredible. I can practice at home and get professional-level coaching. It's like having a PGA instructor in my pocket."
    },
    {
      name: 'David Thompson',
      role: 'Club Champion',
      handicap: 'Handicap: 8 → 4',
      image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg',
      rating: 5,
      text: "Even as an experienced player, SwingAI helped me fine-tune my technique. The tempo analysis was a game-changer for my consistency."
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-gray-50 to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What Our Users Are Saying
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what real golfers are saying about their experience with SwingAI Pro.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="flex items-center mb-6">
                <Quote className="h-8 w-8 text-green-500 mr-3" />
                <div className="flex">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                  ))}
                </div>
              </div>
              
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center">
                <img 
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                  <p className="text-sm text-green-600 font-medium">
                    {testimonial.handicap}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            Join thousands of satisfied golfers who have improved their game
          </p>
          <button className="bg-gradient-to-r from-green-500 to-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
            Start Your Success Story
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;