import { Jacket } from "@/components/passbook/jacket";
import { SUBS, subTotal, wasteCost, wasteSubs } from "@/lib/data/subscriptions";
import { formatINR, formatPlain } from "@/lib/utils/format";
import type { Subscription } from "@/types";

const PER_USE: Record<string, string> = { hrs: "an hour", visits: "a visit", reads: "a read" };

function usage(sub: Subscription): string {
  if (sub.unit === "on") return "Always on";
  if (sub.used === 0) return "Not used this month";
  return `${sub.used} ${sub.unit} this month, ₹${sub.perUse} ${PER_USE[sub.unit]}`;
}

const byCost = (list: Subscription[]) => [...list].sort((a, b) => b.cost - a.cost);

const groups = [
  { title: "Barely used", items: byCost(wasteSubs) },
  { title: "The rest", items: byCost(SUBS.filter((s) => !wasteSubs.includes(s))) },
].filter((group) => group.items.length > 0);

export function SubscriptionsTab() {
  return (
    <>
      <Jacket title={wasteCost > 0 ? `Save ${formatINR(wasteCost)} a month` : `${formatINR(subTotal)} a month`}>
        <p>
          You pay {formatINR(subTotal)} for {SUBS.length} subscriptions.
          {wasteSubs.length > 0 && ` You barely use ${wasteSubs.length} of them.`}
        </p>
      </Jacket>
      {groups.map((group) => (
        <table key={group.title} className="ledger mb-6">
          <thead>
            <tr>
              <th scope="col">{group.title}</th>
              <th scope="col">₹ a month</th>
            </tr>
          </thead>
          <tbody>
            {group.items.map((sub) => (
              <tr key={sub.id}>
                <th scope="row">
                  <span className="block !font-semibold">{sub.name}</span>
                  <span className="block text-note font-normal text-mut">{usage(sub)}</span>
                </th>
                <td className="!font-bold">{formatPlain(sub.cost)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </>
  );
}
