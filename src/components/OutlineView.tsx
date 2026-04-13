import React, { useState } from 'react';
import { courseModules } from '../data/courseData';
import { cn } from '../lib/utils';
import { CheckSquare, FileText, PenTool } from 'lucide-react';

export function OutlineView() {
  const [viewMode, setViewMode] = useState<'single' | 'multi'>('single');

  const getPhaseColor = (phase: string) => {
    switch (phase) {
      case 'pre': return 'bg-emerald-600';
      case 'reg': return 'bg-indigo-500';
      case 'post': return 'bg-amber-600';
      case 'beyond': return 'bg-stone-500';
      default: return 'bg-stone-500';
    }
  };

  const getPhaseTextColor = (phase: string) => {
    switch (phase) {
      case 'pre': return 'text-emerald-700';
      case 'reg': return 'text-indigo-700';
      case 'post': return 'text-amber-700';
      case 'beyond': return 'text-stone-600';
      default: return 'text-stone-600';
    }
  };

  const getDeliverableIcon = (type: string) => {
    switch (type) {
      case 'form': return <FileText className="w-3.5 h-3.5" />;
      case 'checklist': return <CheckSquare className="w-3.5 h-3.5" />;
      case 'assignment': return <PenTool className="w-3.5 h-3.5" />;
      default: return <FileText className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-6">
      <div className="mb-8">
        <h2 className="font-serif text-3xl text-stone-900 mb-2">Course Map</h2>
        <p className="text-stone-600">A chronological guide to starting a company in Botswana.</p>
      </div>

      <div className="flex gap-2 mb-8">
        <button
          onClick={() => setViewMode('single')}
          className={cn(
            "px-4 py-2 rounded-md text-sm font-medium transition-colors border",
            viewMode === 'single' 
              ? "bg-stone-900 text-stone-50 border-stone-900" 
              : "bg-stone-100 text-stone-600 border-stone-300 hover:bg-stone-200"
          )}
        >
          Single day (3–5 hrs)
        </button>
        <button
          onClick={() => setViewMode('multi')}
          className={cn(
            "px-4 py-2 rounded-md text-sm font-medium transition-colors border",
            viewMode === 'multi' 
              ? "bg-stone-900 text-stone-50 border-stone-900" 
              : "bg-stone-100 text-stone-600 border-stone-300 hover:bg-stone-200"
          )}
        >
          Multi-session
        </button>
      </div>

      <div className="flex gap-6 mb-8 flex-wrap">
        <div className="flex items-center gap-2 text-sm text-stone-600"><span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>Pre-registration</div>
        <div className="flex items-center gap-2 text-sm text-stone-600"><span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>Registration</div>
        <div className="flex items-center gap-2 text-sm text-stone-600"><span className="w-2.5 h-2.5 rounded-full bg-amber-600"></span>Post-registration</div>
        <div className="flex items-center gap-2 text-sm text-stone-600"><span className="w-2.5 h-2.5 rounded-full bg-stone-500"></span>Beyond</div>
      </div>

      <div className="space-y-4">
        {courseModules.map((mod, idx) => (
          <div key={mod.id} className="relative">
            {idx !== 0 && (
              <div className="absolute -top-4 left-6 h-4 border-l border-dashed border-stone-300"></div>
            )}
            <div className="flex bg-white rounded-lg border border-stone-200 overflow-hidden shadow-sm">
              <div className={cn("w-1.5 shrink-0", getPhaseColor(mod.phase))}></div>
              <div className="p-5 flex-1">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className={cn("text-xs font-bold tracking-wider uppercase mb-1", getPhaseTextColor(mod.phase))}>
                      Module {mod.id} · {mod.phaseLabel}
                    </div>
                    <h3 className="text-lg font-medium text-stone-900">{mod.title}</h3>
                  </div>
                  <div className="text-sm font-mono text-stone-500 bg-stone-100 px-2 py-1 rounded">
                    {viewMode === 'single' ? mod.singleTime : mod.multiTime}
                  </div>
                </div>
                
                <p className="text-sm text-stone-600 mb-4 leading-relaxed">{mod.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {mod.topics.map(topic => (
                    <span key={topic} className="text-xs px-2.5 py-1 rounded-full border border-stone-200 bg-stone-50 text-stone-600">
                      {topic}
                    </span>
                  ))}
                </div>

                {mod.deliverables.length > 0 && (
                  <div className="space-y-2 mt-4 pt-4 border-t border-stone-100">
                    {mod.deliverables.map((del, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-stone-600">
                        <div className="mt-0.5 p-1 rounded bg-stone-100 text-stone-700">
                          {getDeliverableIcon(del.type)}
                        </div>
                        <span className="leading-relaxed">{del.text}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-5 bg-white border border-stone-200 rounded-lg flex justify-between items-center shadow-sm">
        <span className="text-stone-600 font-medium">Total course time</span>
        <span className="text-stone-900 font-bold">
          {viewMode === 'single' ? '≈ 3 hrs 50 min + breaks' : '9 sessions · ≈ 14 hours total'}
        </span>
      </div>
    </div>
  );
}
