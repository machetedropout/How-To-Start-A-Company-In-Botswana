import React from 'react';
import { emailSequence } from '../data/emailData';
import { Clock, Send, Copy } from 'lucide-react';

export function EmailSequenceView() {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // In a real app, show a toast notification here
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-6">
      <div className="mb-8">
        <h2 className="font-serif text-3xl text-stone-900 mb-2">Email Sequence</h2>
        <p className="text-stone-600">A schedule to email those who have reached out about the course.</p>
      </div>

      <div className="space-y-8">
        {emailSequence.map((email, index) => (
          <div key={email.id} className="bg-white border border-stone-200 rounded-lg shadow-sm overflow-hidden">
            <div className="bg-stone-50 border-b border-stone-200 p-4 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 font-bold text-sm">
                  {index + 1}
                </div>
                <div>
                  <div className="text-sm font-medium text-stone-900">Email {index + 1}</div>
                  <div className="text-xs text-stone-500 flex items-center gap-1 mt-0.5">
                    <Clock className="w-3 h-3" />
                    {email.day === 0 ? 'Send immediately upon inquiry' : `Send on Day ${email.day}`}
                  </div>
                </div>
              </div>
              <button 
                onClick={() => copyToClipboard(email.body)}
                className="flex items-center gap-1.5 text-xs font-medium text-stone-600 bg-white border border-stone-300 px-3 py-1.5 rounded hover:bg-stone-50 transition-colors"
                title="Copy email body"
              >
                <Copy className="w-3.5 h-3.5" />
                Copy Text
              </button>
            </div>
            
            <div className="p-5">
              <div className="mb-4 space-y-2">
                <div className="flex">
                  <span className="w-20 text-xs font-bold uppercase tracking-wider text-stone-400 mt-0.5">Subject</span>
                  <span className="font-medium text-stone-900">{email.subject}</span>
                </div>
                <div className="flex">
                  <span className="w-20 text-xs font-bold uppercase tracking-wider text-stone-400 mt-0.5">Preview</span>
                  <span className="text-sm text-stone-600">{email.preview}</span>
                </div>
              </div>
              
              <div className="mt-6 bg-stone-50 border border-stone-100 rounded p-4">
                <pre className="whitespace-pre-wrap font-sans text-sm text-stone-800 leading-relaxed">
                  {email.body}
                </pre>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
