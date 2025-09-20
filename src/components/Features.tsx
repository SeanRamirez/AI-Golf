import React from 'react';
import { Eye, Clock, Target, Zap, BarChart3, Video } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Eye,
      title: 'Computer Vision Analysis',
      description: 'Advanced AI analyzes your swing mechanics frame by frame, identifying areas for improvement with precision.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Clock,
      title: 'Tempo Optimization',
      description: 'Perfect your swing timing with real-time tempo analysis and personalized rhythm recommendations.',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Target,
      title: 'Form Correction',
      description: 'Get detailed feedback on your stance, grip, backswing, and follow-through for optimal performance.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: BarChart3,
      title: 'Progress Tracking',
      description: 'Monitor your improvement over time with detailed analytics and performance metrics.',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: Zap,
      title: 'Instant Feedback',
      description: 'Receive immediate analysis and suggestions to adjust your technique in real-time.',
      color: 'from-red-500 to-red-600'
    },
    {
      icon: Video,
      title: 'Swing Comparison',
      description: 'Compare your swing with pro golfers and track your progress towards perfection.',
      color: 'from-teal-500 to-teal-600'
    }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Powered by Advanced AI Technology
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our cutting-edge computer vision and machine learning algorithms provide professional-level analysis that helps golfers of all skill levels improve their game.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div 
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="h-8 w-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;