/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { PROPERTY_CONFIG, SampleTrek } from '../data/pineHideoutContent';
import { ImageWithFallback } from './ImageWithFallback';
import { Compass, Mountain, Clock, Footprints, ArrowRight, ExternalLink, AlertTriangle, MapPin } from 'lucide-react';

interface TreksViewProps {
  onOpenTrekModal: (trek: SampleTrek) => void;
  onBookExperience: (trek: SampleTrek) => void;
  onNavigateToExperienceDetail: (trekId: string) => void;
}

export const TreksView: React.FC<TreksViewProps> = ({
  onOpenTrekModal,
  onBookExperience,
  onNavigateToExperienceDetail,
}) => {
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | 'Gentle' | 'Moderate' | 'Moderate to Strenuous' | 'Strenuous'>('all');

  const filteredTreks = useMemo(() => {
    return PROPERTY_CONFIG.treks.filter((t) => {
      if (difficultyFilter !== 'all' && t.difficulty !== difficultyFilter) return false;
      return true;
    });
  }, [difficultyFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Page Header */}
      <div className="border-b border-white/10 pb-8">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#9c9486] mb-2">
          <span>Highland Wilderness</span>
          <span aria-hidden="true">·</span>
          <span>Sample Itineraries</span>
          <span aria-hidden="true">·</span>
          <span>Status: sample</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#f4efe6] tracking-tight">
          Himalayan Mountain Treks & Forest Experiences
        </h1>
        <p className="text-sm sm:text-base text-[#c8c0b2] mt-2 max-w-3xl leading-relaxed">
          Curated mountain trails and forest walks through regional Himalayan landscapes. All route descriptions represent researched Himalayan trek inspiration.
        </p>

        {/* Mandatory Condition Notice Bar */}
        <div className="mt-4 p-3.5 bg-amber-950/40 border border-amber-600/40 rounded-sm flex items-start gap-2.5 text-xs text-amber-200">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <p>
            <strong className="text-amber-100">Mandatory Trail Advisory:</strong> Current conditions not verified—confirm with the property or local guide. Static trail descriptions must not be presented as live safety or opening status.
          </p>
        </div>
      </div>

      {/* Difficulty Filter Tabs */}
      <div className="flex items-center justify-between flex-wrap gap-4 bg-[#111e18] border border-white/10 p-3 sm:p-4 rounded-sm shadow-md">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#f4efe6]">
          <Compass className="w-3.5 h-3.5 text-[#d4895a]" />
          <span>Difficulty Grade:</span>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {(['all', 'Gentle', 'Moderate', 'Moderate to Strenuous', 'Strenuous'] as const).map((grade) => (
            <button
              key={grade}
              onClick={() => setDifficultyFilter(grade)}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                difficultyFilter === grade
                  ? 'bg-[#d4895a] text-[#0b1410] font-semibold'
                  : 'bg-[#162720] text-[#c8c0b2] hover:text-[#f4efe6] border border-white/5'
              }`}
            >
              {grade === 'all' ? 'All Treks' : grade}
            </button>
          ))}
        </div>
      </div>

      {/* Trek Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredTreks.map((trek) => (
          <div
            key={trek.id}
            className="bg-[#111e18] border border-white/10 rounded-sm overflow-hidden flex flex-col group shadow-lg hover:border-[#d4895a]/40 transition-all"
          >
            <div className="relative">
              <ImageWithFallback
                src={trek.heroImage}
                alt={trek.title}
                fallbackTitle={trek.title}
                aspectRatioClass="aspect-[16/9]"
              />
              <div className="absolute top-3 left-3 bg-black/75 backdrop-blur-xs text-[#f4efe6] px-2.5 py-1 text-xs font-mono rounded-sm border border-white/10">
                {trek.difficulty} · {trek.duration} · {trek.routeType}
              </div>
              <div className="absolute bottom-2 right-3 text-[10px] text-white/85 font-mono drop-shadow-xs">
                Status: {trek.status}
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-[11px] text-[#9c9486] font-mono uppercase tracking-wider mb-1">
                  <span>{trek.distanceKm} km ({trek.routeType})</span>
                  <span aria-hidden="true">·</span>
                  <span>+{trek.elevationGainM}m elevation</span>
                  <span aria-hidden="true">·</span>
                  <span>Start: {trek.departureTime}</span>
                </div>

                <h2 
                  onClick={() => onNavigateToExperienceDetail(trek.id)}
                  className="font-serif text-2xl font-semibold text-[#f4efe6] tracking-tight mb-2 group-hover:text-[#d4895a] transition-colors cursor-pointer"
                >
                  {trek.title}
                </h2>

                <p className="text-xs text-[#c8c0b2] leading-relaxed mb-3">
                  {trek.summary}
                </p>

                <div className="p-3 bg-[#162720] border border-white/5 rounded-sm text-xs text-[#c8c0b2] space-y-1 mb-4">
                  <div className="flex items-center gap-1.5 text-[#f4efe6] font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#d4895a]" />
                    <span>{trek.geographicRegion}</span>
                  </div>
                  <div><strong className="text-[#ede7dc]">Terrain & Stamina:</strong> {trek.terrainAndFitness}</div>
                  <div><strong className="text-[#ede7dc]">Best for:</strong> {trek.idealFor}</div>
                  <div className="text-[11px] text-amber-300 font-medium pt-1">
                    ⚠ {trek.currentConditionsNotice}
                  </div>
                </div>
              </div>

              {/* Actions: Dedicated Route Link, Quick Modal, Add to Stay */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => onNavigateToExperienceDetail(trek.id)}
                    className="text-xs font-semibold text-[#ede7dc] hover:text-[#d4895a] transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <span>Dedicated Route</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>

                  <button
                    onClick={() => onOpenTrekModal(trek)}
                    className="text-xs font-medium text-[#9c9486] hover:text-[#f4efe6] transition-colors cursor-pointer"
                  >
                    Quick Preview
                  </button>
                </div>

                <button
                  onClick={() => onBookExperience(trek)}
                  className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#d4895a] hover:bg-[#e0986a] text-[#0b1410] rounded-sm transition-colors cursor-pointer"
                >
                  <span>Add to Demo Stay</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
