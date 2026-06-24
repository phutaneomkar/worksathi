import React, { useState, useEffect } from 'react';
import { Search, ArrowRight, Info } from 'lucide-react';

export default function PriceEstimator() {
  const [skills, setSkills] = useState([]);
  const [selectedSkill, setSelectedSkill] = useState("Full Stack Developer");
  const [searchQuery, setSearchQuery] = useState("");
  const [pricingData, setPricingData] = useState({
    skill_name: "Full Stack Developer",
    hourly_low: 35, hourly_mid: 65, hourly_high: 120,
    fixed_low: 500, fixed_mid: 2500, fixed_high: 10000,
    description: "Builds both the front-end and back-end of applications. Highly demanded for end-to-end development of custom platforms."
  });
  const [priceType, setPriceType] = useState('hourly'); // 'hourly' or 'fixed'
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Fetch available skills for auto-suggestions
  useEffect(() => {
    fetch('http://localhost:8000/api/pricing-insights')
      .then(res => res.json())
      .then(data => setSkills(data))
      .catch(() => {
        setSkills([
          "Full Stack Developer",
          "UI/UX Designer",
          "Content Writer",
          "AI Prompt Engineer",
          "Mobile App Developer",
          "Logo Designer",
          "Video Editor",
          "SEO Specialist"
        ]);
      });
  }, []);

  // Fetch pricing details when selected skill changes
  useEffect(() => {
    fetch(`http://localhost:8000/api/pricing-insights/${encodeURIComponent(selectedSkill)}`)
      .then(res => res.json())
      .then(data => setPricingData(data))
      .catch(() => {
        // Fallback static estimates if backend is down
        const mockDb = {
          "Full Stack Developer": { hourly_low: 35, hourly_mid: 65, hourly_high: 120, fixed_low: 500, fixed_mid: 2500, fixed_high: 10000, description: "Builds both the front-end and back-end of applications." },
          "UI/UX Designer": { hourly_low: 30, hourly_mid: 55, hourly_high: 95, fixed_low: 400, fixed_mid: 1800, fixed_high: 7000, description: "Creates user flows, mockups, and visual prototypes." },
          "Content Writer": { hourly_low: 20, hourly_mid: 40, hourly_high: 80, fixed_low: 100, fixed_mid: 500, fixed_high: 2000, description: "Writes SEO-optimized blog posts, copy, and documentation." },
          "AI Prompt Engineer": { hourly_low: 40, hourly_mid: 80, hourly_high: 150, fixed_low: 600, fixed_mid: 3000, fixed_high: 12000, description: "Optimizes prompts for LLMs to generate high-quality text, code, or images." },
          "Mobile App Developer": { hourly_low: 40, hourly_mid: 75, hourly_high: 130, fixed_low: 800, fixed_mid: 4000, fixed_high: 15000, description: "Creates native or cross-platform iOS and Android mobile apps." },
          "Logo Designer": { hourly_low: 25, hourly_mid: 50, hourly_high: 90, fixed_low: 150, fixed_mid: 600, fixed_high: 3000, description: "Develops unique brand marks and logos." },
          "Video Editor": { hourly_low: 25, hourly_mid: 45, hourly_high: 85, fixed_low: 200, fixed_mid: 1000, fixed_high: 5000, description: "Edits marketing, social, and documentary videos." },
          "SEO Specialist": { hourly_low: 25, hourly_mid: 50, hourly_high: 90, fixed_low: 300, fixed_mid: 1200, fixed_high: 4500, description: "Optimizes web sites for search engines." }
        };
        if (mockDb[selectedSkill]) {
          setPricingData({
            skill_name: selectedSkill,
            ...mockDb[selectedSkill]
          });
        }
      });
  }, [selectedSkill]);

  const handleSuggestionClick = (skill) => {
    setSelectedSkill(skill);
    setSearchQuery(skill);
    setShowSuggestions(false);
  };

  const filteredSkills = skills.filter(s => 
    s.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const lowVal = priceType === 'hourly' ? pricingData.hourly_low : pricingData.fixed_low;
  const midVal = priceType === 'hourly' ? pricingData.hourly_mid : pricingData.fixed_mid;
  const highVal = priceType === 'hourly' ? pricingData.hourly_high : pricingData.fixed_high;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="relative rounded-3xl overflow-hidden bg-dark-green border border-gray-800 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 md:p-12 items-center">
        
        {/* Left Side: Copy and Search Form */}
        <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight">
            Get insights into <br />
            freelancer pricing
          </h2>
          <p className="text-sm md:text-base text-gray-300 max-w-md leading-relaxed">
            Search for the average pricing ranges of freelancer skills. Graph adjusts instantly based on market rates.
          </p>

          {/* Role Search Bar */}
          <div className="relative max-w-md">
            <div className="relative flex items-center bg-white rounded-xl p-1 shadow-md border border-gray-700">
              <div className="pl-3 text-gray-400">
                <Search className="h-4 w-4" />
              </div>
              <input
                type="text"
                value={searchQuery}
                placeholder="Skills, keywords or roles..."
                onFocus={() => setShowSuggestions(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                className="flex-grow pl-3 pr-2 py-2 text-sm text-gray-900 placeholder-gray-400 bg-transparent outline-none focus:ring-0"
              />
              <button 
                onClick={() => {
                  if (filteredSkills.length > 0) {
                    setSelectedSkill(filteredSkills[0]);
                  }
                  setShowSuggestions(false);
                }}
                className="bg-brand-green hover:bg-brand-green-hover text-white px-5 py-2.5 rounded-lg flex items-center gap-1 text-xs font-semibold shrink-0 transition-colors"
              >
                Next <ArrowRight className="h-3 w-3" />
              </button>
            </div>

            {/* Auto-suggestions list */}
            {showSuggestions && (
              <div className="absolute top-14 left-0 right-0 bg-white text-gray-900 border border-gray-200 shadow-xl rounded-xl py-2 z-20 max-h-48 overflow-y-auto">
                {filteredSkills.length > 0 ? (
                  filteredSkills.map((s, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSuggestionClick(s)}
                      className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50 hover:text-brand-green font-medium transition-colors"
                    >
                      {s}
                    </button>
                  ))
                ) : (
                  <div className="px-4 py-2 text-sm text-gray-500 italic">No matching roles found</div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Graph/Calculator mockup */}
        <div className="lg:col-span-6 bg-[#130f02] border border-gray-800 rounded-2xl p-6 flex flex-col justify-between min-h-[340px] shadow-2xl relative">
          
          {/* Panel Header */}
          <div className="flex justify-between items-center pb-4 border-b border-gray-800">
            <div>
              <span className="text-xs text-gray-400 uppercase tracking-widest font-bold">Cost Estimate</span>
              <h4 className="text-base font-bold text-brand-green mt-0.5">{selectedSkill}</h4>
            </div>
            
            {/* Toggle buttons */}
            <div className="flex bg-[#0e0a01] border border-gray-800 p-0.5 rounded-lg text-[11px] font-bold">
              <button
                onClick={() => setPriceType('hourly')}
                className={`px-3 py-1 rounded-md transition-all ${priceType === 'hourly' ? 'bg-brand-green text-white shadow-sm' : 'text-gray-400 hover:text-white'}`}
              >
                Hourly
              </button>
              <button
                onClick={() => setPriceType('fixed')}
                className={`px-3 py-1 rounded-md transition-all ${priceType === 'fixed' ? 'bg-brand-green text-white shadow-sm' : 'text-gray-400 hover:text-white'}`}
              >
                Fixed price
              </button>
            </div>
          </div>

          {/* Interactive Pricing Curve Chart */}
          <div className="relative py-8 flex flex-col items-center">
            {/* SVG Graph Wave */}
            <svg viewBox="0 0 400 120" className="w-full h-32 text-brand-green/20">
              <path
                d="M 10 100 C 100 100, 150 20, 200 20 C 250 20, 300 100, 390 100"
                fill="none"
                stroke="rgba(255, 199, 70, 0.1)"
                strokeWidth="4"
              />
              <path
                d="M 10 100 C 100 100, 150 20, 200 20 C 250 20, 300 100, 390 100"
                fill="none"
                stroke="#faad00"
                strokeWidth="3.5"
                className="chart-line-gradient"
              />
              {/* Curve Dots */}
              <circle cx="95" cy="85" r="5.5" fill="#faad00" className="animate-pulse" />
              <circle cx="200" cy="20" r="5.5" fill="#faad00" className="animate-pulse" />
              <circle cx="305" cy="85" r="5.5" fill="#faad00" className="animate-pulse" />
            </svg>

            {/* Curve Price Labels */}
            <div className="absolute inset-0 flex justify-between px-6 pt-14 text-center select-none pointer-events-none">
              {/* Low Price */}
              <div className="flex flex-col items-center">
                <span className="text-[10px] text-gray-400 font-bold">Entry level</span>
                <span className="text-sm font-extrabold text-white mt-0.5">
                  ${lowVal}{priceType === 'hourly' ? '/hr' : ''}
                </span>
              </div>

              {/* Mid Price */}
              <div className="flex flex-col items-center -mt-10">
                <span className="text-[10px] text-brand-green font-extrabold tracking-wider uppercase">Average</span>
                <span className="text-lg font-black text-white mt-0.5">
                  ${midVal}{priceType === 'hourly' ? '/hr' : ''}
                </span>
              </div>

              {/* High Price */}
              <div className="flex flex-col items-center">
                <span className="text-[10px] text-gray-400 font-bold">Top expert</span>
                <span className="text-sm font-extrabold text-white mt-0.5">
                  ${highVal}{priceType === 'hourly' ? '/hr' : ''}
                </span>
              </div>
            </div>
          </div>

          {/* Informational description box */}
          <div className="bg-[#0e0a01] border border-gray-800 rounded-xl p-3.5 flex items-start space-x-2.5">
            <Info className="h-4 w-4 text-brand-green shrink-0 mt-0.5" />
            <p className="text-xs text-gray-400 leading-normal">
              {pricingData.description || "Select a role to view the estimated pricing details."}
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
