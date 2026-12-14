"use client";

import { Tooltip } from "@base-ui/react/tooltip";
import { MotionConfig } from "motion/react";
import { Toaster } from "sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <Tooltip.Provider delay={450} closeDelay={0} timeout={350}>
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#171717",
              color: "#f4f3f2",
              border: "1px solid rgba(244, 243, 242, 0.14)",
              fontFamily: "var(--font-sans)",
              fontSize: "0.85rem",
              borderRadius: "12px",
            },
          }}
        />
      </Tooltip.Provider>
    </MotionConfig>
  );
}
