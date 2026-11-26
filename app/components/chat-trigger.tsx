"use client";

import type { ReactNode } from "react";

export const OPEN_CHAT_EVENT = "portfolio-chat:open";

/** Opens the portfolio chat dialog from anywhere on the page. */
export default function ChatTrigger({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_CHAT_EVENT))}
    >
      {children}
    </button>
  );
}
