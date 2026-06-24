import React, { useState, useEffect } from 'react';
import { Star } from 'lucide-react';

const FALLBACK_TESTIMONIALS = [
  {
    id: 1,
    quote: "\"Upwork allowed us to find freelancers with specific expertise that would be hard to find locally. We hired a developer who built our entire backend in a fraction of the time.\"",
    author: "Alexandra S.",
    role: "CTO",
    company_name: "TechCorp",
    image_url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120&h=120",
    rating: 5.0
  },
  {
    id: 2,
    quote: "\"The quality of talent on Upwork is outstanding. We've built an entire remote team of designers and writers who have helped us scale our content marketing by 3x.\"",
    author: "David M.",
    role: "VP of Marketing",
    company_name: "SaaSify",
    image_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120&h=120",
    rating: 5.0
  },
  {
    id: 3,
    quote: "\"We were skeptical at first, but the platform makes it so easy to review portfolios, message candidates, and manage payments. It's been a game changer for our operations.\"",
    author: "Maria K.",
    role: "Founder",
    company_name: "Bloom Studio",
    image_url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=120&h=120",
    rating: 5.0
  },
  {
    id: 4,
    quote: "\"I can find top-tier experts for short-term projects without the overhead of full-time hiring. The cost estimate calculator was spot on and saved us thousands.\"",
    author: "John D.",
    role: "Product Manager",
    company_name: "DevFlow",
    image_url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120&h=120",
    rating: 5.0
  },
  {
    id: 5,
    quote: "\"The billing is transparent, the interface is smooth, and we get high-quality proposals within hours of posting a job. We highly recommend Upwork for any size project.\"",
    author: "Sarah L.",
    role: "Operations Director",
    company_name: "GrowthCo",
    image_url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120&h=120",
    rating: 5.0
  },
  {
    id: 6,
    quote: "\"We've hired for design, translation, and development. Every freelancer has been professional, responsive, and delivered exactly what we needed.\"",
    author: "Michael T.",
    role: "CEO",
    company_name: "global.io",
    image_url: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120&h=120",
    rating: 5.0
  }
];

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8000/api/testimonials')
      .then(res => {
        if (!res.ok) throw new Error("API error");
        return res.json();
      })
      .then(data => setTestimonials(data))
      .catch(() => setTestimonials(FALLBACK_TESTIMONIALS));
  }, []);

  return (
    <div className="w-full bg-[#f8faf8] py-16 border-t border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <h2 className="text-3xl font-bold text-gray-900 tracking-tight text-center md:text-left">
          Proven results on Upwork
        </h2>

        {/* Testimonials grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((test) => (
            <div 
              key={test.id} 
              className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col justify-between"
            >
              <div>
                {/* Rating Stars */}
                <div className="flex space-x-1 mb-4 text-brand-green">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 fill-current" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm font-normal text-gray-600 leading-relaxed italic">
                  {test.quote}
                </p>
              </div>

              {/* Author details */}
              <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
                <div className="flex items-center space-x-3.5">
                  <img 
                    src={test.image_url} 
                    alt={test.author} 
                    className="w-10 h-10 rounded-full object-cover border border-gray-200"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-gray-900 leading-tight">
                      {test.author}
                    </h4>
                    <p className="text-[10px] text-gray-400 font-medium">
                      {test.role}
                    </p>
                  </div>
                </div>

                <div className="text-xs font-extrabold uppercase tracking-wider text-brand-green bg-[#fff8e7] px-2.5 py-1 rounded-lg">
                  {test.company_name}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
