"use client";

import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { track } from "@vercel/analytics";
import { Loader2, CheckCircle2, Send, Phone, Mail, User, MapPin, MessageSquare, Tag } from "lucide-react";
import { LEAD_EVENT, SERVICES, type LeadEventDetail, type ServiceValue } from "@/lib/leads";

interface IFormInput {
  name: string;
  phone: string;
  city: string;
  service: string;
  email: string;
  message: string;
  /** Champ piège invisible : rempli uniquement par les robots. */
  website: string;
}

type Props = {
  /** Prestation présélectionnée (pages prestations). */
  service?: ServiceValue;
  /** Emplacement du formulaire, transmis aux statistiques. */
  placement?: string;
};

const PHONE_DISPLAY = "07 57 51 64 14";
const PHONE_HREF = "tel:+33757516414";

const inputClass = (hasError: boolean) =>
  `w-full bg-slate-50/80 border ${hasError ? "border-red-400 bg-red-50/20" : "border-slate-200"} rounded-xl pl-10 pr-4 py-3 text-base sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all`;

const labelClass = "text-xs font-bold text-slate-700 uppercase tracking-wider ml-1";

export default function Form({ service, placement = "contact" }: Props) {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSended, setIsSended] = useState<boolean>(false);
  const [sendError, setSendError] = useState<string | null>(null);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<IFormInput>({
    defaultValues: { service: service ?? "" },
  });

  const onSubmit: SubmitHandler<IFormInput> = async (data) => {
    setIsLoading(true);
    setSendError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        const detail: LeadEventDetail = { service: data.service || "autre", placement };
        // Aucune donnée personnelle n'est transmise aux outils de mesure.
        window.dispatchEvent(new CustomEvent<LeadEventDetail>(LEAD_EVENT, { detail }));
        try {
          track("lead", { service: detail.service, placement });
        } catch {
          // La mesure ne doit jamais bloquer la confirmation.
        }
        reset({ service: service ?? "" });
        setIsSended(true);
      } else {
        setSendError("Votre demande n'a pas pu être envoyée.");
      }
    } catch {
      setSendError("Erreur réseau : votre demande n'a pas pu être envoyée.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="devis" className="w-full max-w-3xl mx-auto mt-6 scroll-mt-28 bg-white p-6 sm:p-10 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50">
      {isSended ? (
        <div role="status" className="bg-emerald-50/80 border border-emerald-200/80 rounded-2xl p-8 text-center space-y-3">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
          <h3 className="text-xl font-bold text-emerald-950">Demande envoyée !</h3>
          <p className="text-emerald-700 text-sm sm:text-base max-w-md mx-auto">
            Merci, nous vous rappelons rapidement pour établir votre devis gratuit. Pour une urgence, appelez directement le{" "}
            <a href={PHONE_HREF} className="font-bold underline">{PHONE_DISPLAY}</a>.
          </p>
          <button
            onClick={() => setIsSended(false)}
            className="mt-4 text-xs font-bold text-emerald-800 underline hover:text-emerald-950 transition-colors"
          >
            Envoyer une autre demande
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
          <p className="text-sm text-slate-600">
            Devis gratuit en moins d&apos;une minute. Préférez le téléphone ?{" "}
            <a href={PHONE_HREF} className="font-bold text-brand-blue underline">{PHONE_DISPLAY}</a>
          </p>

          {/* Champ piège anti-robots, invisible pour les visiteurs */}
          <div aria-hidden="true" className="absolute -left-[10000px] h-0 w-0 overflow-hidden">
            <label>
              Ne pas remplir
              <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
            </label>
          </div>

          {/* NOM & TÉLÉPHONE */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1">
              <label htmlFor="lead-name" className={labelClass}>Nom *</label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  id="lead-name"
                  autoComplete="name"
                  {...register("name", { required: "Indiquez votre nom" })}
                  className={inputClass(!!errors.name)}
                  placeholder="ex : Jean Dupont"
                />
              </div>
              {errors.name && <span className="text-xs text-brand-red font-medium ml-1">{errors.name.message}</span>}
            </div>

            <div className="space-y-1">
              <label htmlFor="lead-phone" className={labelClass}>Téléphone *</label>
              <div className="relative">
                <Phone className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  id="lead-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  {...register("phone", {
                    required: "Indiquez un numéro pour vous rappeler",
                    pattern: { value: /^[+\d][\d\s.\-()]{8,19}$/, message: "Numéro de téléphone invalide" },
                  })}
                  className={inputClass(!!errors.phone)}
                  placeholder="06 00 00 00 00"
                />
              </div>
              {errors.phone && <span className="text-xs text-brand-red font-medium ml-1">{errors.phone.message}</span>}
            </div>
          </div>

          {/* VILLE & NUISIBLE */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1">
              <label htmlFor="lead-city" className={labelClass}>Commune *</label>
              <div className="relative">
                <MapPin className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  id="lead-city"
                  autoComplete="address-level2"
                  {...register("city", { required: "Indiquez votre commune" })}
                  className={inputClass(!!errors.city)}
                  placeholder="ex : Perpignan"
                />
              </div>
              {errors.city && <span className="text-xs text-brand-red font-medium ml-1">{errors.city.message}</span>}
            </div>

            <div className="space-y-1">
              <label htmlFor="lead-service" className={labelClass}>Nuisible *</label>
              <div className="relative">
                <Tag className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400 pointer-events-none" />
                <select
                  id="lead-service"
                  {...register("service", { required: "Choisissez le type de nuisible" })}
                  className={inputClass(!!errors.service)}
                >
                  <option value="" disabled>Choisir…</option>
                  {SERVICES.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </div>
              {errors.service && <span className="text-xs text-brand-red font-medium ml-1">{errors.service.message}</span>}
            </div>
          </div>

          {/* CHAMPS FACULTATIFS */}
          <div className="space-y-1">
            <label htmlFor="lead-message" className={labelClass}>Précisions (facultatif)</label>
            <div className="relative">
              <MessageSquare className="w-4 h-4 absolute left-3.5 top-4 text-slate-400" />
              <textarea
                id="lead-message"
                {...register("message", { maxLength: { value: 3000, message: "Message trop long" } })}
                rows={3}
                className={inputClass(!!errors.message)}
                placeholder="Pièces concernées, depuis quand, urgence…"
              />
            </div>
            {errors.message && <span className="text-xs text-brand-red font-medium ml-1">{errors.message.message}</span>}
          </div>

          <div className="space-y-1">
            <label htmlFor="lead-email" className={labelClass}>E-mail (facultatif)</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
              <input
                id="lead-email"
                type="email"
                autoComplete="email"
                {...register("email", {
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Adresse e-mail invalide" },
                })}
                className={inputClass(!!errors.email)}
                placeholder="pour recevoir le devis par écrit"
              />
            </div>
            {errors.email && <span className="text-xs text-brand-red font-medium ml-1">{errors.email.message}</span>}
          </div>

          {sendError && (
            <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
              {sendError} Réessayez ou appelez-nous au{" "}
              <a href={PHONE_HREF} className="font-bold underline">{PHONE_DISPLAY}</a>.
            </p>
          )}

          {/* BOUTON D'ENVOI */}
          <button
            disabled={isLoading}
            type="submit"
            className="w-full bg-brand-red hover:bg-red-700 active:scale-[0.99] text-white font-black py-4 rounded-xl shadow-lg shadow-brand-red/25 hover:shadow-brand-red/40 transition-all uppercase tracking-wider text-sm flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed mt-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Envoi en cours...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Être rappelé pour un devis gratuit</span>
              </>
            )}
          </button>
          <p className="text-center text-xs text-slate-500">Vos coordonnées servent uniquement à traiter votre demande.</p>
        </form>
      )}
    </section>
  );
}
