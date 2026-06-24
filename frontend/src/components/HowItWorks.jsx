import React, { useState } from 'react';
import { FileEdit, Send, ShieldCheck, UserCheck, Search, Award } from 'lucide-react';

export default function HowItWorks() {
  const [activeTab, setActiveTab] = useState('hiring'); // 'hiring' or 'finding'

  const clientSteps = [
    {
      id: 1,
      title: "Post a job: it's free",
      description: "Write a detailed description of your project. Provide scope, timelines, and budget to attract the best matches.",
      icon: FileEdit,
      bgClass: "bg-gradient-to-br from-brand-green to-[#ffd573] text-white",
      image: "https://images.unsplash.com/photo-1552581230-c01374138753?auto=format&fit=crop&q=80&w=400&h=250"
    },
    {
      id: 2,
      title: "Get proposals and hire",
      description: "Review portfolios, proposals, and system ratings. Chat with potential hires in real-time, then contract the best fit.",
      icon: UserCheck,
      bgClass: "bg-gray-50 text-gray-900 border border-gray-100",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=400&h=250"
    },
    {
      id: 3,
      title: "Pay safely and easily",
      description: "Fund milestones or pay hourly. Only release payment once you have reviewed and approved the completed deliverables.",
      icon: ShieldCheck,
      bgClass: "bg-gray-50 text-gray-900 border border-gray-100",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=400&h=250"
    }
  ];

  const freelancerSteps = [
    {
      id: 1,
      title: "Create a profile: highlight skills",
      description: "Build an outstanding portfolio showing your expertise. Match with premium clients looking for your specific stack.",
      icon: Award,
      bgClass: "bg-gradient-to-br from-[#2a1d00] to-brand-green text-white",
      image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=400&h=250"
    },
    {
      id: 2,
      title: "Search and submit proposals",
      description: "Apply to jobs that fit your skillset. Customize each proposal and align on pricing options with the client.",
      icon: Search,
      bgClass: "bg-gray-50 text-gray-900 border border-gray-100",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=400&h=250"
    },
    {
      id: 3,
      title: "Get paid securely for your work",
      description: "Track time or deliver milestones. Payments are held in escrow and released directly to your account upon completion.",
      icon: Send,
      bgClass: "bg-gray-50 text-gray-900 border border-gray-100",
      image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=400&h=250"
    }
  ];

  const steps = activeTab === 'hiring' ? clientSteps : freelancerSteps;

  return (
    <div className="w-full bg-[#fcfcfc] py-16 border-t border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Tabs */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center space-y-4 md:space-y-0">
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
            How it works
          </h2>
          <div className="flex bg-gray-100 p-1 rounded-full w-fit">
            <button
              onClick={() => setActiveTab('hiring')}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-150 ${
                activeTab === 'hiring' ? 'bg-white text-dark-green shadow-sm' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              For hiring
            </button>
            <button
              onClick={() => setActiveTab('finding')}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-150 ${
                activeTab === 'finding' ? 'bg-white text-dark-green shadow-sm' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              For finding work
            </button>
          </div>
        </div>

        {/* Steps Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => {
            const StepIcon = step.icon;
            return (
              <div 
                key={step.id} 
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-gray-100 transition-all duration-200 flex flex-col h-full"
              >
                {/* Visual Header Banner */}
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <img 
                    src={step.image} 
                    alt={step.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 p-2 bg-white/95 backdrop-blur-md rounded-xl text-brand-green shadow-sm flex items-center justify-center">
                    <StepIcon className="h-5 w-5" />
                  </div>
                  <div className="absolute bottom-4 right-4 bg-dark-green/80 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-bold font-mono">
                    Step 0{step.id}
                  </div>
                </div>

                {/* Text Content */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-brand-green transition-colors">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-gray-500 leading-relaxed font-normal">
                      {step.description}
                    </p>
                  </div>
                  
                  <div className="mt-6 pt-4 border-t border-gray-50 flex items-center text-xs font-semibold text-brand-green cursor-pointer hover:underline">
                    Read more details <span className="ml-1">➔</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
