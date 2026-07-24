"use client";

import * as React from "react";
import * as ToastPrimitives from "@radix-ui/react-toast";
import { CheckCircle2, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ToastMessage {
  id: number;
  title: string;
  description?: string;
}

interface ToastContextValue {
  toast: (title: string, description?: string) => void;
}

const ToastContext = React.createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = React.useState<ToastMessage[]>([]);

  const toast = React.useCallback((title: string, description?: string) => {
    const id = Date.now() + Math.random();
    setMessages((prev) => [...prev, { id, title, description }]);
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      <ToastPrimitives.Provider swipeDirection="right">
        {children}
        {messages.map((m) => (
          <ToastPrimitives.Root
            key={m.id}
            duration={3200}
            onOpenChange={(open) => {
              if (!open) setMessages((prev) => prev.filter((msg) => msg.id !== m.id));
            }}
            className={cn(
              "fixed bottom-4 right-4 z-[100] flex w-[340px] items-start gap-3 rounded-2xl border border-navy-100 bg-white p-4 shadow-lift data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom-4 data-[state=closed]:animate-out data-[state=closed]:fade-out-0"
            )}
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
            <div className="flex-1">
              <ToastPrimitives.Title className="text-sm font-semibold text-navy-900">
                {m.title}
              </ToastPrimitives.Title>
              {m.description && (
                <ToastPrimitives.Description className="mt-0.5 text-xs text-muted-foreground">
                  {m.description}
                </ToastPrimitives.Description>
              )}
            </div>
            <ToastPrimitives.Close className="text-navy-400 hover:text-navy-700">
              <X className="h-4 w-4" />
            </ToastPrimitives.Close>
          </ToastPrimitives.Root>
        ))}
        <ToastPrimitives.Viewport />
      </ToastPrimitives.Provider>
    </ToastContext.Provider>
  );
}
