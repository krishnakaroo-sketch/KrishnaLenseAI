
import React, { useState } from 'react';
import { 
  FileText, Download, FileType, Loader2, BookOpen, 
  ChevronRight, Printer, GraduationCap, ShieldCheck, 
  Server, Cpu, Coins, BarChart3, PieChart, CheckCircle2,
  AlertTriangle, Target, Lightbulb, Code2, Terminal,
  Workflow, Database, Users, Globe, Lock, ArrowRight,
  Layers, Zap, PenTool, Camera, Smartphone, ScanFace,
  BrainCircuit, Landmark, Stamp, Wand2, Video, Palette,
  Briefcase, School, LayoutGrid, Check, TrendingUp,
  CreditCard, Monitor, Box, UserCheck, Microscope, Heart
} from 'lucide-react';
import { Logo } from './Logo';
import jsPDF from 'jspdf';

export const ProjectReport: React.FC = () => {
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const currentDate = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  const handleDownloadPDF = async () => {
    setIsGeneratingPdf(true);
    const reportElement = document.getElementById('report-content');
    if (!reportElement) {
        setIsGeneratingPdf(false);
        return;
    }

    try {
        const pdf = new jsPDF('p', 'pt', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        
        await pdf.html(reportElement, {
            callback: function (doc) {
                doc.save(`KrishnaLense_DPR_Final.pdf`);
                setIsGeneratingPdf(false);
            },
            x: 0,
            y: 0,
            width: pdfWidth, 
            windowWidth: 800, 
            html2canvas: {
                scale: 0.55, 
                useCORS: true,
                logging: false,
                letterRendering: true,
                backgroundColor: '#ffffff'
            },
            autoPaging: 'text'
        });

    } catch (e) {
        console.error("PDF Generation failed", e);
        setIsGeneratingPdf(false);
        alert("PDF Generation requires a stable network. Please try again.");
    }
  };

  const handleDownloadWord = () => {
    const reportElement = document.getElementById('report-content');
    if (!reportElement) return;

    const htmlContent = reportElement.innerHTML;
    const preHtml = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>KrishnaLense DPR</title></head><body style='font-family: "Times New Roman", serif; color: #000000;'>`;
    const postHtml = "</body></html>";

    const blob = new Blob(['\ufeff', preHtml + htmlContent + postHtml], {
        type: 'application/msword'
    });
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `KrishnaLense_DPR_Final.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-slate-900 py-12 px-4 md:px-8 font-serif text-slate-900 print:bg-white print:p-0 print:m-0 print:text-black">
      
      {/* --- FLOATING ACTIONS --- */}
      <div className="fixed bottom-8 right-8 print:hidden z-50 flex flex-col gap-4">
        <button 
          onClick={handleDownloadWord}
          className="bg-blue-600 text-white p-4 rounded-full shadow-2xl hover:bg-blue-700 transition-all hover:scale-110 flex items-center justify-center gap-2 font-sans font-bold border-2 border-white/20"
          title="Download as Word"
        >
          <FileType className="w-6 h-6" />
          <span className="hidden md:inline">Word</span>
        </button>
        <button 
          onClick={handleDownloadPDF}
          disabled={isGeneratingPdf}
          className="bg-red-600 text-white p-4 rounded-full shadow-2xl hover:bg-red-700 transition-all hover:scale-110 flex items-center justify-center gap-2 font-sans font-bold border-2 border-white/20 disabled:opacity-70 disabled:cursor-wait"
          title="Download PDF"
        >
          {isGeneratingPdf ? <Loader2 className="w-6 h-6 animate-spin" /> : <Download className="w-6 h-6" />}
          <span className="hidden md:inline">{isGeneratingPdf ? 'Generating...' : 'PDF'}</span>
        </button>
      </div>

      {/* --- HEADER --- */}
      <div className="max-w-[210mm] mx-auto mb-8 print:hidden flex flex-col md:flex-row justify-between items-center gap-4 bg-slate-800 p-6 rounded-2xl shadow-2xl border border-slate-700">
         <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl">
               <BookOpen className="w-8 h-8" />
            </div>
            <div>
               <h3 className="font-sans font-bold text-white text-xl">Detailed Project Report (DPR)</h3>
               <p className="font-sans text-sm text-slate-400">Gondwana University • Final Submission</p>
            </div>
         </div>
      </div>

      {/* --- DOCUMENT CANVAS --- */}
      <div id="report-content" className="max-w-[210mm] mx-auto bg-white text-black shadow-2xl relative print:shadow-none print:w-full print:max-w-none print:m-0 print:overflow-visible">
        
        {/* ================= PAGE 1: COVERING LETTER ================= */}
        <div className="page-container page-break relative bg-white">
            <div className="absolute top-10 right-10 opacity-5 pointer-events-none">
                <Logo className="w-40 h-40 text-black" disableAnimation />
            </div>

            {/* Letter Header */}
            <div className="border-b-2 border-black pb-6 mb-8 flex justify-between items-start">
                <div>
                    <h1 className="text-xl font-bold uppercase tracking-wide mb-1 text-black">PGTD Computer Science</h1>
                    <h2 className="text-lg font-bold text-black">Gondwana University, Gadchiroli</h2>
                    <p className="text-xs mt-1 text-black">MIDC Road, Complex, Gadchiroli - 442605 (M.S.)</p>
                </div>
                <div className="text-right text-xs text-black">
                    <p><strong>Ref No:</strong> GU/PGTD/CS/2025/AI-01</p>
                    <p><strong>Date:</strong> {currentDate}</p>
                </div>
            </div>

            {/* Letter Body */}
            <div className="text-[11pt] leading-relaxed text-justify px-4 text-black">
                <p className="mb-2">To,</p>
                <p className="mb-2 font-bold">The Honorable Vice Chancellor,</p>
                <p className="mb-6">Gondwana University, Gadchiroli.</p>

                <p className="mb-6 font-bold underline">Subject: Submission of Detailed Project Report (DPR) for "KrishnaLense.AI" Platform.</p>

                <p className="mb-4">Respected Sir,</p>

                <p className="mb-4">
                    I am honored to submit herewith the Detailed Project Report for <strong>"KrishnaLense.AI"</strong>, an advanced AI-driven student utility platform developed under the aegis of the PGTD Computer Science Department.
                </p>

                <p className="mb-4">
                    In alignment with the National Education Policy (NEP) 2020's focus on digital empowerment, this project aims to bridge the "Digital Divide" faced by students in our rural region. Originally conceived to provide professional digital identities (Headshots/Resumes), the platform has expanded into a comprehensive academic companion comprising over 18 essential AI tools.
                </p>

                <p className="mb-4">
                    This report details the technical architecture utilizing Google's Gemini 2.5 models, the Standard Operating Procedures (SOPs) for student access, and a meticulous financial breakdown required to sustain this high-performance computing infrastructure.
                </p>

                <p className="mb-4">
                    We request a financial grant of <strong>₹ 5,20,000 (Five Lakh Twenty Thousand Rupees)</strong> to operationalize this system for 50,000+ students, ensuring they have access to world-class technology completely free of cost.
                </p>

                <p className="mb-8">
                    We believe this initiative will significantly enhance the employability and academic productivity of our students.
                </p>

                <p className="mb-12">Yours Sincerely,</p>

                <div className="flex justify-between items-end mt-20">
                    <div>
                        <p className="font-bold text-black">Dr. Krishna Karoo</p>
                        <p className="text-sm text-black">Assistant Professor & Project Lead</p>
                        <p className="text-sm text-black">PGTD Computer Science</p>
                    </div>
                    <div className="text-center">
                        <div className="h-px w-40 bg-black mb-2"></div>
                        <p className="text-sm font-bold text-black">Forwarded By</p>
                        <p className="text-xs text-black">Head of Department</p>
                    </div>
                </div>
            </div>
            
            <div className="absolute bottom-10 left-0 w-full text-center text-[8pt] text-gray-500 uppercase border-t border-gray-300 pt-2">
                Document Generated via KrishnaLense.AI Internal Reporting System
            </div>
        </div>

        {/* ================= PAGE 2: TITLE PAGE ================= */}
        <div className="page-container page-break flex flex-col justify-center text-center bg-white relative">
             <div className="border-4 border-double border-black h-full p-12 flex flex-col justify-between relative z-10 bg-white/90">
                {/* Visual Background Elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100 rounded-bl-[100%] -z-10 opacity-50"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-100 rounded-tr-[100%] -z-10 opacity-50"></div>

                <div className="mt-20">
                    <p className="text-sm tracking-[0.4em] uppercase mb-6 font-bold text-gray-600">Detailed Project Report</p>
                    <h1 className="text-6xl font-black text-black mb-4 tracking-tight uppercase leading-tight">
                        KrishnaLense<span className="text-blue-700">.AI</span>
                    </h1>
                    <div className="w-32 h-2 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto my-8"></div>
                    <h2 className="text-2xl font-bold text-gray-800 uppercase tracking-wide">Integrated AI Ecosystem</h2>
                    <p className="text-lg font-serif italic text-gray-600 mt-2">
                        "Bridging the Digital Divide: Professional Identity & Academic Intelligence for Rural India"
                    </p>
                </div>

                <div className="my-10 relative">
                    <div className="absolute inset-0 bg-blue-500/10 blur-3xl rounded-full transform scale-75"></div>
                    <Logo className="w-40 h-40 mx-auto text-black relative z-10" disableAnimation />
                </div>

                <div className="grid grid-cols-2 gap-8 text-left max-w-xl mx-auto w-full border-t-2 border-b-2 border-gray-200 py-8">
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">Submitted To</p>
                        <p className="font-bold text-lg text-black">Hon. Vice Chancellor</p>
                        <p className="text-sm text-gray-700">Gondwana University, Gadchiroli</p>
                    </div>
                    <div className="text-right">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">Project Lead</p>
                        <p className="font-bold text-lg text-black">Dr. Krishna Karoo</p>
                        <p className="text-sm text-gray-700">Asst. Professor, PGTD Comp. Sci.</p>
                    </div>
                </div>

                <div className="mb-12">
                    <p className="text-sm font-bold text-gray-500">{currentDate} • Gadchiroli, Maharashtra</p>
                </div>
             </div>
        </div>

        {/* ================= PAGE 3: CERTIFICATE ================= */}
        <div className="page-container page-break">
            <div className="border-2 border-black h-full p-12 relative bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
                <div className="text-center mb-12">
                    <Logo className="w-20 h-20 mx-auto text-black mb-4" disableAnimation />
                    <h2 className="text-2xl font-bold uppercase underline underline-offset-4 text-black">Certificate of Submission</h2>
                </div>
                
                <p className="text-justify leading-loose text-lg mb-8 text-black">
                    This is to certify that the project entitled <strong>"KrishnaLense.AI: An AI-Driven Student Utility Platform"</strong> is a bonafide work carried out by the development team under the guidance of <strong>Dr. Krishna Karoo</strong>, Assistant Professor, PGTD Computer Science, Gondwana University.
                </p>
                
                <p className="text-justify leading-loose text-lg mb-12 text-black">
                    The project encompasses the development of a Progressive Web Application (PWA) integrating Google's Gemini 2.5 and Veo models to provide professional digital identity solutions and academic tools to the student community. This report accurately reflects the technical architecture, operational procedures, and financial requirements of the system.
                </p>

                <div className="flex justify-between mt-40">
                    <div className="text-center">
                        <div className="h-px w-48 bg-black mb-2"></div>
                        <p className="font-bold text-black">External Examiner</p>
                    </div>
                    <div className="text-center">
                        <div className="h-px w-48 bg-black mb-2"></div>
                        <p className="font-bold text-black">Project Lead</p>
                        <p className="text-sm text-black">Dr. Krishna Karoo</p>
                    </div>
                </div>

                <div className="absolute bottom-12 left-0 right-0 text-center text-xs text-gray-500">
                    Official Document • {currentDate}
                </div>
            </div>
        </div>

        {/* ================= PAGE 4: EXECUTIVE SUMMARY ================= */}
        <div className="page-container page-break">
            <div className="header-strip">
                <span>Executive Summary</span>
                <span>04</span>
            </div>

            <h2 className="section-title text-black">1. Executive Summary</h2>
            <div className="content-body text-black">
                <p className="mb-4 text-justify">
                    <strong>KrishnaLense.AI</strong> represents a paradigm shift in how educational institutions can leverage Artificial Intelligence to empower their students. Originally conceived as a digital studio to provide professional headshots for resumes, the platform has evolved into a comprehensive "Digital Companion".
                </p>
                
                {/* Visual Chart: Adoption Projection */}
                <div className="bg-slate-50 border border-slate-200 p-6 my-6 rounded-lg shadow-sm">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 mb-4 text-center">Projected Student Adoption & Impact (3 Years)</h4>
                    <div className="flex items-end justify-between h-48 gap-4 px-4 border-l-2 border-b-2 border-black/10 relative">
                        {/* Bars */}
                        <div className="w-1/3 flex flex-col justify-end group cursor-pointer">
                            <div className="w-full bg-blue-200 rounded-t-lg relative transition-all group-hover:bg-blue-300 h-[30%] border border-blue-300 flex items-center justify-center">
                                <span className="font-bold text-blue-900 text-sm">15k</span>
                            </div>
                            <div className="text-center text-xs font-bold mt-2 text-slate-600">Year 1</div>
                        </div>
                        <div className="w-1/3 flex flex-col justify-end group cursor-pointer">
                            <div className="w-full bg-blue-400 rounded-t-lg relative transition-all group-hover:bg-blue-500 h-[60%] border border-blue-500 flex items-center justify-center">
                                <span className="font-bold text-white text-sm">35k</span>
                            </div>
                            <div className="text-center text-xs font-bold mt-2 text-slate-600">Year 2</div>
                        </div>
                        <div className="w-1/3 flex flex-col justify-end group cursor-pointer">
                            <div className="w-full bg-blue-600 rounded-t-lg relative transition-all group-hover:bg-blue-700 h-[90%] border border-blue-700 flex items-center justify-center">
                                <span className="font-bold text-white text-sm">50k+</span>
                            </div>
                            <div className="text-center text-xs font-bold mt-2 text-slate-600">Year 3</div>
                        </div>
                    </div>
                </div>

                <p className="mb-4 text-justify mt-6">
                    In the rural context of Gadchiroli, students often face a "Digital Identity Gap". KrishnaLense.AI solves this by democratizing access to premium AI tools (Gemini 2.5 Pro, Veo) completely free of cost for university students.
                </p>
                
                <div className="bg-blue-50 border-l-4 border-blue-600 p-6 my-4 rounded-r-xl shadow-sm">
                    <h4 className="font-bold text-blue-900 mb-4 uppercase tracking-wide text-sm border-b border-blue-200 pb-2">Core Strategic Pillars</h4>
                    <div className="grid grid-cols-1 gap-4">
                        <div className="flex gap-4 items-start">
                            <div className="p-2 bg-white rounded-lg shadow-sm text-blue-600"><Briefcase className="w-6 h-6" /></div>
                            <div>
                                <strong className="block text-sm uppercase text-blue-800">Employability</strong>
                                <span className="text-sm text-slate-700">Providing corporate-grade digital assets like AI Headshots.</span>
                            </div>
                        </div>
                        <div className="flex gap-4 items-start">
                            <div className="p-2 bg-white rounded-lg shadow-sm text-purple-600"><School className="w-6 h-6" /></div>
                            <div>
                                <strong className="block text-sm uppercase text-purple-800">Academic Productivity</strong>
                                <span className="text-sm text-slate-700">AI tutors for math, coding debugging, and summarization.</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* ================= PAGE 5: STAKEHOLDER IMPACT ================= */}
        <div className="page-container page-break">
            <div className="header-strip">
                <span>Stakeholder Impact Analysis</span>
                <span>05</span>
            </div>

            <h2 className="section-title text-black">2. Impact on Key Stakeholders</h2>
            <div className="content-body text-black">
                <p className="mb-6">The platform delivers tailored value propositions to distinct user groups within the academic ecosystem.</p>

                {/* STUDENTS */}
                <div className="mb-6 border border-blue-200 rounded-xl overflow-hidden shadow-sm">
                    <div className="bg-blue-50 p-3 border-b border-blue-200 flex items-center gap-3">
                        <div className="p-2 bg-blue-600 text-white rounded-lg"><GraduationCap className="w-5 h-5"/></div>
                        <h3 className="font-bold text-blue-900 text-lg">For University Students</h3>
                    </div>
                    <div className="p-4 grid grid-cols-2 gap-4 bg-white">
                        <div className="space-y-2">
                            <div className="flex gap-2 items-start">
                                <CheckCircle2 className="w-4 h-4 text-green-600 mt-1 shrink-0" />
                                <div>
                                    <strong className="block text-sm">Professional Branding</strong>
                                    <p className="text-xs text-slate-600">Free access to studio-quality headshots for LinkedIn & CVs, saving ₹500-₹2000 per session.</p>
                                </div>
                            </div>
                            <div className="flex gap-2 items-start">
                                <CheckCircle2 className="w-4 h-4 text-green-600 mt-1 shrink-0" />
                                <div>
                                    <strong className="block text-sm">Study Aids</strong>
                                    <p className="text-xs text-slate-600">Instant summarization of complex notes and 'Quiz Generator' for self-assessment.</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-blue-50/50 rounded-lg p-3 flex items-center justify-center text-center">
                            <div>
                                <span className="block text-2xl font-black text-blue-600">92%</span>
                                <span className="text-[10px] text-slate-500 uppercase font-bold">Increase in Profile Views</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PROFESSORS */}
                <div className="mb-6 border border-purple-200 rounded-xl overflow-hidden shadow-sm">
                    <div className="bg-purple-50 p-3 border-b border-purple-200 flex items-center gap-3">
                        <div className="p-2 bg-purple-600 text-white rounded-lg"><Microscope className="w-5 h-5"/></div>
                        <h3 className="font-bold text-purple-900 text-lg">For Professors & Faculty</h3>
                    </div>
                    <div className="p-4 grid grid-cols-2 gap-4 bg-white">
                        <div className="space-y-2">
                            <div className="flex gap-2 items-start">
                                <CheckCircle2 className="w-4 h-4 text-purple-600 mt-1 shrink-0" />
                                <div>
                                    <strong className="block text-sm">Content Creation</strong>
                                    <p className="text-xs text-slate-600">Rapidly generate quizzes and visual aids from textbook photos for classroom engagement.</p>
                                </div>
                            </div>
                            <div className="flex gap-2 items-start">
                                <CheckCircle2 className="w-4 h-4 text-purple-600 mt-1 shrink-0" />
                                <div>
                                    <strong className="block text-sm">Digitization</strong>
                                    <p className="text-xs text-slate-600">Convert handwritten research notes into digital text instantly using Smart OCR.</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-purple-50/50 rounded-lg p-3 flex items-center justify-center text-center">
                            <div>
                                <span className="block text-2xl font-black text-purple-600">5hrs+</span>
                                <span className="text-[10px] text-slate-500 uppercase font-bold">Weekly Admin Time Saved</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* GENERAL PUBLIC */}
                <div className="border border-green-200 rounded-xl overflow-hidden shadow-sm">
                    <div className="bg-green-50 p-3 border-b border-green-200 flex items-center gap-3">
                        <div className="p-2 bg-green-600 text-white rounded-lg"><Users className="w-5 h-5"/></div>
                        <h3 className="font-bold text-green-900 text-lg">For General Public</h3>
                    </div>
                    <div className="p-4 bg-white">
                        <p className="text-sm text-slate-700 mb-3">
                            Democratizes access to advanced AI tools that are usually behind expensive paywalls.
                        </p>
                        <div className="grid grid-cols-3 gap-2 text-center text-xs">
                            <div className="bg-slate-50 p-2 rounded border">
                                <span className="block font-bold">Passport Photos</span>
                                <span className="text-slate-500">DIY at home</span>
                            </div>
                            <div className="bg-slate-50 p-2 rounded border">
                                <span className="block font-bold">Doc Scanner</span>
                                <span className="text-slate-500">Enhance clarity</span>
                            </div>
                            <div className="bg-slate-50 p-2 rounded border">
                                <span className="block font-bold">Translation</span>
                                <span className="text-slate-500">Visual bridge</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>

        {/* ================= PAGE 6: ARCHITECTURE ================= */}
        <div className="page-container page-break">
            <div className="header-strip">
                <span>Technical Architecture</span>
                <span>06</span>
            </div>

            <h2 className="section-title text-black">3. System Architecture</h2>
            <div className="content-body text-black">
                <p className="mb-8">The application utilizes a Serverless Edge Architecture to ensure low latency even on 4G networks typical in the region.</p>
                
                {/* Visual Architecture Diagram */}
                <div className="flex flex-col items-center justify-center space-y-6 my-8 p-8 bg-slate-50 border border-slate-200 rounded-xl shadow-inner relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px]"></div>
                    
                    {/* Layer 1: Client */}
                    <div className="w-full flex justify-center relative z-10">
                        <div className="w-64 p-4 bg-white border-2 border-blue-500 rounded-xl shadow-lg text-center flex items-center justify-center gap-4">
                            <div className="bg-blue-100 p-2 rounded-lg text-blue-600"><Smartphone className="w-6 h-6" /></div>
                            <div className="text-left">
                                <h4 className="font-bold text-sm text-slate-800">PWA Client</h4>
                                <p className="text-[10px] text-slate-500">React + Vite (Edge)</p>
                            </div>
                        </div>
                    </div>

                    <ArrowRight className="w-6 h-6 text-slate-400 rotate-90" />

                    {/* Layer 2: Middleware */}
                    <div className="w-full flex justify-center relative z-10">
                        <div className="w-64 p-4 bg-white border-2 border-purple-500 rounded-xl shadow-lg text-center flex items-center justify-center gap-4">
                            <div className="bg-purple-100 p-2 rounded-lg text-purple-600"><Server className="w-6 h-6" /></div>
                            <div className="text-left">
                                <h4 className="font-bold text-sm text-slate-800">Edge Gateway</h4>
                                <p className="text-[10px] text-slate-500">Vercel Functions</p>
                            </div>
                        </div>
                    </div>

                    <ArrowRight className="w-6 h-6 text-slate-400 rotate-90" />

                    {/* Layer 3: AI Models */}
                    <div className="w-full flex justify-center gap-4 relative z-10">
                        <div className="w-40 p-4 bg-white border-2 border-green-500 rounded-xl shadow-lg text-center">
                            <BrainCircuit className="w-8 h-8 mx-auto text-green-600 mb-2" />
                            <h4 className="font-bold text-xs text-slate-800">Gemini 2.5</h4>
                            <p className="text-[8px] text-slate-500">Multimodal Logic</p>
                        </div>
                        <div className="w-40 p-4 bg-white border-2 border-pink-500 rounded-xl shadow-lg text-center">
                            <Video className="w-8 h-8 mx-auto text-pink-600 mb-2" />
                            <h4 className="font-bold text-xs text-slate-800">Veo Model</h4>
                            <p className="text-[8px] text-slate-500">Video Synthesis</p>
                        </div>
                    </div>
                </div>

                <div className="mt-8 border-t border-slate-200 pt-4">
                    <h4 className="font-bold text-sm mb-4 flex items-center gap-2"><Cpu className="w-4 h-4"/> Tech Stack Specification:</h4>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                            <strong className="text-xs uppercase text-slate-500 block mb-1">Frontend</strong>
                            <p className="text-sm font-bold text-slate-800">React 18, Tailwind CSS, Lucide</p>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                            <strong className="text-xs uppercase text-slate-500 block mb-1">Hosting</strong>
                            <p className="text-sm font-bold text-slate-800">Vercel Edge Network (Global CDN)</p>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                            <strong className="text-xs uppercase text-slate-500 block mb-1">AI Core</strong>
                            <p className="text-sm font-bold text-slate-800">Google Gemini 2.5 Flash & Veo</p>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                            <strong className="text-xs uppercase text-slate-500 block mb-1">Security</strong>
                            <p className="text-sm font-bold text-slate-800">TLS 1.3, Volatile Memory Processing</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* ================= PAGE 7: TOOL SUITE (IDENTITY) ================= */}
        <div className="page-container page-break">
            <div className="header-strip">
                <span>Tool Suite: Identity</span>
                <span>07</span>
            </div>

            <h2 className="section-title text-black">4. Module A: Professional Identity Tools</h2>
            <div className="content-body text-black">
                <p className="mb-6">This suite focuses on building a professional digital presence for students entering the workforce.</p>

                <div className="grid grid-cols-1 gap-6">
                    <div className="tool-card bg-blue-50/50">
                        <div className="tool-icon bg-blue-100 border-blue-200"><Camera className="w-6 h-6 text-blue-700"/></div>
                        <div className="flex-1">
                            <h4 className="font-bold text-sm uppercase text-blue-900">1. AI Headshot Generator</h4>
                            <p className="text-xs text-black mt-1">
                                Transforms casual selfies into studio-quality corporate headshots. Uses Gemini Vision to analyze facial landmarks and reconstruct lighting/attire.
                            </p>
                        </div>
                    </div>

                    <div className="tool-card bg-purple-50/50">
                        <div className="tool-icon bg-purple-100 border-purple-200"><UserCheck className="w-6 h-6 text-purple-700"/></div>
                        <div className="flex-1">
                            <h4 className="font-bold text-sm uppercase text-purple-900">2. Passport Photo Studio</h4>
                            <p className="text-xs text-black mt-1">
                                Automatically crops and formats photos for official documents (Passport, Visa). Generates printable A4 sheets (30/48 copies).
                            </p>
                        </div>
                    </div>

                    <div className="tool-card bg-pink-50/50">
                        <div className="tool-icon bg-pink-100 border-pink-200"><Video className="w-6 h-6 text-pink-700"/></div>
                        <div className="flex-1">
                            <h4 className="font-bold text-sm uppercase text-pink-900">3. Veo Video Animator</h4>
                            <p className="text-xs text-black mt-1">
                                Brings static portraits to life using Google's Veo Video Model. Creates short "Harry Potter style" moving portraits.
                            </p>
                        </div>
                    </div>

                    <div className="tool-card bg-indigo-50/50">
                        <div className="tool-icon bg-indigo-100 border-indigo-200"><Landmark className="w-6 h-6 text-indigo-700"/></div>
                        <div className="flex-1">
                            <h4 className="font-bold text-sm uppercase text-indigo-900">4. ID Card Creator</h4>
                            <p className="text-xs text-black mt-1">
                                Instant generation of professional ID badges with customizable fields (Name, Role, ID Number) and auto-generated QR codes.
                            </p>
                        </div>
                    </div>

                    <div className="tool-card bg-slate-50/50">
                        <div className="tool-icon bg-slate-200 border-slate-300"><PenTool className="w-6 h-6 text-slate-700"/></div>
                        <div className="flex-1">
                            <h4 className="font-bold text-sm uppercase text-slate-900">5. Signature Creator</h4>
                            <p className="text-xs text-black mt-1">
                                Digital canvas to draw and save transparent PNG signatures for e-signing documents and forms.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* ================= PAGE 8: TOOL SUITE (ACADEMIC) ================= */}
        <div className="page-container page-break">
            <div className="header-strip">
                <span>Tool Suite: Academic</span>
                <span>08</span>
            </div>

            <h2 className="section-title text-black">5. Module B: Academic Intelligence Tools</h2>
            <div className="content-body text-black">
                <p className="mb-6">Tools designed to act as a personal 24/7 tutor, utilizing Multimodal AI to understand handwritten text.</p>

                <div className="grid grid-cols-1 gap-6">
                    <div className="tool-card bg-orange-50/50">
                        <div className="tool-icon bg-orange-100 border-orange-200"><Lightbulb className="w-6 h-6 text-orange-600"/></div>
                        <div className="flex-1">
                            <h4 className="font-bold text-sm uppercase text-orange-900">6. Quiz Generator</h4>
                            <p className="text-xs text-black mt-1">
                                <strong>Input:</strong> Photo of a textbook page. <br/>
                                <strong>Output:</strong> 5-10 Multiple Choice Questions (MCQs) with answers. Great for self-assessment.
                            </p>
                        </div>
                    </div>

                    <div className="tool-card bg-emerald-50/50">
                        <div className="tool-icon bg-emerald-100 border-emerald-200"><BookOpen className="w-6 h-6 text-emerald-600"/></div>
                        <div className="flex-1">
                            <h4 className="font-bold text-sm uppercase text-emerald-900">7. AI Note Summarizer</h4>
                            <p className="text-xs text-black mt-1">
                                Condenses lengthy handwritten class notes or PDF pages into concise bullet points, aiding in quick revision before exams.
                            </p>
                        </div>
                    </div>

                    <div className="tool-card bg-violet-50/50">
                        <div className="tool-icon bg-violet-100 border-violet-200"><Wand2 className="w-6 h-6 text-violet-600"/></div>
                        <div className="flex-1">
                            <h4 className="font-bold text-sm uppercase text-violet-900">8. Math & Logic Solver</h4>
                            <p className="text-xs text-black mt-1">
                                Solves mathematical equations from photos. Provides a step-by-step logical explanation rather than just the final answer.
                            </p>
                        </div>
                    </div>

                    <div className="tool-card bg-slate-50/50">
                        <div className="tool-icon bg-slate-200 border-slate-300"><Code2 className="w-6 h-6 text-slate-800"/></div>
                        <div className="flex-1">
                            <h4 className="font-bold text-sm uppercase text-slate-900">9. Code Snap</h4>
                            <p className="text-xs text-black mt-1">
                                Extracts code from screenshots (e.g., YouTube tutorials), fixes syntax errors, and explains the logic.
                            </p>
                        </div>
                    </div>

                    <div className="tool-card bg-sky-50/50">
                        <div className="tool-icon bg-sky-100 border-sky-200"><Globe className="w-6 h-6 text-sky-600"/></div>
                        <div className="flex-1">
                            <h4 className="font-bold text-sm uppercase text-sky-900">10. Visual Translator</h4>
                            <p className="text-xs text-black mt-1">
                                Translates text within images (e.g., English textbook to Marathi/Hindi), helping vernacular medium students.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* ================= PAGE 9: TOOL SUITE (UTILITY) ================= */}
        <div className="page-container page-break">
            <div className="header-strip">
                <span>Tool Suite: Utility</span>
                <span>09</span>
            </div>

            <h2 className="section-title text-black">6. Module C: Productivity Utilities</h2>
            <div className="content-body text-black">
                <p className="mb-6">Essential digital tools for document management, creating a "Swiss Army Knife" for students.</p>

                <div className="grid grid-cols-2 gap-4">
                    <div className="border border-slate-200 p-3 flex gap-3 items-center rounded-lg bg-slate-50">
                        <ScanFace className="w-5 h-5 text-blue-500" />
                        <div><h5 className="font-bold text-xs text-black">11. DocuScan Pro</h5><p className="text-[10px] text-slate-600">Enhance document clarity.</p></div>
                    </div>
                    <div className="border border-slate-200 p-3 flex gap-3 items-center rounded-lg bg-slate-50">
                        <FileText className="w-5 h-5 text-red-500" />
                        <div><h5 className="font-bold text-xs text-black">12. PDF Converter</h5><p className="text-[10px] text-slate-600">Images to PDF.</p></div>
                    </div>
                    <div className="border border-slate-200 p-3 flex gap-3 items-center rounded-lg bg-slate-50">
                        <Cpu className="w-5 h-5 text-amber-500" />
                        <div><h5 className="font-bold text-xs text-black">13. Image Compressor</h5><p className="text-[10px] text-slate-600">Reduce file size.</p></div>
                    </div>
                    <div className="border border-slate-200 p-3 flex gap-3 items-center rounded-lg bg-slate-50">
                        <Layers className="w-5 h-5 text-cyan-500" />
                        <div><h5 className="font-bold text-xs text-black">14. Smart Resizer</h5><p className="text-[10px] text-slate-600">Crop for Social Media.</p></div>
                    </div>
                    <div className="border border-slate-200 p-3 flex gap-3 items-center rounded-lg bg-slate-50">
                        <Palette className="w-5 h-5 text-purple-500" />
                        <div><h5 className="font-bold text-xs text-black">15. Brand Palette</h5><p className="text-[10px] text-slate-600">Extract hex codes.</p></div>
                    </div>
                    <div className="border border-slate-200 p-3 flex gap-3 items-center rounded-lg bg-slate-50">
                        <Stamp className="w-5 h-5 text-rose-500" />
                        <div><h5 className="font-bold text-xs text-black">16. Watermarker</h5><p className="text-[10px] text-slate-600">Copyright protection.</p></div>
                    </div>
                    <div className="border border-slate-200 p-3 flex gap-3 items-center rounded-lg bg-slate-50">
                        <GraduationCap className="w-5 h-5 text-yellow-500" />
                        <div><h5 className="font-bold text-xs text-black">17. Certificate Builder</h5><p className="text-[10px] text-slate-600">Design awards.</p></div>
                    </div>
                    <div className="border border-slate-200 p-3 flex gap-3 items-center rounded-lg bg-slate-50">
                        <Code2 className="w-5 h-5 text-green-500" />
                        <div><h5 className="font-bold text-xs text-black">18. QR Generator</h5><p className="text-[10px] text-slate-600">Create custom QR.</p></div>
                    </div>
                    <div className="border border-slate-200 p-3 flex gap-3 items-center rounded-lg bg-slate-50">
                        <Target className="w-5 h-5 text-indigo-500" />
                        <div><h5 className="font-bold text-xs text-black">19. Smart OCR</h5><p className="text-[10px] text-slate-600">Image to Text.</p></div>
                    </div>
                    <div className="border border-slate-200 p-3 flex gap-3 items-center rounded-lg bg-slate-50">
                        <Zap className="w-5 h-5 text-pink-500" />
                        <div><h5 className="font-bold text-xs text-black">20. Format Converter</h5><p className="text-[10px] text-slate-600">JPG/PNG/WebP.</p></div>
                    </div>
                </div>
            </div>
        </div>

        {/* ================= PAGE 10: FINANCIALS ================= */}
        <div className="page-container page-break">
            <div className="header-strip">
                <span>Financials</span>
                <span>10</span>
            </div>

            <h2 className="section-title text-black">7. Detailed Financial Requirement</h2>
            <div className="content-body text-black">
                <p className="mb-8">
                    To sustain this platform for <strong>50,000+ students</strong>, we require infrastructure funding. Below is the allocation breakdown.
                </p>
                
                {/* DONUT CHART - Budget Distribution */}
                <div className="flex flex-col md:flex-row gap-8 items-center mb-10 bg-slate-50 p-6 rounded-2xl border border-slate-200">
                    <div className="relative w-48 h-48 flex-shrink-0">
                        <div className="w-full h-full rounded-full" 
                             style={{
                               background: `conic-gradient(
                                 #3b82f6 0% 58%, 
                                 #a855f7 58% 81%, 
                                 #22c55e 81% 100%
                               )`
                             }}>
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center">
                           <div className="w-24 h-24 bg-white rounded-full flex flex-col items-center justify-center shadow-lg">
                              <span className="text-xl font-black text-slate-800">₹5.2L</span>
                              <span className="text-[8px] uppercase text-slate-500 font-bold">Total Ask</span>
                           </div>
                        </div>
                    </div>
                    
                    <div className="flex-1 space-y-4">
                        <h4 className="font-bold text-sm uppercase text-slate-500 mb-2">Budget Allocation</h4>
                        <div className="flex items-center gap-3">
                            <div className="w-4 h-4 bg-blue-500 rounded-sm"></div>
                            <div className="flex-1">
                                <div className="flex justify-between text-xs font-bold mb-1">
                                    <span>AI Inference & Tokens (58%)</span>
                                    <span>₹ 3,00,000</span>
                                </div>
                                <div className="text-[10px] text-slate-500">Gemini & Veo API costs per student usage.</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-4 h-4 bg-purple-500 rounded-sm"></div>
                            <div className="flex-1">
                                <div className="flex justify-between text-xs font-bold mb-1">
                                    <span>HR & Maintenance (23%)</span>
                                    <span>₹ 1,20,000</span>
                                </div>
                                <div className="text-[10px] text-slate-500">Stipends for student developers & security audits.</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-4 h-4 bg-green-500 rounded-sm"></div>
                            <div className="flex-1">
                                <div className="flex justify-between text-xs font-bold mb-1">
                                    <span>Infrastructure (19%)</span>
                                    <span>₹ 1,00,000</span>
                                </div>
                                <div className="text-[10px] text-slate-500">Vercel Cloud Hosting, CDN & Database.</div>
                            </div>
                        </div>
                    </div>
                </div>

                <h4 className="font-bold text-sm uppercase mt-6 mb-2">Itemized Breakdown</h4>
                <div className="border border-black rounded-none text-[9pt] font-sans mb-6">
                    <table className="w-full">
                        <thead className="bg-slate-100 border-b border-black text-black">
                            <tr><th className="p-2 text-left">Category</th><th className="p-2 text-left">Description</th><th className="p-2 text-right">Cost (₹)</th></tr>
                        </thead>
                        <tbody className="text-black">
                            <tr className="border-b border-gray-300"><td className="p-2"><strong>AI Compute</strong></td><td className="p-2">Gemini Vision & Veo API Calls</td><td className="p-2 text-right">3,00,000</td></tr>
                            <tr className="border-b border-gray-300"><td className="p-2"><strong>Hosting</strong></td><td className="p-2">Vercel Enterprise Edge Network</td><td className="p-2 text-right">60,000</td></tr>
                            <tr className="border-b border-gray-300"><td className="p-2"><strong>Database</strong></td><td className="p-2">PostgreSQL Storage (Metadata)</td><td className="p-2 text-right">20,000</td></tr>
                            <tr className="border-b border-gray-300"><td className="p-2"><strong>Security</strong></td><td className="p-2">SSL, DDoS Protection, WAF</td><td className="p-2 text-right">20,000</td></tr>
                            <tr className="border-b border-gray-300"><td className="p-2"><strong>Stipends</strong></td><td className="p-2">2 Student Developers (1 Year)</td><td className="p-2 text-right">1,00,000</td></tr>
                            <tr className="border-b border-gray-300"><td className="p-2"><strong>Audit</strong></td><td className="p-2">Annual Security Audit</td><td className="p-2 text-right">20,000</td></tr>
                            <tr className="font-bold bg-blue-50 text-blue-900"><td className="p-2" colSpan={2}>Grand Total</td><td className="p-2 text-right">5,20,000</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        {/* ================= PAGE 11: CONCLUSION & SIGN OFF ================= */}
        <div className="page-container page-break flex flex-col justify-between">
            <div>
                <div className="header-strip">
                    <span>Conclusion</span>
                    <span>11</span>
                </div>

                <h2 className="section-title text-black">8. Conclusion & Impact Assessment</h2>
                <div className="content-body text-black text-justify leading-relaxed">
                    <p className="mb-6">
                        KrishnaLense.AI is not merely a software application; it is a strategic initiative to level the playing field for our students. In an increasingly digital world, a student's online presence (LinkedIn, Resume) is often their first impression on a recruiter. By providing rural students with AI tools comparable to those used by professionals in metropolitan hubs, we are enhancing their confidence and employability.
                    </p>
                    <p className="mb-6">
                        The expansion of the platform to include academic utilities makes it a daily-driver application for learning, not just a one-time use tool. 
                    </p>
                    <div className="my-8 grid grid-cols-3 gap-4 text-center">
                        <div className="p-4 bg-green-50 rounded-xl border border-green-200">
                            <TrendingUp className="w-8 h-8 mx-auto text-green-600 mb-2" />
                            <h4 className="font-bold text-sm text-green-900">₹2.5 Cr+</h4>
                            <p className="text-[10px] text-slate-600">Est. Savings for Students</p>
                        </div>
                        <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                            <Users className="w-8 h-8 mx-auto text-blue-600 mb-2" />
                            <h4 className="font-bold text-sm text-blue-900">50,000+</h4>
                            <p className="text-[10px] text-slate-600">Students Benefited</p>
                        </div>
                        <div className="p-4 bg-purple-50 rounded-xl border border-purple-200">
                            <Zap className="w-8 h-8 mx-auto text-purple-600 mb-2" />
                            <h4 className="font-bold text-sm text-purple-900">18+ Tools</h4>
                            <p className="text-[10px] text-slate-600">All-in-One Platform</p>
                        </div>
                    </div>
                    <p>
                        We seek the University's support to sustain and grow this innovation.
                    </p>
                </div>
            </div>

            <div className="mb-20">
                <div className="grid grid-cols-2 gap-12 items-end">
                    <div>
                        <p className="font-bold text-lg text-black">Dr. Krishna Karoo</p>
                        <p className="text-sm text-gray-600">Project Lead & Asst. Professor</p>
                        <p className="text-sm text-gray-600">PGTD Computer Science</p>
                    </div>
                    <div className="text-right">
                        <div className="h-16 w-full border-b border-dashed border-gray-400 mb-2"></div>
                        <p className="text-sm font-bold uppercase text-black">Approved By (Vice Chancellor)</p>
                        <p className="text-xs text-gray-500">Gondwana University</p>
                    </div>
                </div>
            </div>
        </div>

      </div>
      
      {/* Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap');
        
        .page-container {
            padding: 20mm;
            height: 297mm; /* Fixed A4 Height */
            background: white;
            color: black;
            position: relative;
            box-sizing: border-box;
            overflow: hidden;
            margin-bottom: 20px;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
        
        .header-strip {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 2px solid #000;
            padding-bottom: 10px;
            margin-bottom: 30px;
            color: #666;
            font-size: 10px;
            text-transform: uppercase;
            letter-spacing: 2px;
            font-weight: bold;
        }

        .section-title {
            font-size: 18px;
            font-weight: 900;
            color: #000;
            border-left: 6px solid #000;
            padding-left: 15px;
            margin-bottom: 20px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .content-body {
            font-size: 11pt;
            line-height: 1.6;
            color: #000;
        }

        .tool-card {
            display: flex;
            gap: 15px;
            border: 1px solid #ccc;
            padding: 15px;
            border-radius: 8px; /* Sharper corners for print */
            align-items: flex-start;
        }

        .tool-icon {
            width: 40px;
            height: 40px;
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            border-width: 1px;
        }

        .step-box {
            background-color: #f5f5f5;
            border-left: 4px solid #000;
            padding: 15px;
        }

        @media print {
          @page { margin: 0; size: A4; }
          body { background: white; color: black; }
          .min-h-screen { min-height: 0; padding: 0; }
          .page-container { margin-bottom: 0; page-break-after: always; height: 297mm; box-shadow: none; }
          .page-break { break-after: page; }
          .print\\:hidden { display: none !important; }
          .print\\:shadow-none { box-shadow: none !important; }
          .print\\:w-full { width: 100% !important; }
          .print\\:max-w-none { max-width: none !important; }
          .print\\:m-0 { margin: 0 !important; }
          .print\\:text-black { color: black !important; }
          .print\\:bg-white { background-color: white !important; }
        }
      `}</style>
    </div>
  );
};

const FileDigit = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="14" height="18" x="5" y="3" rx="2"/><path d="M10 8h4"/><path d="M10 12h4"/><path d="M10 16h4"/></svg>
);
