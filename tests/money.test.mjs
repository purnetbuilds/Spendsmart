import test from "node:test";
import assert from "node:assert/strict";
import { calcEMI, emiSchedule, monthName, daysLeftInMonth, planNow, daysUntil, purchaseVerdict } from "../src/lib/utils/money.ts";
import { advisorReply, greeting, parsePrice, Q, OPEN_CHECKER } from "../src/lib/advisor-replies.ts";

const plans = [
  { monthlyEMI: 8100, tenure: 12, paid: 5, dueDay: 28 },
  { monthlyEMI: 23800, tenure: 6, paid: 3, dueDay: 15 },
  { monthlyEMI: 9750, tenure: 3, paid: 2, dueDay: 20 },
];
const schedule = emiSchedule(plans);
const today = new Date(2026, 11, 23);
const base = { income: 85000, spending: 75200, schedule, maxTrim: 21650 };
const ctx = { today, ...base, budget: 70500, shopping: 12400, eatingOut: 18500, eatingOutPrev: 16000, subsTotal: 3778, subsCount: 8, lowUseTotal: 1597 };

test("EMI path falls as plans finish", () => {
  assert.deepEqual(schedule, [41650, 31900, 31900, 8100, 8100, 8100, 8100]);
  assert.deepEqual(emiSchedule([]), []);
});
test("verdict: wait until March for ₹50,000 over 6 months", () => {
  const emi = calcEMI(50000, 6);
  assert.equal(emi, 8677);
  const v = purchaseVerdict({ ...base, emi });
  assert.equal(v.answer, "wait");
  assert.equal(v.month, 3);
  assert.equal(v.trim, 6977);
  assert.deepEqual([v.shareNow, v.shareIfNow, v.shareLater].map((s) => Math.round(s * 100)), [49, 59, 20]);
});
test("verdict: no when it never fits, yes when there is room", () => {
  assert.equal(purchaseVerdict({ ...base, emi: calcEMI(200000, 3) }).answer, "no");
  assert.equal(purchaseVerdict({ income: 85000, spending: 40000, schedule: [], emi: 8677, maxTrim: 0 }).answer, "yes");
});
test("verdict: exactly 40% of income is not a yes", () => {
  assert.notEqual(purchaseVerdict({ income: 10000, spending: 1000, schedule: [], emi: 4000, maxTrim: 0 }).answer, "yes");
});
test("dates survive month ends and year ends", () => {
  assert.equal(monthName(new Date(2027, 0, 31), 1), "February");
  assert.equal(monthName(today, 3), "March");
  assert.equal(daysLeftInMonth(today), 8);
  assert.equal(daysLeftInMonth(new Date(2027, 1, 28)), 0);
});
test("next due date rolls on after the due day and stops when paid off", () => {
  const phone = planNow(plans[1], today);
  assert.equal(phone.remaining, 2);
  assert.equal(phone.nextDue.toDateString(), new Date(2027, 0, 15).toDateString());
  assert.equal(planNow(plans[0], today).nextDue.getDate(), 28);
  assert.equal(daysUntil(planNow(plans[0], today).nextDue, today), 5);
  assert.equal(planNow(plans[2], today).nextDue, null);
  assert.equal(planNow(plans[1], new Date(2026, 11, 15)).remaining, 3);
});
test("prices are read from everyday wording", () => {
  assert.equal(parsePrice("a ₹40,000 phone"), 40000);
  assert.equal(parsePrice("a 40k phone"), 40000);
  assert.equal(parsePrice("1.5 lakh bike"), 150000);
  assert.equal(parsePrice("iPhone 16"), null);
});
test("advisor admits what it can't answer", () => {
  for (const q of ["What is the weather in Paris?", "Write me a poem", "hello", "Who is the PM?"]) {
    assert.match(advisorReply(q, ctx).text, /can't answer that in this demo/, q);
  }
});
test("advisor routes typed questions sensibly", () => {
  assert.match(advisorReply("Can I afford a ₹40,000 phone?", ctx).text, /₹40,000 over 6 months.*March|March[\s\S]*₹40,000 over 6 months/);
  assert.match(advisorReply("should i buy a 5 lakh car", ctx).text, /No, not on EMI/);
  assert.match(advisorReply("I might miss my EMI", ctx).text, /before the due date/);
  assert.match(advisorReply("when do my EMIs end", ctx).text, /After June/);
  assert.match(advisorReply("how do I save money", ctx).text, /₹10,200/);
});
test("every suggested question has a real answer", () => {
  const seen = new Set();
  const queue = [...greeting(ctx).actions, ...Object.values(Q)];
  while (queue.length) {
    const a = queue.pop();
    if (seen.has(a) || a === OPEN_CHECKER) continue;
    seen.add(a);
    const r = advisorReply(a, ctx);
    assert.doesNotMatch(r.text, /can't answer/, a);
    assert.doesNotMatch(r.text, /NaN|undefined|₹-/, a);
    queue.push(...r.actions);
  }
});
