"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

/** On a computer the app sits inside a Pixel. On a phone these wrappers have no styles, so nothing changes. See globals.css. */
export function DeviceFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const scroller = useRef<HTMLDivElement>(null);

  // In the frame the page scrolls here, not in the window, so each new page has to start at the top itself.
  useLayoutEffect(() => {
    scroller.current?.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="device">
      <div className="device-screen">
        <div ref={scroller} className="device-scroll">
          {children}
        </div>
      </div>
    </div>
  );
}
