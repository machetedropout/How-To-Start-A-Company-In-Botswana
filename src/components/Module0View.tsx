import React, { useState } from 'react';
import { cn } from '../lib/utils';

const traits = [
  { num: '01', name: 'Problem sensitivity',    def: 'I notice problems others accept or ignore' },
  { num: '02', name: 'Bias to action',          def: 'I move before I have all the answers' },
  { num: '03', name: 'Resilience',              def: 'I recover from setbacks without quitting' },
  { num: '04', name: 'Self-discipline',         def: 'I do what must be done without being told' },
  { num: '05', name: 'Sales ability',           def: 'I can persuade others to believe what I believe' },
  { num: '06', name: 'Financial literacy',      def: 'I understand money, margins and basic numbers' },
  { num: '07', name: 'Leadership',              def: 'People follow my direction willingly' },
  { num: '08', name: 'Learning agility',        def: 'I pick up new skills and apply them quickly' },
  { num: '09', name: 'Integrity',               def: 'People trust me with their money and their name' },
  { num: '10', name: 'Vision',                  def: 'I can see what does not yet exist and work toward it' },
  { num: '11', name: 'Resourcefulness',         def: 'I find a way with what I have' },
  { num: '12', name: 'Customer obsession',      def: 'I think about the people I serve, not just my product' },
  { num: '13', name: 'Comfort with failure',    def: 'I treat setbacks as data, not as defeat' },
  { num: '14', name: 'Relationship building',   def: 'I build connections that create opportunity' },
  { num: '15', name: 'Decisiveness',            def: 'I make calls with incomplete information and own them' },
  { num: '16', name: 'Self-awareness',          def: 'I know my strengths and weaknesses honestly' },
  { num: '17', name: 'Emotional intelligence',  def: 'I manage my state and read the room' },
  { num: '18', name: 'Execution',               def: 'I finish what I start' },
  { num: '19', name: 'Adaptability',            def: 'I change my approach when reality changes' },
  { num: '20', name: 'Patience',                def: 'I think in years, not days' },
];

export function Module0View() {
  const [scores, setScores] = useState<number[]>(new Array(20).fill(0));

  const handleScore = (index: number, score: number) => {
    const newScores = [...scores];
    newScores[index] = score;
    setScores(newScores);
  };

  const total = scores.reduce((a, b) => a + b, 0);
  const filled = scores.filter(s => s > 0).length;

  let resultText = '';
  if (filled < 20) {
    resultText = `${20 - filled} trait${20 - filled === 1 ? '' : 's'} remaining.`;
  } else if (total >= 80) {
    resultText = 'Strong foundation. Your gaps are refinements. Identify your bottom 3 and build a specific plan for each.';
  } else if (total >= 60) {
    resultText = 'Solid base with clear development areas. Name your bottom 5 traits and commit one action to each in the next 30 days.';
  } else if (total >= 40) {
    resultText = 'The seed is there. Spend deliberate time on your lowest traits before committing to full risk. A mentor and 90 days of focused development will change your score.';
  } else {
    resultText = 'This course found you early — that is a good thing. Work through the gap-closing section carefully. Return to this audit in 90 days.';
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

      <div className="font-mono text-[11px] tracking-[.1em] uppercase text-accent mb-2.5">Module 0 of 8</div>
      <h1 className="font-serif text-[42px] leading-[1.1] text-ink mb-2">Know Thyself</h1>
      <div className="text-[18px] text-ink-mid italic font-serif mb-8">The entrepreneur audit — before the idea, before the name, before CIPA.</div>

      <div className="bg-accent-bg border-l-[3px] border-accent py-4 px-5 rounded-r-md mb-12">
        <div className="font-mono text-[10px] tracking-[.1em] uppercase text-accent-dark mb-1">Learning objective</div>
        <p className="text-[14px] text-accent-dark leading-[1.6] mb-0">By the end of this module you will have completed an honest self-assessment of the traits that matter most in entrepreneurship, identified your strongest and weakest areas, and made a written plan for closing your most important gaps before you start a company.</p>
      </div>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">Why This Comes First</h2>
      <p className="mb-4 text-ink-mid">Most people who want to start a company start in the wrong place. They start with the idea, or with the name, or — worst of all — they start at CIPA. They register a company before they have done a single day of business, because registration feels like progress. It is not. It is administration. A registered company with the wrong founder is still going to fail.</p>
      <p className="mb-4 text-ink-mid">The most important asset in any startup is not the idea, not the capital, not the location. <strong className="text-ink font-semibold">It is you.</strong> You are the one who will wake up early and stay up late. You are the one who will handle rejection from customers and silence from investors and failure from employees. You are the one who will have to make decisions — many of them wrong — and keep going anyway.</p>
      <p className="mb-4 text-ink-mid">This is why Module 0 exists. Not to discourage you. Not to tell you that you are not good enough. But to help you see yourself clearly, so you can build deliberately. Every serious athlete knows their physical strengths and their weaknesses before they compete. Every serious entrepreneur should do the same.</p>

      <div className="font-serif text-[22px] italic text-ink leading-[1.4] border-l-[3px] border-ink py-1 pl-5 my-8">"The entrepreneur is the product before the product exists. Audit yourself first."</div>

      <p className="mb-4 text-ink-mid">There is no trait score that disqualifies you from entrepreneurship. People have built extraordinary companies from positions of self-doubt, limited education, zero capital, and deep inexperience. What separates those who succeeded from those who did not is not where they started. It is whether they knew where they were starting from — and did something about it.</p>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">What Makes a Good Entrepreneur</h2>
      <p className="mb-4 text-ink-mid">Entrepreneurship is problem-solving for profit. That simple definition contains everything. You need to be able to <strong className="text-ink font-semibold">see problems</strong>, <strong className="text-ink font-semibold">imagine solutions</strong>, <strong className="text-ink font-semibold">convince people</strong> to come with you, <strong className="text-ink font-semibold">execute</strong> the work, and <strong className="text-ink font-semibold">sustain yourself</strong> through the long gap between starting and succeeding.</p>
      <p className="mb-4 text-ink-mid">Over decades of studying and working with entrepreneurs, researchers and practitioners have identified traits that appear consistently in those who build lasting businesses. None of these traits is genetic. All of them can be developed. Below are the twenty that matter most.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 my-5 mb-9">
        {traits.map((trait) => (
          <div key={trait.num} className="bg-paper-warm border border-paper-rule rounded-md py-2.5 px-3.5 flex gap-2.5 items-start">
            <div className="font-mono text-[11px] text-ink-light pt-0.5 shrink-0">{trait.num}</div>
            <div>
              <div className="text-[13px] font-semibold text-ink leading-[1.3] mb-0.5">{trait.name}</div>
              <div className="text-[12px] text-ink-light leading-[1.4]">{trait.def}</div>
            </div>
          </div>
        ))}
      </div>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">A Note on Honesty</h2>
      <p className="mb-4 text-ink-mid">The audit on the next page only works if you are honest. Not cruel — honest. There is a difference between a person who has never managed money saying "I don't yet understand financial statements" and a person who does not understand them convincing themselves they do. The first person can learn. The second person will be surprised — expensively surprised — later.</p>
      <p className="mb-4 text-ink-mid">Rate yourself as you are today, not as you intend to be. You will have a chance to identify what you will build. But you can only build from a true foundation.</p>
      <p className="mb-4 text-ink-mid">Nobody will see this but you.</p>

      {/* AUDIT FORM */}
      <div className="mx-[-40px] bg-ink p-10 my-10">
        <div className="flex flex-col sm:flex-row justify-between items-start mb-7 gap-5">
          <div>
            <div className="font-serif text-[24px] text-paper leading-[1.2]">Entrepreneur Self-Audit Scorecard</div>
            <div className="text-[12px] text-ink-light mt-1 font-mono tracking-[.04em]">Rate each trait honestly · 1 = not at all · 5 = strongly</div>
          </div>
          <div className="hidden sm:flex gap-1.5 items-center shrink-0">
            <div className="text-[11px] text-ink-light font-mono text-right leading-[1.5]">1 = Not at all<br/>3 = Sometimes<br/>5 = Strongly</div>
          </div>
        </div>

        <div>
          {traits.map((trait, i) => (
            <div key={trait.num} className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-4 items-center py-3 border-b border-white/10 last:border-0">
              <div>
                <div className="text-[14px] font-semibold text-paper leading-[1.3]">
                  <span className="font-mono text-[11px] text-paper/35 mr-2">{trait.num}</span>
                  {trait.name}
                </div>
                <div className="text-[12px] text-paper/45 leading-[1.4] mt-0.5">{trait.def}</div>
              </div>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    onClick={() => handleScore(i, s)}
                    className={cn(
                      "w-8 h-8 rounded border border-white/20 bg-transparent text-paper/50 font-mono text-[13px] cursor-pointer transition-all flex items-center justify-center hover:border-accent hover:text-accent",
                      scores[i] === s && "bg-accent border-accent text-white font-medium"
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-7 pt-6 border-t border-white/15 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
          <div className="flex items-baseline gap-1.5">
            <div className="font-serif text-[56px] text-paper leading-none">{total}</div>
            <div className="font-mono text-[18px] text-ink-light">/ 100</div>
          </div>
          <div className="flex-1 text-left sm:text-right">
            <div className="font-mono text-[10px] tracking-[.1em] uppercase text-ink-light mb-1">Your result</div>
            <div className="text-[14px] text-paper leading-[1.5] max-w-[340px] sm:ml-auto">{resultText}</div>
          </div>
        </div>
      </div>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">Understanding Your Score</h2>
      <table className="w-full border-collapse my-5 mb-9 text-[14px]">
        <thead>
          <tr>
            <th className="text-left font-mono text-[10px] tracking-[.08em] uppercase text-ink-light py-2 px-3 border-b-2 border-ink">Score range</th>
            <th className="text-left font-mono text-[10px] tracking-[.08em] uppercase text-ink-light py-2 px-3 border-b-2 border-ink">What it means</th>
            <th className="text-left font-mono text-[10px] tracking-[.08em] uppercase text-ink-light py-2 px-3 border-b-2 border-ink">What to do next</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="py-3 px-3 border-b border-paper-rule align-top text-accent-dark font-semibold font-mono whitespace-nowrap">80 – 100</td>
            <td className="py-3 px-3 border-b border-paper-rule align-top text-ink-mid leading-[1.5]">Strong foundation. You have the core traits in place. Your gaps are refinements, not rebuilds.</td>
            <td className="py-3 px-3 border-b border-paper-rule align-top text-ink-mid leading-[1.5]">Identify your 3 lowest scores. Build a specific plan for each. You are ready to move to Module 1.</td>
          </tr>
          <tr>
            <td className="py-3 px-3 border-b border-paper-rule align-top text-[#2a6b8f] font-semibold font-mono whitespace-nowrap">60 – 79</td>
            <td className="py-3 px-3 border-b border-paper-rule align-top text-ink-mid leading-[1.5]">Solid base with clear development areas. You have enough to start, but your weak traits will cost you if left unaddressed.</td>
            <td className="py-3 px-3 border-b border-paper-rule align-top text-ink-mid leading-[1.5]">Name your bottom 5 traits. For each one, identify one concrete action you will take in the next 30 days to begin developing it.</td>
          </tr>
          <tr>
            <td className="py-3 px-3 border-b border-paper-rule align-top text-[#8a5c10] font-semibold font-mono whitespace-nowrap">40 – 59</td>
            <td className="py-3 px-3 border-b border-paper-rule align-top text-ink-mid leading-[1.5]">You have the seed of an entrepreneur. The intention is there. The skills and mindset need deliberate development before you commit to the full risk of starting a company.</td>
            <td className="py-3 px-3 border-b border-paper-rule align-top text-ink-mid leading-[1.5]">Do not rush to Module 1. Spend real time developing your lowest 8 traits. Find a mentor. Read. Work in a business before running one.</td>
          </tr>
          <tr>
            <td className="py-3 px-3 border-b border-paper-rule align-top text-warn font-semibold font-mono whitespace-nowrap">Below 40</td>
            <td className="py-3 px-3 border-b border-paper-rule align-top text-ink-mid leading-[1.5]">This course found you early. That is a good thing. Entrepreneurship may still be exactly right for you — but this is an honest signal that significant growth comes before the company.</td>
            <td className="py-3 px-3 border-b border-paper-rule align-top text-ink-mid leading-[1.5]">This is not a rejection. It is a map. Start with the gap-closing section below. Return to this audit in 90 days.</td>
          </tr>
        </tbody>
      </table>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">Closing Your Gaps</h2>
      <p className="mb-4 text-ink-mid">Every trait on this list is buildable. Below are the three categories your weak traits likely fall into, and what to do about each one.</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-5 mb-9">
        <div className="bg-paper-warm border border-paper-rule rounded-md p-4">
          <div className="font-mono text-[10px] tracking-[.08em] uppercase text-ink-light mb-1.5">Mindset traits</div>
          <div className="text-[12px] font-semibold text-ink mb-2 leading-[1.5]">Resilience · Vision · Patience · Comfort with failure · Self-awareness</div>
          <p className="text-[12px] text-ink-light leading-[1.5] m-0">These are shaped by what you read, who you spend time with, and what you deliberately expose yourself to. Find an entrepreneur whose story matches your context. Read it slowly. Find a mentor. Put yourself in small, uncomfortable situations regularly — this is how resilience is built, not theorised.</p>
        </div>
        <div className="bg-paper-warm border border-paper-rule rounded-md p-4">
          <div className="font-mono text-[10px] tracking-[.08em] uppercase text-ink-light mb-1.5">Skill traits</div>
          <div className="text-[12px] font-semibold text-ink mb-2 leading-[1.5]">Sales · Financial literacy · Relationship building · Leadership · Emotional intelligence</div>
          <p className="text-[12px] text-ink-light leading-[1.5] m-0">These are learned through practice, not study. Sell something — anything — before you launch a business. Keep your own personal budget for three months. Attend industry events. Take a free online accounting course. Leadership is practised in small teams, community groups and church committees, not just in boardrooms.</p>
        </div>
        <div className="bg-paper-warm border border-paper-rule rounded-md p-4">
          <div className="font-mono text-[10px] tracking-[.08em] uppercase text-ink-light mb-1.5">Execution traits</div>
          <div className="text-[12px] font-semibold text-ink mb-2 leading-[1.5]">Bias to action · Self-discipline · Decisiveness · Execution · Adaptability · Learning agility · Resourcefulness</div>
          <p className="text-[12px] text-ink-light leading-[1.5] m-0">These improve when you build systems, not willpower. Start small. Create a daily task list and follow it for 21 days. Finish a personal project before starting a business. Make one decision per day that you would normally delay. Track your completion rate. These traits compound when you practise them consistently at a small scale.</p>
        </div>
      </div>

      <h2 className="font-serif text-[26px] text-ink mt-12 mb-3.5 pt-2 border-t border-paper-rule">Key Terms</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 my-4 mb-9">
        <div className="text-[13px] text-ink-mid py-2 px-3 border-l-2 border-paper-rule leading-[1.5]">
          <strong className="text-ink block text-[13px]">Unfair advantage</strong>
          Something you have that others competing in the same space do not — experience, relationships, specific knowledge, access, or proximity to the problem.
        </div>
        <div className="text-[13px] text-ink-mid py-2 px-3 border-l-2 border-paper-rule leading-[1.5]">
          <strong className="text-ink block text-[13px]">Bias to action</strong>
          The tendency to take a small step toward a goal rather than waiting for perfect conditions. Most successful startups were built by people who started before they were ready.
        </div>
        <div className="text-[13px] text-ink-mid py-2 px-3 border-l-2 border-paper-rule leading-[1.5]">
          <strong className="text-ink block text-[13px]">Resilience</strong>
          Not the absence of struggle, but the capacity to keep moving through it. Resilience is not a personality type — it is a practised response.
        </div>
        <div className="text-[13px] text-ink-mid py-2 px-3 border-l-2 border-paper-rule leading-[1.5]">
          <strong className="text-ink block text-[13px]">Learning agility</strong>
          The speed at which you can acquire a new skill, apply it, and improve from feedback. In a startup, you will need to learn things you did not plan to learn. How fast you do that determines your ceiling.
        </div>
      </div>

      <div className="border-2 border-ink rounded-md p-7 my-12 relative">
        <div className="absolute -top-3 left-5 bg-paper px-2.5 font-mono text-[10px] tracking-[.12em] uppercase text-ink font-medium">Practical assignment — Module 0</div>
        <h3 className="mt-0 text-[16px] normal-case tracking-normal text-ink font-sans font-semibold mb-2">The Honest Audit</h3>
        <p className="text-[14px] mb-3 text-ink-mid">Complete all tasks below before moving to Module 1. This is not optional. Module 1 depends on knowing who you are taking into it.</p>
        <ul className="list-none m-0 mt-3.5">
          <li className="flex gap-3 items-start mb-2.5 text-[14px] text-ink-mid leading-[1.5]">
            <div className="w-[18px] h-[18px] border-[1.5px] border-paper-rule rounded-[3px] shrink-0 mt-0.5"></div>
            Complete the self-audit scorecard above. Score all 20 traits.
          </li>
          <li className="flex gap-3 items-start mb-2.5 text-[14px] text-ink-mid leading-[1.5]">
            <div className="w-[18px] h-[18px] border-[1.5px] border-paper-rule rounded-[3px] shrink-0 mt-0.5"></div>
            Write down your top 3 scoring traits. These are your starting strengths — they will anchor your early business decisions.
          </li>
          <li className="flex gap-3 items-start mb-2.5 text-[14px] text-ink-mid leading-[1.5]">
            <div className="w-[18px] h-[18px] border-[1.5px] border-paper-rule rounded-[3px] shrink-0 mt-0.5"></div>
            Write down your bottom 3 scoring traits. These are your first gaps.
          </li>
          <li className="flex gap-3 items-start mb-2.5 text-[14px] text-ink-mid leading-[1.5]">
            <div className="w-[18px] h-[18px] border-[1.5px] border-paper-rule rounded-[3px] shrink-0 mt-0.5"></div>
            For each of your bottom 3 traits, write one specific action you will take in the next 30 days to begin building it.
          </li>
          <li className="flex gap-3 items-start mb-2.5 text-[14px] text-ink-mid leading-[1.5]">
            <div className="w-[18px] h-[18px] border-[1.5px] border-paper-rule rounded-[3px] shrink-0 mt-0.5"></div>
            Find one person — alive or through their writing — whose entrepreneurial story you can learn from. They do not need to be famous. They need to be real and honest.
          </li>
        </ul>

        <div className="mt-5 bg-paper-warm rounded p-3">
          <div className="font-mono text-[10px] tracking-[.08em] uppercase text-ink-light mb-1.5">Write here — My bottom 3 traits and what I will do about them</div>
          <div className="flex flex-col mt-2">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <div key={i} className="border-b border-paper-rule h-8"></div>
            ))}
          </div>
        </div>
      </div>

      <p className="text-center font-mono text-[12px] text-ink-light mt-12">Module 0 complete · Proceed to Module 1 — The Idea</p>

    </div>
  );
}
