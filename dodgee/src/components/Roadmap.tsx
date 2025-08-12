import React from 'react';
import { CheckCircle, Circle, Rocket, Star, Trophy, Zap } from 'lucide-react';

const Roadmap = () => {
  const roadmapItems = [
    {
      phase: "Phase 1",
      title: "Launch & Foundation",
      status: "completed",
      icon: <Rocket className="h-6 w-6" />,
      items: [
        "Token Launch on DEX",
        "Website & Social Media Setup",
        "Initial Community Building",
        "Liquidity Pool Creation"
      ]
    },
    {
      phase: "Phase 2", 
      title: "Growth & Expansion",
      status: "completed",
      icon: <Star className="h-6 w-6" />,
      items: [
        "CoinGecko & CoinMarketCap Listing",
        "Partnership Announcements",
        "Community Rewards Program",
        "First Burn Event"
      ]
    },
    {
      phase: "Phase 3",
      title: "Mainstream Adoption",
      status: "current",
      icon: <Zap className="h-6 w-6" />,
      items: [
        "Major CEX Listings",
        "Influencer Partnerships",
        "Mobile App Development",
        "NFT Collection Launch"
      ]
    },
    {
      phase: "Phase 4",
      title: "To The Moon",
      status: "upcoming",
      icon: <Trophy className="h-6 w-6" />,
      items: [
        "Utility Token Integration",
        "DeFi Ecosystem Launch",
        "Cross-chain Bridges",
        "Global Marketing Campaign"
      ]
    }
  ];

  return (
    <section id="roadmap" className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our Journey <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">To The Moon</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Follow our carefully planned roadmap as we build the ultimate meme coin ecosystem
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-0.5 w-1 h-full bg-gradient-to-b from-yellow-500 to-orange-500 rounded-full"></div>

          <div className="space-y-12">
            {roadmapItems.map((item, index) => (
              <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                  <div className={`bg-black/40 backdrop-blur-sm rounded-xl p-8 border-2 ${
                    item.status === 'completed' ? 'border-green-500/50' :
                    item.status === 'current' ? 'border-yellow-500/50' :
                    'border-gray-500/30'
                  } hover:scale-105 transition-all duration-300`}>
                    <div className="flex items-center mb-4">
                      <div className={`p-3 rounded-full mr-4 ${
                        item.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                        item.status === 'current' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-gray-500/20 text-gray-400'
                      }`}>
                        {item.icon}
                      </div>
                      <div>
                        <div className="text-sm text-gray-400 uppercase tracking-wide">{item.phase}</div>
                        <h3 className="text-xl font-bold text-white">{item.title}</h3>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {item.items.map((subItem, subIndex) => (
                        <li key={subIndex} className="flex items-center space-x-2 text-gray-300">
                          {item.status === 'completed' ? 
                            <CheckCircle className="h-4 w-4 text-green-400" /> :
                            <Circle className="h-4 w-4 text-gray-400" />
                          }
                          <span>{subItem}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Timeline Node */}
                <div className="relative z-10">
                  <div className={`w-6 h-6 rounded-full border-4 ${
                    item.status === 'completed' ? 'bg-green-400 border-green-400' :
                    item.status === 'current' ? 'bg-yellow-400 border-yellow-400 animate-pulse' :
                    'bg-gray-400 border-gray-400'
                  }`}></div>
                </div>

                <div className="w-1/2"></div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-16">
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            This is just the beginning! Our community-driven roadmap evolves based on holder feedback and market opportunities. 
            Together, we're building something incredible! 🚀
          </p>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;