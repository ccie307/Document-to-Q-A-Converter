
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-900/60 backdrop-blur-sm sticky top-0 z-10 border-b border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
                 <svg className="w-8 h-8 text-indigo-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 5.25 6h.008a2.25 2.25 0 0 1 2.242 2.15 2.25 2.25 0 0 0 2.25 2.25h3.832a2.25 2.25 0 0 0 2.25-2.25A2.251 2.251 0 0 1 18.75 6h.008a2.25 2.25 0 0 1 2.25 2.25v7.892a2.25 2.25 0 0 1-2.25 2.25h-9a2.25 2.25 0 0 1-2.25-2.25V8.25a2.25 2.25 0 0 1 2.25-2.25h.008Z" />
                 </svg>
                <h1 className="text-2xl font-bold text-slate-50">Document to Q&A Converter</h1>
            </div>
            <p className="hidden md:block text-sm text-slate-400">Powered by Gemini</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
