"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { PlansTab } from "@/components/bnpl/plans-tab";
import { CalculatorTab } from "@/components/bnpl/calculator-tab";
import { ScoreSimulatorTab } from "@/components/bnpl/score-simulator-tab";

function BNPLTabs() {
  const start = useSearchParams().get("tab") === "check" ? "calc" : "plans";

  return (
    <div className="px-4 py-4 pb-6">
      <Tabs defaultValue={start}>
        <TabsList className="w-full bg-white/[0.06] rounded-lg p-1 mb-3.5">
          <TabsTrigger
            value="plans"
            className="flex-1 py-1.5 text-[12px] font-body text-white/60 rounded-md data-[active]:bg-white/[0.10] data-[active]:text-white data-[active]:font-semibold"
          >
            My Plans
          </TabsTrigger>
          <TabsTrigger
            value="calc"
            className="flex-1 py-1.5 text-[12px] font-body text-white/60 rounded-md data-[active]:bg-white/[0.10] data-[active]:text-white data-[active]:font-semibold"
          >
            Should I buy?
          </TabsTrigger>
          <TabsTrigger
            value="sim"
            className="flex-1 py-1.5 text-[12px] font-body text-white/60 rounded-md data-[active]:bg-white/[0.10] data-[active]:text-white data-[active]:font-semibold"
          >
            Score Sim
          </TabsTrigger>
        </TabsList>

        <TabsContent value="plans">
          <PlansTab />
        </TabsContent>
        <TabsContent value="calc">
          <CalculatorTab />
        </TabsContent>
        <TabsContent value="sim">
          <ScoreSimulatorTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default function BNPLPage() {
  return (
    <Suspense>
      <BNPLTabs />
    </Suspense>
  );
}
