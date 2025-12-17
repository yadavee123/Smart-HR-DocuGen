import React, { useState } from 'react';
import { CandidateData } from '../types';
import { Download, Mail, Sparkles, Check, AlertCircle, Loader2 } from 'lucide-react';
import { polishDocumentWithAI } from '../services/geminiService';
import emailjs from '@emailjs/browser';

// --- EMAILJS CONFIGURATION ---
// 1. Go to https://www.emailjs.com/
// 2. Email Services > Add Service > Gmail (or your provider). Copy Service ID.
// 3. Email Templates > Create New Template. 
//    - Subject: {{subject}}
//    - Content (Body): 
//         Dear {{to_name}},
//         
//         Please find your generated document below:
//         
//         ---------------------------------------
//         {{message}}
//         ---------------------------------------
//         
//         Regards,
//         {{from_name}}
// 4. Save and copy Template ID.
// 5. Account > General > Copy Public Key.

const SERVICE_ID = "service_x1sd0w4"; // Replace with YOUR_SERVICE_ID
const TEMPLATE_ID = "template_q810ilc"; // Replace with YOUR_TEMPLATE_ID
const PUBLIC_KEY = "__ZDl0qdxy77dOwHf"; // Replace with YOUR_PUBLIC_KEY

interface DocumentPreviewProps {
  content: string;
  data: CandidateData;
  onContentUpdate: (newContent: string) => void;
}

const DocumentPreview: React.FC<DocumentPreviewProps> = ({ content, data, onContentUpdate }) => {
  const [isPolishing, setIsPolishing] = useState(false);
  const [emailStatus, setEmailStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handlePrint = () => {
    window.print();
  };

  const handleEmail = async () => {
    // 1. Validation
    if (!data.email || !data.email.includes('@')) {
      alert("Please enter a valid email address for the candidate in the form on the left.");
      return;
    }

    if (!content) {
        alert("The document content is empty.");
        return;
    }

    // 2. Configuration Check
    if (!SERVICE_ID || !PUBLIC_KEY || (SERVICE_ID as string) === "YOUR_SERVICE_ID") {
      alert("Email Configuration Missing!\n\nPlease open 'components/DocumentPreview.tsx' and update the SERVICE_ID, TEMPLATE_ID, and PUBLIC_KEY with your EmailJS credentials.");
      return;
    }

    setEmailStatus('sending');
    console.log(`Attempting to send email to: ${data.email}`);

    try {
      // 3. Prepare parameters
      // The keys here (to_email, to_name, message) MUST match the variables {{variable}} used in your EmailJS Template.
      const templateParams = {
        // Recipient
        to_email: data.email,       // Corresponds to 'To Email' field in EmailJS: {{to_email}}
        email: data.email,          // Extra backup if you used {{email}}
        to_name: data.fullName,     // Corresponds to: {{to_name}}
        
        // Sender info
        from_name: data.companyName || "Smart HR DocuGen",
        
        // Email Content
        subject: `${data.documentType} - ${data.companyName || 'HR'}`,
        message: content,           // Corresponds to: {{message}} <-- THIS IS THE DOCUMENT CONTENT
        
        // Metadata
        company_name: data.companyName
      };

      // 4. Send
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
      
      console.log('Email sent successfully!');
      setEmailStatus('sent');
      
      setTimeout(() => setEmailStatus('idle'), 5000);
      alert(`Email successfully sent to ${data.email}!`);

    } catch (error) {
      console.error('FAILED to send email:', error);
      setEmailStatus('error');
      alert("Failed to send email. Check console for details.");
      setTimeout(() => setEmailStatus('idle'), 3000);
    }
  };

  const handleAiPolish = async (tone: 'professional' | 'welcoming' | 'strict') => {
    if (!process.env.API_KEY) {
        // Fallback checks can go here
    }
    
    setIsPolishing(true);
    try {
      const refined = await polishDocumentWithAI(content, tone);
      onContentUpdate(refined);
    } catch (e) {
      alert("Failed to polish document. Ensure your API_KEY is set in .env or system environment.");
    } finally {
      setIsPolishing(false);
    }
  };

  return (
    <div className="flex flex-col h-full space-y-4">
      {/* Actions Toolbar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
           <span className="text-sm font-semibold text-gray-700">Actions:</span>
           <button 
             onClick={handlePrint}
             className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-md border border-gray-200 transition-colors"
             title="Download as PDF or Print"
           >
             <Download className="w-4 h-4" /> PDF / Print
           </button>
           <button 
             onClick={handleEmail}
             disabled={emailStatus !== 'idle'}
             className={`flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md border transition-all disabled:opacity-70 ${
               emailStatus === 'sent' 
                 ? 'text-green-700 bg-green-50 border-green-200' 
                 : emailStatus === 'error'
                 ? 'text-red-700 bg-red-50 border-red-200'
                 : 'text-gray-700 bg-gray-50 border-gray-200 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200'
             }`}
             title={`Send email to ${data.email || 'candidate'}`}
           >
             {emailStatus === 'sent' ? <Check className="w-4 h-4" /> : 
              emailStatus === 'error' ? <AlertCircle className="w-4 h-4" /> :
              emailStatus === 'sending' ? <Loader2 className="w-4 h-4 animate-spin"/> :
              <Mail className="w-4 h-4" />}
             
             {emailStatus === 'idle' ? 'Email Candidate' : 
              emailStatus === 'sending' ? 'Sending...' : 
              emailStatus === 'error' ? 'Failed' : 'Email Sent!'}
           </button>
        </div>

        <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-blue-800 flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> AI Polish:
            </span>
            <button 
              onClick={() => handleAiPolish('professional')}
              disabled={isPolishing}
              className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded border border-blue-200 hover:bg-blue-100 disabled:opacity-50 transition-colors"
            >
              Professional
            </button>
            <button 
               onClick={() => handleAiPolish('welcoming')}
               disabled={isPolishing}
               className="text-xs px-2 py-1 bg-indigo-50 text-indigo-700 rounded border border-indigo-200 hover:bg-indigo-100 disabled:opacity-50 transition-colors"
            >
              Welcoming
            </button>
        </div>
      </div>

      {/* Document View - A4 aspect ratio simulation */}
      <div className="flex-1 bg-slate-200 overflow-y-auto p-4 md:p-8 rounded-xl flex justify-center">
        <div 
          id="printable-document" 
          className="bg-white shadow-lg w-full max-w-[21cm] min-h-[29.7cm] p-[2.5cm] relative transition-all duration-300 ease-in-out"
        >
            {/* Header / Letterhead */}
            <div className="border-b-2 border-gray-800 pb-4 mb-8 flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 uppercase tracking-wide">{data.companyName || 'Company Name'}</h1>
                    <p className="text-sm text-gray-500">Human Resources Department</p>
                </div>
                <div className="text-right text-xs text-gray-400">
                    <p>Generated via Smart DocuGen</p>
                </div>
            </div>

            {/* Dynamic Content */}
            <div className="whitespace-pre-wrap font-serif text-gray-800 leading-relaxed text-justify">
               {isPolishing ? (
                   <div className="flex flex-col items-center justify-center py-20 space-y-4">
                       <Loader2 className="animate-spin h-10 w-10 text-blue-600" />
                       <p className="text-gray-500 italic">AI is refining your document...</p>
                   </div>
               ) : (
                   content
               )}
            </div>

            {/* Footer */}
            <div className="absolute bottom-[2.5cm] left-[2.5cm] right-[2.5cm] border-t border-gray-200 pt-4 text-center text-xs text-gray-400">
                <p>This is a computer-generated document. No signature is required.</p>
                <p>{data.companyName} | Confidential</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentPreview;