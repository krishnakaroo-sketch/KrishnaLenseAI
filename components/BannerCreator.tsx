
import React, { useState, useRef, useEffect } from 'react';
import { Download, Image as ImageIcon, Type, User, Briefcase, Layout, Palette, Upload, RefreshCw, Layers, Share2, Sparkles, Loader2, Camera, ChevronDown, Calendar, Gift, Flag, Star, Wand2, Check } from 'lucide-react';
import { Logo } from './Logo';
import { UserProfile } from '../types';
import { HEADSHOT_STYLES } from '../constants';
import { generateHeadshot } from '../services/geminiService';

interface BannerCreatorProps {
  user: UserProfile | null;
  onShowToast: (msg: string, type: 'success' | 'error' | 'info') => void;
}

type BannerCategory = 'Festivals' | 'National Days' | 'Special Days' | 'Occasions' | 'Professional';

interface BannerTheme {
  id: string;
  name: string;
  category: BannerCategory;
  bgImage: string;
  overlay: string;
  textColor: string;
  accentColor: string;
  font: string;
  badgeStyle: string;
  defaultHeadline?: string;
  defaultSubtext?: string;
}

const BANNER_THEMES: BannerTheme[] = [
  // --- FESTIVALS ---
  {
    id: 'diwali',
    name: 'Diwali',
    category: 'Festivals',
    bgImage: 'https://images.unsplash.com/photo-1510672981848-a1c4f1cb5ccf?auto=format&fit=crop&w=1200&q=80',
    overlay: 'bg-gradient-to-t from-orange-900/90 via-red-900/40 to-transparent',
    textColor: 'text-amber-100',
    accentColor: 'text-yellow-400',
    font: 'font-serif',
    badgeStyle: 'bg-gradient-to-r from-orange-600 to-red-600 shadow-lg border border-yellow-500/30 text-white',
    defaultHeadline: 'Happy Diwali',
    defaultSubtext: 'May the festival of lights bring joy, prosperity, and happiness to you and your family.'
  },
  {
    id: 'holi',
    name: 'Holi',
    category: 'Festivals',
    bgImage: 'https://images.unsplash.com/photo-1583096114844-065dc6726220?auto=format&fit=crop&w=1200&q=80',
    overlay: 'bg-gradient-to-br from-pink-900/80 via-purple-900/40 to-yellow-900/40',
    textColor: 'text-white',
    accentColor: 'text-pink-300',
    font: 'font-sans font-black',
    badgeStyle: 'bg-white/20 backdrop-blur border border-white/30 text-white shadow-xl',
    defaultHeadline: 'Happy Holi',
    defaultSubtext: 'Wishing you a vibrant celebration of colors, joy, and togetherness.'
  },
  {
    id: 'eid',
    name: 'Eid Mubarak',
    category: 'Festivals',
    bgImage: 'https://images.unsplash.com/photo-1534349762913-96c87130f6aa?auto=format&fit=crop&w=1200&q=80',
    overlay: 'bg-gradient-to-t from-emerald-950/90 via-teal-900/60 to-transparent',
    textColor: 'text-emerald-50',
    accentColor: 'text-emerald-400',
    font: 'font-serif',
    badgeStyle: 'bg-emerald-900/80 border border-emerald-500/30 text-emerald-100',
    defaultHeadline: 'Eid Mubarak',
    defaultSubtext: 'May this special day bring peace, happiness, and prosperity to everyone.'
  },
  {
    id: 'christmas',
    name: 'Christmas',
    category: 'Festivals',
    bgImage: 'https://images.unsplash.com/photo-1543258103-a62bdc069871?auto=format&fit=crop&w=1200&q=80',
    overlay: 'bg-gradient-to-b from-red-900/80 to-green-900/80',
    textColor: 'text-white',
    accentColor: 'text-green-300',
    font: 'font-serif',
    badgeStyle: 'bg-red-800/80 border border-green-500/30 text-white',
    defaultHeadline: 'Merry Christmas',
    defaultSubtext: 'Wishing you a season of blessings, peace, and joy.'
  },
  {
    id: 'ganesh',
    name: 'Ganesh Chaturthi',
    category: 'Festivals',
    bgImage: 'https://images.unsplash.com/photo-1567591414240-e13630603713?auto=format&fit=crop&w=1200&q=80',
    overlay: 'bg-gradient-to-t from-orange-900/90 to-transparent',
    textColor: 'text-orange-50',
    accentColor: 'text-yellow-400',
    font: 'font-serif',
    badgeStyle: 'bg-orange-700/90 border-l-4 border-yellow-500 text-white',
    defaultHeadline: 'Ganpati Bappa Morya',
    defaultSubtext: 'May Lord Ganesha remove all obstacles and bless you with wisdom and success.'
  },
  {
    id: 'navratri',
    name: 'Navratri',
    category: 'Festivals',
    bgImage: 'https://images.unsplash.com/photo-1634913564998-d74828362f79?auto=format&fit=crop&w=1200&q=80',
    overlay: 'bg-gradient-to-r from-purple-900/90 to-pink-900/50',
    textColor: 'text-white',
    accentColor: 'text-pink-400',
    font: 'font-sans',
    badgeStyle: 'bg-purple-800/80 border border-pink-500/50 text-white',
    defaultHeadline: 'Happy Navratri',
    defaultSubtext: 'Celebrating the nine nights of devotion, dance, and divinity.'
  },

  // --- NATIONAL DAYS ---
  {
    id: 'independence',
    name: 'Independence Day',
    category: 'National Days',
    bgImage: 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=1200&q=80',
    overlay: 'bg-gradient-to-br from-orange-600/90 via-white/20 to-green-600/90',
    textColor: 'text-slate-900',
    accentColor: 'text-blue-700',
    font: 'font-serif',
    badgeStyle: 'bg-white/95 shadow-xl border-l-4 border-orange-500 text-slate-900',
    defaultHeadline: 'Happy Independence Day',
    defaultSubtext: 'Saluting the brave heroes who gave us freedom. Jai Hind!'
  },
  {
    id: 'republic',
    name: 'Republic Day',
    category: 'National Days',
    bgImage: 'https://images.unsplash.com/photo-1562327367-27b0b2b872b2?auto=format&fit=crop&w=1200&q=80',
    overlay: 'bg-gradient-to-t from-blue-900/80 to-transparent',
    textColor: 'text-white',
    accentColor: 'text-orange-400',
    font: 'font-serif',
    badgeStyle: 'bg-blue-900/90 border border-white/20 text-white',
    defaultHeadline: 'Happy Republic Day',
    defaultSubtext: 'Celebrating the spirit of unity and democracy. Vande Mataram.'
  },
  {
    id: 'gandhi',
    name: 'Gandhi Jayanti',
    category: 'National Days',
    bgImage: 'https://images.unsplash.com/photo-1601655555276-f36b69493979?auto=format&fit=crop&w=1200&q=80',
    overlay: 'bg-stone-900/60',
    textColor: 'text-white',
    accentColor: 'text-orange-300',
    font: 'font-serif italic',
    badgeStyle: 'bg-stone-800/90 border border-orange-500/30 text-stone-100',
    defaultHeadline: 'Gandhi Jayanti',
    defaultSubtext: '"Be the change that you wish to see in the world."'
  },

  // --- SPECIAL DAYS ---
  {
    id: 'yoga',
    name: 'Intl Yoga Day',
    category: 'Special Days',
    bgImage: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1200&q=80',
    overlay: 'bg-green-900/40',
    textColor: 'text-emerald-950',
    accentColor: 'text-emerald-700',
    font: 'font-sans font-light',
    badgeStyle: 'bg-white/90 border-b-4 border-emerald-500 text-emerald-900 shadow-lg',
    defaultHeadline: 'International Yoga Day',
    defaultSubtext: 'Yoga is the journey of the self, through the self, to the self.'
  },
  {
    id: 'women',
    name: 'Womens Day',
    category: 'Special Days',
    bgImage: 'https://images.unsplash.com/photo-1485230405346-71acb9518d9c?auto=format&fit=crop&w=1200&q=80',
    overlay: 'bg-pink-900/30',
    textColor: 'text-pink-950',
    accentColor: 'text-pink-600',
    font: 'font-sans font-bold',
    badgeStyle: 'bg-white/90 border-l-4 border-pink-500 text-pink-900',
    defaultHeadline: 'Happy Women\'s Day',
    defaultSubtext: 'Celebrating the elegance, strength, and grace of womanhood.'
  },
  {
    id: 'environment',
    name: 'Environment Day',
    category: 'Special Days',
    bgImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80',
    overlay: 'bg-gradient-to-t from-green-900/90 to-transparent',
    textColor: 'text-green-50',
    accentColor: 'text-lime-400',
    font: 'font-sans',
    badgeStyle: 'bg-green-800/90 border border-lime-400/30 text-white',
    defaultHeadline: 'World Environment Day',
    defaultSubtext: 'Let’s nurture nature to have a nurturing future. Go Green.'
  },
  {
    id: 'teacher',
    name: 'Teachers Day',
    category: 'Special Days',
    bgImage: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80',
    overlay: 'bg-blue-900/80',
    textColor: 'text-white',
    accentColor: 'text-yellow-400',
    font: 'font-serif',
    badgeStyle: 'bg-blue-800/90 border border-white/20 text-white',
    defaultHeadline: 'Happy Teachers\' Day',
    defaultSubtext: 'Thank you for inspiring hope, igniting the imagination, and instilling a love of learning.'
  },

  // --- OCCASIONS ---
  {
    id: 'birthday_fun',
    name: 'Birthday Fun',
    category: 'Occasions',
    bgImage: 'https://images.unsplash.com/photo-1530103862676-de3c9da59af7?auto=format&fit=crop&w=1200&q=80',
    overlay: 'bg-gradient-to-b from-purple-900/80 to-pink-900/80',
    textColor: 'text-white',
    accentColor: 'text-pink-300',
    font: 'font-sans font-black',
    badgeStyle: 'bg-white text-purple-900 shadow-xl rounded-full px-6',
    defaultHeadline: 'Happy Birthday!',
    defaultSubtext: 'Wishing you a day filled with laughter, love, and your favorite things.'
  },
  {
    id: 'birthday_elegant',
    name: 'Birthday Elegant',
    category: 'Occasions',
    bgImage: 'https://images.unsplash.com/photo-1467810563316-b5476525c0f9?auto=format&fit=crop&w=1200&q=80',
    overlay: 'bg-black/70',
    textColor: 'text-amber-100',
    accentColor: 'text-amber-400',
    font: 'font-serif italic',
    badgeStyle: 'bg-black/80 border border-amber-500/50 text-amber-100',
    defaultHeadline: 'Birthday Wishes',
    defaultSubtext: 'May your year ahead be as bright and beautiful as you are.'
  },
  {
    id: 'congrats',
    name: 'Congratulations',
    category: 'Occasions',
    bgImage: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=80',
    overlay: 'bg-blue-900/80',
    textColor: 'text-white',
    accentColor: 'text-cyan-300',
    font: 'font-sans font-bold',
    badgeStyle: 'bg-blue-800/90 border border-cyan-400/30 text-white',
    defaultHeadline: 'Congratulations!',
    defaultSubtext: 'So happy to hear your good news. You deserve all the success!'
  },

  // --- PROFESSIONAL ---
  {
    id: 'corporate',
    name: 'Corporate Blue',
    category: 'Professional',
    bgImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    overlay: 'bg-gradient-to-r from-slate-900/95 to-blue-900/80',
    textColor: 'text-white',
    accentColor: 'text-blue-400',
    font: 'font-sans',
    badgeStyle: 'bg-white/10 backdrop-blur-md border-l-4 border-blue-500',
    defaultHeadline: 'Grand Event',
    defaultSubtext: 'Join us for a day of innovation, networking, and growth.'
  },
  {
    id: 'tech',
    name: 'Tech Summit',
    category: 'Professional',
    bgImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    overlay: 'bg-indigo-950/90',
    textColor: 'text-cyan-50',
    accentColor: 'text-cyan-400',
    font: 'font-mono',
    badgeStyle: 'bg-indigo-900/80 border border-cyan-500/50 text-cyan-100',
    defaultHeadline: 'Tech Summit 2024',
    defaultSubtext: 'Exploring the future of Artificial Intelligence and Cloud Computing.'
  },
  {
    id: 'quote',
    name: 'Quote / Thought',
    category: 'Professional',
    bgImage: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=1200&q=80',
    overlay: 'bg-black/80',
    textColor: 'text-gray-100',
    accentColor: 'text-gray-400',
    font: 'font-serif italic',
    badgeStyle: 'bg-gray-800/90 border-t border-gray-500/50 text-gray-200',
    defaultHeadline: 'Thought of the Day',
    defaultSubtext: '"Success is not final, failure is not fatal: It is the courage to continue that counts."'
  },
  {
    id: 'hiring',
    name: 'We Are Hiring',
    category: 'Professional',
    bgImage: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80',
    overlay: 'bg-yellow-500/90',
    textColor: 'text-black',
    accentColor: 'text-slate-800',
    font: 'font-sans font-black',
    badgeStyle: 'bg-black text-white shadow-xl',
    defaultHeadline: 'WE ARE HIRING',
    defaultSubtext: 'Join our team! We are looking for talented individuals to grow with us.'
  }
];

// Styles to suggest for pose generation
const POSE_STYLES = HEADSHOT_STYLES.filter(s => 
  s.category === 'Professional' || 
  s.category === 'Political' ||
  s.id === 'casual-outdoor'
);

const CATEGORIES: BannerCategory[] = ['Festivals', 'National Days', 'Special Days', 'Occasions', 'Professional'];

export const BannerCreator: React.FC<BannerCreatorProps> = ({ user, onShowToast }) => {
  // Content State
  const [headline, setHeadline] = useState('Happy Diwali');
  const [subtext, setSubtext] = useState('May the festival of lights bring joy, prosperity, and happiness to you and your family.');
  const [footerText, setFooterText] = useState(new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }));
  
  // Branding State
  const [uploaderName, setUploaderName] = useState(user?.name || 'Dr. Krishna Karoo');
  const [designation, setDesignation] = useState('Founder & Project Lead');
  
  // Images
  const [uploaderImage, setUploaderImage] = useState<string | null>(null);
  const [selfieFile, setSelfieFile] = useState<File | null>(null);
  const [customBg, setCustomBg] = useState<string | null>(null);
  
  // Selection State
  const [activeCategory, setActiveCategory] = useState<BannerCategory>('Festivals');
  const [activeThemeId, setActiveThemeId] = useState('diwali');
  const [activePoseId, setActivePoseId] = useState('profile-standing-arms-crossed');
  const [isThemeDropdownOpen, setIsThemeDropdownOpen] = useState(false);
  
  // Processing State
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPoseGenerating, setIsPoseGenerating] = useState(false);

  const activeTheme = BANNER_THEMES.find(t => t.id === activeThemeId) || BANNER_THEMES[0];
  const fileInputRef = useRef<HTMLInputElement>(null);
  const bgInputRef = useRef<HTMLInputElement>(null);

  // Set default placeholder for uploader if none
  useEffect(() => {
      if (!uploaderImage) {
          setUploaderImage("https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80");
      }
  }, []);

  const handleDownload = async () => {
    setIsGenerating(true);
    const element = document.getElementById('banner-preview');
    if (!element) return;

    try {
        const html2canvas = (await import('html2canvas')).default;
        
        await document.fonts.ready;

        const canvas = await html2canvas(element, {
            scale: 2, 
            useCORS: true,
            logging: false,
            backgroundColor: null,
            allowTaint: true
        });

        const link = document.createElement('a');
        link.download = `KrishnaLense_${activeTheme.id}_Banner.png`;
        link.href = canvas.toDataURL('image/png', 1.0);
        link.click();
        onShowToast("Banner downloaded successfully!", 'success');
    } catch (e) {
        console.error("Banner generation failed", e);
        onShowToast("Failed to generate banner.", 'error');
    } finally {
        setIsGenerating(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'uploader' | 'bg') => {
    if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        const url = URL.createObjectURL(file);
        
        if (type === 'uploader') {
            setSelfieFile(file); // Store raw file for AI generation
            setUploaderImage(url); // Set preview
        } else {
            setCustomBg(url);
        }
    }
  };

  const handleGeneratePose = async () => {
    if (!selfieFile) {
        onShowToast("Please upload a selfie first to generate a pose.", 'error');
        fileInputRef.current?.click();
        return;
    }

    const style = POSE_STYLES.find(s => s.id === activePoseId);
    if (!style) return;

    setIsPoseGenerating(true);
    try {
        const generatedUrl = await generateHeadshot(selfieFile, style.promptModifier);
        setUploaderImage(generatedUrl);
        onShowToast("AI Pose generated successfully! Positioned in badge.", 'success');
    } catch (e: any) {
        console.error(e);
        onShowToast("Failed to generate pose. Try again.", 'error');
    } finally {
        setIsPoseGenerating(false);
    }
  };

  const handleGenerateBanner = async () => {
    setIsGenerating(true); // Banner "Generation" visual state
    
    try {
      if (selfieFile) {
          setIsPoseGenerating(true);
          const style = POSE_STYLES.find(s => s.id === activePoseId) || POSE_STYLES[0];
          const generatedUrl = await generateHeadshot(selfieFile, style.promptModifier);
          setUploaderImage(generatedUrl);
          setIsPoseGenerating(false);
      }
      
      onShowToast("Banner Generated Successfully!", 'success');
    } catch (e) {
      console.error(e);
      onShowToast("Failed to generate banner content. Please try again.", 'error');
      setIsPoseGenerating(false);
    } finally {
      setIsGenerating(false);
    }
  };

  const getFilteredThemes = () => {
      return BANNER_THEMES.filter(t => t.category === activeCategory);
  };

  return (
    <div className="min-h-screen bg-slate-950 py-8 px-4 md:px-8 animate-fade-in">
        <div className="max-w-7xl mx-auto">
            
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
                <div>
                    <h1 className="text-4xl font-black text-white flex items-center gap-3">
                        <Layers className="w-8 h-8 text-blue-500" />
                        Smart Banner Studio
                    </h1>
                    <p className="text-slate-400 mt-2">Create festival wishes, day specials, and corporate creatives with one click.</p>
                </div>
                <div className="flex gap-3">
                    <button 
                        onClick={() => {
                            setHeadline('Title Here');
                            setSubtext('Add your descriptive text here.');
                            setCustomBg(null);
                        }}
                        className="px-4 py-3 rounded-xl font-bold bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors border border-slate-700"
                    >
                        <RefreshCw className="w-5 h-5" />
                    </button>
                    <button 
                        onClick={handleDownload}
                        disabled={isGenerating || isPoseGenerating}
                        className="px-6 py-3 rounded-xl font-bold bg-slate-800 text-white border border-slate-600 hover:bg-slate-700 transition-all flex items-center gap-2"
                    >
                        <Download className="w-5 h-5" />
                        Download
                    </button>
                </div>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
                
                {/* --- LEFT: CONTROLS --- */}
                <div className="lg:col-span-4 space-y-6">
                    
                    {/* Identity & Pose Generator */}
                    <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-5 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
                        
                        <div className="flex items-center gap-2 mb-2 text-slate-300 font-bold uppercase text-xs tracking-wider relative z-10">
                            <User className="w-4 h-4 text-blue-400" /> Identity & AI Pose
                        </div>
                        
                        <div className="flex flex-col gap-4 relative z-10">
                            {/* AI Pose Generator Controls */}
                            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                                <div className="flex gap-3 items-center mb-3">
                                    <div className="relative group cursor-pointer shrink-0" onClick={() => fileInputRef.current?.click()}>
                                        <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-slate-600 group-hover:border-blue-500 transition-colors relative bg-slate-800">
                                            <img src={uploaderImage || ''} className="w-full h-full object-cover" />
                                            {isPoseGenerating && (
                                                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                                                    <Loader2 className="w-6 h-6 text-blue-400 animate-spin" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="absolute bottom-0 right-0 bg-blue-600 p-1 rounded-full border border-slate-800">
                                            <Camera className="w-3 h-3 text-white" />
                                        </div>
                                        <input type="file" ref={fileInputRef} onChange={(e) => handleImageUpload(e, 'uploader')} className="hidden" accept="image/*" />
                                    </div>
                                    <div className="flex-1">
                                        <label className="text-[10px] text-slate-400 font-bold uppercase mb-1 block">Select AI Pose</label>
                                        <div className="relative">
                                            <select 
                                                value={activePoseId}
                                                onChange={(e) => setActivePoseId(e.target.value)}
                                                className="w-full appearance-none bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white text-xs focus:border-blue-500 outline-none cursor-pointer"
                                            >
                                                {POSE_STYLES.map(style => (
                                                    <option key={style.id} value={style.id}>{style.name}</option>
                                                ))}
                                            </select>
                                            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-500 pointer-events-none" />
                                        </div>
                                        <button 
                                            onClick={handleGeneratePose}
                                            disabled={isPoseGenerating}
                                            className="mt-2 text-[10px] font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1 disabled:opacity-50"
                                        >
                                            <Sparkles className="w-3 h-3" /> {selfieFile ? "Generate New Pose" : "Upload Selfie to Generate"}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Text Details */}
                            <div className="space-y-2">
                                <input 
                                    type="text"
                                    value={uploaderName}
                                    onChange={(e) => setUploaderName(e.target.value)}
                                    placeholder="Your Name"
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2.5 text-white text-sm focus:border-blue-500 outline-none"
                                />
                                <input 
                                    type="text"
                                    value={designation}
                                    onChange={(e) => setDesignation(e.target.value)}
                                    placeholder="Designation"
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2.5 text-slate-400 text-xs focus:border-blue-500 outline-none"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Theme Selector */}
                    <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl">
                        <div className="flex items-center gap-2 mb-4 text-slate-300 font-bold uppercase text-xs tracking-wider">
                            <Palette className="w-4 h-4 text-purple-400" /> Select Theme
                        </div>
                        
                        {/* Categories */}
                        <div className="flex overflow-x-auto pb-2 gap-2 mb-4 custom-scrollbar">
                            {CATEGORIES.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${activeCategory === cat ? 'bg-purple-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        {/* Themes Dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setIsThemeDropdownOpen(!isThemeDropdownOpen)}
                                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 flex items-center justify-between text-white text-sm font-bold focus:border-purple-500 outline-none transition-all hover:bg-slate-900"
                            >
                                <div className="flex items-center gap-3 overflow-hidden">
                                    <div className="w-10 h-10 rounded-lg overflow-hidden relative shrink-0 border border-slate-600">
                                        <img src={activeTheme.bgImage} className="w-full h-full object-cover" />
                                        <div className={`absolute inset-0 ${activeTheme.overlay}`}></div>
                                    </div>
                                    <span className="truncate">{activeTheme.name}</span>
                                </div>
                                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isThemeDropdownOpen ? 'rotate-180' : ''}`} />
                            </button>

                            {isThemeDropdownOpen && (
                                <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl z-20 max-h-[300px] overflow-y-auto custom-scrollbar p-1">
                                    {getFilteredThemes().map(t => (
                                        <button
                                            key={t.id}
                                            onClick={() => {
                                                setActiveThemeId(t.id);
                                                setHeadline(t.defaultHeadline || t.name);
                                                setSubtext(t.defaultSubtext || '');
                                                setCustomBg(null);
                                                setIsThemeDropdownOpen(false);
                                            }}
                                            className={`w-full flex items-center gap-3 p-2 rounded-lg transition-colors ${activeThemeId === t.id ? 'bg-purple-600/20 border border-purple-500/50' : 'hover:bg-slate-800'}`}
                                        >
                                            <div className="w-10 h-10 rounded-lg overflow-hidden relative shrink-0 border border-slate-600">
                                                <img src={t.bgImage} className="w-full h-full object-cover" />
                                                <div className={`absolute inset-0 ${t.overlay}`}></div>
                                            </div>
                                            <div className="text-left flex-1 min-w-0">
                                                <p className={`text-sm font-bold truncate ${activeThemeId === t.id ? 'text-purple-300' : 'text-slate-200'}`}>{t.name}</p>
                                            </div>
                                            {activeThemeId === t.id && <Check className="w-4 h-4 text-purple-400 ml-auto mr-2 shrink-0" />}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="mt-4 pt-4 border-t border-slate-800">
                            <button 
                                onClick={() => bgInputRef.current?.click()}
                                className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-2 border border-slate-700"
                            >
                                <Upload className="w-3 h-3" /> Upload Custom Background
                            </button>
                            <input type="file" ref={bgInputRef} onChange={(e) => handleImageUpload(e, 'bg')} className="hidden" accept="image/*" />
                        </div>
                    </div>

                    {/* Text Content */}
                    <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4 shadow-xl">
                        <div className="flex items-center gap-2 mb-2 text-slate-300 font-bold uppercase text-xs tracking-wider">
                            <Type className="w-4 h-4 text-green-400" /> Edit Text
                        </div>
                        <div>
                            <label className="text-[10px] text-slate-500 mb-1 block uppercase font-bold">Headline</label>
                            <textarea 
                                value={headline} 
                                onChange={(e) => setHeadline(e.target.value)} 
                                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white text-sm focus:border-blue-500 outline-none font-bold resize-none"
                                rows={2}
                            />
                        </div>
                        <div>
                            <label className="text-[10px] text-slate-500 mb-1 block uppercase font-bold">Message</label>
                            <textarea 
                                value={subtext} 
                                onChange={(e) => setSubtext(e.target.value)} 
                                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-slate-300 text-sm focus:border-blue-500 outline-none resize-none"
                                rows={3}
                            />
                        </div>
                        <div>
                            <label className="text-[10px] text-slate-500 mb-1 block uppercase font-bold">Footer / Date</label>
                            <input 
                                type="text"
                                value={footerText} 
                                onChange={(e) => setFooterText(e.target.value)} 
                                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-slate-300 text-xs focus:border-blue-500 outline-none"
                            />
                        </div>
                    </div>

                    {/* MAIN ACTION BUTTON */}
                    <button
                        onClick={handleGenerateBanner}
                        disabled={isGenerating || isPoseGenerating}
                        className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold shadow-lg hover:shadow-blue-600/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isGenerating || isPoseGenerating ? (
                            <Loader2 className="w-6 h-6 animate-spin" />
                        ) : (
                            <Wand2 className="w-6 h-6" />
                        )}
                        {isGenerating || isPoseGenerating ? "Generating..." : "Generate Banner"}
                    </button>

                </div>

                {/* --- RIGHT: LIVE PREVIEW --- */}
                <div className="lg:col-span-8 flex flex-col items-center sticky top-24">
                    <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl relative">
                        {/* THE BANNER CANVAS (1080x1080 Aspect Ratio visually scaling) */}
                        <div 
                            id="banner-preview"
                            className="relative overflow-hidden shadow-2xl bg-black"
                            style={{ width: '600px', height: '600px' }} // Fixed size for consistent preview, scales in export
                        >
                            {/* Background Image */}
                            <img 
                                src={customBg || activeTheme.bgImage} 
                                className="absolute inset-0 w-full h-full object-cover"
                                alt="Banner Background"
                            />
                            
                            {/* Overlay */}
                            <div className={`absolute inset-0 ${activeTheme.overlay}`}></div>

                            {/* Content Layer */}
                            <div className="absolute inset-0 p-12 flex flex-col justify-between z-10">
                                
                                {/* Top Branding (Logo) */}
                                <div className="flex justify-between items-start">
                                    <div className="flex items-center gap-2 opacity-90">
                                        <Logo className={`w-8 h-8 ${activeTheme.id === 'minimal' ? 'text-blue-600' : 'text-white'}`} disableAnimation />
                                        <span className={`font-bold tracking-tight ${activeTheme.id === 'minimal' ? 'text-slate-900' : 'text-white'}`}>KrishnaLense.AI</span>
                                    </div>
                                    <div className={`text-xs font-bold uppercase tracking-widest border px-2 py-1 rounded ${activeTheme.id === 'minimal' ? 'border-slate-900 text-slate-900' : 'border-white/30 text-white/80'}`}>
                                        {footerText}
                                    </div>
                                </div>

                                {/* Main Text */}
                                <div className="space-y-6 mt-10">
                                    <h2 className={`text-5xl font-black leading-tight ${activeTheme.font} ${activeTheme.textColor} drop-shadow-lg`}>
                                        {headline}
                                    </h2>
                                    <p className={`text-xl leading-relaxed opacity-90 max-w-md ${activeTheme.font} ${activeTheme.id === 'minimal' ? 'text-slate-600' : 'text-slate-100'}`}>
                                        {subtext}
                                    </p>
                                    <div className={`h-1.5 w-24 ${activeTheme.id === 'minimal' ? 'bg-blue-500' : 'bg-white/50'} rounded-full`}></div>
                                </div>

                                {/* BOTTOM RIGHT: UPLOADER BADGE */}
                                <div className="flex justify-end mt-auto pt-8">
                                    <div className={`flex items-center gap-4 p-3 pr-6 rounded-l-2xl rounded-tr-2xl backdrop-blur-md transition-all ${activeTheme.badgeStyle} min-w-[250px]`}>
                                        <div className="relative shrink-0">
                                            <div className="w-16 h-16 rounded-full p-1 border-2 border-white/20 overflow-hidden bg-white/10 shadow-inner">
                                                <img 
                                                    src={uploaderImage || ''} 
                                                    className="w-full h-full rounded-full object-cover" 
                                                    alt="Uploader"
                                                />
                                            </div>
                                            {/* Verified Tick */}
                                            <div className="absolute -bottom-1 -right-1 bg-blue-500 text-white rounded-full p-0.5 border-2 border-white">
                                                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                                            </div>
                                        </div>
                                        
                                        <div className="flex flex-col text-left overflow-hidden">
                                            <span className="text-[10px] uppercase tracking-widest opacity-80 font-bold mb-0.5">Warm Regards</span>
                                            <span className={`text-lg font-bold leading-none truncate ${activeTheme.id === 'minimal' ? 'text-slate-900' : 'text-white'}`}>
                                                {uploaderName}
                                            </span>
                                            <span className={`text-xs font-medium mt-1 truncate ${activeTheme.accentColor}`}>
                                                {designation}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                            </div>

                            {/* Decorative Elements based on theme */}
                            {activeTheme.id === 'festive' && (
                                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-yellow-500/20 to-transparent rounded-bl-full pointer-events-none blur-3xl"></div>
                            )}
                            {activeTheme.category === 'Occasions' && (
                                <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-pink-500/20 to-transparent pointer-events-none blur-3xl"></div>
                            )}
                            {activeTheme.id === 'independence' && (
                                <div className="absolute top-0 w-full h-2 bg-gradient-to-r from-orange-500 via-white to-green-500"></div>
                            )}

                        </div>
                    </div>
                    <p className="mt-4 text-slate-500 text-sm font-medium">1080x1080px (Square)</p>
                </div>

            </div>
        </div>
    </div>
  );
};
