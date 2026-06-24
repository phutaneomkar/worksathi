import React from 'react';

export default function TrustBar() {
  return (
    <div className="w-full bg-white py-8 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold text-gray-400 uppercase tracking-wider">
          Trusted by leading brands
        </p>
        <div className="mt-6 grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-8 items-center justify-items-center opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
          
          {/* Airbnb */}
          <div className="h-8 flex items-center justify-center font-bold text-lg text-gray-600">
            airbnb
          </div>

          {/* GoDaddy */}
          <div className="h-8 flex items-center justify-center font-bold text-lg text-gray-600">
            GoDaddy
          </div>

          {/* Bissell */}
          <div className="h-8 flex items-center justify-center font-bold text-lg text-gray-600 italic">
            BISSELL
          </div>

          {/* Apple */}
          <div className="h-8 flex items-center justify-center font-semibold text-lg text-gray-600">
            Apple
          </div>

          {/* Microsoft */}
          <div className="h-8 flex items-center justify-center font-semibold text-lg text-gray-600">
            Microsoft
          </div>

          {/* Automatic */}
          <div className="h-8 flex items-center justify-center font-bold text-lg text-gray-600 tracking-tighter">
            (a)utomatic
          </div>

          {/* GoFundMe */}
          <div className="h-8 flex items-center justify-center font-bold text-lg text-gray-600">
            gofundme
          </div>

          {/* Coty */}
          <div className="h-8 flex items-center justify-center font-semibold text-lg text-gray-600 tracking-widest">
            COTY
          </div>

        </div>
      </div>
    </div>
  );
}
