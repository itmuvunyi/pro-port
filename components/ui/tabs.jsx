"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

/* ROOT */
function Tabs({ className, ...props }) {
  return (
    <TabsPrimitive.Root
      className={cn("flex flex-col xl:flex-row gap-[60px]", className)}
      {...props}
    />
  );
}

/* LIST */
function TabsList({ className, ...props }) {
  return (
    <TabsPrimitive.List
      className={cn(
        "flex flex-col w-full max-w-[380px] gap-6",
        className
      )}
      {...props}
    />
  );
}

TabsList.displayName = TabsPrimitive.List.displayName;

function TabsTrigger({ className, ...props }) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        "w-full rounded-lg p-3 text-center font-medium",
        "bg-[#27272c] text-white transition-colors",
        "hover:bg-[#2f2f36]",
        "data-[state=active]:bg-accent-custom data-[state=active]:text-black",
        className
      )}
      {...props}
    />
  );
}

TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

function TabsContent({ className, ...props }) {
  return (
    <TabsPrimitive.Content
      className={cn(
        "min-h-[480px] w-full ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 dark:ring-offset-slate-950 dark:focus-visible:ring-slate-300",
        className
      )}
      {...props}
    />
  );
}
TabsContent.displayName = TabsPrimitive.Content.displayName;
export { Tabs, TabsList, TabsTrigger, TabsContent };
