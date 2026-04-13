export interface EmailTemplate {
  id: string;
  day: number;
  subject: string;
  preview: string;
  body: string;
}

export const emailSequence: EmailTemplate[] = [
  {
    id: "email-1",
    day: 0,
    subject: "So you want to start a company in Botswana?",
    preview: "Welcome to School of Dropouts. Here is what happens next.",
    body: `Hi there,

Welcome to School of Dropouts. You reached out because you're interested in our upcoming course: **How To Start A Company In Botswana**.

We don't just teach theory here. We build. 

Over the course of our sessions, we won't just talk about business. You will validate your idea, choose the right legal structure, and understand how to navigate CIPA, BURS, and PPRA without the usual headaches.

Most people start at CIPA. They register a company before they have done a single day of business, because registration feels like progress. It is not. It is administration. A registered company with the wrong founder is still going to fail.

Over the next few days, I'm going to send you a few things to think about before the course begins. 

Stay tuned.

Best,
The School of Dropouts Team`
  },
  {
    id: "email-2",
    day: 2,
    subject: "Do you actually have what it takes?",
    preview: "Before you register a company, you need to audit yourself.",
    body: `Hi again,

As I mentioned in my last email, the most important asset in any startup is not the idea, not the capital, not the location. **It is you.**

You are the one who will wake up early and stay up late. You are the one who will handle rejection from customers and silence from investors. 

Before we even talk about business ideas or CIPA, we start with **Module 0: Know Thyself**. 

Every serious athlete knows their physical strengths and their weaknesses before they compete. Every serious entrepreneur should do the same. 

In the course, we will take you through a 20-trait Entrepreneur Self-Audit Scorecard. You'll rate yourself honestly on traits like:
- **Problem sensitivity:** Do you notice problems others accept or ignore?
- **Bias to action:** Do you move before you have all the answers?
- **Resilience:** Do you recover from setbacks without quitting?

There is no score that disqualifies you. But knowing your gaps is the only way to close them.

Think about your biggest weakness right now. We'll work on it in the course.

Best,
The School of Dropouts Team`
  },
  {
    id: "email-3",
    day: 5,
    subject: "Your idea is worthless (until you do this)",
    preview: "The biggest fear new founders have is idea theft. Here is why that's wrong.",
    body: `Hi there,

The single most dangerous misconception in entrepreneurship is that the idea is the hard part. It is not. The idea is the beginning of the hard part. 

Most people protect their ideas more than they develop them. They guard the idea in secret, afraid someone will steal it, while doing nothing to advance it. Meanwhile, every day that passes without action is a day someone else with the same idea is building.

In **Module 1: The Idea**, we teach you how to validate your idea before you spend a single thebe. 

Validation does not require a finished product. It requires a conversation, an observation, or a small experiment. The goal is to answer one question: **will real people pay real money for this?**

In the course, we will complete the **Idea Canvas** together. You'll leave with a concrete 30-day plan to test your idea in the real world.

Registration details are coming in the next email. Keep an eye out.

Best,
The School of Dropouts Team`
  },
  {
    id: "email-4",
    day: 7,
    subject: "Registration Open: How To Start A Company In Botswana",
    preview: "Secure your spot in the upcoming cohort.",
    body: `Hi there,

Registration is officially open for **How To Start A Company In Botswana**.

This course is structured like a manual. It is highly practical. By the end of it, you will have already taken steps, or have everything you need to take action on what you've learned.

**Here is what we cover:**
- **Pre-registration:** The Entrepreneur Audit, Idea Validation, Market Testing, and Naming.
- **Registration:** Choosing the right legal structure (Pty Ltd, Business Name, NGO, Trust) and navigating CIPA.
- **Post-registration:** Banking, Bookkeeping, BURS (Tax & VAT), and PPRA Tendering.
- **Beyond:** Labour laws, international funding, and scaling.

**Course Details:**
- **Format:** [Insert Single Day (3-5 hrs) OR Multi-Session (9 sessions)]
- **Location:** [Insert Location / Virtual Link]
- **Price:** [Insert Price]

**[Link to Register Here]**

Spaces are limited because we focus heavily on practical assignments and feedback. Secure your spot today.

Best,
The School of Dropouts Team`
  },
  {
    id: "email-5",
    day: 10,
    subject: "Last chance to join us",
    preview: "We start soon. Don't miss out.",
    body: `Hi there,

This is a final reminder that registration for **How To Start A Company In Botswana** closes soon.

If you are tired of sitting on an idea and want a step-by-step, no-nonsense manual on how to actually execute it in Botswana, this is for you.

We will provide the checklists, the forms, and the exact steps. You just need to bring the work ethic.

**[Link to Register Here]**

See you inside.

Best,
The School of Dropouts Team`
  }
];
