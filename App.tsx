
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { UploadSection } from './components/UploadSection';
import { StyleSelector } from './components/StyleSelector';
import { LoadingState } from './components/LoadingState';
import { ResultDisplay } from './components/ResultDisplay';
import { InfoModal } from './components/InfoModal';
import { AuthScreen } from './components/AuthScreen';
import { AgenticChat } from './components/AgenticChat';
import { Gallery } from './components/Gallery';
import { ExtraTools } from './components/ExtraTools';
import { PaymentContent } from './components/PaymentContent';
import { ProjectReport } from './components/ProjectReport'; 
import { Logo } from './components/Logo';
import { Toast, ToastType } from './components/Toast';
import { AppState, StyleOption, GeneratedImage, UserProfile } from './types';
import { HEADSHOT_STYLES } from './constants';
import { generateHeadshot, upscaleHeadshot } from './services/geminiService';
import { AlertTriangle, Shield, CheckCircle2, Server, Star, Lock, Smartphone, Loader2, FileText, MessageCircle, Key, Download, Globe, Cpu, Layers, Palette, Eye, HelpCircle, FileBadge, Bot, Lightbulb, Camera, Sparkles, Phone, Mail, MapPin, Check, ShieldCheck, TrendingUp, Users, Zap } from 'lucide-react';
import jsPDF from 'jspdf';

export const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<StyleOption | null>(null);
  const [generatedResult, setGeneratedResult] = useState<GeneratedImage | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  
  // User Account State
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isPremium, setIsPremium] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  
  // Navigation State - Tabs
  const [activeTab, setActiveTab] = useState<string>('Home');
  
  // Modal State
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success'>('idle');
  const [transactionId, setTransactionId] = useState('');

  // Admin State
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [adminCodeInput, setAdminCodeInput] = useState('');

  // Chat State
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Toast State
  const [toast, setToast] = useState<{message: string, type: ToastType, isVisible: boolean}>({
    message: '', type: 'info', isVisible: false
  });

  const showToast = (message: string, type: ToastType = 'info') => {
    setToast({ message, type, isVisible: true });
  };

  const hideToast = () => {
    setToast(prev => ({ ...prev, isVisible: false }));
  };

  useEffect(() => {
    const storedUser = localStorage.getItem('krishnalense_active_user');
    if (storedUser) {
      try {
        const userObj = JSON.parse(storedUser);
        setUser(userObj);
        setIsPremium(userObj.isPremium || false);
      } catch (e) {
        console.error("Failed to parse session", e);
      }
    }
  }, []);

  const handleLogin = (loggedInUser: any) => {
    setUser({
      name: loggedInUser.name,
      userId: loggedInUser.userId,
      isPremium: loggedInUser.isPremium,
      email: loggedInUser.email,
      mobile: loggedInUser.mobile
    });
    setIsPremium(loggedInUser.isPremium);
    localStorage.setItem('krishnalense_active_user', JSON.stringify(loggedInUser));
    setShowAuth(false);
    showToast(`Welcome back, ${loggedInUser.name}`, 'success');

    if (pendingFile) {
        setSelectedImage(pendingFile);
        setSelectedStyle(HEADSHOT_STYLES[0]);
        setAppState(AppState.SELECTING_STYLE);
        setPendingFile(null);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setIsPremium(false);
    localStorage.removeItem('krishnalense_active_user');
    setAppState(AppState.IDLE);
    setActiveTab('Home');
    setPreviewUrl(null);
    setIsAdminUnlocked(false);
    showToast("Logged out successfully", 'info');
  };

  const handleImageSelect = (file: File) => {
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    if (!user) {
        setPendingFile(file);
        setShowAuth(true);
        return;
    }

    setSelectedImage(file);
    setSelectedStyle(HEADSHOT_STYLES[0]);
    setAppState(AppState.SELECTING_STYLE);
  };

  const handleStyleSelect = (style: StyleOption) => {
    if (style.isPremium && !isPremium) {
      initiatePayment();
      return;
    }
    setSelectedStyle(style);
  };

  const handleStyleConfirm = async () => {
    if (!selectedImage || !selectedStyle) return;
    setAppState(AppState.GENERATING);
    try {
      const resultBase64 = await generateHeadshot(
        selectedImage, 
        selectedStyle.promptModifier,
        selectedStyle.customBackground
      );
      setGeneratedResult({ url: resultBase64, timestamp: Date.now() });
      setAppState(AppState.SUCCESS);
      showToast("Headshot generated successfully!", 'success');
    } catch (error: any) {
      setAppState(AppState.ERROR);
      setErrorMessage(error.message || "Service error. Try again.");
    }
  };

  const handleUpscale = async () => {
    if (!generatedResult) return;
    try {
      const newUrl = await upscaleHeadshot(generatedResult.url);
      setGeneratedResult({ url: newUrl, timestamp: Date.now() });
      showToast("Upscaled to 4K!", 'success');
    } catch (error: any) {
      showToast("Upscale failed.", 'error');
    }
  };

  const handleReset = () => {
    setAppState(AppState.IDLE);
    setSelectedImage(null);
    setPreviewUrl(null);
    setSelectedStyle(null);
    setGeneratedResult(null);
  };

  const initiatePayment = () => {
    handleNavigate('Pricing');
  };

  const handleAdminUnlock = () => {
    if (adminCodeInput === '21081981') {
      setIsAdminUnlocked(true);
      showToast("Admin Panel Unlocked", 'success');
    } else {
      showToast("Invalid Admin Passcode", 'error');
    }
  };

  const enablePremiumAccess = () => {
    setPaymentStatus('success');
    setIsPremium(true);
    if (user) {
       const updatedUser = { ...user, isPremium: true };
       setUser(updatedUser);
       localStorage.setItem('krishnalense_active_user', JSON.stringify(updatedUser));
    }
    setTimeout(() => setActiveModal(null), 3000);
  };

  const verifyPayment = () => {
    if (!transactionId || transactionId.length < 10) {
      showToast("Enter valid code.", 'error');
      return;
    }
    setPaymentStatus('processing');
    setTimeout(() => enablePremiumAccess(), 2000);
  };

  const handleNavigate = (section: string) => {
    setActiveTab(section);
    if (appState !== AppState.IDLE && section !== 'Home') handleReset();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col relative overflow-hidden print:bg-white print:text-black">
      <Toast message={toast.message} type={toast.type} isVisible={toast.isVisible} onClose={hideToast} />

      <Header 
        onNavigate={handleNavigate} 
        isPremium={isPremium} 
        user={user} 
        onLogout={handleLogout} 
        onLogin={() => setShowAuth(true)}
        activeTab={activeTab}
      />
      
      {showAuth && (
         <div className="fixed inset-0 z-[100] animate-fade-in">
             <AuthScreen onLogin={handleLogin} onCancel={() => { setShowAuth(false); setPendingFile(null); setPreviewUrl(null); }} />
         </div>
      )}

      <AgenticChat isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />

      {!isChatOpen && (
        <button onClick={() => setIsChatOpen(true)} className="fixed bottom-6 right-6 z-50 p-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-2xl hover:scale-110 transition-transform">
          <Bot className="w-7 h-7" />
        </button>
      )}
      
      <main className="container mx-auto px-4 py-12 max-w-7xl flex-grow relative z-10 print:p-0">
        {appState === AppState.IDLE && (
          <div className="animate-fade-in">
            {activeTab === 'Home' && <UploadSection onImageSelect={handleImageSelect} customPreview={previewUrl} />}
            {activeTab === 'Gallery' && user && <Gallery userId={user.userId} onShowToast={showToast} />}
            {activeTab === 'Tools' && <ExtraTools onShowToast={showToast} />}
            {activeTab === 'Project Report' && <ProjectReport />}
            {activeTab === 'Pricing' && (
                <div className="flex items-center justify-center min-h-[60vh]">
                    <div className="w-full max-w-md bg-slate-800 border border-slate-700 rounded-3xl p-8 shadow-2xl">
                        <PaymentContent paymentStatus={paymentStatus} transactionId={transactionId} setTransactionId={setTransactionId} verifyPayment={verifyPayment} onPaymentSuccess={enablePremiumAccess} user={user} onShowToast={showToast} />
                    </div>
                </div>
            )}
            {activeTab === 'Policy Document' && <div className="text-center py-20 text-slate-400">Policy documentation available in report section.</div>}
            {activeTab === 'Information' && (
                <div className="max-w-4xl mx-auto space-y-12">
                   <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 text-center">
                      <h2 className="text-3xl font-bold mb-4">Dr. Krishna Karoo</h2>
                      <p className="text-slate-400">Assistant Professor, Gondwana University. Pioneer in AI-driven education tools.</p>
                   </div>
                </div>
            )}
          </div>
        )}

        {appState === AppState.SELECTING_STYLE && selectedImage && previewUrl && selectedStyle && (
          <StyleSelector selectedStyle={selectedStyle} onSelect={handleStyleSelect} onConfirm={handleStyleConfirm} onBack={handleReset} previewImage={previewUrl} isPremium={isPremium} />
        )}

        {appState === AppState.GENERATING && <LoadingState />}

        {appState === AppState.SUCCESS && generatedResult && selectedStyle && previewUrl && (
          <ResultDisplay originalImage={previewUrl} generatedImage={generatedResult} selectedStyle={selectedStyle} onReset={handleReset} onUpscale={handleUpscale} isPremium={isPremium} onShowToast={showToast} />
        )}

        {appState === AppState.ERROR && (
          <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
             <AlertTriangle className="w-16 h-16 text-red-500 mb-4" />
             <h3 className="text-2xl font-bold">Failed to Generate</h3>
             <p className="text-slate-400 mb-8">{errorMessage}</p>
             <button onClick={handleReset} className="px-8 py-3 bg-white text-slate-900 rounded-xl font-bold">Try Again</button>
          </div>
        )}
      </main>

      <footer className="w-full border-t border-white/5 py-8 mt-auto text-center opacity-50">
           <p className="text-sm">&copy; 2024 KrishnaLense.AI • Gondwana University</p>
      </footer>
    </div>
  );
};
