import React, { useState } from 'react';
import { cn } from '../lib/utils';

type CheckState = 'clear' | 'unsure' | 'taken' | null;

interface NameState {
  name: string;
  checks: CheckState[];
}

const points = [
  { key: 'cipa', label: 'CIPA registrar', sub: 'Search cipa.org.bw — is this name available? Is there anything similar already registered?' },
  { key: 'google', label: 'Google', sub: 'Search the exact name in quotes. Are there active businesses with this name or something close?' },
  { key: 'domain', label: 'Domain name', sub: 'Check .co.bw on nic.bw and .com on GoDaddy or Cheapnames. Are both available?' },
  { key: 'social', label: 'Social media', sub: 'Check @handle on Facebook, Instagram, TikTok and LinkedIn. Are they free or adaptable?' },
];

export function Module3View() {
  const [activePanel, setActivePanel] = useState(0);
  const [state, setState] = useState<NameState[]>([
    { name: '', checks: [null, null, null, null] },
    { name: '', checks: [null, null, null, null] },
    { name: '', checks: [null, null, null, null] },
  ]);

  const updateName = (i: number, val: string) => {
    const newState = [...state];
    newState[i].name = val;
    setState(newState);
  };

  const setCheck = (nameIdx: number, pointIdx: number, val: CheckState) => {
    const newState = [...state];
    newState[nameIdx].checks[pointIdx] = val;
    setState(newState);
  };

  const getScore = (checks: CheckState[]) => {
    const answered = checks.filter(c => c !== null).length;
    if (answered === 0) return null;
    return checks.filter(c => c === 'clear').length;
  };

  const getVerdict = (checks: CheckState[]) => {
    const clears = checks.filter(c => c === 'clear').length;
    const answered = checks.filter(c => c !== null).length;
    if (answered < 4) return { icon: '○', tag: 'Incomplete', msg: `${4 - answered} check${4 - answered === 1 ? '' : 's'} remaining. Complete all four before making your decision.` };
    if (clears === 4) return { icon: '✓', tag: 'All clear', msg: 'This name is clear across all four points. Proceed with confidence. Claim your handles and prepare for CIPA registration.' };
    if (clears === 3) return { icon: '△', tag: 'One conflict', msg: 'Strong candidate with one point to resolve. Review the conflict carefully — is it a different industry or geography? If the risk is low, this name may still work.' };
    if (clears === 2) return { icon: '△', tag: 'Two conflicts', msg: 'Significant availability issues. Consider whether the conflicts are resolvable, or whether a different name would serve you better.' };
    return { icon: '✗', tag: 'Serious conflicts', msg: 'This name faces multiple availability problems. Strongly consider an alternative before proceeding to CIPA.' };
  };

  const renderDot = (val: CheckState) => {
    if (val === 'clear') return <span className="text-accent">●</span>;
    if (val === 'taken') return <span className="text-warn">●</span>;
    if (val === 'unsure') return <span className="text-[#EF9F27]">●</span>;
    return <span className="text-white/15">○</span>;
  };

  return (
    <div className="max-w-[740px] mx-auto py-16 px-10 text-[16px] leading-[1.75] text-ink">
      <div className="flex items-center gap-2.5 mb-12 pb-5 border-b border-paper-rule">
        <span className="font-mono text-[10px] tracking-[.12em] uppercase text-ink-light">How To Start A Company In Botswana</span>
        <span className="text-paper-rule">·</span>
        <span className="font-mono text-[10px] tracking-[.12em] uppercase text-ink-light">School of Dropouts</span>
        <span className="text-paper-rule">·</span>
        <span className="font-mono text-[10px] tracking-[.12em] uppercase text-ink-light">Version 1</span>
      </div>

      <div className="font-mono text-[11px] tracking-[.1em] uppercase text-accent mb-2.5">Module 3 of 8</div>
      <h1 className="font-serif text-[42px] leading-[1.1] text-ink mb-2">The Name</h1>
      <div className="text-[18px] text-ink-mid italic font-serif mb-8">One decision that follows your business everywhere — and everyone who needs to find you.</div>

      <div className="bg-accent-bg border-l-[3px] border-accent py-4 px-5 rounded-r-md mb-12">
        <div className="font-mono text-[10px] tracking-[.1em] uppercase text-accent-dark mb-1">Learning objective</div>
        <p className="text-[14px] text-accent-dark leading-[1.6] mb-0">By the end of this module you will understand what makes a business name work, be able to run the four-point verification check across CIPA, Google, domain registrars and social media platforms, and have researched and verified at least three name candidates for your business — ready to select one before registration begins.</p>
      </div>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">Why the Name Matters More Than People Think</h2>
      <p className="mb-4 text-ink-mid">The name of your business is the first thing a customer sees, hears and has to remember. It is on your invoices, your signage, your email address, your social media, your tax registration, your bank account and every document you ever produce. It goes on proposals, tenders, and eventually — if things go well — on a company profile that gets shared with investors. Changing it later is expensive, confusing, and sometimes legally complicated.</p>
      <p className="mb-4 text-ink-mid">Most people choose a name by instinct and move quickly. A few choose a name they love and discover — at CIPA, at GoDaddy, or on Instagram — that someone got there first. Some choose names that are hard to spell, hard to say, or carry unintended meanings in a language they did not consider. A small number choose names that work perfectly across every channel from day one and never have to think about it again.</p>
      <p className="mb-4 text-ink-mid">The goal of this module is to put you in that last group.</p>

      <div className="font-serif text-[22px] italic text-ink leading-[1.4] border-l-[3px] border-ink py-1 pl-5 my-8">"Your name is the first test of your market positioning. If a stranger cannot say it, spell it, or remember it after hearing it once — it is already working against you."</div>

      <p className="mb-4 text-ink-mid">A name does not need to describe what your business does. Some of the most powerful brand names in the world are entirely abstract — Apple, Nike, Amazon, MTN. What a name needs to do is be memorable enough to stick, simple enough to share, and unique enough that you own it completely across every platform where your customers might look for you.</p>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">What Makes a Name Work</h2>
      <p className="mb-4 text-ink-mid">There is no formula for a great business name. But there are consistent characteristics that separate names which build strong brands from names which create friction at every step. Below are the six that matter most.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-5 mb-9">
        {[
          { num: '01', title: 'Memorable', body: 'A stranger who hears your name once should be able to recall it the next day. Short words, distinct sounds and unexpected combinations stick better than generic descriptions. If your name sounds like three other businesses in your industry, none of you are memorable.', ex: 'Test: Say your name once to someone you know. Ask them to repeat it back to you the next morning without prompting. Did they get it?' },
          { num: '02', title: 'Unique', body: 'Unique means no one else is using it — not on CIPA, not on Google, not on your domain, not on social media. Unique also means it cannot be confused with an existing brand. "Botswan-Air" is too close to Air Botswana. Unique names are protectable names.', ex: 'Test: Search the exact name and close variations on all four points of the verification check in this module.' },
          { num: '03', title: 'Simple to spell', body: 'If a customer hears your name spoken and has to guess how to spell it, they will often guess wrong — and find a competitor instead. Creative spellings, deliberate misspellings and unusual punctuation all create search problems. The simpler the spelling, the more findable you are.', ex: 'Test: Say your business name out loud to someone. Ask them to type it into their phone without seeing it written. How many letters did they get wrong?' },
          { num: '04', title: 'Simple to pronounce', body: 'People do not share things they cannot say confidently. If your name requires correction every time it is spoken — or if it has a pronunciation that only makes sense once you have seen it written — you are adding friction to every word-of-mouth referral your business will ever receive.', ex: 'Test: Ask five people from different backgrounds to read the name silently, then say it out loud. Did they all say the same thing?' },
          { num: '05', title: 'Available everywhere', body: 'A name that is registered on CIPA but taken as a domain and all social media handles is an incomplete asset. Consistency across platforms is how customers find you, trust you and refer you. Your name should be available — or adaptable — across the CIPA register, a .co.bw or .com domain, and the major social platforms your customers use.', ex: 'Test: Run the full four-point check in the verification tool in this module before you commit to any name.' },
          { num: '06', title: 'No unintended meanings', body: 'Check your name in Setswana, English and any other language your customers speak. A name that sounds neutral in one language may carry a negative meaning, a rude connotation or an unintended double meaning in another. This is especially important if you plan to serve multiple language communities or expand beyond Botswana.', ex: 'Test: Ask native Setswana speakers and native English speakers to tell you what they hear when you say the name. Listen carefully.' },
        ].map(cc => (
          <div key={cc.num} className="bg-paper-warm border border-paper-rule rounded-md py-4 px-4.5">
            <div className="font-mono text-[11px] text-ink-light mb-1.5">{cc.num}</div>
            <div className="text-[14px] font-semibold text-ink mb-1.5">{cc.title}</div>
            <div className="text-[13px] text-ink-light leading-[1.5]">{cc.body}</div>
            <div className="mt-2 text-[12px] text-ink-light italic pt-1.5 border-t border-paper-rule"><strong className="text-accent-dark font-normal not-italic">{cc.ex.split(':')[0]}:</strong>{cc.ex.substring(cc.ex.indexOf(':') + 1)}</div>
          </div>
        ))}
      </div>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">The Four-Point Check</h2>
      <p className="mb-4 text-ink-mid">Before you commit to any business name — before you tell anyone, before you design a logo, before you print a business card — you must verify that the name is available across all four of the following points. Skipping even one of them is a risk you do not need to take.</p>

      <div className="flex flex-col gap-0 my-6 mb-9 border border-paper-rule rounded-lg overflow-hidden">
        <div className="flex gap-0 border-b border-paper-rule">
          <div className="w-[60px] shrink-0 flex flex-col items-center justify-center py-4 px-2.5 gap-1 bg-accent-bg">
            <div className="font-mono text-[18px] font-medium leading-none text-accent-dark">01</div>
          </div>
          <div className="flex-1 py-4 px-4.5 border-l border-paper-rule">
            <div className="text-[14px] font-semibold text-ink mb-1">CIPA — the Companies and Intellectual Property Authority</div>
            <div className="text-[13px] text-ink-mid leading-[1.6] mb-1.5">CIPA maintains the official register of all business names and companies in Botswana. If your chosen name is already registered by someone else — even a dormant or inactive company — CIPA will reject your application. This check must happen before any other step in the registration process.</div>
            <div className="text-[12px] text-ink-light leading-[1.5]"><strong className="text-ink-mid">How to check:</strong> Visit <span className="font-mono">cipa.org.bw</span> and use the public name search function on the CIPA eBiz portal. Search your exact name, common abbreviations, and phonetically similar names. Availability on CIPA does not guarantee registration — the name must also not be misleading, offensive or too similar to an existing entity — but unavailability is an immediate stop.</div>
          </div>
        </div>
        <div className="flex gap-0 border-b border-paper-rule">
          <div className="w-[60px] shrink-0 flex flex-col items-center justify-center py-4 px-2.5 gap-1 bg-[#e6f1fb]">
            <div className="font-mono text-[18px] font-medium leading-none text-[#185FA5]">02</div>
          </div>
          <div className="flex-1 py-4 px-4.5 border-l border-paper-rule">
            <div className="text-[14px] font-semibold text-ink mb-1">Google — the world's first impression</div>
            <div className="text-[13px] text-ink-mid leading-[1.6] mb-1.5">When a customer hears your name for the first time, many will search it before they contact you. If your name returns results for another business — especially in the same industry, or anywhere in southern Africa — that business will capture attention that belongs to you. A clean Google result is a competitive advantage from your first day of operation.</div>
            <div className="text-[12px] text-ink-light leading-[1.5]"><strong className="text-ink-mid">How to check:</strong> Search the exact name in quotes: <span className="font-mono">"YourBusinessName"</span>. Also search without quotes. Check image results. Check Google Maps. Search the name with Botswana added: <span className="font-mono">"YourBusinessName Botswana"</span>. If you find another active business with a similar name, note the risk before proceeding.</div>
          </div>
        </div>
        <div className="flex gap-0 border-b border-paper-rule">
          <div className="w-[60px] shrink-0 flex flex-col items-center justify-center py-4 px-2.5 gap-1 bg-warn-bg">
            <div className="font-mono text-[18px] font-medium leading-none text-warn">03</div>
          </div>
          <div className="flex-1 py-4 px-4.5 border-l border-paper-rule">
            <div className="text-[14px] font-semibold text-ink mb-1">Domain name — your address on the internet</div>
            <div className="text-[13px] text-ink-mid leading-[1.6] mb-1.5">Your website domain should match your business name exactly. A mismatch — <span className="font-mono">yourcompany.com</span> going to a different business while you operate on <span className="font-mono">yourcompanybw.com</span> — creates confusion and sends organic traffic to your competitor. Secure your domain before registration, not after. Domains cost as little as P100–P400 per year and can be registered the same day.</div>
            <div className="text-[12px] text-ink-light leading-[1.5]"><strong className="text-ink-mid">How to check:</strong> Search on <span className="font-mono">godaddy.com</span>, <span className="font-mono">cheapnames.com</span> or <span className="font-mono">nic.bw</span> (for .co.bw domains). Check both <span className="font-mono">.com</span> and <span className="font-mono">.co.bw</span>. If the .com is taken but the .co.bw is free, that is often acceptable for a business operating primarily in Botswana. If both are taken by active businesses, reconsider the name.</div>
          </div>
        </div>
        <div className="flex gap-0">
          <div className="w-[60px] shrink-0 flex flex-col items-center justify-center py-4 px-2.5 gap-1 bg-[#eeedfe]">
            <div className="font-mono text-[18px] font-medium leading-none text-[#534AB7]">04</div>
          </div>
          <div className="flex-1 py-4 px-4.5 border-l border-paper-rule">
            <div className="text-[14px] font-semibold text-ink mb-1">Social media — where your customers will look for you</div>
            <div className="text-[13px] text-ink-mid leading-[1.6] mb-1.5">Social media marketing is not optional for a modern Botswana business — it is the primary channel for most customer discovery, especially for businesses targeting individuals and small organisations. Your handle — your username — on each platform should match your business name exactly. Inconsistent handles reduce discoverability and create brand confusion.</div>
            <div className="text-[12px] text-ink-light leading-[1.5]"><strong className="text-ink-mid">How to check:</strong> Search the exact name on Facebook, Instagram, TikTok, LinkedIn and X (Twitter). Check whether existing accounts with that name are active, inactive or available. If the exact handle is taken by an active account, look for a clean variation — adding BW, Botswana, or a simple connector — but keep it as close to the original as possible. Claim handles as soon as you confirm the name, even before registration.</div>
          </div>
        </div>
      </div>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">The Power of Consistency</h2>
      <p className="mb-4 text-ink-mid">When a customer hears your business name for the first time — from a friend, from a post on social media, from a printed flyer — the journey that follows looks like this: they remember the name, they search for it, and they find you. Or they do not.</p>
      <p className="mb-4 text-ink-mid">Consistency across all four points is what makes the second outcome possible. If your company is registered as <em>Tlotlo Cleaning Services</em> on CIPA, your domain is <span className="font-mono">tlotlocleaning.co.bw</span>, your Facebook page is <em>Tlotlo Cleaning</em>, and your TikTok handle is <span className="font-mono">@tlotlocleaning</span> — you are findable. Every search, every referral, every business card leads to the same place.</p>
      <p className="mb-4 text-ink-mid">If your CIPA name is <em>Tlotlo Cleaning Services (Pty) Ltd</em>, your domain is <span className="font-mono">cleaningbw2019.co.bw</span>, your Facebook is <em>Tlotlo's Cleaning</em> and your TikTok is <span className="font-mono">@tlotlo_cleans_gabs</span> — customers who try to find you will sometimes succeed and often fail. Every inconsistency costs you discovery.</p>

      <h3 className="font-sans text-[14px] font-semibold text-ink mt-7 mb-2 uppercase tracking-[.05em]">Approved handle variations</h3>
      <p className="mb-4 text-ink-mid">Your exact name may not be available everywhere. These are the acceptable ways to create a consistent variation without breaking brand recognition.</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 my-5 mb-8">
        <div className="bg-paper-warm border border-paper-rule rounded-md py-3 px-3.5">
          <div className="font-mono text-[10px] tracking-[.07em] uppercase text-ink-light mb-1.5">Add BW</div>
          <div className="font-mono text-[13px] text-ink font-medium">@tlotlocleaning<br/>→ @tlotlocleaningbw</div>
          <div className="text-[11px] text-ink-light mt-1.5 leading-[1.4]">Clean, local, still discoverable. Best first variation to try.</div>
        </div>
        <div className="bg-paper-warm border border-paper-rule rounded-md py-3 px-3.5">
          <div className="font-mono text-[10px] tracking-[.07em] uppercase text-ink-light mb-1.5">Add "official"</div>
          <div className="font-mono text-[13px] text-ink font-medium">@tlotlocleaning<br/>→ @tlotlocleaningofficial</div>
          <div className="text-[11px] text-ink-light mt-1.5 leading-[1.4]">Signals authority. Useful when the name is common. Longer to type.</div>
        </div>
        <div className="bg-paper-warm border border-paper-rule rounded-md py-3 px-3.5">
          <div className="font-mono text-[10px] tracking-[.07em] uppercase text-ink-light mb-1.5">Add "HQ"</div>
          <div className="font-mono text-[13px] text-ink font-medium">@tlotlocleaning<br/>→ @tlotlocleaninghq</div>
          <div className="text-[11px] text-ink-light mt-1.5 leading-[1.4]">Professional tone. Works well for service businesses and consultancies.</div>
        </div>
        <div className="bg-paper-warm border border-paper-rule rounded-md py-3 px-3.5">
          <div className="font-mono text-[10px] tracking-[.07em] uppercase text-ink-light mb-1.5">Abbreviate the name</div>
          <div className="font-mono text-[13px] text-ink font-medium">Tlotlo Cleaning Services<br/>→ @tlotlocs</div>
          <div className="text-[11px] text-ink-light mt-1.5 leading-[1.4]">Only works if the abbreviation is still recognisable and pronounceable.</div>
        </div>
        <div className="bg-paper-warm border border-paper-rule rounded-md py-3 px-3.5">
          <div className="font-mono text-[10px] tracking-[.07em] uppercase text-ink-light mb-1.5">Remove spacing words</div>
          <div className="font-mono text-[13px] text-ink font-medium">Tlotlo and Partners<br/>→ @tlotlopartners</div>
          <div className="text-[11px] text-ink-light mt-1.5 leading-[1.4]">Drop "and", "the", "of" to create a cleaner handle without changing the name.</div>
        </div>
        <div className="bg-paper-warm border border-paper-rule rounded-md py-3 px-3.5">
          <div className="font-mono text-[10px] tracking-[.07em] uppercase text-ink-light mb-1.5">What to avoid</div>
          <div className="font-mono text-[13px] text-ink font-medium">@tlotlo_cleaning_services_gabs_2021</div>
          <div className="text-[11px] text-ink-light mt-1.5 leading-[1.4]">Numbers, years, underscores and location tags make handles hard to remember and type.</div>
        </div>
      </div>

      <div className="border border-paper-rule rounded-md overflow-hidden my-8">
        <div className="bg-ink text-paper py-2.5 px-4.5 font-mono text-[11px] tracking-[.08em] uppercase">Common naming mistakes — and what they cost you</div>
        <div className="p-4.5 bg-paper-warm">
          <p className="text-[14px] text-ink-mid mb-3 leading-[1.6]"><strong className="text-ink font-semibold">Naming after yourself.</strong> "Kefilwe Enterprises" or "Moeti and Associates" can work, but only if your personal reputation is the product — consultants, lawyers, architects. For a product business or a business you intend to sell or scale, a personal name is a ceiling. The business cannot exist beyond you, and buyers pay less for businesses that depend on a person.</p>
          <p className="text-[14px] text-ink-mid mb-3 leading-[1.6]"><strong className="text-ink font-semibold">Describing exactly what you do.</strong> "Fast Delivery Logistics Botswana" tells people what you do, but it is unmemorable, difficult to own online, and impossible to evolve. If you expand into warehousing, your name becomes a lie. Names that describe functions date quickly. Names that stand for something endure.</p>
          <p className="text-[14px] text-ink-mid mb-3 leading-[1.6]"><strong className="text-ink font-semibold">Misspelling for uniqueness.</strong> "Kleen" instead of "Clean", "Xcellent" instead of "Excellent". The theory is that misspellings are more unique. The reality is that customers cannot search for what they cannot spell, and spell-checkers will autocorrect their way to your competitor.</p>
          <p className="text-[14px] text-ink-mid mb-0 leading-[1.6]"><strong className="text-ink font-semibold">Registering only on CIPA and assuming you are done.</strong> CIPA registration protects your company name legally in Botswana — it does not claim your domain, it does not secure your social handles, and it does not prevent someone in South Africa from operating under the same name and outranking you on Google. The four-point check is the complete job. CIPA is only one quarter of it.</p>
        </div>
      </div>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">Example Names — What Works and What Does Not</h2>
      <p className="mb-4 text-ink-mid">Study these examples. For each name, consider whether you would remember it the next day, whether you could search for it easily, and whether it could grow beyond its original category.</p>

      <div className="border border-paper-rule rounded-lg overflow-hidden my-6 mb-9">
        <div className="bg-paper-warm py-3 px-4.5 font-mono text-[11px] tracking-[.08em] uppercase text-ink-light border-b border-paper-rule">Name analysis — Botswana business naming examples</div>
        <div className="p-0">
          <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-paper-rule">
            <div className="py-2.5 px-3.5 font-mono text-[10px] tracking-[.07em] uppercase text-ink-light bg-paper-warm border-r border-paper-rule">Name</div>
            <div className="py-2.5 px-3.5 font-mono text-[10px] tracking-[.07em] uppercase text-ink-light bg-paper-warm border-r border-paper-rule">Memorable</div>
            <div className="py-2.5 px-3.5 font-mono text-[10px] tracking-[.07em] uppercase text-ink-light bg-paper-warm border-r border-paper-rule">Easy to search</div>
            <div className="py-2.5 px-3.5 font-mono text-[10px] tracking-[.07em] uppercase text-ink-light bg-paper-warm">Can it grow?</div>
          </div>
          {[
            { n: 'Choppies', m: { b: 'Yes', t: 'short, unusual, sticks', c: 'y' }, s: { b: 'Yes', t: 'unique term, clean results', c: 'y' }, g: { b: 'Yes', t: 'abstract enough to mean anything', c: 'y' } },
            { n: 'Letshego', m: { b: 'Yes', t: 'culturally grounded, distinct', c: 'y' }, s: { b: 'Yes', t: 'unique enough internationally', c: 'y' }, g: { b: 'Yes', t: 'now in 11 African countries', c: 'y' } },
            { n: 'BW Fast Cleaning and Gardening Services', m: { b: 'No', t: 'too long, forgettable', c: 'n' }, s: { b: 'No', t: 'generic words, no ownership', c: 'n' }, g: { b: 'No', t: 'locked to category', c: 'n' } },
            { n: 'Phanda', m: { b: 'Yes', t: 'short, Setswana, culturally resonant', c: 'y' }, s: { b: 'Partly', t: 'common word, needs strong SEO', c: 'm' }, g: { b: 'Yes', t: 'abstract enough to expand', c: 'y' } },
            { n: 'Kleen Xpress 2019', m: { b: 'No', t: 'misspelling + year = weak', c: 'n' }, s: { b: 'No', t: 'autocorrect will fight you', c: 'n' }, g: { b: 'No', t: 'the year dates it immediately', c: 'n' } },
            { n: 'Tlhaloso', m: { b: 'Yes', t: 'distinct, meaningful in Setswana', c: 'y' }, s: { b: 'Yes', t: 'unusual enough to own online', c: 'y' }, g: { b: 'Depends', t: 'meaning may limit perception', c: 'm' } },
          ].map((row, i) => (
            <div key={i} className="grid grid-cols-2 sm:grid-cols-4 border-b border-paper-rule last:border-0">
              <div className="py-2.5 px-3.5 text-[15px] text-ink font-semibold font-serif border-r border-paper-rule leading-[1.4]">{row.n}</div>
              <div className="py-2.5 px-3.5 text-[13px] text-ink-mid border-r border-paper-rule leading-[1.4]">
                <span className={cn("inline-block font-mono text-[10px] py-0.5 px-1.5 rounded-[3px] mr-1", row.m.c === 'y' ? 'bg-accent-bg text-accent-dark' : row.m.c === 'n' ? 'bg-warn-bg text-warn' : 'bg-paper-warm text-ink-light')}>{row.m.b}</span> — {row.m.t}
              </div>
              <div className="py-2.5 px-3.5 text-[13px] text-ink-mid border-r border-paper-rule leading-[1.4]">
                <span className={cn("inline-block font-mono text-[10px] py-0.5 px-1.5 rounded-[3px] mr-1", row.s.c === 'y' ? 'bg-accent-bg text-accent-dark' : row.s.c === 'n' ? 'bg-warn-bg text-warn' : 'bg-paper-warm text-ink-light')}>{row.s.b}</span> — {row.s.t}
              </div>
              <div className="py-2.5 px-3.5 text-[13px] text-ink-mid leading-[1.4]">
                <span className={cn("inline-block font-mono text-[10px] py-0.5 px-1.5 rounded-[3px] mr-1", row.g.c === 'y' ? 'bg-accent-bg text-accent-dark' : row.g.c === 'n' ? 'bg-warn-bg text-warn' : 'bg-paper-warm text-ink-light')}>{row.g.b}</span> — {row.g.t}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FORM: NAME VERIFICATION TOOL */}
      <div className="mx-[-40px] bg-[#1c1a16] p-10 my-10">
        <div className="font-mono text-[10px] tracking-[.12em] uppercase text-[#f7f4ef]/35 mb-2">Module 3 · Verification Tool</div>
        <div className="font-serif text-[28px] text-[#f7f4ef] mb-1">Four-Point Name Check</div>
        <div className="text-[13px] text-[#f7f4ef]/40 mb-8 font-mono">Enter up to three name candidates. Run each one through all four checkpoints and record what you find. Complete all three before making your final decision.</div>

        <div className="flex gap-2 mb-6">
          {[0, 1, 2].map(i => (
            <div 
              key={i} 
              onClick={() => setActivePanel(i)}
              className={cn(
                "flex-1 py-2.5 px-3.5 rounded-md border text-center cursor-pointer transition-all",
                activePanel === i 
                  ? "bg-white/10 border-white/25 text-[#f7f4ef] font-medium" 
                  : "bg-white/5 border-white/10 text-[#f7f4ef]/40 font-sans text-[13px]"
              )}
            >
              <div className="font-mono text-[10px] tracking-[.07em] uppercase text-[#f7f4ef]/30 mb-1">Option {['A', 'B', 'C'][i]}</div>
              <div className="text-[13px] mt-0.5 whitespace-nowrap overflow-hidden text-ellipsis">{state[i].name || `${['First', 'Second', 'Third'][i]} name candidate`}</div>
            </div>
          ))}
        </div>

        <div>
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3 items-end mb-5">
            <div className="flex flex-col gap-1.5">
              <div className="font-mono text-[10px] tracking-[.09em] uppercase text-[#f7f4ef]/35">Enter name candidate {['A', 'B', 'C'][activePanel]}</div>
              <input 
                className="bg-white/5 border border-white/15 rounded-md py-2.5 px-3.5 text-[#f7f4ef] font-serif text-[20px] w-full outline-none transition-colors focus:border-[#1d9e75]/60 placeholder:text-[#f7f4ef]/20 placeholder:font-sans placeholder:text-[16px]" 
                placeholder="e.g. Phanda, Sediko, Rollout…"
                value={state[activePanel].name}
                onChange={e => updateName(activePanel, e.target.value)}
              />
            </div>
            <div className="w-14 h-14 rounded-full border-2 border-white/15 flex flex-col items-center justify-center shrink-0">
              <div className="font-serif text-[22px] text-[#f7f4ef] leading-none">{getScore(state[activePanel].checks) ?? '—'}</div>
              <div className="font-mono text-[9px] text-[#f7f4ef]/30">/ 4</div>
            </div>
          </div>

          <div className="font-mono text-[10px] tracking-[.09em] uppercase text-[#f7f4ef]/30 mb-3 pb-1.5 border-b border-white/10">Four-point verification — mark each result as you complete the check</div>

          {points.map((pt, pi) => (
            <div key={pi} className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-4 py-3 border-b border-white/5 last:border-0">
              <div className="flex-1">
                <div className="text-[14px] font-semibold text-[#f7f4ef] mb-1">0{pi + 1} · {pt.label}</div>
                <div className="text-[12px] text-[#f7f4ef]/45 leading-[1.4]">{pt.sub}</div>
              </div>
              <div className="flex gap-1.5 shrink-0 mt-1 sm:mt-0">
                <button 
                  onClick={() => setCheck(activePanel, pi, 'clear')}
                  className={cn("py-1.5 px-3.5 rounded border border-white/10 bg-transparent text-[#f7f4ef]/45 font-mono text-[12px] cursor-pointer transition-all hover:border-white/30 hover:text-[#f7f4ef]", state[activePanel].checks[pi] === 'clear' && "bg-accent border-accent text-white")}
                >Clear</button>
                <button 
                  onClick={() => setCheck(activePanel, pi, 'unsure')}
                  className={cn("py-1.5 px-3.5 rounded border border-white/10 bg-transparent text-[#f7f4ef]/45 font-mono text-[12px] cursor-pointer transition-all hover:border-white/30 hover:text-[#f7f4ef]", state[activePanel].checks[pi] === 'unsure' && "bg-[#ba7517]/65 border-[#ba7517]/90 text-white")}
                >Unsure</button>
                <button 
                  onClick={() => setCheck(activePanel, pi, 'taken')}
                  className={cn("py-1.5 px-3.5 rounded border border-white/10 bg-transparent text-[#f7f4ef]/45 font-mono text-[12px] cursor-pointer transition-all hover:border-white/30 hover:text-[#f7f4ef]", state[activePanel].checks[pi] === 'taken' && "bg-warn border-warn text-white")}
                >Taken</button>
              </div>
            </div>
          ))}

          <div className="mt-4 bg-white/5 border border-white/10 rounded-md py-3 px-3.5">
            <div className="font-mono text-[10px] tracking-[.09em] uppercase text-[#f7f4ef]/30 mb-2">Notes for option {['A', 'B', 'C'][activePanel]} — what you found, variations you considered, conflicts to resolve</div>
            <div className="flex flex-col">
              <div className="border-b border-white/10 h-[26px]"></div><div className="border-b border-white/10 h-[26px]"></div>
              <div className="border-b border-white/10 h-[26px]"></div><div className="border-b border-white/10 h-[26px]"></div>
            </div>
          </div>

          {(() => {
            const v = getVerdict(state[activePanel].checks);
            return (
              <div className="mt-5 py-4 px-4.5 rounded-md border border-white/10 bg-white/5 flex gap-4 items-center">
                <div className="text-[24px] shrink-0">{v.icon}</div>
                <div>
                  <div className="font-mono text-[10px] tracking-[.08em] uppercase text-[#f7f4ef]/35 mb-1">{v.tag}</div>
                  <div className="text-[13px] text-[#f7f4ef] leading-[1.5]">{v.msg}</div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Comparison summary */}
        <div className="mt-7 py-4 px-4.5 bg-white/5 border border-white/10 rounded-md">
          <div className="font-mono text-[10px] tracking-[.09em] uppercase text-[#f7f4ef]/30 mb-3.5">Side-by-side comparison — all three names</div>
          <div className="flex flex-col gap-2">
            <div className="grid grid-cols-[80px_1fr_1fr_1fr] sm:grid-cols-[120px_1fr_1fr_1fr] gap-2.5 items-center">
              <div></div>
              <div className="font-mono text-[10px] tracking-[.07em] uppercase text-[#f7f4ef]/25 text-center">Option A</div>
              <div className="font-mono text-[10px] tracking-[.07em] uppercase text-[#f7f4ef]/25 text-center">Option B</div>
              <div className="font-mono text-[10px] tracking-[.07em] uppercase text-[#f7f4ef]/25 text-center">Option C</div>
            </div>
            {points.map((pt, pi) => (
              <div key={pi} className="grid grid-cols-[80px_1fr_1fr_1fr] sm:grid-cols-[120px_1fr_1fr_1fr] gap-2.5 items-center">
                <div className="text-[12px] text-[#f7f4ef]/50">{pt.label.split(' ')[0]}</div>
                <div className="font-mono text-[11px] text-center">{renderDot(state[0].checks[pi])}</div>
                <div className="font-mono text-[11px] text-center">{renderDot(state[1].checks[pi])}</div>
                <div className="font-mono text-[11px] text-center">{renderDot(state[2].checks[pi])}</div>
              </div>
            ))}
            <div className="grid grid-cols-[80px_1fr_1fr_1fr] sm:grid-cols-[120px_1fr_1fr_1fr] gap-2.5 items-center border-t border-white/10 pt-2 mt-1">
              <div className="font-semibold text-[#f7f4ef]/70 text-[12px]">Score</div>
              {[0, 1, 2].map(i => {
                const sc = getScore(state[i].checks);
                return (
                  <div key={i} className="text-center font-serif text-[16px]" style={{ color: sc === 4 ? '#5DCAA5' : sc === 3 ? '#FAC775' : sc !== null ? '#F09595' : 'rgba(247,244,239,0.4)' }}>
                    {sc !== null ? `${sc} / 4` : '—'}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Final choice field */}
        <div className="mt-5 bg-[#1d9e75]/10 border border-[#1d9e75]/30 rounded-md py-4 px-4.5">
          <div className="font-mono text-[10px] tracking-[.09em] uppercase text-[#5dcaa5]/65 mb-1.5">My chosen name — after completing all three checks</div>
          <div className="text-[13px] text-[#f7f4ef]/60 mb-2.5 leading-[1.5]">Choose the name that passes the most points cleanly. If two names tie, choose the one that is more memorable and easier to search.</div>
          <div className="flex flex-col">
            <div className="border-b border-white/10 h-[26px]"></div>
            <div className="border-b border-white/10 h-[26px]"></div>
          </div>
        </div>

      </div>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">Practice Questions</h2>
      <p className="mb-4 text-ink-mid">Work through each scenario before completing the assignment.</p>

      <div className="flex flex-col gap-5 my-5 mb-9">
        {[
          { num: 'Q01', q: 'A name that passes CIPA — but fails everywhere else', context: 'Kagiso registers her interior design business as "Modern Spaces Botswana (Pty) Ltd" on CIPA with no problems. She then discovers that modernspacesbotswana.com is taken by a South African company with a similar name, that @modernspacesbotswana is already an active Instagram page with 4,000 followers, and that Google returns the South African company first for "Modern Spaces Botswana." She has already printed 500 business cards. What were her mistakes in sequence? What should she have done, and in what order? What are her options now?' },
          { num: 'Q02', q: 'Evaluate these three name candidates', context: 'A man in Francistown wants to start a mobile tyre fitting and repair service. He has three name ideas: (A) Tyre King Francistown Mobile Services, (B) Maburu (a Setswana word for tyres), (C) Rollout. For each name, rate it on memorability, ease of search, potential for confusion, and room to grow. Which would you recommend and why? What four-point checks would you run first?' },
          { num: 'Q03', q: 'The handle problem — what is the best variation?', context: 'A woman wants to name her catering business "Sediko" — a Setswana word meaning "circles" or "gatherings." The domain sediko.com is taken by a Portuguese company. The handles @sediko are taken on Instagram and TikTok by inactive accounts with fewer than 50 followers each. The .co.bw domain is available. List all the handle and domain options she should consider. Rank them from best to least ideal. Which combination would you recommend and why?' },
        ].map(pq => (
          <div key={pq.num} className="border border-paper-rule rounded-md overflow-hidden">
            <div className="flex gap-3.5 items-center py-3 px-4 bg-paper-warm border-b border-paper-rule">
              <span className="font-mono text-[11px] text-ink-light bg-paper-rule py-0.5 px-2 rounded-[3px] whitespace-nowrap">{pq.num}</span>
              <span className="text-[14px] font-semibold text-ink leading-[1.4]">{pq.q}</span>
            </div>
            <div className="py-3.5 px-4">
              <p className="text-[13px] text-ink-mid leading-[1.6] mb-2.5">{pq.context}</p>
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
          <strong className="text-ink block text-[13px]">CIPA name search</strong>
          The official search function on the CIPA eBiz portal that tells you whether a business name or company name is already registered in Botswana. Availability here is a necessary condition for registration — but not a sufficient one for a complete name strategy.
        </div>
        <div className="text-[13px] text-ink-mid py-2 px-3 border-l-2 border-paper-rule leading-[1.5]">
          <strong className="text-ink block text-[13px]">Domain name</strong>
          The web address linked to your business — the part after "www." A domain should match your business name exactly, or as closely as possible. Common extensions for Botswana businesses are .co.bw (local) and .com (international).
        </div>
        <div className="text-[13px] text-ink-mid py-2 px-3 border-l-2 border-paper-rule leading-[1.5]">
          <strong className="text-ink block text-[13px]">Handle / username</strong>
          The unique identifier for your business on a social media platform — the name after the @ symbol. Handles should match your business name across all platforms to ensure consistency and discoverability.
        </div>
        <div className="text-[13px] text-ink-mid py-2 px-3 border-l-2 border-paper-rule leading-[1.5]">
          <strong className="text-ink block text-[13px]">Brand consistency</strong>
          The practice of using the same name, spelling, and handle across all platforms — CIPA registration, domain, and social media. Consistency means a customer who hears your name once can find you reliably regardless of where they search.
        </div>
        <div className="text-[13px] text-ink-mid py-2 px-3 border-l-2 border-paper-rule leading-[1.5]">
          <strong className="text-ink block text-[13px]">Trademark</strong>
          A legally registered mark — a name, logo or symbol — that protects your exclusive right to use it in commerce. In Botswana, trademarks are registered through CIPA's Intellectual Property division. A CIPA company registration is not a trademark. They are separate processes with separate protections.
        </div>
        <div className="text-[13px] text-ink-mid py-2 px-3 border-l-2 border-paper-rule leading-[1.5]">
          <strong className="text-ink block text-[13px]">Penetration (name)</strong>
          How deeply a name becomes associated with your business in the minds of your target customers. Penetration depends on memorability, consistency, and repetition. A name that is easy to say, easy to search and consistent across platforms builds penetration faster than one that requires explanation every time it is encountered.
        </div>
      </div>

      <div className="border-2 border-ink rounded-md p-7 my-12 relative">
        <div className="absolute -top-3 left-5 bg-paper px-2.5 font-mono text-[10px] tracking-[.12em] uppercase text-ink font-medium">Practical assignment — Module 3</div>
        <h3 className="mt-0 text-[16px] normal-case tracking-normal text-ink font-sans font-semibold mb-2">Verify three names. Choose one. Claim it before registration.</h3>
        <p className="text-[14px] mb-3 text-ink-mid">The goal of this assignment is to leave Module 3 with one verified, available name — ready to take into CIPA. Do not move to Module 4 with an unverified name. A name change after registration is costly and time-consuming.</p>
        <ul className="list-none m-0 mt-3.5">
          <li className="flex gap-3 items-start mb-2.5 text-[14px] text-ink-mid leading-[1.5]">
            <div className="w-[18px] h-[18px] border-[1.5px] border-paper-rule rounded-[3px] shrink-0 mt-0.5"></div>
            Generate at least three name candidates for your business. Apply the six criteria — memorable, unique, simple to spell, simple to pronounce, available, no unintended meanings — to each one before running the checks.
          </li>
          <li className="flex gap-3 items-start mb-2.5 text-[14px] text-ink-mid leading-[1.5]">
            <div className="w-[18px] h-[18px] border-[1.5px] border-paper-rule rounded-[3px] shrink-0 mt-0.5"></div>
            Run the four-point check for each candidate. Use the verification tool in this module. Record every result — not just the failures. A name that is fully clear across all four points is a rare and valuable asset.
          </li>
          <li className="flex gap-3 items-start mb-2.5 text-[14px] text-ink-mid leading-[1.5]">
            <div className="w-[18px] h-[18px] border-[1.5px] border-paper-rule rounded-[3px] shrink-0 mt-0.5"></div>
            Say each name out loud to at least three people you do not work with. Ask them to repeat it back to you, spell it from memory, and tell you what they think the business does. Record their responses.
          </li>
          <li className="flex gap-3 items-start mb-2.5 text-[14px] text-ink-mid leading-[1.5]">
            <div className="w-[18px] h-[18px] border-[1.5px] border-paper-rule rounded-[3px] shrink-0 mt-0.5"></div>
            Select your final name based on the verification results and the feedback you collected. Write down the specific reasons you chose it over the alternatives.
          </li>
          <li className="flex gap-3 items-start mb-2.5 text-[14px] text-ink-mid leading-[1.5]">
            <div className="w-[18px] h-[18px] border-[1.5px] border-paper-rule rounded-[3px] shrink-0 mt-0.5"></div>
            Claim your social media handles immediately after selecting the name — even before CIPA registration. Handles on Facebook, Instagram and TikTok can be created with a free account in minutes. Do not wait. Claim them now.
          </li>
        </ul>

        <div className="mt-5 bg-paper-warm rounded p-3.5">
          <div className="font-mono text-[10px] tracking-[.08em] uppercase text-ink-light mb-2">My chosen name and why — include the four-point check result</div>
          <div className="flex flex-col">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="border-b border-paper-rule h-8"></div>
            ))}
          </div>
        </div>
        <div className="mt-2.5 bg-paper-warm rounded p-3.5">
          <div className="font-mono text-[10px] tracking-[.08em] uppercase text-ink-light mb-2">What three people said when they heard the name — and what it tells me</div>
          <div className="flex flex-col">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="border-b border-paper-rule h-8"></div>
            ))}
          </div>
        </div>
      </div>

      <p className="text-center font-mono text-[12px] text-ink-light mt-12">Module 3 complete · Proceed to Module 4 — Legal Structure</p>

    </div>
  );
}
