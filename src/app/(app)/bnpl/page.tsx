"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { PlansTab } from "@/components/bnpl/plans-tab";
import { PayoffTab } from "@/components/bnpl/payoff-tab";
import { AffordTab } from "@/components/bnpl/afford-tab";

function BNPLContent() {
  const params = useSearchParams();
  const defaultTab = params.get("tab") === "simulator" ? "simulator" : "plans";

  return (
    <div className="px-4 py-4 pb-6">
      <Tabs defaultValue={defaultTab}>
        <TabsList className="w-full bg-white/[0.06] rounded-lg p-1 mb-3.5">
          <TabsTrigger
            value="plans"
            className="flex-1 py-1.5 text-[12px] font-body text-white/35 rounded-md data-[active]:bg-white/[0.10] data-[active]:text-white data-[active]:font-semibold"
          >
            My Plans
          </TabsTrigger>
          <TabsTrigger
            value="payoff"
            className="flex-1 py-1.5 text-[12px] font-body text-white/35 rounded-md data-[active]:bg-white/[0.10] data-[active]:text-white data-[active]:font-semibold"
          >
            Payoff
          </TabsTrigger>
          <TabsTrigger
            value="simulator"
            className="flex-1 py-1.5 text-[12px] font-body text-white/35 rounded-md data-[active]:bg-white/[0.10] data-[active]:text-white data-[active]:font-semibold"
          >
            Simulator
          </TabsTrigger>
        </TabsList>

        <TabsContent value="plans">
          <PlansTab />
        </TabsContent>
        <TabsContent value="payoff">
          <PayoffTab />
        </TabsContent>
        <TabsContent value="simulator">
          <AffordTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default function BNPLPage() {
  return (
    <Suspense fallback={null}>
      <BNPLContent />
    </Suspense>
  );
}
