import React from 'react';
import { ArrowRight, CheckCircle, Clock, ShieldCheck, FileCheck } from 'lucide-react';

interface HeroProps {
  onStart: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-50 pt-16 pb-20 lg:pt-32 lg:pb-28">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
              Automate Your HR Documentation <br className="hidden sm:block" />
              <span className="text-blue-600">Securely & Instantly</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
              Eliminate manual errors and save hours of work. Generate professional Offer Letters, 
              Joining Letters, and Experience Letters in seconds with our smart automation system.
            </p>
            <div className="mt-10 flex justify-center gap-4">
              <button
                onClick={onStart}
                className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-8 py-3 text-base font-semibold text-white shadow-lg transition-all hover:bg-blue-700 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Generate HR Documents
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Problem vs Solution */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-red-50 p-8 rounded-2xl border border-red-100">
              <h3 className="text-xl font-bold text-red-700 mb-4 flex items-center">
                <span className="mr-2">❌</span> The Problem
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="mr-2 text-red-500">•</span>
                  Manual typing leads to spelling mistakes in names and salaries.
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-red-500">•</span>
                  Inconsistent formatting across different HR managers.
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-red-500">•</span>
                  Wasted time re-drafting simple documents.
                </li>
              </ul>
            </div>
            
            <div className="bg-green-50 p-8 rounded-2xl border border-green-100 shadow-sm">
              <h3 className="text-xl font-bold text-green-700 mb-4 flex items-center">
                <span className="mr-2">✅</span> Our Solution
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <CheckCircle className="mr-2 h-5 w-5 text-green-600 flex-shrink-0" />
                  Single form entry auto-populates all document fields.
                </li>
                <li className="flex items-start">
                  <CheckCircle className="mr-2 h-5 w-5 text-green-600 flex-shrink-0" />
                  Pre-verified templates ensure 100% compliance and consistency.
                </li>
                <li className="flex items-start">
                  <CheckCircle className="mr-2 h-5 w-5 text-green-600 flex-shrink-0" />
                  Instant PDF generation ready for digital signature.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Why Choose Smart HR DocuGen?</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="h-12 w-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-4">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Save Time</h3>
              <p className="text-gray-600">Reduce document creation time from 20 minutes to 30 seconds per candidate.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="h-12 w-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-4">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Error Free</h3>
              <p className="text-gray-600">Built-in validation ensures that no mandatory field is missed or incorrect.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="h-12 w-12 bg-teal-100 text-teal-600 rounded-lg flex items-center justify-center mb-4">
                <FileCheck className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Standardized</h3>
              <p className="text-gray-600">Maintain a unified brand voice and format across all company correspondence.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Built With Modern Technologies</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700">React & TypeScript</span>
            <span className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700">Tailwind CSS</span>
            <span className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700">Gemini AI API</span>
            <span className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700">Client-side PDF Generation</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
