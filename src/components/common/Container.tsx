import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export function Container({ children, className, id }: ContainerProps) {
  return (
    <section id={id} className={cn("py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto w-full", className)}>
      {children}
    </section>
  );
}
