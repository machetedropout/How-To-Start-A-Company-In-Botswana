import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { OutlineView } from './components/OutlineView';
import { EmailSequenceView } from './components/EmailSequenceView';
import { ModuleDraftsView } from './components/ModuleDraftsView';
import { Module0View } from './components/Module0View';
import { Module1View } from './components/Module1View';
import { Module2View } from './components/Module2View';
import { Module3View } from './components/Module3View';
import { Module4View } from './components/Module4View';

export default function App() {
  const [activeTab, setActiveTab] = useState('module4');

  return (
    <div className="flex min-h-screen bg-[#f7f4ef]">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 h-screen overflow-hidden">
        {activeTab === 'outline' && <div className="h-full overflow-y-auto"><OutlineView /></div>}
        {activeTab === 'drafts' && <ModuleDraftsView />}
        {activeTab === 'emails' && <div className="h-full overflow-y-auto"><EmailSequenceView /></div>}
        {activeTab === 'module0' && <div className="h-full overflow-y-auto"><Module0View /></div>}
        {activeTab === 'module1' && <div className="h-full overflow-y-auto"><Module1View /></div>}
        {activeTab === 'module2' && <div className="h-full overflow-y-auto"><Module2View /></div>}
        {activeTab === 'module3' && <div className="h-full overflow-y-auto"><Module3View /></div>}
        {activeTab === 'module4' && <div className="h-full overflow-y-auto"><Module4View /></div>}
      </main>
    </div>
  );
}
