# SpendSmart: add a way out

Status: approved and built on 2026-12-23. Size: small to medium.

## Why
SpendSmart is for young people in India who are stuck in EMIs, and for people who want suggestions, not only data. Today its own demo user earns ₹85,000, spends ₹75,200 and pays ₹41,650 in EMIs. They are ₹31,850 short every month, and no screen says so. The advisor calls the EMIs "healthy" and the calculator calls another loan "Comfortable".

## Goal
Each main screen answers: am I okay, when does this end, and what should I do next?

## Approaches
1. Correct the numbers and claims only. Quick, but still a tracker.
2. **Chosen:** correct them, and add a way out on Home, the calculator and the advisor. Keeps the four tabs and dark look.
3. Rebuild around debt. Strongest focus, no longer a light revamp. Parts of 2 can carry over.

## What changes
- **One source for money figures.** EMI total comes from the plans, never a typed-in number. Home, calculator and advisor all use it.
- **Home.** Opens with this month's shortfall, then one next step, then the month-by-month EMI path. Categories and plans stay below.
- **Calculator becomes "Should I buy this?"** The answer comes first:
  - Yes: money is left over after the new EMI, and EMIs stay under 40% of income.
  - Wait: not now, but it fits once current plans end, with any spending cut stated.
  - No: it does not fit even then.
  - "You qualify" is removed.
- **Score Sim.** Stays, but shows the monthly cost next to the score. The invented peer figures are removed.
- **Advisor.** Replies use the same figures. Unknown questions get "I can't answer that in this demo" plus questions it can answer. Adds "Can I afford a new phone?" and "When will I be debt-free?".
- **Plans.** The late iPhone payment is shown honestly and the streak is corrected.
- **Dates.** Worked out from today's date, so they do not go stale.
- **Spend.** Subscription totals agree across screens. Trends gains one line saying what to do.
- **First screen.** "RBI Compliant", "Bank-grade Security" and "10M+ Users" are replaced with honest demo lines.
- **Readability.** Very faint grey text is made lighter.

## Not included
New tabs, onboarding, real bank data, live AI, the link preview image, a portfolio case study.

## Would make this a failure
Shaming the user, encouraging borrowing, or claims the demo cannot support.

## Checks
Tests for the money sums and the yes, wait and no answers; lint and build; every screen at phone and desktop size; every advisor suggestion tapped.

## Builder's calls
Existing components, colours and font are reused. The 40% limit is the app's current "Comfortable" limit, a demo rule and not financial advice.
