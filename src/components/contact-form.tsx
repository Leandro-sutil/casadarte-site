"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Dict } from "@/lib/dictionaries";
import { legalHref, type Locale } from "@/lib/i18n";
import { IconArrowRight, IconCheck } from "./icons";

type SubjectKey = "orcamento" | "amostra" | "encomenda" | "apoio" | "outro";
const subjectKeys: SubjectKey[] = ["orcamento", "amostra", "encomenda", "apoio", "outro"];

export function ContactForm({
  locale,
  dict,
  defaultSubject = "orcamento",
  defaultMessage = "",
}: {
  locale: Locale;
  dict: Dict;
  defaultSubject?: SubjectKey;
  defaultMessage?: string;
}) {
  const f = dict.contact.form;
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: defaultSubject as SubjectKey,
    message: defaultMessage,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: "" }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = dict.common.required;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = dict.checkout.errors.email;
    if (form.phone.trim().length < 6) next.phone = dict.checkout.errors.phone;
    if (form.message.trim().length < 5) next.message = dict.common.required;
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, locale }),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-start gap-4 rounded-2xl border border-success/30 bg-success/[0.07] p-7"
      >
        <span className="grid h-14 w-14 place-items-center rounded-full bg-success/15 text-success">
          <IconCheck className="h-7 w-7" strokeWidth={2.2} />
        </span>
        <div>
          <h3 className="font-display text-3xl">{f.success}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{f.successText}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setForm({ name: "", email: "", phone: "", subject: "orcamento", message: "" });
            setStatus("idle");
          }}
          className="btn btn-outline btn-sm"
        >
          {locale === "pt" ? "Enviar outra mensagem" : "Send another message"}
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="label">
            {f.name} *
          </label>
          <input
            id="c-name"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className="field"
            placeholder={locale === "pt" ? "O seu nome" : "Your name"}
            aria-invalid={Boolean(errors.name)}
            autoComplete="name"
          />
          {errors.name && <p className="mt-1.5 text-xs text-danger">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="c-email" className="label">
            {f.email} *
          </label>
          <input
            id="c-email"
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className="field"
            placeholder="nome@email.com"
            aria-invalid={Boolean(errors.email)}
            autoComplete="email"
          />
          {errors.email && <p className="mt-1.5 text-xs text-danger">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="c-phone" className="label">
            {f.phone} *
          </label>
          <input
            id="c-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            className="field"
            placeholder="+351 9XX XXX XXX"
            aria-invalid={Boolean(errors.phone)}
            autoComplete="tel"
          />
          {errors.phone && <p className="mt-1.5 text-xs text-danger">{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="c-subject" className="label">
            {f.subject}
          </label>
          <select
            id="c-subject"
            value={form.subject}
            onChange={(e) => update("subject", e.target.value as SubjectKey)}
            className="field"
          >
            {subjectKeys.map((key) => (
              <option key={key} value={key} className="bg-ink text-cream">
                {f.subjectOptions[key]}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="c-message" className="label">
          {f.message} *
        </label>
        <textarea
          id="c-message"
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          rows={6}
          className="field resize-y"
          placeholder={f.messagePlaceholder}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && <p className="mt-1.5 text-xs text-danger">{errors.message}</p>}
      </div>
      {status === "error" && <p className="rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">{f.error}</p>}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs leading-relaxed text-muted">
          {f.privacy}{" "}
          <Link href={legalHref(locale, "privacy")} className="text-gold underline underline-offset-2">
            {dict.legal.privacy.title}
          </Link>
        </p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.button
            key={status}
            type="submit"
            disabled={status === "sending"}
            whileTap={{ scale: 0.98 }}
            className="btn btn-gold shrink-0 px-7 py-4"
          >
            {status === "sending" ? f.sending : f.submit}
            {status !== "sending" && <IconArrowRight className="h-4 w-4" />}
          </motion.button>
        </AnimatePresence>
      </div>
    </form>
  );
}
