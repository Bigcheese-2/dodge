import React from 'react';
import { Shield, Heart, Rocket, Trophy } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Shield className="h-12 w-12 text-yellow-500" />,
      title: "Community Owned",
      description: "100% owned by the community with no dev wallets or hidden allocations. True decentralization!"
    },
    {
      icon: <Heart className="h-12 w-12 text-yellow-500" />,
      title: "Diamond Hands",
      description: "Built by holders, for holders. Our community has the strongest diamond hands in crypto."
    },
    {
      icon: <Rocket className="h-12 w-12 text-yellow-500" />,
      title: "To The Moon",
      description: "With our deflationary tokenomics and growing community, we're destined for lunar orbit."
    },
    {
      icon: <Trophy className="h-12 w-12 text-yellow-500" />,
      title: "Meme Supreme",
      description: "The dankest memes, the strongest community, and the most epic journey to financial freedom."
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Why <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">MoonDoge</span>?
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            MoonDoge isn't just another meme coin. We're a movement, a community, a revolution that's changing the game one bark at a time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-black/40 backdrop-blur-sm rounded-xl p-8 border border-yellow-500/20 hover:border-yellow-500/50 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2"
            >
              <div className="mb-6">{feature.icon}</div>
              <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-gray-300 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-2xl p-8 border border-yellow-500/20">
            <h3 className="text-2xl font-bold text-white mb-4">The MoonDoge Mission</h3>
            <p className="text-lg text-gray-300 max-w-4xl mx-auto leading-relaxed">
              We believe that the best investments are the ones that bring people together. MoonDoge combines the power of memes, 
              the strength of community, and the potential of blockchain technology to create something truly special. 
              Together, we're not just going to the moon - we're building a launchpad for financial freedom! 🚀
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;