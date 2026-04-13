import React from 'react';
import { BookOpen, Mail, LayoutDashboard, FileText, UserCircle, Lightbulb, Target, Type } from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const navItems = [
    { id: 'outline', label: 'Course Outline', icon: LayoutDashboard },
    { id: 'drafts', label: 'Module Drafts', icon: FileText },
    { id: 'emails', label: 'Email Sequence', icon: Mail },
  ];

  const moduleItems = [
    { id: 'module0', label: 'Module 0: Know Thyself', icon: UserCircle },
    { id: 'module1', label: 'Module 1: The Idea', icon: Lightbulb },
    { id: 'module2', label: 'Module 2: The Market', icon: Target },
    { id: 'module3', label: 'Module 3: The Name', icon: Type },
    { id: 'module4', label: 'Module 4: Legal Structure', icon: FileText },
  ];

  return (
    <aside className="w-64 bg-stone-900 text-stone-100 flex flex-col h-screen sticky top-0 shrink-0">
      <div className="p-6 border-b border-stone-800">
        <div className="flex items-center gap-3 mb-1">
          <BookOpen className="w-6 h-6 text-emerald-500" />
          <h1 className="font-serif text-xl font-bold tracking-wide">School of Dropouts</h1>
        </div>
        <p className="text-xs font-mono text-stone-400 uppercase tracking-wider">Creator Dashboard</p>
      </div>
      
      <nav className="flex-1 p-4 space-y-6 overflow-y-auto">
        <div className="space-y-1">
          <div className="px-4 text-xs font-mono text-stone-500 uppercase tracking-wider mb-2">Planning</div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-2.5 rounded-md transition-colors text-sm font-medium",
                  isActive 
                    ? "bg-emerald-600/10 text-emerald-400" 
                    : "text-stone-400 hover:bg-stone-800 hover:text-stone-200"
                )}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="space-y-1">
          <div className="px-4 text-xs font-mono text-stone-500 uppercase tracking-wider mb-2">Course Material</div>
          {moduleItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-2.5 rounded-md transition-colors text-sm font-medium",
                  isActive 
                    ? "bg-emerald-600/10 text-emerald-400" 
                    : "text-stone-400 hover:bg-stone-800 hover:text-stone-200"
                )}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>

      <div className="p-6 border-t border-stone-800">
        <div className="text-xs font-mono text-stone-500 uppercase tracking-wider mb-2">Course</div>
        <div className="text-sm font-medium text-stone-300">How To Start A Company In Botswana</div>
        <div className="text-xs text-stone-500 mt-1">Version 1.0</div>
      </div>
    </aside>
  );
}