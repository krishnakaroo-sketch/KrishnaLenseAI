
import React, { useState } from 'react';
import { Download, Loader2, ShieldCheck, UserCheck, Lock } from 'lucide-react';
import { Logo } from './Logo';
import jsPDF from 'jspdf';
import { UserProfile } from '../types';

interface LoginCertificateProps {
  user: UserProfile | null;
  onLoginRequest: () => void;
}

export const LoginCertificate: React.FC<LoginCertificateProps> = ({ user, onLoginRequest }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const currentDate = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  const handleDownload = async () => {
    setIsGenerating(true);
    const element = document.getElementById('certificate-frame');
    if (!element) return;

    try {
        const html2canvas = (await import('html2canvas')).default;
        
        // Wait for fonts to load
        await document.fonts.ready;

        const canvas = await html2canvas(element, {
            scale: 2, // Higher resolution for crisp print
            backgroundColor: '#fffcf5', // Match the parchment background
            useCORS: true,
            logging: false
        });

        const imgData = canvas.toDataURL('image/jpeg', 1.0);
        // Create PDF with landscape orientation matching canvas dimensions
        // A4 Landscape is roughly 297mm x 210mm
        const pdf = new jsPDF({
            orientation: 'landscape',
            unit: 'px',
            format: [canvas.width, canvas.height]
        });

        pdf.addImage(imgData, 'JPEG', 0, 0, canvas.width, canvas.height);
        pdf.save(`KrishnaLense_Certificate_${user?.userId || 'Guest'}.pdf`);
    } catch (e) {
        console.error("Certificate generation failed", e);
        alert("Failed to generate certificate. Please try again.");
    } finally {
        setIsGenerating(false);
    }
  };

  if (!user) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-fade-in px-4">
            <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center mb-6 border border-slate-700 shadow-2xl">
                <Lock className="w-10 h-10 text-slate-500" />
            </div>
            <h3 className="text-3xl font-bold text-white mb-2">Restricted Access</h3>
            <p className="text-slate-400 max-w-md mb-8 leading-relaxed">
                This official document is reserved for verified members of the KrishnaLense platform. Please authenticate to view your certificate.
            </p>
            <button 
                onClick={onLoginRequest}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-purple-900/20 flex items-center gap-2"
            >
                <ShieldCheck className="w-5 h-5" />
                Login to Verify Identity
            </button>
        </div>
      );
  }

  return (
    <div className="max-w-6xl mx-auto py-12 px-4 animate-fade-in">
        <style>{`
            @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Cinzel:wght@400;700;900&family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap');
            .font-cursive { font-family: 'Great Vibes', cursive; }
            .font-cinzel { font-family: 'Cinzel', serif; }
            .font-playfair { font-family: 'Playfair Display', serif; }
            .clip-ribbon { clip-path: polygon(0 0, 100% 0, 100% 80%, 50% 100%, 0 80%); }
            .bg-parchment { background-color: #fffcf5; background-image: radial-gradient(#d4c5a5 1px, transparent 1px); background-size: 30px 30px; }
        `}</style>

        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-6">
            <div>
                <h2 className="text-3xl font-black text-white flex items-center gap-3">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-200 to-yellow-500">Official Certificate</span>
                </h2>
                <p className="text-slate-400 mt-1">Digital proof of authorized access for academic portfolios.</p>
            </div>
            <button 
                onClick={handleDownload}
                disabled={isGenerating}
                className="px-8 py-4 bg-gradient-to-b from-amber-300 to-amber-500 text-amber-950 rounded-xl font-bold hover:from-amber-200 hover:to-amber-400 transition-all shadow-xl shadow-amber-900/20 flex items-center gap-2 disabled:opacity-70 border border-amber-400/50"
            >
                {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Download className="w-5 h-5" />}
                Download Certificate
            </button>
        </div>

        {/* Certificate Preview Container - Centered and Scrollable */}
        <div className="overflow-auto rounded-xl border border-slate-700 shadow-2xl bg-slate-900/50 p-4 md:p-12 flex justify-center backdrop-blur-sm">
            
            {/* ACTUAL CERTIFICATE DOM (Fixed size for consistency in PDF) */}
            <div 
                id="certificate-frame" 
                className="w-[1123px] h-[794px] bg-parchment text-black relative flex flex-col items-center p-16 shrink-0 shadow-2xl overflow-hidden"
            >
                {/* Ornate Borders */}
                <div className="absolute inset-3 border-2 border-amber-700/40 pointer-events-none"></div>
                <div className="absolute inset-5 border-4 border-double border-slate-900 pointer-events-none"></div>
                
                {/* Corner Flourishes (CSS Shapes) */}
                <div className="absolute top-5 left-5 w-24 h-24 border-t-4 border-l-4 border-amber-600 rounded-tl-3xl"></div>
                <div className="absolute top-5 right-5 w-24 h-24 border-t-4 border-r-4 border-amber-600 rounded-tr-3xl"></div>
                <div className="absolute bottom-5 left-5 w-24 h-24 border-b-4 border-l-4 border-amber-600 rounded-bl-3xl"></div>
                <div className="absolute bottom-5 right-5 w-24 h-24 border-b-4 border-r-4 border-amber-600 rounded-br-3xl"></div>

                {/* Background Watermark */}
                <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
                    <Logo className="w-[600px] h-[600px] text-slate-900" disableAnimation />
                </div>

                {/* Header */}
                <div className="w-full flex justify-between items-start mb-6 relative z-10">
                    <div className="flex items-center gap-4">
                       <Logo className="w-16 h-16 text-amber-600" disableAnimation />
                       <div className="flex flex-col">
                          <span className="text-sm font-bold uppercase tracking-[0.3em] text-slate-600 font-cinzel">Gondwana University</span>
                          <span className="text-xs font-bold uppercase tracking-widest text-amber-700">PGTD Computer Science</span>
                       </div>
                    </div>
                    <div className="text-right">
                       <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Certificate ID</span>
                       <span className="block font-mono font-bold text-slate-900 bg-amber-100/50 px-2 py-1 border border-amber-200 rounded">{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
                    </div>
                </div>

                {/* Title Section */}
                <div className="text-center w-full z-10 mt-2">
                    <h1 className="text-6xl font-cinzel font-black uppercase tracking-widest text-slate-900 mb-2">Certificate</h1>
                    <div className="flex items-center justify-center gap-4 mb-6">
                       <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-amber-600 to-transparent"></div>
                       <h2 className="text-xl uppercase tracking-[0.4em] text-amber-800 font-bold font-cinzel">Of Authorization</h2>
                       <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-amber-600 to-transparent"></div>
                    </div>
                </div>

                {/* Body Content */}
                <div className="text-center max-w-4xl space-y-6 z-10 flex-1 flex flex-col justify-center">
                    <p className="text-2xl italic text-slate-600 font-playfair">This document certifies that</p>
                    
                    <div className="relative inline-block py-2 px-12">
                        <h3 className="text-7xl font-bold text-slate-900 font-cursive relative z-10 capitalize drop-shadow-sm">
                           {user.name}
                        </h3>
                        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-slate-400"></div>
                    </div>
                    
                    <p className="text-lg text-slate-500 font-playfair">
                        User Identification: <span className="font-bold text-slate-900 font-mono">{user.userId}</span>
                    </p>

                    <p className="text-2xl leading-relaxed text-slate-800 font-playfair px-16">
                        Has been officially verified and granted premium access to the <strong className="text-amber-700">KrishnaLense.AI</strong> platform. 
                        This individual is fully authorized to utilize the advanced AI-driven tools for academic and professional development purposes.
                    </p>
                </div>

                {/* Footer Section: Gold Seal & Signatures */}
                <div className="mt-auto w-full grid grid-cols-3 items-end pb-8 relative z-10">
                    
                    {/* Date */}
                    <div className="text-center pl-16">
                        <p className="text-xl font-bold border-b-2 border-slate-900 pb-1 mb-2 font-cinzel text-slate-800">{currentDate}</p>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">Date of Issue</p>
                    </div>

                    {/* Gold Seal */}
                    <div className="flex justify-center relative">
                        <div className="w-32 h-32 relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-yellow-300 via-amber-500 to-yellow-600 rounded-full shadow-lg flex items-center justify-center border-4 border-amber-200 border-double">
                                <div className="text-center text-yellow-900 font-bold text-[10px] uppercase tracking-widest rotate-[-15deg]">
                                    <div className="text-[8px] mb-1">Official</div>
                                    <ShieldCheck className="w-8 h-8 mx-auto my-1 text-yellow-900" />
                                    <div>Verified</div>
                                </div>
                            </div>
                            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center -z-10">
                               <div className="w-8 h-10 bg-amber-600 clip-ribbon shadow-md"></div>
                            </div>
                        </div>
                    </div>

                    {/* Signature */}
                    <div className="text-center pr-16 relative">
                        <div className="absolute -top-12 left-0 right-0 font-cursive text-4xl text-blue-900 rotate-[-5deg] opacity-80">
                            Dr. Krishna Karoo
                        </div>
                        <p className="text-xl font-bold border-b-2 border-slate-900 pb-1 mb-2 pt-4 text-transparent select-none">.</p>
                        <p className="text-sm uppercase tracking-widest text-slate-900 font-bold font-cinzel">Dr. Krishna Karoo</p>
                        <p className="text-[10px] text-slate-500 tracking-wider">Project Lead & Founder</p>
                    </div>
                </div>

                {/* Bottom Strip */}
                <div className="absolute bottom-0 left-0 w-full bg-slate-900 h-3"></div>
            </div>
        </div>
    </div>
  );
};
