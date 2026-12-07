/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PROPERTY_CONFIG, HIMALAYAN_IMAGE_CATALOG } from '../data/pineHideoutContent';
import { ImageWithFallback } from './ImageWithFallback';
import { Trees, Sun, VolumeX, Shield, Compass, Mountain, AlertCircle } from 'lucide-react';

export const AboutView: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      
      {/* Header */}
      <div className="border-b border-white/10 pb-8">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#9c9486] mb-2">
          <span>Ethos & Origin</span>
          <span aria-hidden="true">·</span>
          <span>Himalayan Architecture Study</span>
          <span aria-hidden="true">·</span>
          <span>Status: sample</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#f4efe6] tracking-tight max-w-3xl">
          {PROPERTY_CONFIG.about.title}
        </h1>
        <p className="text-base sm:text-lg text-[#c8c0b2] mt-3 max-w-3xl font-light leading-relaxed">
          {PROPERTY_CONFIG.about.lead}
        </p>

        <div className="mt-4 p-3 bg-[#111e18] border border-white/10 rounded-sm flex items-start gap-2.5 text-xs text-[#c8c0b2]">
          <AlertCircle className="w-4 h-4 text-[#d4895a] shrink-0 mt-0.5" />
          <p>
            <strong className="text-[#f4efe6]">Audited Content Policy:</strong> Unsupported environmental claims (such as operational micro-hydro generation or zero ground disturbance engineering) have been audited and explicitly labelled as fictional prototype proposals.
          </p>
        </div>
      </div>

      {/* Main Narrative with Photography */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-5 text-sm text-[#d4ccc0] leading-relaxed">
          {PROPERTY_CONFIG.about.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-4 text-xs font-mono text-[#9c9486]">
            <div className="flex items-center gap-1.5">
              <Mountain className="w-4 h-4 text-[#d4895a]" />
              <span>Elevation: {PROPERTY_CONFIG.brand.elevationProposal}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-[#d4895a]" />
              <span>Himalayan Pine Forest Corridor</span>
            </div>
          </div>
        </div>

        <div>
          <ImageWithFallback
            src={HIMALAYAN_IMAGE_CATALOG.villageRidge.src}
            alt="Traditional stone-and-timber Himalayan mountain hamlet on terraced ridge"
            fallbackTitle="Traditional Himalayan Architecture Reference"
            aspectRatioClass="aspect-[4/3] rounded-sm shadow-xl border border-white/10"
          />
          <p className="text-[11px] text-[#9c9486] text-center mt-2 italic font-mono">
            Regional stone and timber architectural reference — Status: sample prototype study
          </p>
        </div>
      </div>

      {/* Three Pillars from Central Content Config */}
      <div className="bg-[#0e1914] border border-white/10 rounded-md p-8 sm:p-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-mono uppercase tracking-wider text-[#d4895a] font-semibold">
            Architectural Studies (Status: sample)
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#f4efe6] mt-1">
            Core Design Proposals Under Evaluation
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROPERTY_CONFIG.about.pillars.map((pillar, idx) => (
            <div key={idx} className="bg-[#111e18] p-6 rounded-sm border border-white/10 shadow-md space-y-2">
              {idx === 0 && <Trees className="w-7 h-7 text-[#6cb38d]" />}
              {idx === 1 && <Sun className="w-7 h-7 text-[#d4895a]" />}
              {idx === 2 && <VolumeX className="w-7 h-7 text-[#6cb38d]" />}
              
              <h3 className="font-serif text-lg font-semibold text-[#f4efe6]">
                {pillar.title}
              </h3>
              <p className="text-xs text-[#c8c0b2] leading-relaxed">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
