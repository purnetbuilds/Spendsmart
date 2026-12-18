import type { AIResponse } from "@/types";
import { AI_MAP, AI_DEFAULT } from "./ai-responses";
import { subTotal, wasteCost } from "./subscriptions";

/**
 * Keyless demo mode for the Advisor: every reply is scripted, so the chat
 * costs nothing, needs no API key and never breaks for a visitor.
 * Chip taps map exactly; typed questions are matched by keyword.
 */
const FOLLOW_UPS: Record<string, AIResponse> = {
  "Set alert": {
    text: `Done ✅ You'll get a nudge when restaurant spend crosses **₹3,000 in a week**.\n\nAt your current pace that's usually by Thursday, so the alert lands before the weekend splurge.`,
    actions: ["Show savings plan", "Review subscriptions"],
  },
  "Show savings plan": {
    text: `Here's a 30-day plan that fits your habits:\n\n• **Cook 2 extra dinners a week** → ~₹3,500 saved\n• **Cancel low-use subscriptions** → ₹${wasteCost.toLocaleString()} saved\n• **Keep weekend dining under ₹2,000** → ~₹1,500 saved\n\nThat's roughly **₹${(3500 + wasteCost + 1500).toLocaleString()}/month** back in your pocket.`,
    actions: ["Set alert", "Check BNPL health"],
  },
  "Skip": {
    text: "No problem. Want to look at subscriptions or your BNPL plans instead?",
    actions: ["Review subscriptions", "Check BNPL health"],
  },
  "Cancel suggestions": {
    text: `I'd cancel **Xbox Game Pass** (zero use) and **The Ken** (3 articles), and pause **Netflix** until you're watching again.\n\nThat alone frees up most of your ₹${wasteCost.toLocaleString()}/mo in low-use spend. Cult.fit is worth keeping if you can get to 12+ visits.`,
    actions: ["Go to Subscriptions", "Show savings plan"],
  },
  "Keep all": {
    text: `Fair enough. You're at **₹${subTotal.toLocaleString()}/mo** on subscriptions, so I'll flag any that go unused for 30 days.`,
    actions: ["Analyze restaurants", "Check BNPL health"],
  },
  "Go to Subscriptions": {
    text: "Open **Spend → Subscriptions** from the tab bar below to see each one with its usage and cost per use.",
    actions: ["Cancel suggestions", "Check BNPL health"],
  },
  "Simulate new purchase": {
    text: "Open **BNPL → Score Sim** to try a purchase. You'll see how a new EMI changes your monthly load and credit score before you commit.",
    actions: ["Early pay options", "Show rewards"],
  },
  "Early pay options": {
    text: `Paying the **iPhone 16 Pro** EMI a week early (₹23,800) keeps your streak going and adds about **+4 points** to your score.\n\nYou have the balance for it this month.`,
    actions: ["Show rewards", "Check BNPL health"],
  },
  "Show rewards": {
    text: "You're on a **5-payment on-time streak** and have saved **₹2,340** in fees so far. Two more on-time payments unlock a lower processing fee on your next plan.",
    actions: ["Early pay options", "Analyze restaurants"],
  },
  "Yes, create plan": {
    text: `Here's your plan:\n\n1. **Weekdays:** cap food delivery at 3 orders\n2. **Subscriptions:** cancel the two you never open\n3. **BNPL:** pay the iPhone EMI early to protect your score\n\nI'll check in on progress every Sunday.`,
    actions: ["Set alert", "Show my trends"],
  },
  "Show my trends": {
    text: "Over 3 months, **restaurants** are up 15.6% and **shopping** is down 8%. Rent and transport are steady. Restaurants are the one trend worth acting on.",
    actions: ["Analyze restaurants", "Show savings plan"],
  },
};

const KEYWORDS: [RegExp, string][] = [
  [/restaurant|food|dining|swiggy|zomato|eat|order/i, "Analyze restaurants"],
  [/subscri|netflix|spotify|xbox|cult|cancel/i, "Review subscriptions"],
  [/bnpl|emi|credit|score|loan|iphone|instal/i, "Check BNPL health"],
  [/save|saving|plan|budget|cut/i, "Show savings plan"],
  [/trend|month|compare|history/i, "Show my trends"],
  [/reward|streak/i, "Show rewards"],
];

export function demoReply(input: string): AIResponse {
  const exact = AI_MAP[input] ?? FOLLOW_UPS[input];
  if (exact) return exact;
  for (const [re, key] of KEYWORDS) {
    if (re.test(input)) return AI_MAP[key] ?? FOLLOW_UPS[key];
  }
  return AI_DEFAULT;
}
