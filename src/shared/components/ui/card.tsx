import { ReactNode } from "react";

export function Card({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`bg-surface p-4 rounded-md ${className}`}>{children}</div>
  );
}
