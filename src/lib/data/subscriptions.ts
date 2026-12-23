import type { Subscription } from "@/types";

export const SUBS: Subscription[] = [
  { id: 1, name: "Netflix",   cost: 649,  used: 2,    unit: "hrs",    perUse: 325  },
  { id: 2, name: "Spotify",   cost: 119,  used: 22,   unit: "hrs",    perUse: 5    },
  { id: 3, name: "iCloud",    cost: 75,   used: null, unit: "on",     perUse: null },
  { id: 4, name: "Cult.fit",  cost: 1499, used: 8,    unit: "visits", perUse: 187  },
  { id: 5, name: "The Ken",   cost: 499,  used: 3,    unit: "reads",  perUse: 166  },
  { id: 6, name: "NordVPN",   cost: 359,  used: null, unit: "on",     perUse: null },
  { id: 7, name: "Xbox Pass", cost: 449,  used: 0,    unit: "hrs",    perUse: null },
  { id: 8, name: "YouTube",   cost: 129,  used: 18,   unit: "hrs",    perUse: 7    },
];

export const subTotal  = SUBS.reduce((s, x) => s + x.cost, 0);
/** Barely used: opened three times or fewer, or under three hours, this month. */
export const wasteSubs = SUBS.filter(s => s.used !== null && s.used <= 3);
export const wasteCost = wasteSubs.reduce((s, x) => s + x.cost, 0);
