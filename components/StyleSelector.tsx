
import React, { useRef, useState, useMemo } from 'react';
import { HEADSHOT_STYLES } from '../constants';
import { StyleOption, StyleCategory } from '../types';
import { Briefcase, Building2, Sun, Camera, Coffee, Monitor, Check, ArrowRight, Hammer, PartyPopper, Landmark, Shirt, TreeDeciduous, Cpu, Flower2, Crown, ImagePlus, Upload, Stethoscope, Home, HardHat, User, AlertTriangle, BookOpen, GraduationCap, Laptop, Palette, Moon, Feather, Shield, Award, Plane, Flame, Sparkles, Heart, Church, Sunrise, Film, Scale, Ruler, LineChart, Flag, Mic2, Megaphone, Gem, Trophy, ChefHat, PenTool, Brush, Gamepad2, Hand, Bike, Target, Zap, Flower, Anchor, Star, Hexagon, Watch, Leaf, Sprout, Dumbbell, MapPin, Car, Wine, Music, Disc, Eye, Droplets, Grid, Search, Settings, Smile, TrendingUp, GlassWater, MoveVertical, Armchair, Rocket, School, Speaker, Footprints, CloudRain, Snowflake, Gift, Waves, ArrowLeft, Users, CloudLightning, Mountain, Tent, Ghost, Skull, Umbrella, PersonStanding, Scissors } from 'lucide-react';

interface StyleSelectorProps {
  selectedStyle: StyleOption;
  onSelect: (style: StyleOption) => void;
  onConfirm: () => void;
  onBack?: () => void;
  previewImage: string;
  isPremium?: boolean;
}

// Icon Mapping
const IconMap: Record<string, React.ElementType> = {
  Briefcase, Building2, Sun, Camera, Coffee, Monitor, Hammer, PartyPopper, Landmark, Shirt,
  TreeDeciduous, Cpu, Flower2, Crown, Stethoscope, Home, HardHat, User, BookOpen,
  GraduationCap, Laptop, Palette, Moon, Feather, Shield, Award, Plane, Flame, Sparkles,
  Heart, Church, Sunrise, Film, Scale, Ruler, LineChart, Flag, Mic2, Megaphone, Gem,
  Trophy, ChefHat, PenTool, Brush, Gamepad2, Hand, Bike, Target, Zap, Flower, Anchor,
  Star, Hexagon, Watch, Leaf, Sprout, Dumbbell, MapPin, Car, Wine, Music, Disc, Eye,
  Droplets, Grid, Search, Settings, Smile, TrendingUp, GlassWater, MoveVertical, Armchair,
  Rocket, School, Speaker, Footprints, CloudRain, Snowflake, Gift, Waves, Users, CloudLightning,
  Mountain, Tent, Ghost, Skull, Umbrella, PersonStanding, Scissors, ImagePlus
};

const CATEGORIES: StyleCategory[] = ['Professional', 'Political', 'Casual', 'Formal Events', 'Cultural', 'Festivals', 'Couples', 'Divine', 'Creative', 'Seating', 'Standing', 'Special Occasions'];

export const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyle, onSelect, onConfirm, onBack, previewImage, isPremium = false }) => {
  const [activeCategory, setActiveCategory] = useState<StyleCategory>('Professional');
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [customBgFile, setCustomBgFile] = useState<File | null>(null);

  const filteredStyles = useMemo(() => {
    return HEADSHOT_STYLES.filter(style => style.category === activeCategory);
  }, [activeCategory]);

  const handleCustomBgUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setCustomBgFile(file);
      
      // Create a temporary custom style object
      const customStyle: StyleOption = {
        id: 'custom-bg',
        name: 'Custom Background',
        category: activeCategory,
        description: 'Your uploaded background image',
        promptModifier: 'professional portrait, keeping original background provided in input image',
        iconName: 'ImagePlus',
        colorFrom: 'from-gray-500',
        colorTo: 'to-gray-700',
        previewUrl: URL.createObjectURL(file),
        customBackground: file,
        isPremium: true
      };
      
      onSelect(customStyle);
    }
  };

  // Defensive check: If selectedStyle is null, do not render to prevent "Cannot read properties of null"
  if (!selectedStyle) return null;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 lg:px-0 flex flex-col lg:flex-row gap-8 items-start h-full relative">
      
      {/* Left: Preview Panel (Hidden on Mobile if sticky bar is active, visible on Desktop) */}
      <div className="w-full lg:w-1/3 lg:sticky lg:top-24 flex flex-col gap-6 animate-fade-in-up">
        
        {/* Back Button for Mobile/Tablet context mainly, but visible always */}
        {onBack && (
            <button 
                onClick={onBack}
                className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-2 md:hidden"
            >
                <ArrowLeft className="w-4 h-4" /> Back to Upload
            </button>
        )}

        <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-slate-800 bg-slate-900 aspect-[4/5] group">
          {/* Main Image */}
          <img 
            src={previewImage} 
            alt="Preview" 
            className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-all duration-500 scale-105 group-hover:scale-100" 
          />
          
          {/* Overlay Gradient - Safe access to colorFrom */}
          <div className={`absolute inset-0 bg-gradient-to-t ${selectedStyle.colorFrom ? selectedStyle.colorFrom.replace('from-', 'from-') : 'from-slate-900'}/40 via-transparent to-slate-900/80 mix-blend-overlay transition-all duration-500`}></div>
          
          {/* Style Badge */}
          <div className="absolute top-6 left-6 right-6 flex justify-between items-start">
             <div className={`bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-2xl flex items-center gap-2 shadow-lg`}>
                {selectedStyle.isPremium && !isPremium ? (
                   <div className="bg-amber-500 text-black p-1 rounded-full"><Crown className="w-3 h-3" /></div>
                ) : (
                   <div className="bg-green-500 text-white p-1 rounded-full"><Check className="w-3 h-3" /></div>
                )}
                <span className="text-white font-bold text-sm tracking-wide">{selectedStyle.category}</span>
             </div>
          </div>

          {/* Bottom Info - Title & Description Only */}
          <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent">
             <h3 className="text-3xl font-black text-white mb-2 leading-tight">{selectedStyle.name}</h3>
             <p className="text-slate-300 text-sm leading-relaxed line-clamp-3">{selectedStyle.description}</p>
          </div>
        </div>

        {/* Generate Button - Prominently Placed Below Image */}
        <button 
            onClick={onConfirm}
            className={`w-full py-4 rounded-2xl font-bold text-xl shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group/btn hidden lg:flex
              ${selectedStyle.isPremium && !isPremium 
                ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-amber-900/20' 
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-500 hover:to-indigo-500 shadow-blue-900/20'
              }`}
        >
            {selectedStyle.isPremium && !isPremium ? (
              <>Unlock Premium <Crown className="w-6 h-6 fill-white/20" /></>
            ) : (
              <>Generate Headshot <Sparkles className="w-6 h-6 group-hover/btn:rotate-12 transition-transform" /></>
            )}
        </button>

        {/* Custom Upload Option */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-4 flex items-center justify-between">
           <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-700 rounded-lg text-slate-300">
                 <ImagePlus className="w-5 h-5" />
              </div>
              <div className="text-sm">
                 <p className="text-white font-bold">Custom Background</p>
                 <p className="text-slate-400 text-xs">Use your own image</p>
              </div>
           </div>
           <label className="cursor-pointer bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center gap-2">
              <Upload className="w-3 h-3" /> Upload
              <input type="file" accept="image/*" className="hidden" onChange={handleCustomBgUpload} />
           </label>
        </div>
      </div>

      {/* Right: Style Grid */}
      <div className="flex-1 w-full flex flex-col h-full animate-fade-in-up delay-100 pb-24 lg:pb-0">
        
        {/* Category Tabs & Back Button */}
        <div className="sticky top-20 z-10 bg-slate-900/95 backdrop-blur-xl py-4 -mx-4 px-4 lg:mx-0 lg:px-0 border-b border-slate-800 mb-6 flex gap-4 items-center">
           {onBack && (
                <button 
                    onClick={onBack}
                    className="p-3 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors border border-slate-700 hidden md:flex shrink-0"
                    title="Back to Upload"
                >
                    <ArrowLeft className="w-5 h-5" />
                </button>
           )}
           <div 
             ref={scrollContainerRef}
             className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar snap-x w-full"
           >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all snap-start
                    ${activeCategory === cat 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white border border-slate-700'
                    }`}
                >
                  {cat}
                </button>
              ))}
           </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-3 gap-4 pb-20">
           {filteredStyles.map((style) => {
              const Icon = IconMap[style.iconName] || Briefcase;
              const isSelected = selectedStyle.id === style.id;
              
              return (
                <button
                  key={style.id}
                  onClick={() => onSelect(style)}
                  className={`relative group flex flex-col text-left overflow-hidden rounded-2xl transition-all duration-300
                    ${isSelected 
                      ? 'ring-4 ring-blue-500 shadow-2xl scale-[1.02] z-10' 
                      : 'hover:scale-[1.02] hover:z-10 opacity-90 hover:opacity-100'
                    }`}
                >
                   {/* Background Image Preview */}
                   <div className="absolute inset-0 bg-slate-800">
                      <img 
                        src={style.previewUrl} 
                        alt={style.name} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40" 
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${style.colorFrom}/90 via-slate-900/40 to-slate-900/10 mix-blend-multiply`}></div>
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-950/90"></div>
                   </div>

                   {/* Content */}
                   <div className="relative p-5 h-64 flex flex-col justify-between z-10">
                      <div className="flex justify-between items-start">
                         <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-white/10 backdrop-blur-md border border-white/20 shadow-lg text-white group-hover:scale-110 transition-transform duration-300`}>
                            <Icon className="w-5 h-5" />
                         </div>
                         {style.isPremium && (
                            <div className="bg-amber-500 text-black text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1 shadow-lg">
                               <Crown className="w-3 h-3 fill-black" /> PRO
                            </div>
                         )}
                      </div>
                      
                      <div className="mt-auto">
                         <h4 className="text-white font-bold text-lg leading-tight mb-2 drop-shadow-md">{style.name}</h4>
                         <p className="text-slate-300 text-xs leading-relaxed line-clamp-3 opacity-90 font-medium drop-shadow-sm">{style.description}</p>
                      </div>
                   </div>

                   {/* Selection Indicator */}
                   {isSelected && (
                      <div className="absolute inset-0 border-4 border-blue-500 rounded-2xl pointer-events-none">
                         <div className="absolute top-3 right-3 bg-blue-500 text-white p-1 rounded-full shadow-lg">
                            <Check className="w-4 h-4" />
                         </div>
                      </div>
                   )}
                </button>
              );
           })}
        </div>
      </div>

      {/* Sticky Bottom Action Bar (Mobile Only) */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-slate-900/95 backdrop-blur-xl border-t border-slate-800 z-50 lg:hidden flex gap-4 animate-slide-in">
         <div className="flex-1">
            <p className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-1">Selected Style</p>
            <p className="text-white font-bold text-lg truncate">{selectedStyle.name}</p>
         </div>
         <button 
            onClick={onConfirm}
            className={`px-8 py-3 rounded-xl font-bold text-lg shadow-lg flex items-center gap-2 whitespace-nowrap
              ${selectedStyle.isPremium && !isPremium 
                ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white' 
                : 'bg-blue-600 text-white hover:bg-blue-500'
              }`}
         >
            {selectedStyle.isPremium && !isPremium ? (
              <Crown className="w-5 h-5" />
            ) : (
              <Sparkles className="w-5 h-5" />
            )}
            Generate
         </button>
      </div>
    </div>
  );
};
