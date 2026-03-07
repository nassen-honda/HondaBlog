"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type MessageBoxOptions = {
  title?: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Use danger style for confirm button (e.g. delete actions) */
  danger?: boolean;
};

type MessageBoxContextValue = {
  confirm: (options: MessageBoxOptions) => Promise<boolean>;
};

const MessageBoxContext = createContext<MessageBoxContextValue | null>(null);

function MessageBoxPortal({
  open,
  title,
  message,
  confirmLabel,
  cancelLabel,
  danger,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title?: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [open, onCancel]);

  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="messagebox-title"
      aria-describedby="messagebox-desc"
    >
      <div
        className="absolute inset-0 bg-black/50 dark:bg-black/60"
        aria-hidden
        onClick={onCancel}
      />
      <div className="relative z-10 w-full max-w-sm rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-white/5 shadow-xl p-5">
        {title && (
          <h2
            id="messagebox-title"
            className="font-heading text-lg font-semibold text-text-primary-light dark:text-text-primary-dark mb-2"
          >
            {title}
          </h2>
        )}
        <p
          id="messagebox-desc"
          className="text-sm text-text-muted-light dark:text-text-muted-dark mb-5"
        >
          {message}
        </p>
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-black/10 dark:border-white/20 px-4 py-2 text-sm font-medium text-text-primary-light dark:text-text-primary-dark hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-system-blue"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={
              danger
                ? "rounded-lg px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-surface"
                : "rounded-lg px-4 py-2 text-sm font-medium text-white bg-system-blue hover:opacity-90 transition-opacity cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-system-blue focus-visible:ring-offset-2 dark:focus-visible:ring-offset-surface"
            }
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export function MessageBoxProvider({
  children,
  defaultConfirmLabel = "Confirm",
  defaultCancelLabel = "Cancel",
}: {
  children: ReactNode;
  defaultConfirmLabel?: string;
  defaultCancelLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<MessageBoxOptions>({ message: "" });
  const resolveRef = useRef<(value: boolean) => void>(() => {});

  const confirm = useCallback(
    (opts: MessageBoxOptions) => {
      setOptions(opts);
      setOpen(true);
      return new Promise<boolean>((resolve) => {
        resolveRef.current = resolve;
      });
    },
    []
  );

  const handleConfirm = useCallback(() => {
    setOpen(false);
    resolveRef.current(true);
  }, []);

  const handleCancel = useCallback(() => {
    setOpen(false);
    resolveRef.current(false);
  }, []);

  return (
    <MessageBoxContext.Provider value={{ confirm }}>
      {children}
      <MessageBoxPortal
        open={open}
        title={options.title}
        message={options.message}
        confirmLabel={options.confirmLabel ?? defaultConfirmLabel}
        cancelLabel={options.cancelLabel ?? defaultCancelLabel}
        danger={options.danger}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    </MessageBoxContext.Provider>
  );
}

export function useMessageBox(): MessageBoxContextValue {
  const ctx = useContext(MessageBoxContext);
  if (!ctx) {
    return {
      confirm: () => Promise.resolve(false),
    };
  }
  return ctx;
}
