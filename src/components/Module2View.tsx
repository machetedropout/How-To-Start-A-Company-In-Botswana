import React, { useState } from 'react';
import { cn } from '../lib/utils';

export function Module2View() {
  const [customers, setCustomers] = useState<string>('');
  const [rate, setRate] = useState<string>('');
  const [price, setPrice] = useState<string>('');
  const [freq, setFreq] = useState<string>('');

  const c = parseFloat(customers) || 0;
  const r = parseFloat(rate) || 0;
  const p = parseFloat(price) || 0;
  const f = parseFloat(freq) || 0;

  const paying = c * (r / 100);
  const revenue = paying * p * f;

  const isCalculable = customers && rate && price && freq;

  const formatCurrency = (n: number) => {
    if (isNaN(n) || n === 0) return 'P —';
    return 'P ' + Math.round(n).toLocaleString('en-BW');
  };

  let note = 'Fill in all four fields to calculate';
  if (isCalculable) {
    note = `${Math.round(paying)} paying customers × P${p.toLocaleString()} × ${f}× per year`;
    if (revenue >= 500000) note += ' — strong market signal.';
    else if (revenue >= 200000) note += ' — viable business, depends on your costs.';
    else if (revenue >= 80000) note += ' — tight. Consider raising price or expanding reach.';
    else note += ' — too small on current numbers. Adjust price, reach or frequency.';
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

      <div className="font-mono text-[11px] tracking-[.1em] uppercase text-accent mb-2.5">Module 2 of 8</div>
      <h1 className="font-serif text-[42px] leading-[1.1] text-ink mb-2">The Market</h1>
      <div className="text-[18px] text-ink-mid italic font-serif mb-8">Who will buy. How you reach them. How you test before you commit.</div>

      <div className="bg-accent-bg border-l-[3px] border-accent py-4 px-5 rounded-r-md mb-12">
        <div className="font-mono text-[10px] tracking-[.1em] uppercase text-accent-dark mb-1">Learning objective</div>
        <p className="text-[14px] text-accent-dark leading-[1.6] mb-0">By the end of this module you will be able to define your customer with precision, size your market honestly, articulate your offer more clearly than your competitors, decide on a price with logic behind it, and design a one-week market test that costs as little as possible and tells you as much as possible — before you spend anything on registration.</p>
      </div>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">What "The Market" Actually Means</h2>
      <p className="mb-4 text-ink-mid">When people talk about finding a market for their business, they usually mean one thing: customers. But the market for your business is broader than that. It has three parts, and all three matter — especially in the early stages of building a company.</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6 mb-9">
        <div className="rounded-lg py-5 px-4 border border-accent/30 bg-accent-bg text-center">
          <div className="text-[28px] mb-2">👤</div>
          <div className="text-[13px] font-semibold mb-1.5 text-accent-dark">Customers</div>
          <div className="text-[12px] leading-[1.5] text-ink-light">The people or organisations who will pay you money in exchange for your product or service. Without customers, there is no business — only an idea.</div>
        </div>
        <div className="rounded-lg py-5 px-4 border border-[#185FA5]/30 bg-[#e6f1fb] text-center">
          <div className="text-[28px] mb-2">💼</div>
          <div className="text-[13px] font-semibold mb-1.5 text-[#185FA5]">Investors &amp; funders</div>
          <div className="text-[12px] leading-[1.5] text-ink-light">Individuals, institutions or grant-makers who will provide capital in exchange for equity, interest or social returns. CEDA, YEDI, LEA and private investors all fall here.</div>
        </div>
        <div className="rounded-lg py-5 px-4 border border-warn/30 bg-warn-bg text-center">
          <div className="text-[28px] mb-2">🤝</div>
          <div className="text-[13px] font-semibold mb-1.5 text-warn">Employees &amp; partners</div>
          <div className="text-[12px] leading-[1.5] text-ink-light">The people who will join your business and help build it. Your ability to attract talented people is a market test — great people do not join businesses they do not believe in.</div>
        </div>
      </div>

      <p className="mb-4 text-ink-mid">This module focuses primarily on <strong className="text-ink font-semibold">customers</strong> — because no investor will fund you and no talented person will join you unless you have a credible story about who is buying from you and why. Customer clarity is the foundation of everything that follows.</p>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">Defining Your Customer</h2>
      <p className="mb-4 text-ink-mid">The most expensive mistake in early-stage entrepreneurship is defining your customer too broadly. "Everyone" is not a customer. "Young people" is not a customer. "Businesses in Botswana" is not a customer. These are directions, not definitions. A direction cannot be reached with limited resources. A definition can.</p>
      <p className="mb-4 text-ink-mid">The purpose of defining your customer precisely is not to exclude people — it is to focus your early energy on the people most likely to buy first. Once you have those customers, you expand. But you cannot expand from zero. You can only expand from something. <strong className="text-ink font-semibold">A narrow, specific first customer is the something you need.</strong></p>

      <h3 className="font-sans text-[14px] font-semibold text-ink mt-7 mb-2 uppercase tracking-[.05em]">The six questions that define a customer</h3>
      <p className="mb-4 text-ink-mid">For each of the six questions below, write your answer for your specific idea. Vague answers reveal assumptions. Specific answers reveal clarity.</p>

      <div className="border border-paper-rule rounded-md overflow-hidden my-8">
        <div className="bg-ink text-paper py-2.5 px-4.5 font-mono text-[11px] tracking-[.08em] uppercase">Six customer definition questions</div>
        <div className="p-4.5 bg-paper-warm">
          <p className="text-[14px] text-ink-mid mb-3 leading-[1.6]"><strong className="text-ink font-semibold">1. Who are they?</strong> Describe them demographically — age, gender, income range, educational background, location. Not a range. A specific type of person.</p>
          <p className="text-[14px] text-ink-mid mb-3 leading-[1.6]"><strong className="text-ink font-semibold">2. What do they do every day?</strong> What is their routine? What are they responsible for? How do they spend their time and money? Understanding someone's daily life tells you when, where and how to reach them.</p>
          <p className="text-[14px] text-ink-mid mb-3 leading-[1.6]"><strong className="text-ink font-semibold">3. What problem keeps them up at night?</strong> Not the problem you want to solve — the problem that they think about and feel acutely. If your solution maps onto that, you have their attention. If it does not, you are selling something they were not looking for.</p>
          <p className="text-[14px] text-ink-mid mb-3 leading-[1.6]"><strong className="text-ink font-semibold">4. Where do they currently look for solutions?</strong> Google? WhatsApp groups? Their neighbour? A specific shop? A government office? Knowing where they search tells you where to be found.</p>
          <p className="text-[14px] text-ink-mid mb-3 leading-[1.6]"><strong className="text-ink font-semibold">5. What do they already pay for?</strong> What are they spending money on right now that is related to the problem you are solving? This tells you what budget already exists — you are not asking them to create new spending. You are asking them to redirect existing spending to a better option.</p>
          <p className="text-[14px] text-ink-mid mb-0 leading-[1.6]"><strong className="text-ink font-semibold">6. What would make them switch?</strong> Lower price? More convenience? Higher quality? Better service? Localisation? The answer to this question is the foundation of your pitch.</p>
        </div>
      </div>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">Sizing Your Market</h2>
      <p className="mb-4 text-ink-mid">Market size matters for two reasons. First, it tells you whether there is enough demand to build a real business. A market of 200 people in Botswana paying P100 per year is a P20,000 market — not a business. A market of 20,000 SMEs paying P1,200 per year is a P24 million market — a business worth building. Second, market size tells investors whether your business can grow large enough to justify their risk.</p>
      <p className="mb-4 text-ink-mid">There are three layers to any market, and you need to understand all three:</p>

      <div className="my-6 mb-9">
        <div className="flex items-center gap-4 mb-2.5">
          <div className="w-11 font-mono text-[11px] font-medium text-ink-light text-right shrink-0">TAM</div>
          <div className="flex-1"><div className="h-11 rounded-md flex items-center px-3.5 text-[13px] font-semibold bg-accent/15 text-accent-dark w-full">Total addressable market — everyone who could ever buy</div></div>
        </div>
        <div className="text-[12px] text-ink-light leading-[1.5] py-0.5 pr-0 pl-[60px]">The full universe of potential customers for your category of product or service. For a bookkeeping service in Botswana: all registered businesses — approximately 150,000 as of recent CIPA data.</div>
        <div className="text-[18px] text-paper-rule pl-[60px] mb-0.5">↓</div>
        
        <div className="flex items-center gap-4 mb-2.5">
          <div className="w-11 font-mono text-[11px] font-medium text-ink-light text-right shrink-0">SAM</div>
          <div className="flex-1"><div className="h-11 rounded-md flex items-center px-3.5 text-[13px] font-semibold bg-accent/30 text-accent-dark w-[65%]">Serviceable addressable market — who you can realistically reach</div></div>
        </div>
        <div className="text-[12px] text-ink-light leading-[1.5] py-0.5 pr-0 pl-[60px]">The segment of the TAM your business model, geography and resources can actually serve. For the same bookkeeping service operating in Gaborone, targeting SMEs with 1–10 employees: approximately 12,000 businesses.</div>
        <div className="text-[18px] text-paper-rule pl-[60px] mb-0.5">↓</div>

        <div className="flex items-center gap-4 mb-2.5">
          <div className="w-11 font-mono text-[11px] font-medium text-ink-light text-right shrink-0">SOM</div>
          <div className="flex-1"><div className="h-11 rounded-md flex items-center px-3.5 text-[13px] font-semibold bg-accent text-white w-[38%]">Serviceable obtainable market — your realistic year-one target</div></div>
        </div>
        <div className="text-[12px] text-ink-light leading-[1.5] py-0.5 pr-0 pl-[60px]">The share of the SAM you can realistically capture in the near term given your resources, relationships and competition. For the same business in year one: 50–100 paying clients — a P180,000 to P360,000 annual revenue business at P3,000 per year per client.</div>
      </div>

      <p className="mb-4 text-ink-mid">Most new entrepreneurs think about TAM and get excited. Investors think about SOM and ask hard questions. <strong className="text-ink font-semibold">Start with your SOM — the number you can actually commit to — and work backwards to understand what it will take to reach it.</strong></p>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">Can You Articulate Your Offer?</h2>
      <p className="mb-4 text-ink-mid">There is a simple test for whether you understand your market well enough to sell into it: can you explain what you do, to different audiences, in a way that makes each of them want to engage?</p>
      <p className="mb-4 text-ink-mid">This is harder than it sounds. Most entrepreneurs can explain their product. Very few can explain the benefit of their product in the language their customer uses. And fewer still can shift that explanation naturally depending on who they are talking to.</p>

      <div className="border border-paper-rule rounded-md overflow-hidden my-6 mb-8">
        <div className="bg-paper-warm py-3 px-4.5 border-b border-paper-rule font-mono text-[11px] tracking-[.08em] uppercase text-ink-light">The articulation test — three audiences, one offer</div>
        <div className="p-4.5 flex flex-col gap-3">
          <div className="text-[14px] text-ink-mid leading-[1.6] py-3 px-3.5 bg-paper-warm rounded border-l-[3px] border-paper-rule"><strong className="text-ink block text-[12px] font-mono tracking-[.04em] uppercase mb-1">Audience: A potential customer</strong>You meet someone at a braai in Gaborone who mentions that running their small construction company feels chaotic. You have 60 seconds. Your explanation must focus on what they will gain — not what you do. What do you say?</div>
          <div className="text-[14px] text-ink-mid leading-[1.6] py-3 px-3.5 bg-paper-warm rounded border-l-[3px] border-paper-rule"><strong className="text-ink block text-[12px] font-mono tracking-[.04em] uppercase mb-1">Audience: A potential investor</strong>You are in a meeting at CEDA or with a private investor. They have seen hundreds of pitches. They want to know the size of the opportunity, your traction so far, and why you. What do you say?</div>
          <div className="text-[14px] text-ink-mid leading-[1.6] py-3 px-3.5 bg-paper-warm rounded border-l-[3px] border-paper-rule"><strong className="text-ink block text-[12px] font-mono tracking-[.04em] uppercase mb-1">Audience: A potential employee or partner</strong>A talented person you want to recruit has other options. They are asking why they should join something unproven. They need to believe in the mission and see a future for themselves. What do you say?</div>
        </div>
      </div>

      <p className="mb-4 text-ink-mid">If you cannot answer all three, you do not yet have full command of your market position. Each version of the pitch draws on the same truth — your solution, your customer, your advantage — but emphasises what matters most to that particular audience. Write all three. Practise them. Then you are ready to sell.</p>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">Who Will Pay — and How Much</h2>
      <p className="mb-4 text-ink-mid">Pricing is one of the most misunderstood decisions in early-stage business. Most people price by instinct — "I will charge what feels reasonable" — or by fear — "I will charge less than the competition so I can win." Both of these are wrong approaches. Pricing is a strategic decision that reflects your understanding of your customer's value perception, your cost structure, and your competitive position.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-5 mb-8">
        <div className="bg-paper-warm border border-paper-rule rounded-md p-4">
          <div className="font-mono text-[10px] tracking-[.08em] uppercase text-ink-light mb-1.5">Cost-plus pricing</div>
          <div className="text-[14px] font-semibold text-ink mb-1.5">What it costs you + a margin</div>
          <p className="text-[13px] text-ink-light m-0 leading-[1.5]">Calculate your total cost to deliver the product or service, then add a percentage margin. Simple and safe, but does not capture value. Common in construction and manufacturing where costs are concrete and traceable.</p>
        </div>
        <div className="bg-paper-warm border border-paper-rule rounded-md p-4">
          <div className="font-mono text-[10px] tracking-[.08em] uppercase text-ink-light mb-1.5">Value-based pricing</div>
          <div className="text-[14px] font-semibold text-ink mb-1.5">What it is worth to the customer</div>
          <p className="text-[13px] text-ink-light m-0 leading-[1.5]">Price based on the result you deliver, not the cost of delivering it. If your bookkeeping service saves a business owner P15,000 in penalties per year, charging P4,000 per year is easy to justify. Common in professional services.</p>
        </div>
        <div className="bg-paper-warm border border-paper-rule rounded-md p-4">
          <div className="font-mono text-[10px] tracking-[.08em] uppercase text-ink-light mb-1.5">Competitive pricing</div>
          <div className="text-[14px] font-semibold text-ink mb-1.5">What the market currently pays</div>
          <p className="text-[13px] text-ink-light m-0 leading-[1.5]">Research what customers already pay for this category of solution and price near that range. Useful when entering an established market. Risk: you compete on price rather than value, which is a race you do not want to run.</p>
        </div>
        <div className="bg-paper-warm border border-paper-rule rounded-md p-4">
          <div className="font-mono text-[10px] tracking-[.08em] uppercase text-ink-light mb-1.5">Penetration pricing</div>
          <div className="text-[14px] font-semibold text-ink mb-1.5">Lower to enter, higher to sustain</div>
          <p className="text-[13px] text-ink-light m-0 leading-[1.5]">Launch at a lower price to attract early customers and build credibility, then raise prices as your reputation grows. Requires planning — know what your final price is before you start and build a path to it. Do not get stuck at launch price permanently.</p>
        </div>
      </div>

      <p className="mb-4 text-ink-mid">Whatever pricing approach you choose, answer these three questions before you finalise your number: <strong className="text-ink font-semibold">Can the customer afford it?</strong> Does the price reflect the quality you are delivering? And — critically — does the price you charge allow your business to survive after you pay all your costs?</p>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">Testing the Market Before You Commit</h2>
      <p className="mb-4 text-ink-mid">You have defined your customer. You have estimated your market size. You can articulate your offer. You have decided on a price. Now comes the most important step of this entire module — and the one most people skip.</p>
      <p className="mb-4 text-ink-mid">You must test whether real people, with real money, will behave the way you believe they will. Not in a survey. Not in a focus group. In real life, at real cost, with real consequences for the buyer.</p>

      <div className="flex flex-col gap-2.5 my-5 mb-9">
        {[
          { num: '01', title: 'The conversation test', body: 'Talk to 10 strangers — not friends, not family — who fit your customer profile. Ask what they currently do about this problem, what they pay, what frustrates them. Listen. Do not pitch. Count how many describe the same frustration without being prompted. That number tells you whether the problem is real.', ex: 'Cost: P0. Time: one week. What you learn: whether the problem is real and how they describe it in their own words.' },
          { num: '02', title: 'The pre-sale test', body: 'Announce your product or service before it is finished and ask people to commit — a deposit, a signed letter of intent, or a prepayment. A person who gives you money before you have a product is the strongest possible market signal. No product or registered company is needed for this. A WhatsApp conversation and a mobile money account is enough.', ex: 'Cost: P0–P200. Time: 1–2 weeks. What you learn: whether people will actually pay, not just say they will.' },
          { num: '03', title: 'The manual MVP', body: 'Deliver your service or product manually — by hand, without systems, without automation — to a small number of real paying customers. A cleaning service does not need a company or a website to take three cleaning jobs. A catering business does not need a registered entity to cook for one event. Do the thing. Charge for it. Learn from it.', ex: 'Cost: variable. Time: days to weeks. What you learn: whether you can deliver, what the customer actually values, and what your true costs are.' },
          { num: '04', title: 'The landing page test', body: 'Create a simple single page — a Google Form, a WhatsApp Business profile, a free Canva-designed PDF, or a basic free website — that describes your offer and asks visitors to sign up, book, or pay. Share it on social media and WhatsApp groups that contain your target customer. The conversion rate tells you how compelling your offer is.', ex: 'Cost: P0–P500. Time: 3–5 days to set up. What you learn: whether your offer description converts interest into action.' },
          { num: '05', title: 'The prototype test', body: 'Build the simplest possible version of your product — not to sell, but to put in someone\'s hands and observe. Watch how they use it. What confuses them? What excites them? What do they ignore? You learn more from watching one person interact with a rough prototype than from 100 survey responses about a hypothetical product.', ex: 'Cost: varies widely. Time: days to weeks. What you learn: how customers behave with your product, not how they say they will behave.' },
        ].map(mvp => (
          <div key={mvp.num} className="flex gap-3.5 items-start border border-paper-rule rounded-md py-3.5 px-4">
            <div className="font-mono text-[12px] font-medium bg-ink text-paper w-7 h-7 rounded flex items-center justify-center shrink-0 mt-0.5">{mvp.num}</div>
            <div>
              <div className="text-[14px] font-semibold text-ink mb-1">{mvp.title}</div>
              <div className="text-[13px] text-ink-mid leading-[1.5]">{mvp.body}</div>
              <div className="text-[12px] text-accent-dark mt-1.5 italic">{mvp.ex}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="border border-paper-rule rounded-md overflow-hidden my-8">
        <div className="bg-ink text-paper py-2.5 px-4.5 font-mono text-[11px] tracking-[.08em] uppercase">The golden rule of market testing</div>
        <div className="p-4.5 bg-paper-warm">
          <p className="text-[14px] text-ink-mid mb-3 leading-[1.6]">Set your success target before you start the test. Decide — in writing, in advance — what result will tell you the idea is worth pursuing. "If 15 people pay me a P100 deposit in 7 days, I proceed." "If 50 people sign up on the landing page in two weeks, I proceed."</p>
          <p className="text-[14px] text-ink-mid mb-0 leading-[1.6]">Without a pre-set target, you will move the goalposts every time you fall short. "I only got 8 deposits, but that's still good progress" is not validation. It is rationalisation. The discipline of setting a target in advance — and honouring the result — is what separates entrepreneurs who learn from testing from entrepreneurs who fool themselves with it.</p>
        </div>
      </div>

      {/* FORMS */}
      <div className="mx-[-40px] bg-[#1c1a16] p-10 my-10">
        <div className="font-mono text-[10px] tracking-[.12em] uppercase text-[#f7f4ef]/35 mb-4 pb-2 border-b border-white/10">Module 2 · Form A</div>
        <div className="font-serif text-[24px] text-[#f7f4ef] mb-1">Customer Profile Worksheet</div>
        <div className="text-[13px] text-[#f7f4ef]/40 mb-7 font-mono tracking-[.04em]">Complete for your primary customer — the first person you expect to pay you money. Be specific. If you can name a real person you know who fits this profile, write their initials in the top corner as an anchor.</div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          <div className="bg-[#1d9e75]/10 border border-[#1d9e75]/45 rounded-md py-3 px-3.5">
            <div className="font-mono text-[10px] tracking-[.09em] uppercase text-[#5dcaa5]/65 mb-1.5">Customer description</div>
            <div className="text-[13px] font-semibold text-[#f7f4ef] mb-2 leading-[1.4]">Describe this person in 2–3 sentences. Age, what they do, where they are, their situation.</div>
            <div className="flex flex-col">
              <div className="border-b border-white/10 h-[30px]"></div><div className="border-b border-white/10 h-[30px]"></div>
              <div className="border-b border-white/10 h-[30px]"></div><div className="border-b border-white/10 h-[30px]"></div>
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-md py-3 px-3.5">
            <div className="font-mono text-[10px] tracking-[.09em] uppercase text-[#f7f4ef]/35 mb-1.5">Daily life</div>
            <div className="text-[13px] font-semibold text-[#f7f4ef] mb-2 leading-[1.4]">What does a typical day look like for them? When do they encounter the problem you solve?</div>
            <div className="flex flex-col">
              <div className="border-b border-white/10 h-[30px]"></div><div className="border-b border-white/10 h-[30px]"></div>
              <div className="border-b border-white/10 h-[30px]"></div><div className="border-b border-white/10 h-[30px]"></div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          <div className="bg-white/5 border border-white/10 rounded-md py-3 px-3.5">
            <div className="font-mono text-[10px] tracking-[.09em] uppercase text-[#f7f4ef]/35 mb-1.5">Their pain in their own words</div>
            <div className="text-[13px] font-semibold text-[#f7f4ef] mb-2 leading-[1.4]">If this customer described the problem to a friend, what would they say? Write it as they would say it — not as you would describe it.</div>
            <div className="flex flex-col">
              <div className="border-b border-white/10 h-[30px]"></div><div className="border-b border-white/10 h-[30px]"></div>
              <div className="border-b border-white/10 h-[30px]"></div><div className="border-b border-white/10 h-[30px]"></div>
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-md py-3 px-3.5">
            <div className="font-mono text-[10px] tracking-[.09em] uppercase text-[#f7f4ef]/35 mb-1.5">Where they currently look for help</div>
            <div className="text-[13px] font-semibold text-[#f7f4ef] mb-2 leading-[1.4]">What do they currently do to deal with this problem? Where do they search for solutions? What do they pay now?</div>
            <div className="flex flex-col">
              <div className="border-b border-white/10 h-[30px]"></div><div className="border-b border-white/10 h-[30px]"></div>
              <div className="border-b border-white/10 h-[30px]"></div><div className="border-b border-white/10 h-[30px]"></div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
          <div className="bg-white/5 border border-white/10 rounded-md py-3 px-3.5">
            <div className="font-mono text-[10px] tracking-[.09em] uppercase text-[#f7f4ef]/35 mb-1.5">Where to find them</div>
            <div className="text-[13px] font-semibold text-[#f7f4ef] mb-2 leading-[1.4]">Online, offline, which platforms, which locations, which groups?</div>
            <div className="flex flex-col">
              <div className="border-b border-white/10 h-[26px]"></div><div className="border-b border-white/10 h-[26px]"></div><div className="border-b border-white/10 h-[26px]"></div>
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-md py-3 px-3.5">
            <div className="font-mono text-[10px] tracking-[.09em] uppercase text-[#f7f4ef]/35 mb-1.5">What makes them switch</div>
            <div className="text-[13px] font-semibold text-[#f7f4ef] mb-2 leading-[1.4]">The top reason they would leave their current solution for yours.</div>
            <div className="flex flex-col">
              <div className="border-b border-white/10 h-[26px]"></div><div className="border-b border-white/10 h-[26px]"></div><div className="border-b border-white/10 h-[26px]"></div>
            </div>
          </div>
          <div className="bg-[#1d9e75]/10 border border-[#1d9e75]/45 rounded-md py-3 px-3.5">
            <div className="font-mono text-[10px] tracking-[.09em] uppercase text-[#5dcaa5]/65 mb-1.5">What they will pay</div>
            <div className="text-[13px] font-semibold text-[#f7f4ef] mb-2 leading-[1.4]">Your best estimate of what they will pay, and how often. Show your logic.</div>
            <div className="flex flex-col">
              <div className="border-b border-white/10 h-[26px]"></div><div className="border-b border-white/10 h-[26px]"></div><div className="border-b border-white/10 h-[26px]"></div>
            </div>
          </div>
        </div>

        {/* Market sizing calc */}
        <div className="mt-6">
          <div className="font-mono text-[10px] tracking-[.12em] uppercase text-[#f7f4ef]/35 mb-4 pb-2 border-b border-white/10">Market sizing calculator — fill in your numbers</div>
          <div className="bg-white/5 border border-white/10 rounded-lg p-5 my-3.5">
            <div className="font-mono text-[10px] tracking-[.1em] uppercase text-[#f7f4ef]/40 mb-4">Serviceable obtainable market (SOM) — year one estimate</div>
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-3 mb-3 items-center">
              <div className="flex flex-col gap-1.5">
                <div className="text-[11px] text-[#f7f4ef]/40 font-mono">Customers you can realistically reach</div>
                <input className="bg-white/5 border border-white/10 rounded px-2.5 py-2 text-[#f7f4ef] font-mono text-[14px] w-full outline-none transition-colors focus:border-[#1d9e75]/60 placeholder:text-[#f7f4ef]/20" type="number" placeholder="e.g. 200" value={customers} onChange={e => setCustomers(e.target.value)} />
              </div>
              <div className="hidden sm:block font-mono text-[20px] text-[#f7f4ef]/25 text-center pt-5">×</div>
              <div className="flex flex-col gap-1.5">
                <div className="text-[11px] text-[#f7f4ef]/40 font-mono">Conversion rate you expect (%)</div>
                <input className="bg-white/5 border border-white/10 rounded px-2.5 py-2 text-[#f7f4ef] font-mono text-[14px] w-full outline-none transition-colors focus:border-[#1d9e75]/60 placeholder:text-[#f7f4ef]/20" type="number" placeholder="e.g. 10" value={rate} onChange={e => setRate(e.target.value)} />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-3 mb-3 items-center">
              <div className="flex flex-col gap-1.5">
                <div className="text-[11px] text-[#f7f4ef]/40 font-mono">Price per customer (BWP)</div>
                <input className="bg-white/5 border border-white/10 rounded px-2.5 py-2 text-[#f7f4ef] font-mono text-[14px] w-full outline-none transition-colors focus:border-[#1d9e75]/60 placeholder:text-[#f7f4ef]/20" type="number" placeholder="e.g. 3000" value={price} onChange={e => setPrice(e.target.value)} />
              </div>
              <div className="hidden sm:block font-mono text-[20px] text-[#f7f4ef]/25 text-center pt-5">×</div>
              <div className="flex flex-col gap-1.5">
                <div className="text-[11px] text-[#f7f4ef]/40 font-mono">Times they buy per year</div>
                <input className="bg-white/5 border border-white/10 rounded px-2.5 py-2 text-[#f7f4ef] font-mono text-[14px] w-full outline-none transition-colors focus:border-[#1d9e75]/60 placeholder:text-[#f7f4ef]/20" type="number" placeholder="e.g. 1" value={freq} onChange={e => setFreq(e.target.value)} />
              </div>
            </div>
            <div className="border-t border-white/10 pt-3.5 mt-1 flex justify-between items-center flex-wrap gap-3">
              <div>
                <div className="font-mono text-[10px] tracking-[.08em] uppercase text-[#f7f4ef]/35">Estimated year-one revenue</div>
                <div className="font-serif text-[36px] text-[#f7f4ef] leading-none">{formatCurrency(revenue)}</div>
                <div className="text-[12px] text-[#f7f4ef]/40 mt-1">{note}</div>
              </div>
            </div>
          </div>
        </div>

        {/* MVP Planner */}
        <div className="mt-7">
          <div className="font-mono text-[10px] tracking-[.12em] uppercase text-[#f7f4ef]/35 mb-4 pb-2 border-b border-white/10">Module 2 · Form B</div>
          <div className="font-serif text-[20px] text-[#f7f4ef] mb-1">One-Week Market Test Planner</div>
          <div className="text-[13px] text-[#f7f4ef]/40 mb-5 font-mono">Design your test before you run it. Every field must be filled. Blank columns mean you have no plan for that day.</div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
            <div className="bg-[#1d9e75]/10 border border-[#1d9e75]/30 rounded-md py-3 px-3.5">
              <div className="font-mono text-[10px] tracking-[.08em] uppercase text-[#5dcaa5]/60 mb-1.5">Test method chosen</div>
              <div className="text-[13px] font-semibold text-[#f7f4ef] mb-2 leading-[1.4]">Which validation method will you use? (pre-sale, manual MVP, landing page, conversation, prototype)</div>
              <div className="flex flex-col">
                <div className="border-b border-white/10 h-[28px]"></div><div className="border-b border-white/10 h-[28px]"></div><div className="border-b border-white/10 h-[28px]"></div>
              </div>
            </div>
            <div className="bg-[#1d9e75]/10 border border-[#1d9e75]/30 rounded-md py-3 px-3.5">
              <div className="font-mono text-[10px] tracking-[.08em] uppercase text-[#5dcaa5]/60 mb-1.5">Success target — set it now</div>
              <div className="text-[13px] font-semibold text-[#f7f4ef] mb-2 leading-[1.4]">What specific result, by day 7, will tell you the idea is worth pursuing?</div>
              <div className="flex flex-col">
                <div className="border-b border-white/10 h-[28px]"></div><div className="border-b border-white/10 h-[28px]"></div><div className="border-b border-white/10 h-[28px]"></div>
              </div>
            </div>
            <div className="bg-[#1d9e75]/10 border border-[#1d9e75]/30 rounded-md py-3 px-3.5">
              <div className="font-mono text-[10px] tracking-[.08em] uppercase text-[#5dcaa5]/60 mb-1.5">Maximum budget</div>
              <div className="text-[13px] font-semibold text-[#f7f4ef] mb-2 leading-[1.4]">What is the most you are willing to spend on this test? Be strict — this is a test, not a launch.</div>
              <div className="flex flex-col">
                <div className="border-b border-white/10 h-[28px]"></div><div className="border-b border-white/10 h-[28px]"></div><div className="border-b border-white/10 h-[28px]"></div>
              </div>
            </div>
          </div>

          <div className="mt-4 font-mono text-[10px] tracking-[.08em] uppercase text-[#f7f4ef]/30 mb-2.5">Daily plan — what you will do each day of the test</div>
          <div className="grid grid-cols-2 sm:grid-cols-7 gap-1.5 my-4">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[.06em] text-[#f7f4ef]/35 text-center pb-1.5 border-b border-white/10 mb-1.5">Mon</div>
              <div className="bg-[#1d9e75]/10 border border-[#1d9e75]/40 rounded px-1.5 py-1.5 mb-1 min-h-[40px] text-[11px] text-[#f7f4ef]/45 leading-[1.4]">Set up: prepare your materials, your message, your contact list</div>
              <div className="bg-white/5 border border-white/10 rounded px-1.5 py-1.5 mb-1 min-h-[40px] text-[11px] text-[#f7f4ef]/45 leading-[1.4]">First outreach — who, where, how?</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[.06em] text-[#f7f4ef]/35 text-center pb-1.5 border-b border-white/10 mb-1.5">Tue</div>
              <div className="bg-white/5 border border-white/10 rounded px-1.5 py-1.5 mb-1 min-h-[40px] text-[11px] text-[#f7f4ef]/45 leading-[1.4]">Outreach continues</div>
              <div className="bg-white/5 border border-white/10 rounded px-1.5 py-1.5 mb-1 min-h-[40px] text-[11px] text-[#f7f4ef]/45 leading-[1.4]">Follow up on Monday contacts</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[.06em] text-[#f7f4ef]/35 text-center pb-1.5 border-b border-white/10 mb-1.5">Wed</div>
              <div className="bg-white/5 border border-white/10 rounded px-1.5 py-1.5 mb-1 min-h-[40px] text-[11px] text-[#f7f4ef]/45 leading-[1.4]">Mid-week check — how far from your target?</div>
              <div className="bg-white/5 border border-white/10 rounded px-1.5 py-1.5 mb-1 min-h-[40px] text-[11px] text-[#f7f4ef]/45 leading-[1.4]">Adjust message if needed</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[.06em] text-[#f7f4ef]/35 text-center pb-1.5 border-b border-white/10 mb-1.5">Thu</div>
              <div className="bg-white/5 border border-white/10 rounded px-1.5 py-1.5 mb-1 min-h-[40px] text-[11px] text-[#f7f4ef]/45 leading-[1.4]">Second push — new audience or channel</div>
              <div className="bg-white/5 border border-white/10 rounded px-1.5 py-1.5 mb-1 min-h-[40px] text-[11px] text-[#f7f4ef]/45 leading-[1.4]">Collect feedback</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[.06em] text-[#f7f4ef]/35 text-center pb-1.5 border-b border-white/10 mb-1.5">Fri</div>
              <div className="bg-white/5 border border-white/10 rounded px-1.5 py-1.5 mb-1 min-h-[40px] text-[11px] text-[#f7f4ef]/45 leading-[1.4]">Final outreach</div>
              <div className="bg-white/5 border border-white/10 rounded px-1.5 py-1.5 mb-1 min-h-[40px] text-[11px] text-[#f7f4ef]/45 leading-[1.4]">Count results vs target</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[.06em] text-[#f7f4ef]/35 text-center pb-1.5 border-b border-white/10 mb-1.5">Sat</div>
              <div className="bg-white/5 border border-white/10 rounded px-1.5 py-1.5 mb-1 min-h-[40px] text-[11px] text-[#f7f4ef]/45 leading-[1.4]">Consolidate — what happened?</div>
              <div className="bg-white/5 border border-white/10 rounded px-1.5 py-1.5 mb-1 min-h-[40px] text-[11px] text-[#f7f4ef]/45 leading-[1.4]">What did people say?</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[.06em] text-[#f7f4ef]/35 text-center pb-1.5 border-b border-white/10 mb-1.5">Sun</div>
              <div className="bg-[#1d9e75]/10 border border-[#1d9e75]/40 rounded px-1.5 py-1.5 mb-1 min-h-[40px] text-[11px] text-[#f7f4ef]/45 leading-[1.4]">Decision day — did you hit your target? Yes = proceed. No = why not?</div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3.5">
            <div className="bg-white/5 border border-white/10 rounded-md py-3 px-3.5">
              <div className="font-mono text-[10px] tracking-[.09em] uppercase text-[#f7f4ef]/35 mb-1.5">What you will measure daily</div>
              <div className="text-[13px] font-semibold text-[#f7f4ef] mb-2 leading-[1.4]">How many contacts reached, responses received, conversions made. Write the 2–3 numbers you will track each day.</div>
              <div className="flex flex-col">
                <div className="border-b border-white/10 h-[26px]"></div><div className="border-b border-white/10 h-[26px]"></div><div className="border-b border-white/10 h-[26px]"></div>
              </div>
            </div>
            <div className="bg-[#1d9e75]/10 border border-[#1d9e75]/45 rounded-md py-3 px-3.5">
              <div className="font-mono text-[10px] tracking-[.09em] uppercase text-[#5dcaa5]/65 mb-1.5">Your decision rule</div>
              <div className="text-[13px] font-semibold text-[#f7f4ef] mb-2 leading-[1.4]">If you hit your target → you proceed to Module 3. If you do not → what exactly will you do? Write it now.</div>
              <div className="flex flex-col">
                <div className="border-b border-white/10 h-[26px]"></div><div className="border-b border-white/10 h-[26px]"></div><div className="border-b border-white/10 h-[26px]"></div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">Practice Questions</h2>
      <p className="mb-4 text-ink-mid">Work through each scenario before completing the assignment. Write your answers in the spaces provided.</p>

      <div className="flex flex-col gap-5 my-5 mb-9">
        {[
          { num: 'Q01', q: 'Market sizing — is this a real business?', context: 'A woman in Lobatse wants to start a laundry and ironing service targeting working professionals. She estimates there are 800 households in her target area. She believes 15% might use her service. She plans to charge P250 per month. Calculate her SOM. Is this enough to build a full-time business? What would need to change — price, conversion rate, or reach — to make it a P300,000 per year business? Show your working.' },
          { num: 'Q02', q: 'The pricing trap — what is wrong with this approach?', context: 'A graphic designer in Gaborone checks what other freelancers charge and prices his work 20% lower to win clients. After six months he has many clients but is exhausted, underpaid, and cannot afford to hire help. His clients resist every price increase because they chose him specifically for his low price. Identify the pricing mistake he made from the beginning. What should he have done differently? What would a value-based pricing approach have looked like for his situation?' },
          { num: 'Q03', q: 'MVP — which test is better and why?', context: 'Two people want to test an idea for a subscription meal-prep service in Gaborone — weekly boxes of pre-portioned, ready-to-cook ingredients delivered to your door. Person A creates a detailed survey and sends it to 300 people on WhatsApp. 180 respond. 140 say they "would definitely buy" at P450 per box. Person B cooks five boxes, posts a photo on Facebook, offers 5 boxes at P450 each this Saturday, first come first served, payment via Orange Money. She gets 3 paid customers and one person who backs out at payment. Who has better market information? Why? What does each result actually tell you?' },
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
                <div className="border-b border-paper-rule h-[30px]"></div><div className="border-b border-paper-rule h-[30px]"></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">Key Terms</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 my-4 mb-9">
        <div className="text-[13px] text-ink-mid py-2 px-3 border-l-2 border-paper-rule leading-[1.5]">
          <strong className="text-ink block text-[13px]">Total addressable market (TAM)</strong>
          The complete universe of potential customers for your category of product or service. A useful ceiling, but not a useful target — no early-stage business captures its TAM.
        </div>
        <div className="text-[13px] text-ink-mid py-2 px-3 border-l-2 border-paper-rule leading-[1.5]">
          <strong className="text-ink block text-[13px]">Serviceable obtainable market (SOM)</strong>
          The portion of the market your business can realistically capture in the near term given your resources, geography, relationships and competition. This is your operating number.
        </div>
        <div className="text-[13px] text-ink-mid py-2 px-3 border-l-2 border-paper-rule leading-[1.5]">
          <strong className="text-ink block text-[13px]">Customer profile</strong>
          A specific, detailed description of the type of person most likely to be your first paying customer. Not a demographic range — a portrait of one type of person with specific characteristics, behaviours and needs.
        </div>
        <div className="text-[13px] text-ink-mid py-2 px-3 border-l-2 border-paper-rule leading-[1.5]">
          <strong className="text-ink block text-[13px]">Value-based pricing</strong>
          Setting your price based on the value your product or service delivers to the customer — what it saves them, earns them, or prevents them from losing — rather than based on your costs or competitor prices.
        </div>
        <div className="text-[13px] text-ink-mid py-2 px-3 border-l-2 border-paper-rule leading-[1.5]">
          <strong className="text-ink block text-[13px]">Conversion rate</strong>
          The percentage of people who take a desired action — signing up, paying, booking — out of all the people who were exposed to your offer. A measure of how compelling your offer is to your target customer.
        </div>
        <div className="text-[13px] text-ink-mid py-2 px-3 border-l-2 border-paper-rule leading-[1.5]">
          <strong className="text-ink block text-[13px]">Market test</strong>
          A time-limited, low-cost experiment designed to produce real-world evidence about whether customers will pay for your product or service. Valid only if results involve actual behaviour — payment, sign-up, deposit — not stated intentions.
        </div>
      </div>

      <div className="border-2 border-ink rounded-md p-7 my-12 relative">
        <div className="absolute -top-3 left-5 bg-paper px-2.5 font-mono text-[10px] tracking-[.12em] uppercase text-ink font-medium">Practical assignment — Module 2</div>
        <h3 className="mt-0 text-[16px] normal-case tracking-normal text-ink font-sans font-semibold mb-2">Design and run your one-week market test.</h3>
        <p className="text-[14px] mb-3 text-ink-mid">This assignment is the bridge between having an idea and proving it. Do not proceed to Module 3 until you have run your test and written down what you found. A test not run is not a test — it is a plan, and plans are not evidence.</p>
        <ul className="list-none m-0 mt-3.5">
          <li className="flex gap-3 items-start mb-2.5 text-[14px] text-ink-mid leading-[1.5]">
            <div className="w-[18px] h-[18px] border-[1.5px] border-paper-rule rounded-[3px] shrink-0 mt-0.5"></div>
            Complete the Customer Profile Worksheet above in full. Every field must be completed. If you cannot answer a field, that is a gap to fill before running your test.
          </li>
          <li className="flex gap-3 items-start mb-2.5 text-[14px] text-ink-mid leading-[1.5]">
            <div className="w-[18px] h-[18px] border-[1.5px] border-paper-rule rounded-[3px] shrink-0 mt-0.5"></div>
            Fill in the Market Sizing Calculator with your real numbers. Write down your SOM. If it is less than P120,000 per year, think carefully about whether this business can support you — and what you would need to change.
          </li>
          <li className="flex gap-3 items-start mb-2.5 text-[14px] text-ink-mid leading-[1.5]">
            <div className="w-[18px] h-[18px] border-[1.5px] border-paper-rule rounded-[3px] shrink-0 mt-0.5"></div>
            Choose your MVP test method and complete the One-Week Market Test Planner. Set your success target before you begin.
          </li>
          <li className="flex gap-3 items-start mb-2.5 text-[14px] text-ink-mid leading-[1.5]">
            <div className="w-[18px] h-[18px] border-[1.5px] border-paper-rule rounded-[3px] shrink-0 mt-0.5"></div>
            Run the test. Seven days. Do not extend the timeline. The discipline of a fixed window is part of what makes the result meaningful.
          </li>
          <li className="flex gap-3 items-start mb-2.5 text-[14px] text-ink-mid leading-[1.5]">
            <div className="w-[18px] h-[18px] border-[1.5px] border-paper-rule rounded-[3px] shrink-0 mt-0.5"></div>
            Write down three things your potential customers said or did during the test that you did not expect. These surprises are your most valuable findings.
          </li>
        </ul>

        <div className="mt-5 bg-paper-warm rounded p-3.5">
          <div className="font-mono text-[10px] tracking-[.08em] uppercase text-ink-light mb-2">Test results — did you hit your target? What did you find?</div>
          <div className="flex flex-col">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="border-b border-paper-rule h-8"></div>
            ))}
          </div>
        </div>
        <div className="mt-2.5 bg-paper-warm rounded p-3.5">
          <div className="font-mono text-[10px] tracking-[.08em] uppercase text-ink-light mb-2">Three things you did not expect — and what they mean for your idea</div>
          <div className="flex flex-col">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="border-b border-paper-rule h-8"></div>
            ))}
          </div>
        </div>
      </div>

      <p className="text-center font-mono text-[12px] text-ink-light mt-12">Module 2 complete · Proceed to Module 3 — The Name</p>

    </div>
  );
}
