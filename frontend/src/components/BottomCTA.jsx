import React from 'react';
import { Award, Star, Heart, CheckCircle2 } from 'lucide-react';

export default function BottomCTA() {
  return (
    <div className="w-full bg-white pt-16 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Large Green Action Banner Card */}
        <div className="bg-gradient-to-br from-brand-green to-[#322500] rounded-3xl p-8 sm:p-12 md:p-16 text-center text-white relative overflow-hidden shadow-xl mb-16">
          {/* Ambient Glows */}
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-[#faad00]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-brand-green/20 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center space-y-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Find freelancers who can help you build what's next
            </h2>
            <p className="text-sm sm:text-base text-gray-200 font-normal max-w-md">
              Post your project today and access elite developers, designers, and specialists who can help scale your pipeline.
            </p>
            <button className="bg-white hover:bg-gray-50 text-dark-green font-bold text-sm px-8 py-3.5 rounded-full shadow-lg transition-transform hover:scale-[1.02] cursor-pointer">
              Discover services
            </button>
          </div>
        </div>

        {/* G2 Trust Badges Grid */}
        <div className="text-center">
          <p className="text-xs uppercase font-extrabold tracking-widest text-gray-400 mb-8">
            Trusted by growing businesses
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6 items-center justify-items-center opacity-70 hover:opacity-100 transition-opacity">
            
            {/* Badge 1 */}
            <div className="flex flex-col items-center space-y-2 border border-gray-100 bg-[#f8faf8] p-4 rounded-2xl w-full max-w-[130px]">
              <Award className="h-6 w-6 text-brand-green" />
              <span className="text-[10px] font-extrabold text-gray-900 leading-tight">G2 Leader</span>
              <span className="text-[8px] text-gray-400 font-medium">Winter 2026</span>
            </div>

            {/* Badge 2 */}
            <div className="flex flex-col items-center space-y-2 border border-gray-100 bg-[#f8faf8] p-4 rounded-2xl w-full max-w-[130px]">
              <Star className="h-6 w-6 text-brand-green" />
              <span className="text-[10px] font-extrabold text-gray-900 leading-tight">Users Love Us</span>
              <span className="text-[8px] text-gray-400 font-medium">4.8+ Rating</span>
            </div>

            {/* Badge 3 */}
            <div className="flex flex-col items-center space-y-2 border border-gray-100 bg-[#f8faf8] p-4 rounded-2xl w-full max-w-[130px]">
              <Heart className="h-6 w-6 text-brand-green" />
              <span className="text-[10px] font-extrabold text-gray-900 leading-tight">Best Software</span>
              <span className="text-[8px] text-gray-400 font-medium">Top 50 Platform</span>
            </div>

            {/* Badge 4 */}
            <div className="flex flex-col items-center space-y-2 border border-gray-100 bg-[#f8faf8] p-4 rounded-2xl w-full max-w-[130px]">
              <CheckCircle2 className="h-6 w-6 text-brand-green" />
              <span className="text-[10px] font-extrabold text-gray-900 leading-tight">Verified Secure</span>
              <span className="text-[8px] text-gray-400 font-medium">PCI/SOC2 Compliant</span>
            </div>

            {/* Badge 5 */}
            <div className="flex flex-col items-center space-y-2 border border-gray-100 bg-[#f8faf8] p-4 rounded-2xl w-full max-w-[130px]">
              <Award className="h-6 w-6 text-brand-green" />
              <span className="text-[10px] font-extrabold text-gray-900 leading-tight">G2 Momentum</span>
              <span className="text-[8px] text-gray-400 font-medium">Leader 2026</span>
            </div>

            {/* Badge 6 */}
            <div className="flex flex-col items-center space-y-2 border border-gray-100 bg-[#f8faf8] p-4 rounded-2xl w-full max-w-[130px]">
              <Star className="h-6 w-6 text-brand-green" />
              <span className="text-[10px] font-extrabold text-gray-900 leading-tight">High Performer</span>
              <span className="text-[8px] text-gray-400 font-medium">Enterprise Suite</span>
            </div>

            {/* Badge 7 */}
            <div className="flex flex-col items-center space-y-2 border border-gray-100 bg-[#f8faf8] p-4 rounded-2xl w-full max-w-[130px]">
              <CheckCircle2 className="h-6 w-6 text-brand-green" />
              <span className="text-[10px] font-extrabold text-gray-900 leading-tight">Top Rated</span>
              <span className="text-[8px] text-gray-400 font-medium">TrustRadius 2026</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
