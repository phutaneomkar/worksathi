import React, { useState } from 'react';
import { Check, Loader2 } from 'lucide-react';

export default function HireOptions() {
  const [basicEmail, setBasicEmail] = useState('');
  const [plusEmail, setPlusEmail] = useState('');
  const [basicSubmitted, setBasicSubmitted] = useState(false);
  const [plusSubmitted, setPlusSubmitted] = useState(false);
  const [basicLoading, setBasicLoading] = useState(false);
  const [plusLoading, setPlusLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const submitLead = async (email, planType, setLoading, setSubmitted) => {
    if (!email) return;
    setLoading(true);
    setErrorMsg('');
    try {
      const response = await fetch('http://localhost:8000/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          plan_type: planType,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit registration request.');
      }

      setSubmitted(true);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to submit registration. Please check if the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleBasicSubmit = (e) => {
    e.preventDefault();
    submitLead(basicEmail, 'Basic', setBasicLoading, setBasicSubmitted);
  };

  const handlePlusSubmit = (e) => {
    e.preventDefault();
    submitLead(plusEmail, 'Business Plus', setPlusLoading, setPlusSubmitted);
  };

  return (
    <div className="w-full bg-white py-16 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
            Choose how you want to hire
          </h2>
          <p className="mt-4 text-base text-gray-500 font-normal">
            Affordable solutions custom tailored to match your specific corporate guidelines.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
          
          {/* Basic Plan */}
          <div className="bg-white border border-gray-200 rounded-3xl p-8 flex flex-col justify-between hover:shadow-lg transition-all duration-200 relative h-full">
            <div>
              <span className="text-xs uppercase font-extrabold tracking-widest text-gray-400">Solo</span>
              <h3 className="text-2xl font-extrabold text-gray-900 mt-2">Basic Plan</h3>
              <p className="mt-3 text-sm text-gray-500 font-normal leading-relaxed">
                Find elite professionals yourself. Post listings and review candidate portfolios.
              </p>

              <div className="mt-6 border-t border-gray-100 pt-6">
                <span className="text-3xl font-black text-gray-900">Free</span>
                <span className="text-gray-500 text-sm font-semibold ml-1">/ forever</span>
              </div>

              {/* Benefits Checklist */}
              <ul className="mt-6 space-y-4">
                <li className="flex items-start">
                  <div className="shrink-0 bg-[#fff8e7] text-brand-green p-0.5 rounded-full mt-0.5">
                    <Check className="h-4.5 w-4.5" />
                  </div>
                  <span className="ml-3 text-sm text-gray-600 font-medium">Post standard jobs & receive proposals</span>
                </li>
                <li className="flex items-start">
                  <div className="shrink-0 bg-[#fff8e7] text-brand-green p-0.5 rounded-full mt-0.5">
                    <Check className="h-4.5 w-4.5" />
                  </div>
                  <span className="ml-3 text-sm text-gray-600 font-medium">Review verified applicant portfolios</span>
                </li>
                <li className="flex items-start">
                  <div className="shrink-0 bg-[#fff8e7] text-brand-green p-0.5 rounded-full mt-0.5">
                    <Check className="h-4.5 w-4.5" />
                  </div>
                  <span className="ml-3 text-sm text-gray-600 font-medium">Secure payment protection escrow</span>
                </li>
              </ul>
            </div>

            {/* Email form or submitted success message */}
            <div className="mt-8 pt-6 border-t border-gray-100">
              {basicSubmitted ? (
                <div className="bg-[#fff8e7] border border-[#faad00]/50 rounded-2xl p-4 text-center text-sm font-semibold text-brand-green">
                  ✓ Registered successfully!
                </div>
              ) : (
                <form onSubmit={handleBasicSubmit} className="space-y-3">
                  <input
                    type="email"
                    required
                    value={basicEmail}
                    onChange={(e) => setBasicEmail(e.target.value)}
                    placeholder="Enter work email"
                    className="block w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-brand-green focus:border-brand-green"
                  />
                  <button
                    type="submit"
                    disabled={basicLoading}
                    className="w-full flex items-center justify-center border border-brand-green text-brand-green hover:bg-[#fff8e7]/30 font-semibold py-2.5 rounded-xl text-sm transition-colors cursor-pointer"
                  >
                    {basicLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Get started for free'}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Business Plus */}
          <div className="bg-white border-2 border-brand-green rounded-3xl p-8 flex flex-col justify-between hover:shadow-lg transition-all duration-200 relative h-full">
            {/* Ribbon Badge */}
            <div className="absolute top-0 right-8 -translate-y-1/2 bg-brand-green text-white text-[10px] uppercase font-black tracking-widest px-3.5 py-1 rounded-full shadow-sm">
              Popular
            </div>

            <div>
              <span className="text-xs uppercase font-extrabold tracking-widest text-brand-green">Enterprise</span>
              <h3 className="text-2xl font-extrabold text-gray-900 mt-2">Business Plus</h3>
              <p className="mt-3 text-sm text-gray-500 font-normal leading-relaxed">
                Hire pre-screened top 1% of talent with personal guidance from an Upwork advisor.
              </p>

              <div className="mt-6 border-t border-gray-100 pt-6">
                <span className="text-3xl font-black text-gray-900">$49.99</span>
                <span className="text-gray-500 text-sm font-semibold ml-1">/ month</span>
              </div>

              {/* Benefits Checklist */}
              <ul className="mt-6 space-y-4">
                <li className="flex items-start">
                  <div className="shrink-0 bg-[#fff8e7] text-brand-green p-0.5 rounded-full mt-0.5">
                    <Check className="h-4.5 w-4.5" />
                  </div>
                  <span className="ml-3 text-sm text-gray-600 font-medium font-bold">Access to pre-vetted top 1% of talent</span>
                </li>
                <li className="flex items-start">
                  <div className="shrink-0 bg-[#fff8e7] text-brand-green p-0.5 rounded-full mt-0.5">
                    <Check className="h-4.5 w-4.5" />
                  </div>
                  <span className="ml-3 text-sm text-gray-600 font-medium">Dedicated advisor & hiring support specialist</span>
                </li>
                <li className="flex items-start">
                  <div className="shrink-0 bg-[#fff8e7] text-brand-green p-0.5 rounded-full mt-0.5">
                    <Check className="h-4.5 w-4.5" />
                  </div>
                  <span className="ml-3 text-sm text-gray-600 font-medium">Custom billing invoicing & extended payment plans</span>
                </li>
                <li className="flex items-start">
                  <div className="shrink-0 bg-[#fff8e7] text-brand-green p-0.5 rounded-full mt-0.5">
                    <Check className="h-4.5 w-4.5" />
                  </div>
                  <span className="ml-3 text-sm text-gray-600 font-medium">Automated job matching & pipeline routing</span>
                </li>
              </ul>
            </div>

            {/* Email form or submitted success message */}
            <div className="mt-8 pt-6 border-t border-gray-100">
              {plusSubmitted ? (
                <div className="bg-brand-green border border-[#faad00]/50 rounded-2xl p-4 text-center text-sm font-semibold text-white">
                  ✓ Plan selected! Check your email.
                </div>
              ) : (
                <form onSubmit={handlePlusSubmit} className="space-y-3">
                  <input
                    type="email"
                    required
                    value={plusEmail}
                    onChange={(e) => setPlusEmail(e.target.value)}
                    placeholder="Enter corporate email"
                    className="block w-full border border-brand-green rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-brand-green focus:border-brand-green"
                  />
                  <button
                    type="submit"
                    disabled={plusLoading}
                    className="w-full flex items-center justify-center bg-brand-green hover:bg-brand-green-hover text-white font-semibold py-2.5 rounded-xl text-sm transition-colors shadow-md hover:shadow-lg cursor-pointer"
                  >
                    {plusLoading ? <Loader2 className="h-4 w-4 animate-spin text-white" /> : 'Get started with Business Plus'}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        {errorMsg && (
          <p className="mt-6 text-center text-xs text-red-500 font-medium">{errorMsg}</p>
        )}

        <div className="text-center mt-12">
          <a href="#" className="text-sm font-semibold text-brand-green hover:text-brand-green-hover hover:underline">
            Compare all plans ➔
          </a>
        </div>

      </div>
    </div>
  );
}
