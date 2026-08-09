import { InputHTMLAttributes, TextareaHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/cn";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function Input({ className, ...props }, ref) {
    return (
      <input
        ref={ref}
        className={cn(
          "h-13 w-full rounded-xl border border-border bg-surface px-4 text-sm text-foreground",
          "placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none",
          className
        )}
        {...props}
      />
    );
  }
);

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  function Textarea({ className, ...props }, ref) {
    return (
      <textarea
        ref={ref}
        className={cn(
          "w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground",
          "placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none",
          className
        )}
        {...props}
      />
    );
  }
);