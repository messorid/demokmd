"use client";

import { useState } from "react";
import { ShareIcon, CheckIcon } from "./icons";
import { track } from "@/lib/analytics";

/**
 * Compartir la ficha. En móvil abre el diálogo nativo; en escritorio copia
 * el enlace. El estado se comunica con texto, no solo con el icono.
 */
export function ShareButton({ title, url }: { title: string; url: string }) {
  const [copiado, setCopiado] = useState(false);

  async function compartir() {
    track("share_click", { url });
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2200);
    } catch {
      // El usuario canceló el diálogo o el portapapeles está bloqueado.
      // No hay nada que reportar: no se rompió nada.
    }
  }

  return (
    <button
      type="button"
      onClick={compartir}
      className="relative inline-flex min-h-11 items-center gap-2 rounded-base border border-line-strong px-4 text-sm font-medium text-body transition-colors duration-200 hover:border-ink hover:text-ink cursor-pointer"
    >
      {copiado ? <CheckIcon className="size-4 text-accent-strong" /> : <ShareIcon className="size-4" />}
      <span aria-live="polite">{copiado ? "Enlace copiado" : "Compartir ficha"}</span>
    </button>
  );
}
