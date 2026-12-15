import { ReactNode } from "react";

export function Highlighted({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={`bg-secondary text-background font-bold ${className}`}>
      {children}
    </span>
  );
}
