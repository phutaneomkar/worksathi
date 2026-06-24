import React, { useState } from 'react';
import { Search } from 'lucide-react';

export default function Hero() {
  const [activeTab, setActiveTab] = useState('pro'); // 'pro' or 'work'
  const [searchQuery, setSearchQuery] = useState('');

  const tags = [
    "Write a blog post",
    "AI prompt engineering",
    "Logo design",
    "Mobile app"
  ];

  return (
    <div className="w-full bg-white pt-3 pb-8">
      {/* Dynamic Top Promotion Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
        <div className="bg-[#fff8e7] hover:bg-[#ffeed0] border border-[#faad00]/50 px-4 py-2.5 rounded-full flex justify-between items-center text-xs sm:text-sm font-medium text-upwork-charcoal transition-colors cursor-pointer">
          <span className="truncate">Stop doing everything. Hire the top 1% of talent on Business Plus.</span>
          <span className="font-semibold text-brand-green flex items-center ml-2 shrink-0">
            Get started <span className="ml-1">➔</span>
          </span>
        </div>
      </div>

      {/* Main Hero Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-dark-green text-white min-h-[480px] sm:min-h-[520px] flex items-center">
          
          {/* Ambient/Face Background overlay */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-r from-dark-green via-[#231a03]/80 to-transparent z-10" />
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1000" 
              alt="Work with top talent" 
              className="w-full h-full object-cover object-right-top opacity-50 sm:opacity-75"
            />
          </div>

          {/* Hero Content */}
          <div className="relative z-10 max-w-2xl px-6 py-12 sm:px-12 md:py-20 flex flex-col justify-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight">
              Work at the speed <br />
              <span className="text-brand-green">of your ambition</span>
            </h1>
            
            <p className="mt-4 text-base sm:text-lg text-gray-300 font-normal leading-relaxed max-w-lg">
              Hire experts to use AI to amplify their talent. Turn big complex work into high-impact business outcomes.
            </p>

            {/* Selector Tabs */}
            <div className="mt-8 flex space-x-2 bg-[#130f02]/50 backdrop-blur-md p-1 rounded-full w-fit border border-gray-855">
              <button 
                onClick={() => setActiveTab('pro')}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-150 ${activeTab === 'pro' ? 'bg-white text-dark-green shadow-sm' : 'text-gray-300 hover:text-white'}`}
              >
                Search for Pro
              </button>
              <button 
                onClick={() => setActiveTab('work')}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-150 ${activeTab === 'work' ? 'bg-white text-dark-green shadow-sm' : 'text-gray-300 hover:text-white'}`}
              >
                Find Work
              </button>
            </div>

            {/* Input Search Form */}
            <div className="mt-4 max-w-lg">
              <div className="relative flex items-center bg-white rounded-full p-1.5 shadow-lg border border-gray-200">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={activeTab === 'pro' ? "Search for packages, services, freelancers..." : "Search for jobs..."}
                  className="flex-grow pl-4 pr-2 py-2 text-sm text-gray-900 placeholder-gray-500 bg-transparent outline-none focus:ring-0"
                />
                <button className="bg-dark-green hover:bg-[#251e06] text-white p-2.5 rounded-full flex items-center justify-center shrink-0 transition-colors">
                  <Search className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Popular Tags */}
            <div className="mt-6 flex flex-wrap gap-2 items-center">
              <span className="text-xs text-gray-400 font-medium">Popular:</span>
              {tags.map((tag, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setSearchQuery(tag)}
                  className="text-xs bg-[#130f02]/40 hover:bg-[#231a03] border border-gray-700 text-gray-200 px-3 py-1.5 rounded-full transition-all cursor-pointer font-medium"
                >
                  {tag}
                </button>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
