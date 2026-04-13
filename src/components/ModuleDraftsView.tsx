import React, { useState } from 'react';
import Markdown from 'react-markdown';
import { moduleDrafts } from '../data/moduleContentData';
import { cn } from '../lib/utils';
import { BookOpen, ChevronRight } from 'lucide-react';

export function ModuleDraftsView() {
  const [activeModuleId, setActiveModuleId] = useState<string>(moduleDrafts[0].id);

  const activeModule = moduleDrafts.find(m => m.id === activeModuleId) || moduleDrafts[0];

  return (
    <div className="flex h-full">
      {/* Module Navigation Sidebar */}
      <div className="w-64 bg-stone-100 border-r border-stone-200 overflow-y-auto shrink-0">
        <div className="p-4 border-b border-stone-200 sticky top-0 bg-stone-100/90 backdrop-blur-sm">
          <h3 className="font-serif text-lg font-medium text-stone-800 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-emerald-600" />
            Course Drafts
          </h3>
        </div>
        <div className="p-2 space-y-1">
          {moduleDrafts.map((mod) => {
            const isActive = activeModuleId === mod.id;
            return (
              <button
                key={mod.id}
                onClick={() => setActiveModuleId(mod.id)}
                className={cn(
                  "w-full text-left px-3 py-2.5 rounded-md text-sm transition-colors flex items-center justify-between group",
                  isActive 
                    ? "bg-white border border-stone-200 shadow-sm text-emerald-700 font-medium" 
                    : "text-stone-600 hover:bg-stone-200/50 hover:text-stone-900 border border-transparent"
                )}
              >
                <span className="truncate pr-2">{mod.title}</span>
                {isActive && <ChevronRight className="w-4 h-4 text-emerald-500 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Module Content Area */}
      <div className="flex-1 overflow-y-auto bg-white">
        <div className="max-w-3xl mx-auto py-10 px-8">
          <div className="mb-8 pb-6 border-b border-stone-100">
            <div className="text-xs font-mono text-emerald-600 tracking-wider uppercase mb-2">
              Draft Content
            </div>
            <h1 className="font-serif text-4xl text-stone-900">{activeModule.title}</h1>
          </div>
          
          <div className="prose prose-stone prose-headings:font-serif prose-h2:text-2xl prose-h2:font-medium prose-h2:text-stone-800 prose-h3:text-lg prose-h3:font-sans prose-h3:font-semibold prose-h3:tracking-wide prose-h3:uppercase prose-p:text-stone-600 prose-p:leading-relaxed prose-li:text-stone-600 prose-blockquote:border-l-emerald-500 prose-blockquote:bg-emerald-50 prose-blockquote:py-1 prose-blockquote:px-4 prose-blockquote:text-emerald-800 prose-blockquote:not-italic prose-blockquote:font-medium prose-strong:text-stone-900 max-w-none">
            <Markdown>{activeModule.content}</Markdown>
          </div>
        </div>
      </div>
    </div>
  );
}
