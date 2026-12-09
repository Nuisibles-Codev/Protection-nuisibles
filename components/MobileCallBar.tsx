import Link from 'next/link'
import { Phone, FileText } from 'lucide-react'

/** Barre d'action fixe en bas d'écran, uniquement sur mobile et tablette. */
export default function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(15,23,42,0.08)] backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2">
        <a
          href="tel:+33757516414"
          className="flex items-center justify-center gap-2 rounded-xl bg-brand-red py-3 text-sm font-black uppercase tracking-wide text-white"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Appeler
        </a>
        <Link
          href="/contact#devis"
          className="flex items-center justify-center gap-2 rounded-xl bg-brand-blue py-3 text-sm font-black uppercase tracking-wide text-white"
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
          Devis gratuit
        </Link>
      </div>
    </div>
  )
}
