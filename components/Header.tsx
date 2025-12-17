import React from 'react';
import { FileText } from 'lucide-react';

interface HeaderProps {
  onNavigate: (page: 'home' | 'generator') => void;
  currentPage: 'home' | 'generator';
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentPage }) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => onNavigate('home')}
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
            <FileText className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold text-gray-900 tracking-tight">Smart HR DocuGen</span>
        </div>
        
        <nav className="flex gap-4">
          <button
            onClick={() => onNavigate('home')}
            className={`text-sm font-medium transition-colors hover:text-blue-600 ${
              currentPage === 'home' ? 'text-blue-600' : 'text-gray-600'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => onNavigate('generator')}
            className={`text-sm font-medium transition-colors hover:text-blue-600 ${
              currentPage === 'generator' ? 'text-blue-600' : 'text-gray-600'
            }`}
          >
            Generator
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
