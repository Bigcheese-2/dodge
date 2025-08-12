import React from 'react';
import { PieChart, Lock, Flame, Gift } from 'lucide-react';

const Tokenomics = () => {
  const tokenomicsData = [
    { label: "Community", percentage: 50, color: "bg-yellow-500", icon: <Gift className="h-5 w-5" /> },
    { label: "Liquidity Pool", percentage: 30, color: "bg-orange-500", icon: <Lock className="h-5 w-5" /> },
    { label: "Marketing", percentage: 15, color: "bg-red-500", icon: <PieChart className="h-5 w-5" /> },
    { label: "Burn", percentage: 5, color: "bg-purple-500", icon: <Flame className="h-5 w-5" /> }
  ];

  return (
    <section id="tokenomics" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">Tokenomics</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Fair and transparent distribution designed to reward our diamond-handed community
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Pie Chart Visualization */}
          <div className="relative">
            <div className="w-80 h-80 mx-auto relative">
              {/* Pie Chart Segments */}
              <div className="w-full h-full rounded-full overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full animate-spin-slow"></div>
                <div className="absolute inset-4 bg-gray-900 rounded-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl mb-2">🐕</div>
                    <div className="text-white font-bold text-lg">MoonDoge</div>
                    <div className="text-gray-400">$MDOGE</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tokenomics Details */}
          <div className="space-y-6">
            <div className="bg-black/40 backdrop-blur-sm rounded-xl p-6 border border-yellow-500/20">
              <h3 className="text-2xl font-bold text-white mb-6">Token Distribution</h3>
              <div className="space-y-4">
                {tokenomicsData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-4 h-4 rounded-full ${item.color}`}></div>
                      <span className="text-white font-medium flex items-center gap-2">
                        {item.icon}
                        {item.label}
                      </span>
                    </div>
                    <span className="text-yellow-500 font-bold text-lg">{item.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-black/40 backdrop-blur-sm rounded-xl p-6 border border-yellow-500/20">
              <h3 className="text-xl font-bold text-white mb-4">Key Features</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span>Total Supply: 1,000,000,000 $MDOGE</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span>Deflationary mechanism with regular burns</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span>Liquidity permanently locked</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span>No team tokens or dev wallets</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tokenomics;