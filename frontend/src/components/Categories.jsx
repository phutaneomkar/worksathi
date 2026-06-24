import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';

const FALLBACK_CATEGORIES = [
  { id: 1, title: "AI Services", icon_name: "Cpu", count: "4.8/5", description: "294 skills" },
  { id: 2, title: "Development & IT", icon_name: "Code2", count: "4.85/5", description: "1,853 skills" },
  { id: 3, title: "Design & Creative", icon_name: "Palette", count: "4.91/5", description: "968 skills" },
  { id: 4, title: "Sales & Marketing", icon_name: "Megaphone", count: "4.77/5", description: "392 skills" },
  { id: 5, title: "Writing & Translation", icon_name: "FileText", count: "4.92/5", description: "505 skills", highlighted: true },
  { id: 6, title: "Admin & Support", icon_name: "Briefcase", count: "4.77/5", description: "508 skills" },
  { id: 7, title: "Finance & Accounting", icon_name: "Coins", count: "4.79/5", description: "214 skills" },
  { id: 8, title: "Legal", icon_name: "Scale", count: "4.85/5", description: "133 skills" },
  { id: 9, title: "HR & Training", icon_name: "Users", count: "4.77/5", description: "120 skills" },
  { id: 10, title: "Engineering & Architecture", icon_name: "Wrench", count: "4.85/5", description: "650 skills" }
];

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8000/api/categories')
      .then(res => {
        if (!res.ok) throw new Error("API error");
        return res.json();
      })
      .then(data => {
        // Highlight index 4 ("Writing & Translation") matching mockup
        const enriched = data.map((cat, idx) => ({
          ...cat,
          highlighted: idx === 4
        }));
        setCategories(enriched);
        setLoading(false);
      })
      .catch(() => {
        setCategories(FALLBACK_CATEGORIES);
        setLoading(false);
      });
  }, []);

  return (
    <div className="w-full bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
          Find freelancers for every type of work
        </h2>
        
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((cat) => {
            // Dynamically resolve icon component
            const IconComponent = Icons[cat.icon_name] || Icons.HelpCircle;
            
            return (
              <div 
                key={cat.id} 
                className={`group relative p-6 rounded-xl border bg-white hover:shadow-md hover:border-gray-300 transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[140px] ${
                  cat.highlighted 
                    ? 'border-brand-green ring-1 ring-brand-green/30' 
                    : 'border-gray-200'
                }`}
              >
                {/* Micro-dot/highlight in top right corner of Writing card */}
                {cat.highlighted && (
                  <span className="absolute top-0 right-0 w-3 h-3 bg-brand-green rounded-bl-xl rounded-tr-lg" />
                )}

                <div className="flex flex-col space-y-3">
                  <div className={`p-2.5 rounded-lg w-fit transition-colors ${
                    cat.highlighted ? 'bg-[#fff8e7] text-brand-green' : 'bg-gray-50 text-gray-700 group-hover:bg-[#fff8e7] group-hover:text-brand-green'
                  }`}>
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-brand-green transition-colors text-base">
                    {cat.title}
                  </h3>
                </div>

                <div className="mt-4 flex justify-between items-center text-xs text-gray-500">
                  <span>★ {cat.count || '4.8/5'}</span>
                  <span>{cat.description || '200+ skills'}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
