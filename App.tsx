import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import GeneratorForm from './components/GeneratorForm';
import DocumentPreview from './components/DocumentPreview';
import { CandidateData, DocumentType } from './types';
import { generateDocumentContent } from './services/templateService';

const INITIAL_DATA: CandidateData = {
  fullName: '',
  email: '',
  employeeId: '',
  position: '',
  department: '',
  joiningDate: new Date().toISOString().split('T')[0],
  salary: '',
  companyName: '',
  documentType: DocumentType.OFFER_LETTER,
};

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'generator'>('home');
  const [candidateData, setCandidateData] = useState<CandidateData>(INITIAL_DATA);
  const [documentContent, setDocumentContent] = useState<string>('');

  // Re-generate basic template content whenever form data changes, 
  // unless user has manually edited it (logic simplified here to always regen on data change for 'live preview' feel)
  useEffect(() => {
    const content = generateDocumentContent(candidateData);
    setDocumentContent(content);
  }, [candidateData]);

  const handleNavigate = (page: 'home' | 'generator') => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleStart = () => {
    handleNavigate('generator');
  };

  // Used when AI updates the content manually
  const handleContentUpdate = (newContent: string) => {
    setDocumentContent(newContent);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-gray-900">
      <Header onNavigate={handleNavigate} currentPage={currentPage} />

      <main className="flex-1">
        {currentPage === 'home' ? (
          <Hero onStart={handleStart} />
        ) : (
          <div className="container mx-auto px-4 py-8 h-[calc(100vh-64px)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
              {/* Left Side: Form */}
              <div className="lg:col-span-5 h-full overflow-hidden">
                <GeneratorForm 
                  data={candidateData} 
                  onUpdate={setCandidateData} 
                />
              </div>

              {/* Right Side: Preview */}
              <div className="lg:col-span-7 h-full overflow-hidden">
                 <DocumentPreview 
                    content={documentContent} 
                    data={candidateData}
                    onContentUpdate={handleContentUpdate}
                 />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Simple Footer */}
      {currentPage === 'home' && (
        <footer className="bg-white border-t border-gray-200 py-8">
            <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
                <p>&copy; {new Date().getFullYear()} Smart HR Document Automation System. All rights reserved.</p>
                <p className="mt-2">Designed for College Project Evaluation.</p>
            </div>
        </footer>
      )}
    </div>
  );
};

export default App;
