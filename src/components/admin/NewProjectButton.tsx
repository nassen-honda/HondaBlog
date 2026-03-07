"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { Dictionary } from "@/i18n/get-dictionary";
import { CreateProjectModal } from "@/components/admin/CreateProjectModal";

export function NewProjectButton({
  locale,
  dict,
}: {
  locale: string;
  dict: Dictionary;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-lg bg-system-blue px-3 py-2 text-sm font-medium text-white transition-opacity duration-200 hover:opacity-90 cursor-pointer"
      >
        <Plus className="h-4 w-4 shrink-0" aria-hidden />
        {dict.admin.newProject}
      </button>
      {open && (
        <CreateProjectModal
          locale={locale}
          dict={dict}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
