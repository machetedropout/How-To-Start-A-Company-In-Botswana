import React, { useState } from 'react';
import { cn } from '../lib/utils';

type Question = {
  q: string;
  hint: string;
  options: { label: string; val: string }[];
};

const questions: Question[] = [
  {
    q: 'Will your business make a profit and distribute it to owners?',
    hint: 'If the goal is revenue for yourself or partners — yes. If all money is reinvested into a mission — no.',
    options: [
      { label: 'Yes — I want to earn income and distribute profits', val: 'profit' },
      { label: 'No — all revenue will be reinvested into our mission', val: 'nonprofit' },
    ]
  },
  {
    q: 'Will you be operating alone, or with partners or co-founders?',
    hint: 'This affects your share structure, governance, and liability exposure.',
    options: [
      { label: 'Alone — just me', val: 'solo' },
      { label: 'With one or more partners or co-founders', val: 'partners' },
    ]
  },
  {
    q: 'Do you intend to tender for government contracts or apply for formal funding?',
    hint: 'Tenders and most formal funding programmes require a registered company — not just a business name.',
    options: [
      { label: 'Yes — government tenders and / or formal funding are part of my plan', val: 'tender_yes' },
      { label: 'Not in the near future — I am focused on private clients first', val: 'tender_no' },
    ]
  },
  {
    q: 'Do you plan to employ staff or take on significant financial obligations?',
    hint: 'Employment contracts, leases, and supplier agreements all create liability. The structure determines whether that liability is personal or corporate.',
    options: [
      { label: 'Yes — I plan to hire staff or commit to contracts worth significant amounts', val: 'staff_yes' },
      { label: 'No — I am starting small with no significant commitments initially', val: 'staff_no' },
    ]
  },
  {
    q: 'Do you intend to attract equity investment — sell shares to investors?',
    hint: 'Only a company with share capital (a Pty Ltd) can issue equity to investors. A business name cannot.',
    options: [
      { label: 'Yes — equity investors, CEDA venture funding, or angel investment is possible', val: 'equity_yes' },
      { label: 'No — I will fund this through my own means or revenue', val: 'equity_no' },
    ]
  },
  {
    q: 'For the non-profit path — what is the nature of your organisation?',
    hint: 'Answer only if you selected "non-profit" in Question 1. If you are on the for-profit path, select "Not applicable."',
    options: [
      { label: 'An NGO, foundation, or social enterprise with a defined public or community mission', val: 'ngo' },
      { label: 'A club, church, community group, or membership association', val: 'society' },
      { label: 'Not applicable — I am on the for-profit path', val: 'na_nonprofit' },
    ]
  },
  {
    q: 'How serious are you about long-term protection and credibility?',
    hint: 'A company costs P210 more than a business name at registration. In exchange, you get a wall between your personal assets and your business risks.',
    options: [
      { label: 'I want maximum protection and credibility — cost is secondary', val: 'max_protection' },
      { label: 'I want to start as simply as possible and upgrade later if needed', val: 'min_cost' },
    ]
  },
];

const resultsData = {
  pty: {
    color: '#1D9E75', bg: '#0a2e1f',
    tag: 'Recommended structure',
    name: 'Private Company (Pty) Ltd',
    sub: 'Registered with CIPA · cipa.co.bw · Total cost: P380',
    why: [
      'Your business activities, partners, or plans require the protection of a separate legal entity',
      'Liability is limited to what you invest — your personal assets are protected',
      'Banks, investors, and government procurement treat companies more seriously than business names',
      'Shares can be issued to bring in future investors or partners without restructuring',
    ],
    steps: [
      'Create your CIPA profile at cipa.co.bw',
      'Reserve your business name — P20, valid for 30 days',
      'Gather certified copies of ID for all directors and shareholders',
      'Download and complete all consent forms — wet signatures only, no typed names',
      'Edit the constitution template: insert company name, date, and complete the Controllers Form carefully',
      'Submit the full online application and pay P360',
      'After approval: open business bank account, register with BURS, get trading licence',
    ],
    costs: [
      { item: 'Name reservation', fee: 'P20' },
      { item: 'Private company registration', fee: 'P360' },
      { item: 'Company secretary appointment (once-off)', fee: 'P500' },
      { item: 'Annual returns (every year)', fee: 'P500/yr' },
      { item: 'Total to register (incl. secretary)', fee: 'P880' },
    ]
  },
  bn: {
    color: '#BA7517', bg: '#2a1c06',
    tag: 'Recommended structure',
    name: 'Business Name',
    sub: 'Registered with CIPA · cipa.co.bw · Total cost: P170',
    why: [
      'You are operating alone with limited initial risk and low overhead',
      'You are testing the market before committing to a full company structure',
      'Your income is personal and you are not taking on significant contracts or staff',
      'You can upgrade to a Pty Ltd later — but do so before the business takes on meaningful liability',
    ],
    steps: [
      'Create your CIPA profile at cipa.co.bw',
      'Reserve your business name — P20, valid for 30 days',
      'Gather your national ID copy and proof of address',
      'Complete the registration form: personal details, business activities (be specific), contacts',
      'Pay P150 and submit',
      'Download and print your Certificate of Registration when approved (~24 hours)',
      'Open a business bank account and register with BURS',
    ],
    costs: [
      { item: 'Name reservation', fee: 'P20' },
      { item: 'Business name registration', fee: 'P150' },
      { item: 'Annual returns (every 3 years)', fee: 'P500' },
      { item: 'Total to register', fee: 'P170' },
    ]
  },
  guarantee: {
    color: '#185FA5', bg: '#071828',
    tag: 'Recommended structure',
    name: 'Company Limited by Guarantee',
    sub: 'Registered with CIPA · cipa.co.bw — Total cost: P4,620 (P4,600 + P20 name)',
    why: [
      'Your organisation does not distribute profits — all revenue is reinvested into the mission',
      'You need a formal corporate structure to apply for grants and donor funding',
      'You may wish to own a for-profit subsidiary that channels revenue back to the mission',
      'A guarantee company provides legal personality, credibility, and governance structure',
    ],
    steps: [
      'Create your CIPA profile at cipa.co.bw',
      'Reserve your organisation name — P20',
      'Use the constitution template for a Company Limited by Guarantee (not Limited by Shares)',
      'Appoint board members — guarantee companies have members, not shareholders',
      'Complete registration and pay P360',
      'Open a bank account in the organisation\'s name',
      'Register with BURS and comply with annual returns and AGM requirements',
    ],
    costs: [
      { item: 'Name reservation', fee: 'P20' },
      { item: 'Guarantee company registration', fee: 'P4,600' },
      { item: 'Company secretary appointment (once-off)', fee: 'P500' },
      { item: 'Annual returns (every year)', fee: 'P500/yr' },
      { item: 'Total to register (incl. secretary)', fee: 'P5,120' },
    ]
  },
  society: {
    color: '#534AB7', bg: '#0e0c26',
    tag: 'Recommended structure',
    name: 'Society or Church Registration',
    sub: 'Registered with the Registrar of Societies · Total cost: P1,500',
    why: [
      'Membership organisations, clubs, churches, and community groups register as societies',
      'Societies are governed by a constitution and an elected committee',
      'Registration is handled through the Registrar of Societies, not CIPA',
      'If you also need to generate revenue, consider a guarantee company or a separate Pty Ltd alongside the society',
    ],
    steps: [
      'Draft a constitution for your society including name, objectives, membership rules, and committee structure',
      'Hold a founding meeting and have members sign the constitution',
      'Submit the application to the Registrar of Societies with your constitution, committee list, and required fees',
      'Open a bank account in the society\'s name once registered',
      'Hold Annual General Meetings as required by your constitution',
    ],
    costs: [
      { item: 'Society registration fee', fee: 'P1,500' },
      { item: 'Trust registration (Master of High Court)', fee: 'Confirm directly — fees vary' },
      { item: 'AGM (annual, organisational cost)', fee: 'Internal cost' },
    ]
  }
};

export function Module4View() {
  const [answers, setAnswers] = useState<(string | null)[]>(new Array(questions.length).fill(null));
  const [currentStep, setCurrentStep] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const [shareholders, setShareholders] = useState([{ name: '', pct: '' }, { name: '', pct: '' }]);

  const getResultKey = () => {
    const a = answers;
    if (a[0] === 'nonprofit') {
      if (a[5] === 'society') return 'society';
      return 'guarantee';
    }
    if (a[2] === 'tender_yes' || a[3] === 'staff_yes' || a[4] === 'equity_yes' || a[6] === 'max_protection' || a[1] === 'partners') return 'pty';
    return 'bn';
  };

  const selectOption = (val: string) => {
    const newAnswers = [...answers];
    newAnswers[currentStep] = val;
    setAnswers(newAnswers);
  };

  const nextStep = () => {
    if (answers[currentStep] === null) return;
    if (currentStep === questions.length - 1) {
      setShowResult(true);
      return;
    }
    setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const restartTree = () => {
    setAnswers(new Array(questions.length).fill(null));
    setCurrentStep(0);
    setShowResult(false);
  };

  const updateShareholder = (i: number, field: 'name' | 'pct', val: string) => {
    const newSh = [...shareholders];
    newSh[i][field] = val;
    setShareholders(newSh);
  };

  const addShareholder = () => {
    setShareholders([...shareholders, { name: '', pct: '' }]);
  };

  const removeShareholder = (i: number) => {
    if (shareholders.length <= 1) return;
    const newSh = [...shareholders];
    newSh.splice(i, 1);
    setShareholders(newSh);
  };

  const totalShares = shareholders.reduce((a, s) => a + (parseFloat(s.pct) || 0), 0);

  return (
    <div className="max-w-[740px] mx-auto py-16 px-10 text-[16px] leading-[1.75] text-ink">
      <div className="flex items-center gap-2.5 mb-12 pb-5 border-b border-paper-rule">
        <span className="font-mono text-[10px] tracking-[.12em] uppercase text-ink-light">How To Start A Company In Botswana</span>
        <span className="text-paper-rule">·</span>
        <span className="font-mono text-[10px] tracking-[.12em] uppercase text-ink-light">School of Dropouts</span>
        <span className="text-paper-rule">·</span>
        <span className="font-mono text-[10px] tracking-[.12em] uppercase text-ink-light">Version 1</span>
      </div>

      <div className="font-mono text-[11px] tracking-[.1em] uppercase text-accent mb-2.5">Module 4 of 8</div>
      <h1 className="font-serif text-[42px] leading-[1.1] text-ink mb-2">Legal Structure</h1>
      <div className="text-[18px] text-ink-mid italic font-serif mb-8">The vehicle you choose determines your liability, your credibility, and your ceiling.</div>

      <div className="bg-accent-bg border-l-[3px] border-accent py-4 px-5 rounded-r-md mb-12">
        <div className="font-mono text-[10px] tracking-[.1em] uppercase text-accent-dark mb-1">Learning objective</div>
        <p className="text-[14px] text-accent-dark leading-[1.6] mb-0">By the end of this module you will understand the four main legal structures available to businesses and organisations in Botswana, be able to select the right one for your purpose, understand how shares work and how to allocate them between partners, and know exactly what your registration will cost before you begin. You will complete the legal structure decision tool and the share planner below.</p>
      </div>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">Why This Decision Matters</h2>
      <p className="mb-4 text-ink-mid">Before you register anything, you need to make a decision. It will affect your personal liability, your credibility with banks and clients, your ability to attract investment, your tax obligations, and your capacity to grow. It is one of the most consequential decisions in the life of your business — and most people make it in five minutes without understanding what they are choosing.</p>
      <p className="mb-4 text-ink-mid">The structure you choose does not just determine what happens at registration. It determines what happens when things go wrong. <strong className="text-ink font-semibold">If your business gets sued, goes into debt, or fails — your legal structure determines whether those consequences follow you home.</strong> That is the real question. Not which structure is easier to register. Which structure protects you, serves your mission, and fits the business you intend to build.</p>

      <div className="font-serif text-[22px] italic text-ink leading-[1.4] border-l-[3px] border-ink py-1 pl-5 my-8">"The structure is not the business. But the wrong structure can end the business — or the person behind it."</div>

      <p className="mb-4 text-ink-mid">In Botswana, there are four primary legal forms available to businesses and organisations. Each has a different registration authority, a different liability profile, different costs, and different rules. Understand all four before you decide.</p>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">The Four Legal Structures</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-5 mb-9">
        <div className="rounded-lg overflow-hidden border border-paper-rule">
          <div className="py-3.5 px-4.5 pb-3 bg-[#faeeda]">
            <div className="font-mono text-[10px] tracking-[.08em] uppercase mb-1.5 text-[#854F0B]">For-profit · Solo or partnership</div>
            <div className="text-[15px] font-semibold mb-1 text-[#854F0B]">Business Name</div>
            <div className="text-[12px] leading-[1.4] text-[#854F0B]">Registered under: CIPA · cipa.co.bw</div>
            <div className="inline-block font-mono text-[11px] py-0.5 px-2 rounded-[3px] mt-1 font-medium bg-[#faeeda] text-[#854F0B] border border-[#854F0B]/20">P170 total</div>
          </div>
          <div className="py-3.5 px-4.5 bg-paper-warm border-t border-paper-rule">
            <p className="text-[13px] text-ink-mid mb-2.5 leading-[1.5]">The simplest structure. Designed for sole proprietors and small partnerships. Fast to register, minimal ongoing admin. You trade under a registered name — but <strong className="text-ink font-semibold">you and the business are the same legal person.</strong></p>
            <p className="text-[13px] text-ink-mid mb-2.5 leading-[1.5]">This means personal liability. If the business owes money, is sued, or fails — your personal assets are at risk. Your savings, your car, your property. The business cannot issue shares, attract equity investment, or be sold as an independent entity.</p>
            <p className="text-[13px] text-ink-mid m-0 leading-[1.5]">Best for: freelancers, consultants, sole traders, and low-risk early-stage testing before committing to a full company structure.</p>
          </div>
        </div>

        <div className="rounded-lg overflow-hidden border border-paper-rule">
          <div className="py-3.5 px-4.5 pb-3 bg-accent-bg">
            <div className="font-mono text-[10px] tracking-[.08em] uppercase mb-1.5 text-accent-dark">For-profit · Separate legal entity</div>
            <div className="text-[15px] font-semibold mb-1 text-accent-dark">Private Company (Pty) Ltd</div>
            <div className="text-[12px] leading-[1.4] text-accent-dark">Registered under: CIPA · cipa.co.bw</div>
            <div className="inline-block font-mono text-[11px] py-0.5 px-2 rounded-[3px] mt-1 font-medium bg-accent-bg text-accent-dark border border-accent-dark/20">P380 total</div>
          </div>
          <div className="py-3.5 px-4.5 bg-paper-warm border-t border-paper-rule">
            <p className="text-[13px] text-ink-mid mb-2.5 leading-[1.5]">A private limited company is a separate legal entity from its owners. <strong className="text-ink font-semibold">The company's debts are its own — not yours.</strong> Your liability is limited to what you have invested. Banks take you more seriously. Clients see you differently. Investors have something they can invest in.</p>
            <p className="text-[13px] text-ink-mid mb-2.5 leading-[1.5]">It requires more documentation at registration — directors, shareholders, a constitution, consent forms — and ongoing obligations including annual returns and a company secretary. But the extra P210 over a business name is not a reason to leave yourself unprotected.</p>
            <p className="text-[13px] text-ink-mid m-0 leading-[1.5]">Best for: any business you intend to grow, fund, employ people in, or eventually sell. Most businesses worth building are companies.</p>
          </div>
        </div>

        <div className="rounded-lg overflow-hidden border border-paper-rule">
          <div className="py-3.5 px-4.5 pb-3 bg-blue-bg">
            <div className="font-mono text-[10px] tracking-[.08em] uppercase mb-1.5 text-blue">Non-profit · Company structure</div>
            <div className="text-[15px] font-semibold mb-1 text-blue">Company Limited by Guarantee</div>
            <div className="text-[12px] leading-[1.4] text-blue">Registered under: CIPA · cipa.co.bw</div>
            <div className="inline-block font-mono text-[11px] py-0.5 px-2 rounded-[3px] mt-1 font-medium bg-blue-bg text-blue border border-blue/20">P4,620 total (P4,600 + P20 name)</div>
          </div>
          <div className="py-3.5 px-4.5 bg-paper-warm border-t border-paper-rule">
            <p className="text-[13px] text-ink-mid mb-2.5 leading-[1.5]">A company that does not distribute profits to its members. Profits are retained and reinvested into the organisation's mission. Used by NGOs, foundations, and non-profit enterprises that need a formal corporate structure.</p>
            <p className="text-[13px] text-ink-mid mb-2.5 leading-[1.5]">Members guarantee a nominal amount (typically P1 to P10) in the event of winding up — hence "limited by guarantee" rather than "limited by shares." No share capital. No dividends. Annual general meetings are a governance requirement.</p>
            <p className="text-[13px] text-ink-mid m-0 leading-[1.5]">Important: a company limited by guarantee <strong className="text-ink font-semibold">can own a for-profit subsidiary.</strong> An NGO can own a (Pty) Ltd company that earns revenue and channels profits back to the NGO's mission.</p>
          </div>
        </div>

        <div className="rounded-lg overflow-hidden border border-paper-rule">
          <div className="py-3.5 px-4.5 pb-3 bg-purple-bg">
            <div className="font-mono text-[10px] tracking-[.08em] uppercase mb-1.5 text-purple">Non-profit · Membership organisation</div>
            <div className="text-[15px] font-semibold mb-1 text-purple">Society / Trust</div>
            <div className="text-[12px] leading-[1.4] text-purple">Societies: Registrar of Societies · Trusts: Master of High Court</div>
            <div className="inline-block font-mono text-[11px] py-0.5 px-2 rounded-[3px] mt-1 font-medium bg-purple-bg text-purple border border-purple/20">Society: P1,500 · Trust: confirm with Master of High Court</div>
          </div>
          <div className="py-3.5 px-4.5 bg-paper-warm border-t border-paper-rule">
            <p className="text-[13px] text-ink-mid mb-2.5 leading-[1.5]"><strong className="text-ink font-semibold">Societies</strong> are for membership organisations — clubs, churches, community groups, professional associations. Registered through the Registrar of Societies, not CIPA. Governed by a constitution and an elected committee. Annual general meetings required.</p>
            <p className="text-[13px] text-ink-mid mb-2.5 leading-[1.5]"><strong className="text-ink font-semibold">Trusts</strong> are for foundations and charitable bodies that hold and manage assets for defined beneficiaries. Registered with the Master of the High Court. Governed by a Trust Deed. Used for community development funds, family foundations, and scholarship bodies.</p>
            <p className="text-[13px] text-ink-mid m-0 leading-[1.5]">Neither a society nor a trust is appropriate for a for-profit trading business. If you want to do both — operate a mission-driven entity and generate revenue — use a guarantee company plus a for-profit subsidiary, or a trust plus a (Pty) Ltd operating company.</p>
          </div>
        </div>
      </div>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">Side-by-Side Comparison</h2>
      <p className="mb-4 text-ink-mid">Use this table to compare the four structures across the dimensions that matter most to your decision.</p>

      <div className="overflow-x-auto my-5 mb-9">
        <table className="w-full border-collapse text-[13px]">
          <thead>
            <tr>
              <th className="text-left font-mono text-[10px] tracking-[.08em] uppercase text-ink-light py-2.5 px-3.5 border-b-2 border-ink">Factor</th>
              <th className="text-center font-mono text-[10px] tracking-[.08em] uppercase text-[#854F0B] py-2.5 px-3.5 border-b-2 border-ink">Business Name</th>
              <th className="text-center font-mono text-[10px] tracking-[.08em] uppercase text-accent-dark py-2.5 px-3.5 border-b-2 border-ink">Pty Ltd</th>
              <th className="text-center font-mono text-[10px] tracking-[.08em] uppercase text-blue py-2.5 px-3.5 border-b-2 border-ink">Guarantee Co.</th>
              <th className="text-center font-mono text-[10px] tracking-[.08em] uppercase text-purple py-2.5 px-3.5 border-b-2 border-ink">Society / Trust</th>
            </tr>
          </thead>
          <tbody>
            {[
              { f: 'Personal liability', bn: { t: 'Full', c: 'text-warn font-semibold' }, pty: { t: 'Limited', c: 'text-accent-dark font-semibold' }, nfp: { t: 'Limited', c: 'text-accent-dark font-semibold' }, soc: { t: 'Varies', c: 'text-[#854F0B] font-semibold' } },
              { f: 'Separate legal entity', bn: { t: 'No', c: 'text-warn font-semibold' }, pty: { t: 'Yes', c: 'text-accent-dark font-semibold' }, nfp: { t: 'Yes', c: 'text-accent-dark font-semibold' }, soc: { t: 'Yes', c: 'text-accent-dark font-semibold' } },
              { f: 'Can distribute profits', bn: { t: 'Yes', c: 'text-accent-dark font-semibold' }, pty: { t: 'Yes', c: 'text-accent-dark font-semibold' }, nfp: { t: 'No', c: 'text-warn font-semibold' }, soc: { t: 'No', c: 'text-warn font-semibold' } },
              { f: 'Can attract equity investment', bn: { t: 'No', c: 'text-warn font-semibold' }, pty: { t: 'Yes', c: 'text-accent-dark font-semibold' }, nfp: { t: 'No', c: 'text-warn font-semibold' }, soc: { t: 'No', c: 'text-warn font-semibold' } },
              { f: 'Can tender for government', bn: { t: 'Yes', c: 'text-accent-dark font-semibold' }, pty: { t: 'Yes', c: 'text-accent-dark font-semibold' }, nfp: { t: 'Limited', c: 'text-[#854F0B] font-semibold' }, soc: { t: 'No', c: 'text-warn font-semibold' } },
              { f: 'Can open a business bank account', bn: { t: 'Yes', c: 'text-accent-dark font-semibold' }, pty: { t: 'Yes', c: 'text-accent-dark font-semibold' }, nfp: { t: 'Yes', c: 'text-accent-dark font-semibold' }, soc: { t: 'Yes', c: 'text-accent-dark font-semibold' } },
              { f: 'Can be sold or transferred', bn: { t: 'Name only', c: 'text-warn font-semibold' }, pty: { t: 'Yes (via shares)', c: 'text-accent-dark font-semibold' }, nfp: { t: 'No', c: 'text-warn font-semibold' }, soc: { t: 'No', c: 'text-warn font-semibold' } },
              { f: 'Annual returns required', bn: { t: 'Every 3 yrs — P500', c: 'text-[#854F0B] font-semibold' }, pty: { t: 'Every year — P500', c: 'text-accent-dark font-semibold' }, nfp: { t: 'Every year — P500', c: 'text-accent-dark font-semibold' }, soc: { t: 'AGM required', c: 'text-[#854F0B] font-semibold' } },
              { f: 'Registration authority', bn: { t: 'CIPA', c: '' }, pty: { t: 'CIPA', c: '' }, nfp: { t: 'CIPA', c: '' }, soc: { t: 'Registrar / Court', c: '' } },
              { f: 'Total registration cost', bn: { t: 'P170', c: '' }, pty: { t: 'P880 (incl. secretary)', c: '' }, nfp: { t: 'P5,120 (incl. secretary)', c: '' }, soc: { t: 'P1,500 / TBC', c: '' } },
            ].map((row, i) => (
              <tr key={i}>
                <td className="py-3 px-3.5 border-b border-paper-rule align-middle text-ink-mid leading-[1.4] font-semibold text-ink text-[13px]">{row.f}</td>
                <td className={cn("py-3 px-3.5 border-b border-paper-rule align-middle text-center leading-[1.4]", row.bn.c)}>{row.bn.t}</td>
                <td className={cn("py-3 px-3.5 border-b border-paper-rule align-middle text-center leading-[1.4]", row.pty.c)}>{row.pty.t}</td>
                <td className={cn("py-3 px-3.5 border-b border-paper-rule align-middle text-center leading-[1.4]", row.nfp.c)}>{row.nfp.t}</td>
                <td className={cn("py-3 px-3.5 border-b border-paper-rule align-middle text-center leading-[1.4]", row.soc.c)}>{row.soc.t}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">How Shares Work — and Why It Matters</h2>
      <p className="mb-4 text-ink-mid">If you are registering a private limited company — which most businesses should — you will need to decide how shares are structured and allocated. This decision matters enormously if you have partners, plan to bring in investors, or intend to sell your business one day.</p>
      <p className="mb-4 text-ink-mid">A share represents a unit of ownership in the company. The total shares across all shareholders must always equal 100%. The percentage each shareholder holds determines their ownership, their portion of dividends, and their voting weight on company decisions.</p>

      <div className="flex flex-col gap-2.5 my-5 mb-8">
        {[
          { title: 'Use P1 per share', sub: 'recommended practice', body: 'CIPA requires you to state how many shares each shareholder holds and the amount paid per share. Using P1 per share keeps the math clean and avoids confusion. A company with 100 shares at P1 each has total share capital of P100. A founder holding 60 shares owns 60%.' },
          { title: 'All percentages must total 100%', sub: 'non-negotiable', body: 'The percentages of all shareholders combined must add up to exactly 100%. A mismatch — even 1% — will get your application rejected by CIPA. Before submitting, check your online form against your physical consent forms. They must match exactly.' },
          { title: 'Directors ≠ Shareholders', sub: 'common mistake', body: 'A director runs the company. A shareholder owns a piece of it. One person can be both — but they are two separate roles with separate entries in the CIPA form. On the Controllers Form in the constitution: if someone is a shareholder, write "Shareholder" and fill in their percentage. If someone is a director only, write "Director" and leave the percentage blank. Mixing these up is the single most common reason applications are rejected.' },
          { title: 'Majority control', sub: 'think ahead', body: 'Whoever holds more than 50% of shares controls the company\'s decisions. If you have a business partner and you split shares 50/50, neither of you can outvote the other — every major decision requires consensus. This can be a feature (shared authority) or a problem (gridlock). Think about this before you sign the forms, not after a dispute arises.' },
          { title: 'Keeping shares for future investors', sub: 'strategic planning', body: 'If you intend to raise investment, consider keeping the total number of shares small at founding (e.g. 100 shares) and leaving room to issue new shares to investors later without diluting founders below a controlling position. Many founders start at 100% and issue new shares to investors rather than transferring existing ones. Get legal advice before bringing in investors.' },
        ].map((item, i) => (
          <div key={i} className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-4 items-start py-3 px-3.5 bg-paper-warm border border-paper-rule rounded-md">
            <div>
              <div className="text-[13px] font-semibold text-ink leading-[1.3]">{item.title}</div>
              <div className="font-mono text-[10px] text-ink-light mt-0.5">{item.sub}</div>
            </div>
            <div className="text-[13px] text-ink-mid leading-[1.5]">{item.body}</div>
          </div>
        ))}
      </div>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">What It Will Cost — No Surprises</h2>
      <p className="mb-4 text-ink-mid">Every fee you will encounter from the start of registration to the end of your first year of operation. Have your VISA card or mobile money account ready before you begin — you cannot save progress and pay later on some CIPA steps.</p>

      <div className="overflow-x-auto my-4 mb-7">
        <table className="w-full border-collapse text-[14px]">
          <thead>
            <tr>
              <th className="text-left font-mono text-[10px] tracking-[.08em] uppercase text-ink-light py-2 px-3.5 border-b-2 border-ink">Step</th>
              <th className="text-left font-mono text-[10px] tracking-[.08em] uppercase text-ink-light py-2 px-3.5 border-b-2 border-ink">Business Name</th>
              <th className="text-left font-mono text-[10px] tracking-[.08em] uppercase text-ink-light py-2 px-3.5 border-b-2 border-ink">Private Company</th>
              <th className="text-left font-mono text-[10px] tracking-[.08em] uppercase text-ink-light py-2 px-3.5 border-b-2 border-ink">Guarantee Co.</th>
              <th className="text-right font-mono text-[10px] tracking-[.08em] uppercase text-ink-light py-2 px-3.5 border-b-2 border-ink">Society</th>
            </tr>
          </thead>
          <tbody>
            {[
              { s: 'Name reservation (valid 30 days)', bn: 'P20', pty: 'P20', nfp: 'P20', soc: '—' },
              { s: 'Name reservation extension (if needed)', bn: 'P40', pty: 'P40', nfp: 'P40', soc: '—' },
              { s: 'Registration fee', bn: 'P150', pty: 'P360', nfp: 'P4,600', soc: 'P1,500' },
              { s: 'Company Secretary appointment (once-off)', bn: '—', pty: 'P500', nfp: 'P500', soc: '—' },
              { s: 'Annual returns', bn: 'P500 every 3 years', pty: 'P500 every year', nfp: 'P500 every year', soc: '—' },
            ].map((row, i) => (
              <tr key={i}>
                <td className="py-2.5 px-3.5 border-b border-paper-rule text-ink-mid text-[13px]">{row.s}</td>
                <td className="py-2.5 px-3.5 border-b border-paper-rule text-ink-mid text-[13px]">{row.bn}</td>
                <td className="py-2.5 px-3.5 border-b border-paper-rule text-ink-mid text-[13px]">{row.pty}</td>
                <td className="py-2.5 px-3.5 border-b border-paper-rule text-ink-mid text-[13px]">{row.nfp}</td>
                <td className="py-2.5 px-3.5 border-b border-paper-rule text-ink-mid text-[13px] text-right font-mono font-medium text-ink">{row.soc}</td>
              </tr>
            ))}
            <tr>
              <td className="py-2.5 px-3.5 font-semibold text-ink bg-paper-warm border-t-2 border-ink text-[13px]">Total to register (incl. secretary where required)</td>
              <td className="py-2.5 px-3.5 font-semibold text-ink bg-paper-warm border-t-2 border-ink text-[13px]">P170</td>
              <td className="py-2.5 px-3.5 font-semibold text-ink bg-paper-warm border-t-2 border-ink text-[13px]">P880</td>
              <td className="py-2.5 px-3.5 font-semibold text-ink bg-paper-warm border-t-2 border-ink text-[13px]">P5,120</td>
              <td className="py-2.5 px-3.5 font-semibold text-ink bg-paper-warm border-t-2 border-ink text-[13px] text-right font-mono">P1,500</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="border border-[#c75b2a]/30 rounded-md overflow-hidden my-7">
        <div className="bg-warn-bg text-warn py-2.5 px-4.5 font-mono text-[11px] tracking-[.08em] uppercase border-b border-[#c75b2a]/30">Words CIPA treats as near-identical — these will not make your name unique</div>
        <div className="p-4.5 bg-warn-bg">
          <p className="text-[14px] text-ink-mid mb-3 leading-[1.6]">If your proposed company name consists primarily of one of these words with only minor additions, CIPA will treat it as too similar to existing names and may reject the reservation. These words appear in thousands of registered names and carry no uniqueness value.</p>
          <div className="bg-warn-bg border border-[#c75b2a]/25 rounded-md p-3.5 mt-3">
            <div className="font-mono text-[10px] tracking-[.08em] uppercase text-warn mb-2">Restricted / near-identical words</div>
            <div className="font-mono text-[12px] text-warn leading-[2]">investments · holdings · enterprises · solutions · services · trading · projects · ventures · group · Inc · Botswana · BW · Africa · consortium · corporate · corporation · incorporated · conglomerate</div>
          </div>
        </div>
      </div>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">After Registration — Keeping Your Entity Standing</h2>
      <p className="mb-4 text-ink-mid">Registration is not the finish line. It is the starting line. The moment your entity is registered, a set of ongoing legal obligations begins. Ignoring them does not make them go away — it creates compounding problems that surface at the worst possible moment: when you are applying for a loan, submitting a tender, or trying to transfer ownership.</p>

      <h3 className="font-sans text-[14px] font-semibold text-ink mt-7 mb-2 uppercase tracking-[.05em]">Annual returns</h3>
      <p className="mb-4 text-ink-mid"><strong className="text-ink font-semibold">Private Company and Company Limited by Guarantee:</strong> File with CIPA every year. Fee: P500. This is a snapshot of your current company details — address, directors, shareholders, share capital. It is not a tax return. Miss the deadline and CIPA imposes penalties. Keep missing it and your company is struck off the register, meaning it legally ceases to exist even while you are still trading. Set a phone reminder the day your company is registered. Repeat it every year.</p>
      <p className="mb-4 text-ink-mid"><strong className="text-ink font-semibold">Business Name:</strong> File with CIPA every three years. Fee: P500. Less frequent, but the consequence of missing it is the same — your name can be cancelled. Put a reminder in your calendar for three years from your registration date.</p>

      <h3 className="font-sans text-[14px] font-semibold text-ink mt-7 mb-2 uppercase tracking-[.05em]">Change of directors or shareholders</h3>
      <p className="mb-4 text-ink-mid">If a director is added, leaves, or is replaced — or if shares change hands for any reason — this must be updated on CIPA within 30 days. Outdated records mean your company extract reflects people who are no longer involved, or fails to reflect people who are. Banks, funders, and procurement offices verify the extract. Discrepancies block applications and deals at exactly the moment you need them to go through.</p>

      <h3 className="font-sans text-[14px] font-semibold text-ink mt-7 mb-2 uppercase tracking-[.05em]">Transfer of shares — change of ownership</h3>
      <p className="mb-4 text-ink-mid">Transferring shares from one person to another is a formal process. It requires a share transfer agreement, updated consent forms, and an amendment filed with CIPA. A verbal agreement between partners that ownership has changed means nothing until it is reflected on the CIPA register. Until then, the old shareholder is legally still the owner. Get every transfer documented and filed.</p>

      <h3 className="font-sans text-[14px] font-semibold text-ink mt-7 mb-2 uppercase tracking-[.05em]">Company restoration</h3>
      <p className="mb-4 text-ink-mid">A company struck off the CIPA register — usually for failure to file annual returns — is no longer a legal entity. It cannot trade, sign contracts, open bank accounts, or tender. Restoration is possible but involves paying all outstanding fees plus a restoration fee and going through a review process. It is significantly more expensive and time-consuming than filing returns on time. There is no shortcut. Prevention is the only strategy.</p>

      <h3 className="font-sans text-[14px] font-semibold text-ink mt-7 mb-2 uppercase tracking-[.05em]">Amending the constitution</h3>
      <p className="mb-4 text-ink-mid">If you need to change what your company is authorised to do, alter its share structure, rename it, or update governance provisions — you must amend the constitution and file the changes with CIPA. Amendments require a director or shareholder resolution depending on the nature of the change. Informal agreements between founders do not override the registered constitution. Whatever it says on CIPA is what is legally binding.</p>

      <h3 className="font-sans text-[14px] font-semibold text-ink mt-7 mb-2 uppercase tracking-[.05em]">Annual General Meetings — for Companies Limited by Guarantee and Societies</h3>
      <p className="mb-4 text-ink-mid">Holding an AGM is a legal requirement for guarantee companies and societies — not a suggestion. The AGM is the formal gathering of members or board where financial statements are presented, office-bearers are elected or confirmed, and decisions are minuted. Donors and grant-making institutions consistently ask for AGM minutes as part of funding due diligence. A non-profit that cannot produce AGM minutes for the past two years will fail that check. Keep the minutes. File them. They are your governance record and your proof of accountability.</p>

      <h3 className="font-sans text-[14px] font-semibold text-ink mt-7 mb-2 uppercase tracking-[.05em]">Membership management — for Societies</h3>
      <p className="mb-4 text-ink-mid">A society exists to serve its members. The constitution defines who qualifies for membership, how members join, what dues they pay, and how they can be removed. Maintain a current membership register, collect dues consistently, communicate regularly, and apply the constitution evenly. A society that cannot produce a current member list, has not collected dues in years, and has not held AGMs is a society in name only. If it is ever challenged — by a disgruntled member, a donor, or a regulator — it has no standing to defend itself.</p>

      <h3 className="font-sans text-[14px] font-semibold text-ink mt-7 mb-2 uppercase tracking-[.05em]">Keeping your registered details current</h3>
      <p className="mb-4 text-ink-mid">If your registered address, phone number, or email changes — update it on CIPA. Legal notices and renewal reminders go to your registered contact details. If those details are wrong, you will not receive the notices but you are still bound by the deadlines. Staying current on CIPA is not bureaucracy. It is basic self-protection.</p>

      <div className="border border-paper-rule rounded-md overflow-hidden my-7">
        <div className="bg-accent-bg text-accent-dark py-2.5 px-4.5 font-mono text-[11px] tracking-[.08em] uppercase border-b border-[#1d9e75]/30">Post-registration checklist — first 90 days, in order</div>
        <div className="p-4.5 bg-accent-bg">
          <p className="text-[14px] text-accent-dark mb-3 leading-[1.6]"><strong className="text-accent-dark font-semibold">Day 1–7:</strong> Download your Certificate of Incorporation and Company Extract from CIPA. Store both somewhere you will find them. The extract is your most-used document — every bank, funder, and procurement office will ask for it.</p>
          <p className="text-[14px] text-accent-dark mb-3 leading-[1.6]"><strong className="text-accent-dark font-semibold">Day 1–14:</strong> Open your business bank account. Take your Certificate of Incorporation, a fresh Company Extract, your ID, and proof of address. Call ahead — different banks have different document requirements.</p>
          <p className="text-[14px] text-accent-dark mb-3 leading-[1.6]"><strong className="text-accent-dark font-semibold">Day 1–30:</strong> Register with BURS for your Tax Identification Number (TIN). Required for invoicing, tendering, and funding applications. Go to burs.org.bw or visit a BURS office in person.</p>
          <p className="text-[14px] text-accent-dark mb-3 leading-[1.6]"><strong className="text-accent-dark font-semibold">Day 1–30:</strong> Appoint your company secretary. They must hold a valid practising certificate — this is a legal requirement for Private Companies and Companies Limited by Guarantee. The appointment fee is P500.</p>
          <p className="text-[14px] text-accent-dark mb-3 leading-[1.6]"><strong className="text-accent-dark font-semibold">Day 30–60:</strong> Apply for your trading licence from your local council. Required to operate legally at your premises even if you are fully registered with CIPA. Requirements and fees vary by council.</p>
          <p className="text-[14px] text-accent-dark m-0 leading-[1.6]"><strong className="text-accent-dark font-semibold">Day 1 (set the reminder now):</strong> Schedule your first annual return deadline. Private Company and Guarantee Company: 12 months from registration date. Business Name: 3 years from registration date. Put it in your phone. Do not rely on CIPA to remind you.</p>
        </div>
      </div>

      <div className="my-10 -mx-10 bg-[#1c1a16] p-10">
        <div className="font-mono text-[10px] tracking-[.12em] uppercase text-[#f7f4ef]/35 mb-2">Module 4 · Interactive Tools</div>
        <div className="font-serif text-[28px] text-[#f7f4ef] mb-1">Legal Structure Decision Tree</div>
        <div className="text-[13px] text-[#f7f4ef]/40 mb-8 font-mono">Answer seven questions. Get a clear recommendation with next steps and costs.</div>

        <div className="flex gap-1.5 mb-7">
          {questions.map((_, i) => (
            <div key={i} className={cn(
              "flex-1 h-[3px] rounded-[2px] transition-colors duration-200",
              i < currentStep ? "bg-accent" : i === currentStep && !showResult ? "bg-accent/50" : "bg-white/10"
            )} />
          ))}
        </div>

        {!showResult ? (
          <div>
            <div className="font-mono text-[10px] tracking-[.1em] uppercase text-[#f7f4ef]/35 mb-2">Question {currentStep + 1} of {questions.length}</div>
            <div className="font-serif text-[22px] text-[#f7f4ef] leading-[1.3] mb-1.5">{questions[currentStep].q}</div>
            <div className="text-[13px] text-[#f7f4ef]/45 mb-5 leading-[1.5]">{questions[currentStep].hint}</div>
            <div className="flex flex-col gap-2">
              {questions[currentStep].options.map((o, oi) => {
                const isSelected = answers[currentStep] === o.val;
                return (
                  <div 
                    key={oi} 
                    onClick={() => selectOption(o.val)}
                    className={cn(
                      "flex gap-3.5 items-start p-4 rounded-lg border cursor-pointer transition-all duration-150",
                      isSelected 
                        ? "border-accent bg-accent/10" 
                        : "border-white/10 bg-white/5 hover:border-accent/50 hover:bg-accent/5"
                    )}
                  >
                    <div className={cn(
                      "w-7 h-7 rounded-[5px] shrink-0 border flex items-center justify-center font-mono text-[12px] mt-px",
                      isSelected ? "bg-accent border-accent text-white" : "bg-white/5 border-white/10 text-[#f7f4ef]/50"
                    )}>
                      {String.fromCharCode(65 + oi)}
                    </div>
                    <div>
                      <div className="text-[14px] font-semibold text-[#f7f4ef] mb-1">{o.label}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex justify-between items-center mt-5">
              <button 
                onClick={prevStep} 
                disabled={currentStep === 0}
                className="py-2 px-5 rounded-md border border-white/15 bg-transparent text-[#f7f4ef]/60 font-sans text-[13px] cursor-pointer transition-all duration-150 hover:border-white/30 hover:text-[#f7f4ef] disabled:opacity-30 disabled:cursor-not-allowed"
              >
                ← Back
              </button>
              <span className="font-mono text-[11px] text-[#f7f4ef]/30">{currentStep + 1} / {questions.length}</span>
              <button 
                onClick={nextStep} 
                disabled={answers[currentStep] === null}
                className="py-2 px-5 rounded-md border border-accent bg-accent text-white font-sans text-[13px] cursor-pointer transition-all duration-150 hover:bg-accent-dark disabled:opacity-30 disabled:cursor-not-allowed"
              >
                {currentStep === questions.length - 1 ? 'See my result →' : 'Next →'}
              </button>
            </div>
          </div>
        ) : (
          <div>
            {(() => {
              const r = resultsData[getResultKey() as keyof typeof resultsData];
              return (
                <div className="rounded-[10px] overflow-hidden border border-white/10 mb-5">
                  <div className="p-5 px-5.5 pb-4.5" style={{ backgroundColor: r.bg }}>
                    <div className="font-mono text-[10px] tracking-[.1em] uppercase mb-2 opacity-80" style={{ color: r.color }}>{r.tag}</div>
                    <div className="font-serif text-[30px] leading-[1.1] mb-1.5 text-[#f7f4ef]">{r.name}</div>
                    <div className="text-[13px] opacity-75 leading-[1.5] text-[#f7f4ef]/60">{r.sub}</div>
                  </div>
                  <div className="p-4.5 px-5.5 bg-black/20">
                    <div className="font-mono text-[10px] tracking-[.08em] uppercase text-[#f7f4ef]/35 mb-2.5">Why this structure fits your answers</div>
                    {r.why.map((w, i) => (
                      <div key={i} className="flex gap-2.5 text-[13px] text-[#f7f4ef]/75 mb-2 leading-[1.5]">
                        <div className="w-[5px] h-[5px] rounded-full shrink-0 mt-2 opacity-60" style={{ backgroundColor: r.color }}></div>
                        {w}
                      </div>
                    ))}

                    <div className="font-mono text-[10px] tracking-[.08em] uppercase text-[#f7f4ef]/35 mt-4.5 mb-2.5">Cost breakdown</div>
                    {r.costs.map((c, i) => (
                      <div key={i} className="flex justify-between items-center py-2.5 border-b border-white/5 last:border-0">
                        <div className="text-[13px] text-[#f7f4ef]/60">{c.item}</div>
                        <div className="font-mono text-[13px] text-[#f7f4ef]/80">{c.fee}</div>
                      </div>
                    ))}

                    <div className="font-mono text-[10px] tracking-[.08em] uppercase text-[#f7f4ef]/35 mt-4.5 mb-2.5">Your next steps — in order</div>
                    <div className="mt-3.5">
                      {r.steps.map((s, i) => (
                        <div key={i} className="flex gap-3 items-start py-2 border-b border-white/5 last:border-0">
                          <div className="font-mono text-[11px] text-[#f7f4ef]/30 shrink-0 pt-0.5">0{i + 1}</div>
                          <div className="text-[13px] text-[#f7f4ef]/70 leading-[1.5]">{s}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })()}
            <div className="flex justify-between items-center">
              <button 
                onClick={restartTree}
                className="bg-transparent border border-white/10 text-[#f7f4ef]/50 py-2 px-4.5 rounded-md cursor-pointer text-[13px] font-sans transition-all duration-150 hover:text-[#f7f4ef] hover:border-white/30"
              >
                ← Start again
              </button>
              <div className="text-[12px] text-[#f7f4ef]/35 font-mono">Results are a guide. Consult a professional for complex structures.</div>
            </div>
          </div>
        )}

        <div className="mt-8 pt-7 border-t border-white/10">
          <div className="font-mono text-[10px] tracking-[.12em] uppercase text-[#f7f4ef]/35 mb-2">Module 4 · Form</div>
          <div className="font-serif text-[22px] text-[#f7f4ef] mb-1">Share Allocation Planner</div>
          <div className="text-[13px] text-[#f7f4ef]/40 mb-5 font-mono">For Private Company registrations. All percentages must add to exactly 100%.</div>

          <div>
            {shareholders.map((s, i) => (
              <div key={i} className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_80px] gap-2 items-end mb-2">
                <div>
                  {i === 0 && <div className="font-mono text-[10px] tracking-[.08em] uppercase text-[#f7f4ef]/30 mb-1">Full legal name</div>}
                  <input 
                    className="bg-white/5 border border-white/10 rounded-[5px] py-2 px-3 text-[#f7f4ef] font-sans text-[14px] w-full outline-none transition-colors focus:border-accent/50 placeholder:text-[#f7f4ef]/20" 
                    placeholder="Full legal name" 
                    value={s.name} 
                    onChange={(e) => updateShareholder(i, 'name', e.target.value)} 
                  />
                </div>
                <div>
                  {i === 0 && <div className="font-mono text-[10px] tracking-[.08em] uppercase text-[#f7f4ef]/30 mb-1">Share percentage (%)</div>}
                  <input 
                    className="bg-white/5 border border-white/10 rounded-[5px] py-2 px-3 text-[#f7f4ef] font-mono text-[14px] w-full outline-none transition-colors focus:border-accent/50 placeholder:text-[#f7f4ef]/20" 
                    type="number" 
                    min="0" 
                    max="100" 
                    placeholder="e.g. 60" 
                    value={s.pct} 
                    onChange={(e) => updateShareholder(i, 'pct', e.target.value)} 
                  />
                </div>
                <div>
                  {i === 0 && <div className="font-mono text-[10px] tracking-[.08em] uppercase text-[#f7f4ef]/30 mb-1 opacity-0">·</div>}
                  <button 
                    onClick={() => removeShareholder(i)}
                    className="py-1 px-2.5 bg-transparent border border-white/10 rounded-[4px] text-[#f7f4ef]/30 cursor-pointer text-[12px] font-mono transition-colors mt-1 hover:border-warn hover:text-warn"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-1.5">
            <button 
              onClick={addShareholder}
              className="py-2 px-3.5 bg-white/5 border border-white/10 rounded-[5px] text-[#f7f4ef]/60 cursor-pointer text-[14px] leading-none transition-colors hover:bg-white/10 hover:text-[#f7f4ef]"
            >
              + Add shareholder
            </button>
          </div>

          <div className="flex justify-between items-center py-2.5 px-3.5 rounded-md bg-white/5 border border-white/10 mt-3.5">
            <div>
              <div className="font-mono text-[11px] text-[#f7f4ef]/35">Total allocated</div>
              <div className={cn(
                "font-serif text-[28px]",
                totalShares === 100 ? "text-accent" : "text-warn"
              )}>
                {totalShares.toFixed(1).replace('.0', '')}%
              </div>
            </div>
            <div className="text-right">
              <div className="text-[12px] font-mono" style={{ color: totalShares === 100 ? '#5DCAA5' : totalShares > 100 ? '#F09595' : totalShares === 0 ? 'rgba(247,244,239,0.4)' : '#FAC775' }}>
                {totalShares === 100 
                  ? '✓ Shares balance exactly. Ready for CIPA.' 
                  : totalShares > 100 
                    ? `Over by ${(totalShares - 100).toFixed(1).replace('.0', '')}%. Reduce one or more allocations.` 
                    : totalShares === 0 
                      ? 'Add shareholders to begin' 
                      : `${(100 - totalShares).toFixed(1).replace('.0', '')}% unallocated. All shares must be assigned.`}
              </div>
            </div>
          </div>

          <div className="mt-4 py-3.5 px-4 bg-white/5 border border-white/10 rounded-md text-[12px] text-[#f7f4ef]/50 leading-[1.7]">
            <span className="font-mono text-[10px] tracking-[.08em] uppercase text-[#f7f4ef]/30 block mb-1.5">Roles reminder</span>
            <strong className="text-[#f7f4ef]/70">Shareholder:</strong> owns shares — fill in percentage.<br />
            <strong className="text-[#f7f4ef]/70">Director:</strong> runs the company — no percentage field.<br />
            <strong className="text-[#f7f4ef]/70">Company Secretary:</strong> handles compliance — no percentage field.<br />
            One person can hold multiple roles. Record each role separately on the consent forms.
          </div>
        </div>
      </div>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">Practice Questions</h2>
      <p className="mb-4 text-ink-mid">Work through each scenario before completing the assignment.</p>

      <div className="flex flex-col gap-5 my-5 mb-9">
        {[
          { q: 'Which structure — and why?', context: 'Three entrepreneurs are starting businesses in Botswana this month. (A) Dineo is a freelance graphic designer who works alone, has no staff, and wants a registered name to put on invoices. She earns around P5,000 a month. (B) Kabo is launching a construction company with two business partners. They expect to tender for government contracts, hire workers, and need CEDA funding. (C) Mpho is starting a youth football academy that will train underprivileged children. She plans to apply for grants from international donors and host fundraising events. She will eventually hire coaches. For each person, recommend a legal structure, give your reason, and name one risk they would face if they chose the wrong structure.', lines: 6 },
          { q: 'The share allocation problem', context: 'Thabo and his two sisters want to start a catering company together. Thabo will manage operations full-time. His first sister will contribute startup capital but work elsewhere. His second sister will handle marketing part-time. They are debating three share structures: (A) 34% / 33% / 33%, (B) 51% / 30% / 19%, (C) 60% / 25% / 15%. For each option, describe who controls the company, what happens if there is a dispute, and what challenges each structure might create. Which would you recommend for this situation and why?', lines: 5 },
          { q: 'Calculate the total cost and spot the mistake', context: 'Goitseone is registering a private limited company with two directors and two shareholders (himself at 60%, his business partner at 40%). He has done the following so far: searched and reserved the name on CIPA (P20 paid), downloaded the consent forms, printed and had them signed, prepared the constitution, and is ready to submit the online registration form. He realises he forgot to get the ID copies certified and has only regular photocopies. (A) What is his total cost once registration is complete? (B) What is the specific problem with his documents and what must he do before submitting? (C) His constitution\'s Controllers Form shows his business partner listed as "Director" with 40% in the percentage field. What is wrong with this, and what should it say?', lines: 5 },
        ].map((pq, i) => (
          <div key={i} className="border border-paper-rule rounded-md overflow-hidden">
            <div className="flex gap-3.5 items-center py-3 px-4 bg-paper-warm border-b border-paper-rule">
              <span className="font-mono text-[11px] text-ink-light bg-paper-rule py-0.5 px-2 rounded-[3px] whitespace-nowrap">Q0{i + 1}</span>
              <span className="text-[14px] font-semibold text-ink leading-[1.4]">{pq.q}</span>
            </div>
            <div className="py-3.5 px-4">
              <p className="text-[13px] text-ink-mid leading-[1.6] mb-2.5">{pq.context}</p>
              <div className="flex flex-col">
                {Array.from({ length: pq.lines }).map((_, j) => (
                  <div key={j} className="border-b border-paper-rule h-[30px]"></div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">Key Terms</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 my-4 mb-9">
        {[
          { term: 'Private Company Limited by Shares (Pty Ltd)', def: 'A separate legal entity owned by shareholders and managed by directors. The company\'s debts are its own. Shareholders\' liability is limited to their investment. The most appropriate structure for most growth-oriented businesses.' },
          { term: 'Business Name', def: 'A registered trading name for a sole proprietor or partnership. Not a separate legal entity — the owner is personally liable for all business debts. Cheaper and simpler to register, but offers no protection of personal assets.' },
          { term: 'Company Limited by Guarantee', def: 'A company that does not issue shares and does not distribute profits. Used by NGOs, foundations, and non-profit organisations. Members guarantee a small amount upon winding up. Can own a for-profit subsidiary.' },
          { term: 'Society', def: 'A membership organisation — clubs, churches, community groups, professional associations — registered with the Registrar of Societies. Not appropriate for for-profit business activity. Governed by a constitution and elected committee.' },
          { term: 'Share allocation', def: 'The distribution of ownership percentages among all shareholders in a company. All shares must total exactly 100%. The allocation determines voting rights, dividend entitlement, and the value each shareholder receives if the company is sold.' },
          { term: 'Certified copy', def: 'A photocopy of an original document — typically a national ID or passport — that has been stamped and signed by a Commissioner of Oaths (a magistrate, police officer, or other authorised professional) to confirm it is a true copy. CIPA does not accept uncertified photocopies.' },
          { term: 'Controllers Form', def: 'The last page of the CIPA constitution template. Lists every person with significant control of the company. Shareholders must be listed with their position as "Shareholder" and their percentage filled in. Directors-only must be listed as "Director" with the percentage field left blank. Errors here are the most common reason for application rejection.' },
          { term: 'Annual returns', def: 'A yearly filing with CIPA confirming current company details — address, directors, shareholders, share capital. Mandatory for all registered companies. Cost: P500 per year. Failure to file results in penalties and eventually deregistration.' },
        ].map((item, i) => (
          <div key={i} className="text-[13px] text-ink-mid py-2 px-3 border-l-2 border-paper-rule leading-[1.5]">
            <strong className="text-ink block text-[13px]">{item.term}</strong>
            {item.def}
          </div>
        ))}
      </div>

      <div className="border-2 border-ink rounded-md py-7 px-7 pb-6 my-12 relative">
        <div className="absolute -top-3 left-5 bg-paper px-2.5 font-mono text-[10px] tracking-[.12em] uppercase text-ink font-medium">Practical assignment — Module 4</div>
        <h3 className="mt-0 text-[16px] normal-case tracking-normal mb-3 font-semibold text-ink">Choose your structure. Plan your shares. Gather your documents.</h3>
        <p className="text-[14px] mb-3 text-ink-mid">By the end of this assignment you should have made a final decision on your legal structure, completed the share planner if applicable, and begun gathering every document you will need for registration. Module 5 is the registration itself — arrive ready.</p>
        <ul className="list-none m-0 mt-3.5">
          {[
            'Complete the Legal Structure Decision Tree above. Write down your recommended structure and the specific reason it fits your business — not just the label, but the reasoning.',
            'If registering a Private Company: complete the Share Allocation Planner. Confirm that your shares total 100%. Have a conversation with every co-founder about what the allocation means — who controls what, and what happens if one person wants to leave.',
            'Create your CIPA profile at cipa.co.bw if you have not already done so. Write down your username and password somewhere safe. Losing access is a real problem — especially when annual returns are due.',
            'Download all required consent forms from cipa.co.bw → "Forms and Downloads": director consent form, shareholder consent form, beneficial owner consent form, secretary consent form, and the constitution template.',
            'Get certified copies of national IDs for every director and shareholder. Visit a Commissioner of Oaths — a magistrate, police officer, or other authorised professional — with the originals and clear photocopies. A regular photocopy is not acceptable. Do this before you open the registration form.',
          ].map((task, i) => (
            <li key={i} className="flex gap-3 items-start mb-2.5 text-[14px] text-ink-mid leading-[1.5]">
              <div className="w-[18px] h-[18px] border-[1.5px] border-paper-rule rounded-[3px] shrink-0 mt-0.5"></div>
              {task}
            </li>
          ))}
        </ul>
        <div className="mt-5 bg-paper-warm rounded-[4px] py-3.5 px-4">
          <div className="font-mono text-[10px] tracking-[.08em] uppercase text-ink-light mb-2">My chosen structure and the reason — specific to my business</div>
          <div className="flex flex-col">
            <div className="border-b border-paper-rule h-[32px]"></div>
            <div className="border-b border-paper-rule h-[32px]"></div>
            <div className="border-b border-paper-rule h-[32px]"></div>
            <div className="border-b border-paper-rule h-[32px]"></div>
          </div>
        </div>
        <div className="mt-2.5 bg-paper-warm rounded-[4px] py-3.5 px-4">
          <div className="font-mono text-[10px] tracking-[.08em] uppercase text-ink-light mb-2">Documents collected so far — and what is still outstanding</div>
          <div className="flex flex-col">
            <div className="border-b border-paper-rule h-[32px]"></div>
            <div className="border-b border-paper-rule h-[32px]"></div>
            <div className="border-b border-paper-rule h-[32px]"></div>
            <div className="border-b border-paper-rule h-[32px]"></div>
          </div>
        </div>
      </div>

      <p className="text-center font-mono text-[12px] text-ink-light mt-12">Module 4 complete · Proceed to Module 5 — How to Register</p>

    </div>
  );
}
