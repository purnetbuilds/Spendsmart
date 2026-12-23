"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { PlansTab } from "@/components/bnpl/plans-tab";
import { CalculatorTab } from "@/components/bnpl/calculator-tab";
import { ScoreSimulatorTab } from "@/components/bnpl/score-simulator-tab";

const TABS = ["plans", "check", "score"];

function EMITabs() {
  const asked = useSearchParams().get("tab") ?? "";
  const [tab, setTab] = useState(TABS.includes(asked) ? asked : "plans");

  return (
    <Tabs value={tab} onValueChange={setTab}>
      <TabsList>
        <TabsTrigger value="plans">Plans</TabsTrigger>
        <TabsTrigger value="check">Should I buy it?</TabsTrigger>
        <TabsTrigger value="score">Credit score</TabsTrigger>
      </TabsList>

      <TabsContent value="plans">
        <PlansTab onOpenScore={() => setTab("score")} />
      </TabsContent>
      <TabsContent value="check">
        <CalculatorTab />
      </TabsContent>
      <TabsContent value="score">
        <ScoreSimulatorTab />
      </TabsContent>
    </Tabs>
  );
}

export default function EMIsPage() {
  return (
    <Suspense>
      <EMITabs />
    </Suspense>
  );
}
