"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { CategoriesTab } from "@/components/spend/categories-tab";
import { SubscriptionsTab } from "@/components/spend/subscriptions-tab";
import { TrendsTab } from "@/components/spend/trends-tab";

export default function SpendPage() {
  return (
    <Tabs defaultValue="cats">
      <TabsList>
        <TabsTrigger value="cats">Categories</TabsTrigger>
        <TabsTrigger value="subs">Subscriptions</TabsTrigger>
        <TabsTrigger value="trends">Trends</TabsTrigger>
      </TabsList>

      <TabsContent value="cats">
        <CategoriesTab />
      </TabsContent>
      <TabsContent value="subs">
        <SubscriptionsTab />
      </TabsContent>
      <TabsContent value="trends">
        <TrendsTab />
      </TabsContent>
    </Tabs>
  );
}
