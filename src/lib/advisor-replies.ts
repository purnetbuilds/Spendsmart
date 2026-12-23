import type { AIResponse } from "@/types";
import { calcEMI, monthName, purchaseVerdict } from "./utils/money.ts";

export interface AdvisorContext {
  today: Date;
  income: number;
  spending: number;
  budget: number;
  schedule: number[];
  shopping: number;
  eatingOut: number;
  eatingOutPrev: number;
  subsTotal: number;
  subsCount: number;
  lowUseTotal: number;
}

export const OPEN_CHECKER = "Open Should I buy this?";

export const Q = {
  gap: "How do I close the gap?",
  free: "When will I be debt-free?",
  phone: "Can I afford a new phone?",
  subs: "Which subscriptions can go?",
  early: "Should I pay an EMI early?",
  late: "What if I can't pay an EMI?",
  eating: "How do I cut eating out?",
} as const;

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

const shortfall = (c: AdvisorContext) => c.spending + (c.schedule[0] ?? 0) - c.income;

/** Next month's gap if spending stays the same. This month's money is already spent. */
const nextShortfall = (c: AdvisorContext) => c.spending + (c.schedule[1] ?? 0) - c.income;

/** First month whose EMIs are at their lowest level. */
const easierMonth = (c: AdvisorContext) => c.schedule.indexOf(Math.min(...c.schedule));

export function greeting(c: AdvisorContext): AIResponse {
  return {
    text: `Hi! In ${monthName(c.today, 0)} you're **${inr(shortfall(c))} short**: ${inr(c.income)} comes in, and ${inr(c.spending + c.schedule[0])} goes out on spending and EMIs.\n\nIt gets easier in **${monthName(c.today, easierMonth(c))}**. What would help most?`,
    actions: [Q.gap, Q.free, Q.phone],
  };
}

const EXAMPLE_PRICE = 50_000;

function buyReply(c: AdvisorContext, input: string): AIResponse {
  const price = parsePrice(input);
  if (price !== null) return affordReply(c, price);
  if (/\d/.test(input)) {
    return {
      text: "**What does it cost?** I couldn't find a price in that.\n\nAsk again with the amount, such as \"Can I afford a ₹30,000 phone?\"",
      actions: [OPEN_CHECKER, Q.gap, Q.free],
    };
  }
  const reply = affordReply(c, EXAMPLE_PRICE);
  return { ...reply, text: `${reply.text}\n\nI used ${inr(EXAMPLE_PRICE)} as an example. Ask again with the real price for a closer answer.` };
}

function affordReply(c: AdvisorContext, price: number): AIResponse {
  const emi = calcEMI(price, 6);
  const v = purchaseVerdict({
    income: c.income,
    spending: c.spending,
    schedule: c.schedule,
    emi,
    maxTrim: c.shopping + c.eatingOut / 2,
  });
  const cost = `${inr(price)} over 6 months is ${inr(emi)} a month`;
  const actions = [OPEN_CHECKER, Q.gap, Q.free];
  if (v.answer === "yes") {
    return { text: `**Yes, it fits.** ${cost}, and you'd still have money left over.`, actions };
  }
  const now = `${cost}, and you're already ${inr(shortfall(c))} short this month.`;
  if (v.answer === "wait" && v.month !== null) {
    const trim = v.trim > 0 ? ` You'd also need to trim about ${inr(Math.ceil(v.trim / 100) * 100)} a month from spending.` : "";
    return { text: `**Not yet. Wait until ${monthName(c.today, v.month)}.**\n\n${now}${trim}`, actions };
  }
  return {
    text: `**No, not on EMI.**\n\n${now} It wouldn't fit even after your current plans end. Close the gap first, then save towards it or pick something cheaper.`,
    actions,
  };
}

function scripted(c: AdvisorContext): Record<string, AIResponse> {
  const short = shortfall(c);
  const half = c.eatingOut / 2;
  const easier = monthName(c.today, easierMonth(c));
  const next = monthName(c.today, 1);
  const nextShort = nextShortfall(c);
  return {
    [Q.gap]: {
      text: `This month's spending has already happened, so **start with ${next}**. If you spend the same again, you'll be ${inr(nextShort)} short. Two changes cut that to **${inr(Math.max(0, nextShort - c.shopping - half))}**:\n\n• **Pause shopping:** saves ${inr(c.shopping)}\n• **Halve eating out:** saves ${inr(half)}\n\nFor this month's ${inr(short)} gap, if you might miss a due date, call the lender before it, not after.`,
      actions: [Q.eating, Q.subs, Q.late],
    },
    [Q.free]: {
      text: `**After ${monthName(c.today, c.schedule.length - 1)}, if you don't add a new EMI.**\n\nYour desk finishes in ${monthName(c.today, 0)} and your iPhone in ${monthName(c.today, 2)}. From ${easier}, only the MacBook is left, at ${inr(Math.min(...c.schedule))} a month.\n\n**Next step:** hold off on new EMIs until ${easier}.`,
      actions: [Q.gap, Q.phone, Q.early],
    },
    [Q.subs]: {
      text: `You pay ${inr(c.subsTotal)} a month for ${c.subsCount} subscriptions. Three are barely used:\n\n• **Xbox Pass:** not opened this month\n• **The Ken:** 3 articles\n• **Netflix:** 2 hours\n\nCancelling all three saves **${inr(c.lowUseTotal)} a month**.`,
      actions: [Q.gap, Q.eating, Q.free],
    },
    [Q.early]: {
      text: `**Not this month.** You're ${inr(short)} short, so paying early makes the gap bigger. Paying on time matters more.\n\nLook at this again in ${easier}, when your EMIs drop.`,
      actions: [Q.gap, Q.free, Q.late],
    },
    [Q.late]: {
      text: `**Contact the lender before the due date.** Ask what they can offer, such as a new date or a smaller payment, and what it would cost.\n\nTry not to take a new loan to pay an old one. That's how one hard month becomes a year of them.`,
      actions: [Q.gap, Q.free, Q.early],
    },
    [Q.eating]: {
      text: `You've spent **${inr(c.eatingOut)}** on restaurants, up ${inr(c.eatingOut - c.eatingOutPrev)} from last month. Halving it in ${next} would save ${inr(half)}.\n\n• **Pick your days:** order in only on weekends\n• **Set a weekly limit:** about ${inr(half / 4)}\n• **Keep one easy meal at home** for tired evenings`,
      actions: [Q.gap, Q.subs, Q.free],
    },
  };
}

const UNITS: Record<string, number> = { k: 1e3, thousand: 1e3, l: 1e5, lac: 1e5, lakh: 1e5, cr: 1e7, crore: 1e7 };
const PRICE =
  /(?<![a-z\d.,])(₹|rs\.?|inr)?\s*(\d[\d,]*(?:\.\d+)?)\s*(k|thousand|lakhs?|lacs?|l|crores?|cr)?(?![a-z\d])\s*(rupees?|rs)?/gi;

/**
 * Pulls a price out of text such as "₹800", "40k", "1.5 lakh" or "2 crore".
 * A bare number only counts from 1,000 up, and never when it looks like a year.
 */
export function parsePrice(text: string): number | null {
  for (const m of text.matchAll(PRICE)) {
    const [, currency, digits, unitText = "", rupees] = m;
    const unit = unitText.toLowerCase().replace(/s$/, "");
    const amount = Number(digits.replace(/,/g, ""));
    const marked = Boolean(currency || unit || rupees);
    const startsRange = !unit && /^\s*(-|–|to)\s*\d/i.test(text.slice(m.index + m[0].length));
    const isLitres = unit === "l" && amount >= 100;
    if (startsRange || isLitres) continue;
    if (!marked && (amount < 1_000 || /^20\d\d$/.test(digits))) continue;
    const value = amount * (UNITS[unit] ?? 1);
    if (value > 0 && value <= 1e10) return value;
  }
  return null;
}

/** "I can't pay", or not affording an EMI or loan the user already has. Not a question about buying. */
const CANT_PAY = /\b(can'?t|cannot|can not|unable to)\s+(\w+\s+)?pay\b/i;
const CANT_AFFORD_DUES =
  /\bafford\s+(to\s+(pay|make)\s+)?((my|our|the|this|these|next|all)\s+([\w'₹,.]+\s+){0,3})?(emis?|loans?|(re)?payments?|instal?lments?|dues?|debts?)\b(?!\s+(on|for|of)\s+(an?\b|₹|\d))/i;

// Checked in order, so the more specific questions come first.
const KEYWORDS: [RegExp, string][] = [
  [/\b(miss(ed)?|late|overdue|default)\b/i, Q.late],
  [/\b(pay|paying|close|foreclose)\b.*\b(early|prepay)\b|\bprepay/i, Q.early],
  [/\b(debt[- ]?free|debts?|emis?|loans?|bnpl|instal?ments?)\b/i, Q.free],
  [/\b(subscriptions?|netflix|spotify|xbox|the ken)\b/i, Q.subs],
  [/\b(restaurants?|food|dining|swiggy|zomato|eat|eating)\b/i, Q.eating],
  [/\b(sav(e|ing|ings)|budget|gap|short|overspend(ing)?|spend(ing)?|money)\b/i, Q.gap],
];

export function advisorReply(text: string, c: AdvisorContext): AIResponse {
  const input = text.replace(/[‘’]/g, "'"); // phone keyboards type curly apostrophes
  const replies = scripted(c);
  if (replies[input]) return replies[input];
  if (CANT_PAY.test(input) || CANT_AFFORD_DUES.test(input)) return replies[Q.late];
  if (/\b(afford|buy|buying|purchase)\b/i.test(input)) return buyReply(c, input);
  for (const [pattern, key] of KEYWORDS) {
    if (pattern.test(input)) return replies[key];
  }
  return {
    text: "**I can't answer that in this demo.** My replies are pre-written, and they cover your spending, EMIs and what you can afford.\n\nTry one of these:",
    actions: [Q.phone, Q.gap, Q.subs],
  };
}
