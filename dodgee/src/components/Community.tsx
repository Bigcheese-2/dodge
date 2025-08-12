import React from 'react';
import { MessageCircle, Twitter, Send, Users, Heart, Sparkles } from 'lucide-react';

const Community = () => {
  const socialLinks = [
    {
      name: "Telegram",
      icon: <Send className="h-8 w-8" />,
      members: "25K+",
      description: "Join our main community chat",
      color: "from-blue-500 to-blue-600",
      hoverColor: "hover:from-blue-400 hover:to-blue-500"
    },
    {
      name: "Twitter",
      icon: <Twitter className="h-8 w-8" />,
      members: "15K+",
      description: "Follow for latest updates",
      color: "from-sky-500 to-sky-600", 
      hoverColor: "hover:from-sky-400 hover:to-sky-500"
    },
    {
      name: "Discord",
      icon: <MessageCircle className="h-8 w-8" />,
      members: "10K+",
      description: "Chat with fellow hodlers",
      color: "from-purple-500 to-purple-600",
      hoverColor: "hover:from-purple-400 hover:to-purple-500"
    }
  ];

  const communityStats = [
    { icon: <Users className="h-8 w-8 text-yellow-500" />, value: "50K+", label: "Holders" },
    { icon: <Heart className="h-8 w-8 text-red-500" />, value: "95%", label: "Diamond Hands" },
    { icon: <Sparkles className="h-8 w-8 text-purple-500" />, value: "24/7", label: "Active Community" }
  ];

  return (
    <section id="community" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Join the <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">Pack</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Connect with thousands of diamond-handed hodlers in our vibrant community. 
            Together we're stronger, together we moon! 🚀
          </p>
        </div>

        {/* Community Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {communityStats.map((stat, index) => (
            <div key={index} className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-xl p-8 border border-yellow-500/20 text-center hover:border-yellow-500/50 transition-all duration-300">
              <div className="mb-4">{stat.icon}</div>
              <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-gray-300">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Social Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {socialLinks.map((social, index) => (
            <div key={index} className="group cursor-pointer">
              <div className={`bg-gradient-to-br ${social.color} ${social.hoverColor} rounded-xl p-8 text-white text-center transform transition-all duration-300 group-hover:scale-105 group-hover:-translate-y-2`}>
                <div className="mb-4">{social.icon}</div>
                <h3 className="text-xl font-bold mb-2">{social.name}</h3>
                <p className="text-sm opacity-90 mb-3">{social.description}</p>
                <div className="text-lg font-bold">{social.members} members</div>
              </div>
            </div>
          ))}
        </div>

        {/* Community Highlights */}
        <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-2xl p-8 border border-yellow-500/20 text-center">
          <h3 className="text-2xl font-bold text-white mb-6">Why Our Community Rocks</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-2">🎉</div>
              <div className="text-white font-semibold">Daily Celebrations</div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">💎</div>
              <div className="text-white font-semibold">Diamond Hand Rewards</div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">🔥</div>
              <div className="text-white font-semibold">Hottest Memes</div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">🚀</div>
              <div className="text-white font-semibold">Moon Mission Updates</div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-gray-300 mb-8">
            Ready to join the most epic crypto community? We're waiting for you! 
          </p>
          <button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-black px-8 py-4 rounded-full font-bold text-lg hover:from-yellow-400 hover:to-orange-400 transition-all transform hover:scale-105">
            Join Community Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default Community;