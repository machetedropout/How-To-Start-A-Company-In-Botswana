import React, { useState } from 'react';
import { cn } from '../lib/utils';

const verdictItems = [
  'I can name at least one specific person I know who has this problem right now',
  'People are already spending money trying to solve this problem (even badly)',
  'I can explain my solution in one sentence that a stranger understands immediately',
  'I have at least one unfair advantage that most other people trying this idea would not have',
  'I know how I will make money and who will pay me',
  'I can test this idea within 30 days without registering a company or spending more than P500',
  'I am genuinely committed to this idea for at least 12 months, even if the early results are slow',
];

export function Module1View() {
  const [verdictScores, setVerdictScores] = useState<(string | null)[]>(new Array(verdictItems.length).fill(null));

  const handleVerdict = (index: number, value: string) => {
    const newScores = [...verdictScores];
    newScores[index] = value;
    setVerdictScores(newScores);
  };

  const answered = verdictScores.filter(s => s !== null).length;
  const yeses = verdictScores.filter(s => s === 'yes').length;
  
  let verdictMsg = '';
  if (answered < verdictItems.length) {
    verdictMsg = `${verdictItems.length - answered} question${verdictItems.length - answered === 1 ? '' : 's'} remaining.`;
  } else if (yeses >= 6) {
    verdictMsg = 'Strong signal. This idea has the core foundations of a viable business. Proceed to Module 2 — The Market — and begin validating your customer.';
  } else if (yeses >= 4) {
    verdictMsg = 'Moderate signal. The idea has potential but has gaps that need closing before you commit. Review your "No" and "Not sure" answers and spend time developing those areas before proceeding.';
  } else if (yeses >= 2) {
    verdictMsg = 'Weak signal. This idea needs more development before it is ready to test in the market. It may still become viable — but not yet. Go back to the sources of ideas and dig deeper.';
  } else {
    verdictMsg = 'This idea is not yet ready. Return to the problem. The solution, the customer definition or your connection to it needs rethinking. That is not failure — it is part of the process.';
  }

  return (
    <div className="max-w-[740px] mx-auto py-16 px-10 text-[16px] leading-[1.75] text-ink">
      <div className="flex items-center gap-2.5 mb-12 pb-5 border-b border-paper-rule">
        <span className="font-mono text-[10px] tracking-[.12em] uppercase text-ink-light">How To Start A Company In Botswana</span>
        <span className="text-paper-rule">·</span>
        <span className="font-mono text-[10px] tracking-[.12em] uppercase text-ink-light">School of Dropouts</span>
        <span className="text-paper-rule">·</span>
        <span className="font-mono text-[10px] tracking-[.12em] uppercase text-ink-light">Version 1</span>
      </div>

      <div className="font-mono text-[11px] tracking-[.1em] uppercase text-accent mb-2.5">Module 1 of 8</div>
      <h1 className="font-serif text-[42px] leading-[1.1] text-ink mb-2">The Idea</h1>
      <div className="text-[18px] text-ink-mid italic font-serif mb-8">Find it. Dissect it. Validate it. Own it.</div>

      <div className="bg-accent-bg border-l-[3px] border-accent py-4 px-5 rounded-r-md mb-12">
        <div className="font-mono text-[10px] tracking-[.1em] uppercase text-accent-dark mb-1">Learning objective</div>
        <p className="text-[14px] text-accent-dark leading-[1.6] mb-0">By the end of this module you will understand what makes a business idea worth pursuing, where to find ideas you are well-placed to execute, how to protect yourself against the fear of idea theft, and how to validate an idea before spending any money on it. You will complete a full Idea Canvas for one idea you believe in.</p>
      </div>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">The Idea Is Not the Business</h2>
      <p className="mb-4 text-ink-mid">The single most dangerous misconception in entrepreneurship is that the idea is the hard part. It is not. The idea is the beginning of the hard part. The business is built by what you do with it — how you test it, develop it, adjust it, and execute it over months and years.</p>
      <p className="mb-4 text-ink-mid">This distinction matters for one very important reason: <strong className="text-ink font-semibold">most people protect their ideas more than they develop them.</strong> They guard the idea in secret, afraid someone will steal it, while doing nothing to advance it. Meanwhile, every day that passes without action is a day someone else with the same idea is building.</p>
      <p className="mb-4 text-ink-mid">Mark Zuckerberg was not the first person to think of a social network. Uber was not the first person to think of booking rides by phone. What made them succeed was not that they had the idea first. It was that they executed better and faster than everyone else who had the same idea.</p>

      <div className="font-serif text-[22px] italic text-ink leading-[1.4] border-l-[3px] border-ink py-1 pl-5 my-8">"An idea in your head is worth nothing. An idea being tested in the market is worth something. An idea in a company serving customers is worth everything."</div>

      <p className="mb-4 text-ink-mid">Your task in this module is to find an idea that is worth testing, understand it deeply, match it against yourself honestly, and build a plan to validate it before you spend a single thebe on registration or infrastructure.</p>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">What Makes a Good Business Idea</h2>
      <p className="mb-4 text-ink-mid">Not all ideas are business ideas. A business idea has a specific structure: it solves a real problem, for a real person, who is willing and able to pay for the solution. Every word in that sentence matters.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 my-5 mb-9">
        {[
          { num: '01', name: 'It solves a real problem', desc: 'Not a problem you invented, not a problem you think people should have — a problem people actually experience and are frustrated by right now.' },
          { num: '02', name: 'The customer is clearly defined', desc: '"Everyone" is not a customer. Who specifically has this problem? Age, location, occupation, income level — the more specific, the better.' },
          { num: '03', name: 'People will pay for it', desc: 'A problem people complain about but will not pay to solve is not a business opportunity. It is a frustration. Payment is the only true validation.' },
          { num: '04', name: 'You can explain it in one sentence', desc: 'If you cannot explain what your business does clearly and simply, you do not yet understand it well enough to build it.' },
          { num: '05', name: 'The market can be reached', desc: 'Your customer must be findable, accessible, and reachable with the resources you have. A great idea for a customer you cannot reach is not yet a business.' },
          { num: '06', name: 'The timing is right', desc: 'Good ideas in bad timing fail. Ask: is the world — or at least Botswana — ready for this? What has changed recently that makes this idea more viable now than five years ago?' },
        ].map(trait => (
          <div key={trait.num} className="bg-paper-warm border border-paper-rule rounded-md py-3.5 px-4 flex gap-3 items-start">
            <div className="w-7 h-7 rounded bg-ink text-paper font-mono text-[11px] flex items-center justify-center shrink-0 mt-0.5">{trait.num}</div>
            <div>
              <div className="text-[13px] font-semibold text-ink mb-1">{trait.name}</div>
              <div className="text-[12px] text-ink-light leading-[1.5]">{trait.desc}</div>
            </div>
          </div>
        ))}
      </div>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">Where Ideas Come From</h2>
      <p className="mb-4 text-ink-mid">The best business ideas do not come from sitting in a room trying to think of a business idea. They come from paying attention to the world around you and asking a specific question every time something frustrates you, inconveniences you, or takes too long: <strong className="text-ink font-semibold">"Why doesn't someone fix this — and why shouldn't that someone be me?"</strong></p>

      <ul className="list-none my-4 mb-8 flex flex-col gap-2">
        {[
          { num: '01', name: 'Your own frustrations', desc: 'The most reliable source of real problems is your own life. What do you do weekly that is harder than it should be? What service have you paid for and been disappointed by? What do you have to travel too far to access?' },
          { num: '02', name: 'Problems you see others experiencing', desc: 'What do the people around you — your family, your community, your colleagues — complain about regularly? What do they spend time and money on that delivers poor results?' },
          { num: '03', name: 'Gaps in existing businesses', desc: 'Look at businesses that exist and ask: what are they doing badly? What do their customers wish they did differently? Better service, lower price, faster delivery, local presence — gaps in existing businesses are business ideas.' },
          { num: '04', name: 'Ideas that work elsewhere, applied here', desc: 'Many successful Botswana businesses are adaptations of models that work in South Africa, Kenya, Nigeria or globally. You do not need to invent from scratch. You need to observe what works, understand why it works, and apply it thoughtfully to the local context.' },
          { num: '05', name: 'Changes in technology, regulation or behaviour', desc: 'Every major shift creates new opportunities. BURS introducing e-billing creates demand for bookkeeping software. Remote work becoming normal creates demand for co-working space in Gaborone. New policies, new technologies and new behaviours all open gaps that did not exist before.' },
          { num: '06', name: 'Your own expertise and work experience', desc: 'What do you know how to do that most people cannot do — or would pay someone to do for them? Skills and knowledge accumulated over a career are often the foundation of the most durable businesses.' },
        ].map(src => (
          <li key={src.num} className="flex gap-3.5 items-start py-3 px-3.5 bg-paper-warm border border-paper-rule rounded-md text-[14px] text-ink-mid leading-[1.5]">
            <span className="font-mono text-[11px] text-ink-light pt-0.5 shrink-0">{src.num}</span>
            <div>
              <strong className="text-ink block text-[13px] mb-0.5">{src.name}</strong>
              {src.desc}
            </div>
          </li>
        ))}
      </ul>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">Match the Idea to Yourself</h2>
      <p className="mb-4 text-ink-mid">Finding a good idea is not enough. The idea must fit you. Not because entrepreneurship is supposed to be your passion — many great business owners are not passionate about what they sell. But because the journey will be hard, and if there is no deep reason why you specifically should be doing this, you will stop when it gets hard. And it will get hard.</p>
      <p className="mb-4 text-ink-mid">There are two questions to answer honestly before you commit to an idea:</p>

      <h3 className="font-sans text-[14px] font-semibold text-ink mt-7 mb-2 uppercase tracking-[.05em]">Why this idea?</h3>
      <p className="mb-4 text-ink-mid">What connects you to this problem? Have you experienced it personally? Do you have specific knowledge about it? Have you worked in the industry? Is there someone in your life whose suffering this would address? The strongest founders are usually connected to their problem by experience, not just by observation.</p>

      <h3 className="font-sans text-[14px] font-semibold text-ink mt-7 mb-2 uppercase tracking-[.05em]">Why you, specifically?</h3>
      <p className="mb-4 text-ink-mid">This is the concept of your <strong className="text-ink font-semibold">unfair advantage</strong> — the set of things you bring to this idea that most other people cannot easily replicate. An unfair advantage is not arrogance. It is clarity. It helps you compete. It is the honest answer to the question: "Of all the people who could build this business, why should it be me?"</p>
      <p className="mb-4 text-ink-mid">Unfair advantages take many forms: a network of relationships in the right industry, years of direct experience with the problem, access to a supplier nobody else has, knowledge of a community that outsiders cannot easily reach, technical skills relevant to the solution, or financial resources that create early speed. Most people have at least one. Most people underestimate it.</p>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">Can Your Idea Be Stolen?</h2>
      <p className="mb-4 text-ink-mid">This question stops more people than it should. The fear of idea theft keeps ideas in notebooks and heads instead of in the market, where they become businesses.</p>

      <div className="border border-paper-rule rounded-md overflow-hidden my-8">
        <div className="bg-ink text-paper py-2.5 px-4.5 font-mono text-[11px] tracking-[.08em] uppercase">The honest answer to idea theft</div>
        <div className="p-4.5 bg-paper-warm">
          <p className="text-[14px] text-ink-mid mb-3 leading-[1.6]">Ideas, on their own, have no legal protection. You cannot register or patent an idea. You can only protect execution — a product, a brand, a process. The idea itself is free for anyone to use.</p>
          <p className="text-[14px] text-ink-mid mb-3 leading-[1.6]">But here is what the fear of idea theft misses: <strong className="text-ink font-semibold">execution is the hard part</strong>. The person who hears your idea and builds a better version of it faster than you was not the threat — your own slow execution was. The world is full of people who had the same idea as a successful company, months or years before that company existed, and did nothing with it.</p>
          <p className="text-[14px] text-ink-mid mb-3 leading-[1.6]">Consider CEDA. Sometimes they reject your funding application and fund another applicant pursuing a similar idea. This is painful. It feels like betrayal. But two businesses in the same space are not automatically in competition — execution, location, relationships and quality determine who wins. Your job is not to be the only person with the idea. Your job is to be the best person executing it.</p>
          <p className="text-[14px] text-ink-mid mb-0 leading-[1.6]">The practical approach: use NDAs when sharing sensitive details with potential partners, suppliers or employees who will have access to proprietary processes or plans. But do not let the fear of someone stealing your concept prevent you from talking about your idea, testing it, and moving fast. Speed and quality of execution are your best protection.</p>
        </div>
      </div>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">How to Validate an Idea</h2>
      <p className="mb-4 text-ink-mid">Validation is the process of testing whether your idea is real before you commit significant money or time to it. Most entrepreneurs skip this step. They assume demand. They register the company, print the T-shirts, build the website, and then discover — expensively — that nobody wants what they built.</p>
      <p className="mb-4 text-ink-mid">Validation does not require a finished product. It requires a conversation, an observation, or a small experiment. The goal is to answer one question: <strong className="text-ink font-semibold">will real people pay real money for this?</strong></p>

      <ul className="list-none my-4 mb-8">
        {[
          { text: 'Talk to 10 people who have the problem. Not friends who will encourage you. Real potential customers. Ask them how they currently solve the problem, how much they pay, what frustrates them about existing solutions, and what they wish existed. Listen more than you speak.' },
          { text: 'Look for existing spend. If people are already paying for something — even a bad version of what you want to build — that is proof of demand. If nobody is paying anything for any version of this solution, ask why.' },
          { text: 'Try to pre-sell. Tell potential customers what you are building and ask them to commit — even a small deposit. A person who gives you P50 to hold their spot has validated your idea in a way that no survey or conversation can.' },
          { text: 'Build a Minimum Viable Product (MVP). The smallest, simplest version of your solution that a real customer can use. Not perfect. Not finished. Just enough to test whether the core idea works. A WhatsApp group can be an MVP for a community platform. A hand-delivered meal can be an MVP for a catering business.' },
          { text: 'Create a sign-up or waiting list. Before you build, tell people what is coming and ask them to register interest. One hundred email sign-ups from real strangers tells you more than a hundred conversations with friends.' },
          { text: 'Set a clear validation target before you start. Decide in advance what success looks like. Not vaguely — specifically. "If 20 people pay me a deposit of P100 each within 30 days, this idea is real." Without a target, you will move the goalpost every time you fall short.' },
        ].map((item, i) => (
          <li key={i} className="flex gap-3 items-start py-2.5 border-b border-paper-rule text-[14px] text-ink-mid leading-[1.5] last:border-0">
            <div className="w-[18px] h-[18px] border-[1.5px] border-paper-rule rounded-[3px] shrink-0 mt-0.5"></div>
            <div>
              <strong className="text-ink font-semibold">{item.text.split('.')[0]}.</strong>
              {item.text.substring(item.text.indexOf('.') + 1)}
            </div>
          </li>
        ))}
      </ul>

      {/* IDEA CANVAS FORM */}
      <div className="mx-[-40px] bg-[#1c1a16] p-10 my-10">
        <div className="font-mono text-[10px] tracking-[.12em] uppercase text-[#f7f4ef]/40 mb-1.5">Module 1 · Form</div>
        <div className="font-serif text-[28px] text-[#f7f4ef] mb-1">The Idea Canvas</div>
        <div className="text-[13px] text-[#f7f4ef]/45 mb-8">Complete this for one idea you believe is worth pursuing. Be specific. Vague answers produce vague businesses.</div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-3.5">
          <div className="bg-[#1d9e75]/10 border border-[#1d9e75]/50 rounded-md py-3.5 px-4">
            <div className="font-mono text-[10px] tracking-[.1em] uppercase text-[#5dcaa5]/70 mb-2">The problem</div>
            <div className="text-[13px] font-semibold text-[#f7f4ef] mb-2.5 leading-[1.4]">What exact problem are you solving? Describe it as a customer would describe it, not as you see it.</div>
            <div className="flex flex-col gap-0">
              <div className="border-b border-white/10 h-7"></div><div className="border-b border-white/10 h-7"></div>
              <div className="border-b border-white/10 h-7"></div><div className="border-b border-white/10 h-7"></div>
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-md py-3.5 px-4">
            <div className="font-mono text-[10px] tracking-[.1em] uppercase text-[#f7f4ef]/40 mb-2">The customer</div>
            <div className="text-[13px] font-semibold text-[#f7f4ef] mb-2.5 leading-[1.4]">Who specifically has this problem? Be as precise as possible — age, location, occupation, circumstance.</div>
            <div className="flex flex-col gap-0">
              <div className="border-b border-white/10 h-7"></div><div className="border-b border-white/10 h-7"></div>
              <div className="border-b border-white/10 h-7"></div><div className="border-b border-white/10 h-7"></div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-3.5">
          <div className="bg-white/5 border border-white/10 rounded-md py-3.5 px-4">
            <div className="font-mono text-[10px] tracking-[.1em] uppercase text-[#f7f4ef]/40 mb-2">Current solutions</div>
            <div className="text-[13px] font-semibold text-[#f7f4ef] mb-2.5 leading-[1.4]">What do people currently do to solve this problem? What do they pay? Why is it not good enough?</div>
            <div className="flex flex-col gap-0">
              <div className="border-b border-white/10 h-7"></div><div className="border-b border-white/10 h-7"></div>
              <div className="border-b border-white/10 h-7"></div><div className="border-b border-white/10 h-7"></div>
            </div>
          </div>
          <div className="bg-[#1d9e75]/10 border border-[#1d9e75]/50 rounded-md py-3.5 px-4">
            <div className="font-mono text-[10px] tracking-[.1em] uppercase text-[#5dcaa5]/70 mb-2">Your solution</div>
            <div className="text-[13px] font-semibold text-[#f7f4ef] mb-2.5 leading-[1.4]">What will you offer? Describe it in one or two sentences. Avoid technical jargon — a stranger must understand it immediately.</div>
            <div className="flex flex-col gap-0">
              <div className="border-b border-white/10 h-7"></div><div className="border-b border-white/10 h-7"></div>
              <div className="border-b border-white/10 h-7"></div><div className="border-b border-white/10 h-7"></div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-3.5">
          <div className="bg-white/5 border border-white/10 rounded-md py-3.5 px-4">
            <div className="font-mono text-[10px] tracking-[.1em] uppercase text-[#f7f4ef]/40 mb-2">Why it is better</div>
            <div className="text-[13px] font-semibold text-[#f7f4ef] mb-2.5 leading-[1.4]">What makes your solution better, faster, cheaper or more accessible than what exists? List three specific differences.</div>
            <div className="flex flex-col gap-0">
              <div className="border-b border-white/10 h-7"></div><div className="border-b border-white/10 h-7"></div>
              <div className="border-b border-white/10 h-7"></div><div className="border-b border-white/10 h-7"></div>
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-md py-3.5 px-4">
            <div className="font-mono text-[10px] tracking-[.1em] uppercase text-[#f7f4ef]/40 mb-2">How you will make money</div>
            <div className="text-[13px] font-semibold text-[#f7f4ef] mb-2.5 leading-[1.4]">Who pays you, how much, and how often? Is this a once-off sale, a monthly retainer, a subscription, a commission?</div>
            <div className="flex flex-col gap-0">
              <div className="border-b border-white/10 h-7"></div><div className="border-b border-white/10 h-7"></div>
              <div className="border-b border-white/10 h-7"></div><div className="border-b border-white/10 h-7"></div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-3.5">
          <div className="bg-white/5 border border-white/10 rounded-md py-3 px-3.5">
            <div className="font-mono text-[10px] tracking-[.08em] uppercase text-[#f7f4ef]/35 mb-1.5">Unfair advantage 1</div>
            <div className="text-[13px] font-semibold text-[#f7f4ef] mb-2">Experience / knowledge</div>
            <div className="flex flex-col gap-0">
              <div className="border-b border-white/10 h-[26px]"></div><div className="border-b border-white/10 h-[26px]"></div><div className="border-b border-white/10 h-[26px]"></div>
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-md py-3 px-3.5">
            <div className="font-mono text-[10px] tracking-[.08em] uppercase text-[#f7f4ef]/35 mb-1.5">Unfair advantage 2</div>
            <div className="text-[13px] font-semibold text-[#f7f4ef] mb-2">Relationships / access</div>
            <div className="flex flex-col gap-0">
              <div className="border-b border-white/10 h-[26px]"></div><div className="border-b border-white/10 h-[26px]"></div><div className="border-b border-white/10 h-[26px]"></div>
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-md py-3 px-3.5">
            <div className="font-mono text-[10px] tracking-[.08em] uppercase text-[#f7f4ef]/35 mb-1.5">Unfair advantage 3</div>
            <div className="text-[13px] font-semibold text-[#f7f4ef] mb-2">Resources / position</div>
            <div className="flex flex-col gap-0">
              <div className="border-b border-white/10 h-[26px]"></div><div className="border-b border-white/10 h-[26px]"></div><div className="border-b border-white/10 h-[26px]"></div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-3.5">
          <div className="bg-white/5 border border-white/10 rounded-md py-3.5 px-4">
            <div className="font-mono text-[10px] tracking-[.1em] uppercase text-[#f7f4ef]/40 mb-2">Biggest risks</div>
            <div className="text-[13px] font-semibold text-[#f7f4ef] mb-2.5 leading-[1.4]">What are the three things most likely to make this idea fail? Be honest — naming risks early lets you prepare for them.</div>
            <div className="flex flex-col gap-0">
              <div className="border-b border-white/10 h-7"></div><div className="border-b border-white/10 h-7"></div>
              <div className="border-b border-white/10 h-7"></div><div className="border-b border-white/10 h-7"></div>
            </div>
          </div>
          <div className="bg-[#1d9e75]/10 border border-[#1d9e75]/50 rounded-md py-3.5 px-4">
            <div className="font-mono text-[10px] tracking-[.1em] uppercase text-[#5dcaa5]/70 mb-2">Validation plan</div>
            <div className="text-[13px] font-semibold text-[#f7f4ef] mb-2.5 leading-[1.4]">What is the simplest thing you can do in the next 30 days to test whether people will pay for this? Be specific.</div>
            <div className="flex flex-col gap-0">
              <div className="border-b border-white/10 h-7"></div><div className="border-b border-white/10 h-7"></div>
              <div className="border-b border-white/10 h-7"></div><div className="border-b border-white/10 h-7"></div>
            </div>
          </div>
        </div>

        <div className="mt-3.5">
          <div className="font-mono text-[10px] tracking-[.1em] uppercase text-[#f7f4ef]/40 mb-3">Idea verdict checklist — mark each one honestly</div>
          <div>
            {verdictItems.map((item, i) => (
              <div key={i} className="flex gap-3 items-start py-2.5 border-b border-white/5">
                <div className="flex-1 text-[13px] text-[#f7f4ef]/70 leading-[1.5]">{item}</div>
                <div className="flex gap-1.5 shrink-0">
                  <button onClick={() => handleVerdict(i, 'yes')} className={cn("px-3.5 py-1.5 rounded border border-white/15 bg-transparent text-[#f7f4ef]/50 font-mono text-[12px] transition-all hover:border-accent hover:text-accent", verdictScores[i] === 'yes' && "bg-accent border-accent text-white")}>Yes</button>
                  <button onClick={() => handleVerdict(i, 'unsure')} className={cn("px-3.5 py-1.5 rounded border border-white/15 bg-transparent text-[#f7f4ef]/50 font-mono text-[12px] transition-all hover:border-accent hover:text-accent", verdictScores[i] === 'unsure' && "bg-[#ba7517]/70 border-[#ba7517]/90 text-white")}>Not sure</button>
                  <button onClick={() => handleVerdict(i, 'no')} className={cn("px-3.5 py-1.5 rounded border border-white/15 bg-transparent text-[#f7f4ef]/50 font-mono text-[12px] transition-all hover:border-accent hover:text-accent", verdictScores[i] === 'no' && "bg-warn border-warn text-white")}>No</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 p-4.5 rounded-md border border-white/10 bg-white/5 flex gap-5 items-center">
          <div className="text-center shrink-0">
            <div className="font-serif text-[52px] text-[#f7f4ef] leading-none">{answered > 0 ? yeses : '—'}</div>
            <div className="font-mono text-[14px] text-[#f7f4ef]/40">/ 7</div>
          </div>
          <div>
            <div className="font-mono text-[10px] tracking-[.09em] uppercase text-[#f7f4ef]/35 mb-1">Idea strength signal</div>
            <div className="text-[14px] text-[#f7f4ef] leading-[1.5]">{verdictMsg || 'Answer the checklist above to see your idea strength signal.'}</div>
          </div>
        </div>
      </div>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">Practice Questions</h2>
      <p className="mb-4 text-ink-mid">Work through these before your assignment. They are not tests — they are tools to develop the thinking that makes good entrepreneurs.</p>

      <div className="flex flex-col gap-5 my-5 mb-9">
        {[
          { num: 'Q01', q: 'A competitor enters your market at a lower price. Does that kill your idea?', context: 'A borehole drilling company charges P18,000 per borehole and has been operating for 3 years. A new competitor launches charging P13,500. The existing company has 40 repeat clients and a reputation for reliability. The new company has newer equipment and lower prices but no track record. Which company is in a stronger position and why? What does this tell you about how to evaluate business ideas?' },
          { num: 'Q02', q: 'Is "I will start small" a validation strategy?', context: 'Two people both say they want to test a food delivery idea in Gaborone. Person A says: "I will start small and see how it goes." Person B says: "I will take 10 orders this Saturday from people who pay me in advance, deliver them myself, and ask each customer for honest feedback." Who is validating? What is the difference between the two approaches? Write your answer and then write what your own validation experiment would look like for one idea you have.' },
          { num: 'Q03', q: 'How much is an idea worth?', context: 'Your friend has an idea for a platform that connects skilled tradespeople — plumbers, electricians, painters — with households in Botswana. He refuses to tell anyone about it because he is afraid someone will steal it. He has been "working on it" for two years. Meanwhile, you discover that a team in South Africa launched the same product six months ago and already has 3,000 registered tradespeople. What would you tell your friend? What does this situation reveal about the relationship between ideas and execution?' },
        ].map(pq => (
          <div key={pq.num} className="border border-paper-rule rounded-md overflow-hidden">
            <div className="flex gap-3.5 items-center py-3 px-4 bg-paper-warm border-b border-paper-rule">
              <span className="font-mono text-[11px] text-ink-light bg-paper-rule py-0.5 px-2 rounded-[3px] whitespace-nowrap">{pq.num}</span>
              <span className="text-[14px] font-semibold text-ink leading-[1.4]">{pq.q}</span>
            </div>
            <div className="py-3.5 px-4">
              <p className="text-[13px] text-ink-mid leading-[1.5] mb-2.5">{pq.context}</p>
              <div className="flex flex-col gap-0">
                <div className="border-b border-paper-rule h-[30px]"></div><div className="border-b border-paper-rule h-[30px]"></div>
                <div className="border-b border-paper-rule h-[30px]"></div><div className="border-b border-paper-rule h-[30px]"></div>
                <div className="border-b border-paper-rule h-[30px]"></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">Key Terms</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 my-4 mb-9">
        <div className="text-[13px] text-ink-mid py-2 px-3 border-l-2 border-paper-rule leading-[1.5]">
          <strong className="text-ink block text-[13px]">Problem-solution fit</strong>
          The match between a real problem a customer experiences and a solution they would pay for. You do not have a business until this fit is established and confirmed by actual customer behaviour, not assumption.
        </div>
        <div className="text-[13px] text-ink-mid py-2 px-3 border-l-2 border-paper-rule leading-[1.5]">
          <strong className="text-ink block text-[13px]">Unfair advantage</strong>
          Something you possess — experience, relationships, knowledge, access — that gives you a structural edge in executing this specific idea better than most others who might try.
        </div>
        <div className="text-[13px] text-ink-mid py-2 px-3 border-l-2 border-paper-rule leading-[1.5]">
          <strong className="text-ink block text-[13px]">Minimum viable product (MVP)</strong>
          The simplest version of your product or service that a real customer can use and respond to. Not a prototype. Not a sketch. Something real, delivered to a real person, in exchange for real feedback or money.
        </div>
        <div className="text-[13px] text-ink-mid py-2 px-3 border-l-2 border-paper-rule leading-[1.5]">
          <strong className="text-ink block text-[13px]">Validation</strong>
          The process of proving demand before building supply. Validation is not research. It is not asking people if they would buy something. It is finding out if they actually will — ideally by getting them to pay before the product is finished.
        </div>
        <div className="text-[13px] text-ink-mid py-2 px-3 border-l-2 border-paper-rule leading-[1.5]">
          <strong className="text-ink block text-[13px]">Pre-sell</strong>
          Collecting payment, deposits, or signed commitments from customers before your product or service is fully built. The strongest form of idea validation available to an early-stage entrepreneur.
        </div>
        <div className="text-[13px] text-ink-mid py-2 px-3 border-l-2 border-paper-rule leading-[1.5]">
          <strong className="text-ink block text-[13px]">Idea hoarding</strong>
          The habit of keeping an idea private — out of fear of theft — while doing nothing to develop or test it. The most common way promising ideas die quietly.
        </div>
      </div>

      <div className="border-2 border-ink rounded-md p-7 my-12 relative">
        <div className="absolute -top-3 left-5 bg-paper px-2.5 font-mono text-[10px] tracking-[.12em] uppercase text-ink font-medium">Practical assignment — Module 1</div>
        <h3 className="mt-0 text-[16px] normal-case tracking-normal text-ink font-sans font-semibold mb-2">Find it. Dissect it. Begin to test it.</h3>
        <p className="text-[14px] mb-3 text-ink-mid">Do not move to Module 2 until you have completed all tasks. Module 2 — The Market — is built on what you discover here.</p>
        <ul className="list-none m-0 mt-3.5">
          <li className="flex gap-3 items-start mb-2.5 text-[14px] text-ink-mid leading-[1.5]">
            <div className="w-[18px] h-[18px] border-[1.5px] border-paper-rule rounded-[3px] shrink-0 mt-0.5"></div>
            Identify three problems you have personally experienced or observed in your community, your workplace or your industry. Write each one as a specific frustration, not as a product idea.
          </li>
          <li className="flex gap-3 items-start mb-2.5 text-[14px] text-ink-mid leading-[1.5]">
            <div className="w-[18px] h-[18px] border-[1.5px] border-paper-rule rounded-[3px] shrink-0 mt-0.5"></div>
            Select one of the three problems you believe you are best placed to solve. Write down your unfair advantage for this problem specifically.
          </li>
          <li className="flex gap-3 items-start mb-2.5 text-[14px] text-ink-mid leading-[1.5]">
            <div className="w-[18px] h-[18px] border-[1.5px] border-paper-rule rounded-[3px] shrink-0 mt-0.5"></div>
            Complete the Idea Canvas above for your selected idea. Every field must be filled. Blank fields mean you are making assumptions that need answers.
          </li>
          <li className="flex gap-3 items-start mb-2.5 text-[14px] text-ink-mid leading-[1.5]">
            <div className="w-[18px] h-[18px] border-[1.5px] border-paper-rule rounded-[3px] shrink-0 mt-0.5"></div>
            Talk to at least three people who have the problem you are trying to solve. Do not pitch your solution — only ask questions. What do they currently use? What frustrates them? What would the ideal solution look like? What would they pay?
          </li>
          <li className="flex gap-3 items-start mb-2.5 text-[14px] text-ink-mid leading-[1.5]">
            <div className="w-[18px] h-[18px] border-[1.5px] border-paper-rule rounded-[3px] shrink-0 mt-0.5"></div>
            Write a one-sentence description of your business idea that a stranger with no industry knowledge could understand immediately.
          </li>
        </ul>

        <div className="mt-5 bg-paper-warm rounded p-3">
          <div className="font-mono text-[10px] tracking-[.08em] uppercase text-ink-light mb-1.5">Write here — Your one-sentence business idea</div>
          <div className="flex flex-col mt-2">
            {[1, 2, 3].map(i => (
              <div key={i} className="border-b border-paper-rule h-8"></div>
            ))}
          </div>
        </div>
        <div className="mt-2.5 bg-paper-warm rounded p-3">
          <div className="font-mono text-[10px] tracking-[.08em] uppercase text-ink-light mb-1.5">Write here — What 3 people said when you talked to them about the problem</div>
          <div className="flex flex-col mt-2">
            {[1, 2, 3, 4, 5, 6, 7].map(i => (
              <div key={i} className="border-b border-paper-rule h-8"></div>
            ))}
          </div>
        </div>
      </div>

      <p className="text-center font-mono text-[12px] text-ink-light mt-12">Module 1 complete · Proceed to Module 2 — The Market</p>

    </div>
  );
}
