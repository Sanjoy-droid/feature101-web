import { Info, AlertTriangle, Lightbulb, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const variants = {
  info: {
    icon: Info,
    containerClass: "border-brand/20 bg-brand/5",
    iconClass: "text-brand",
  },
  warning: {
    icon: AlertTriangle,
    containerClass: "border-amber-500/20 bg-amber-500/5",
    iconClass: "text-amber-500",
  },
  tip: {
    icon: Lightbulb,
    containerClass: "border-emerald-500/20 bg-emerald-500/5",
    iconClass: "text-emerald-500",
  },
  danger: {
    icon: AlertCircle,
    containerClass: "border-red-500/20 bg-red-500/5",
    iconClass: "text-red-500",
  },
};

interface CalloutProps {
  variant?: keyof typeof variants;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export function Callout({
  variant = "info",
  title,
  children,
  className,
}: CalloutProps) {
  const { icon: Icon, containerClass, iconClass } = variants[variant];

  return (
    <div
      className={cn(
        "rounded-xl border p-4",
        containerClass,
        className
      )}
    >
      <div className="flex gap-3">
        <Icon className={cn("mt-0.5 h-4 w-4 shrink-0", iconClass)} />
        <div className="min-w-0">
          {title && (
            <p className="mb-1 text-sm font-semibold tracking-tight">
              {title}
            </p>
          )}
          <div className="text-sm leading-relaxed text-muted-foreground [&_a]:font-medium [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-4 [&_code]:rounded-md [&_code]:bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
