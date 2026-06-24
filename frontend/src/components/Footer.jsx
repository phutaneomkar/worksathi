import React from 'react';
import { Facebook, Twitter, Linkedin, Youtube, Instagram } from 'lucide-react';

export default function Footer() {
  const clientLinks = [
    { label: "How to hire", href: "#" },
    { label: "Talent Marketplace", href: "#" },
    { label: "Project Catalog", href: "#" },
    { label: "Talent Scout", href: "#" },
    { label: "Enterprise Suite", href: "#" },
    { label: "Payroll Services", href: "#" },
    { label: "Direct Contract", href: "#" }
  ];

  const talentLinks = [
    { label: "How to find work", href: "#" },
    { label: "Direct Contracts", href: "#" },
    { label: "Find freelance jobs", href: "#" },
    { label: "Upwork for Agencies", href: "#" }
  ];

  const resourceLinks = [
    { label: "Help & Support", href: "#" },
    { label: "Success stories", href: "#" },
    { label: "Upwork Reviews", href: "#" },
    { label: "Community & Forum", href: "#" },
    { label: "Affiliate program", href: "#" },
    { label: "Resources", href: "#" }
  ];

  const companyLinks = [
    { label: "About Us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
    { label: "Investor relations", href: "#" },
    { label: "Trust & safety", href: "#" }
  ];

  return (
    <footer className="bg-dark-green text-gray-300 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Links Directories */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          
          {/* Column 1 */}
          <div>
            <h4 className="text-xs uppercase font-extrabold tracking-widest text-white mb-4">
              For Clients
            </h4>
            <ul className="space-y-2.5">
              {clientLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} className="text-xs hover:text-brand-green hover:underline transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="text-xs uppercase font-extrabold tracking-widest text-white mb-4">
              For Talent
            </h4>
            <ul className="space-y-2.5">
              {talentLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} className="text-xs hover:text-brand-green hover:underline transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="text-xs uppercase font-extrabold tracking-widest text-white mb-4">
              Resources
            </h4>
            <ul className="space-y-2.5">
              {resourceLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} className="text-xs hover:text-brand-green hover:underline transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h4 className="text-xs uppercase font-extrabold tracking-widest text-white mb-4">
              Company
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} className="text-xs hover:text-brand-green hover:underline transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Social Bar & Copyright */}
        <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          
          {/* Social Icons */}
          <div className="flex space-x-4">
            <a href="#" className="p-2 border border-gray-800 rounded-full hover:bg-brand-green/10 hover:border-brand-green hover:text-brand-green transition-all">
              <Facebook className="h-4 w-4" />
            </a>
            <a href="#" className="p-2 border border-gray-800 rounded-full hover:bg-brand-green/10 hover:border-brand-green hover:text-brand-green transition-all">
              <Twitter className="h-4 w-4" />
            </a>
            <a href="#" className="p-2 border border-gray-800 rounded-full hover:bg-brand-green/10 hover:border-brand-green hover:text-brand-green transition-all">
              <Linkedin className="h-4 w-4" />
            </a>
            <a href="#" className="p-2 border border-gray-800 rounded-full hover:bg-brand-green/10 hover:border-brand-green hover:text-brand-green transition-all">
              <Youtube className="h-4 w-4" />
            </a>
            <a href="#" className="p-2 border border-gray-800 rounded-full hover:bg-brand-green/10 hover:border-brand-green hover:text-brand-green transition-all">
              <Instagram className="h-4 w-4" />
            </a>
          </div>

          {/* Copyright terms */}
          <div className="flex flex-col md:items-end space-y-2 text-center md:text-right">
            <p className="text-[10px] text-gray-500 font-medium">
              © 2015 - 2026 Upwork® Global Inc. All rights reserved.
            </p>
            <div className="flex space-x-3 justify-center text-[10px] text-gray-500">
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <span>•</span>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <span>•</span>
              <a href="#" className="hover:text-white transition-colors">CA Notice at Collection</a>
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
}
