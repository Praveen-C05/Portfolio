import React, { useState, useEffect } from 'react';
import { Sparkles, Hand, ShieldCheck } from 'lucide-react';
import { Lanyard } from './Lanyard';
import { generateBadgeTextures } from './badgeTextures';

export const DeveloperLanyard = ({
  className = '',
  defaultFinish = 'glossy',
  metal = 'silver',
  interactive = true,
  anchor = 'left',
  size = 0.68,
  strapLength = 0.46,
}) => {
  const [textures, setTextures] = useState({ front: null, back: null, strap: null });
  const [activeFinish, setActiveFinish] = useState(defaultFinish);
  const [responsiveAnchor, setResponsiveAnchor] = useState(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      return 0.5;
    }
    return anchor;
  });

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setResponsiveAnchor(0.5);
      } else {
        setResponsiveAnchor(anchor);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [anchor]);

  useEffect(() => {
    // Generate high-resolution canvas textures on client mount
    const generated = generateBadgeTextures();
    setTextures(generated);
  }, []);

  return (
    <div className={`relative w-full h-full min-h-[420px] sm:min-h-[520px] lg:min-h-[85vh] flex items-center justify-center overflow-visible ${className}`}>

      {/* Floating Finish Selector: Glossy & Metallic (Interactive) */}
      <div className="absolute top-4 left-4 sm:left-8 md:left-12 z-20 flex items-center gap-2 pointer-events-auto">
        <div className="flex items-center gap-1.5 bg-white/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-slate-200 shadow-md">
          <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" />
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider hidden sm:inline">Finish:</span>
          {[
            { id: 'glossy', label: 'Glossy' },
            { id: 'metallic', label: 'Metallic' },
            { id: 'holographic', label: 'Holo' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveFinish(item.id);
              }}
              className={`px-3 py-1 rounded-full text-xs font-mono transition-all cursor-pointer pointer-events-auto ${activeFinish === item.id
                ? 'bg-[#0284C7] text-white font-bold shadow-md shadow-[#0284C7]/20 scale-105'
                : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100'
                }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3D Lanyard Full WebGL Canvas (No Card Wrapper, Completely Open Screen) */}
      <div className="w-full h-full min-h-[420px] sm:min-h-[520px] lg:min-h-[85vh]">
        {textures.front && (
          <Lanyard
            frontImage={textures.front}
            backImage={textures.back}
            strapImage={textures.strap}
            cardColor="#0a0d0f"
            strapColor="#0c0f12"
            finish={activeFinish}
            metal={metal}
            cornerRadius={0.28}
            size={size}
            anchor={responsiveAnchor}
            strapLength={strapLength}
            strapWidth={0.72}
            gravity={1.1}
            damping={0.45}
            elasticity={0.55}
            breeze={0.35}
            interactive={interactive}
            intro={true}
            className="w-full h-full"
          />
        )}
      </div>

      {/* Floating Subtle Hint at Bottom */}
      <div className="absolute bottom-4 left-4 sm:left-8 md:left-12 z-20 pointer-events-none flex items-center gap-2">
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-slate-200 text-slate-700 text-xs font-mono shadow-md">
          <Hand className="w-3.5 h-3.5 text-[#0284C7] animate-bounce" />
          <span>Drag to swing · Click to flip</span>
        </div>
      </div>
    </div>
  );
};

export default DeveloperLanyard;
