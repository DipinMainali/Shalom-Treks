"use client";

import { useState, useTransition, type FormEvent } from "react";
import { ArrowRight, Mail } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { subscribeNewsletterAction } from "@/features/home/actions";

interface NewsletterFormProps {
  locale: Locale;
  label: string;
  placeholder: string;
  button: string;
  subscribed: string;
  invalid: string;
}

export function NewsletterForm({
  locale,
  label,
  placeholder,
  button,
  subscribed,
  invalid,
}: NewsletterFormProps) {
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<{
    tone: "info" | "error";
    text: string;
  } | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = String(new FormData(form).get("email") ?? "").trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!valid) {
      setMessage({ tone: "error", text: invalid });
      return;
    }

    startTransition(async () => {
      const res = await subscribeNewsletterAction(email, locale);
      if (res.success) {
        form.reset();
        setMessage({ tone: "info", text: subscribed });
      } else {
        setMessage({ tone: "error", text: res.error || invalid });
      }
    });
  }

  return (
    <form className="nl-form" onSubmit={onSubmit} noValidate>
      <label className="nl-form__field">
        <Mail className="size-5" aria-hidden="true" />
        <span className="sr-only">{label}</span>
        <input
          type="email"
          name="email"
          autoComplete="email"
          placeholder={placeholder}
          aria-label={label}
          dir="ltr"
          disabled={isPending}
        />
      </label>
      <button
        type="submit"
        disabled={isPending}
        className="button-glacier nl-form__button"
      >
        <span>{button}</span>
        <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
      </button>
      {message && (
        <p className="nl-form__message" data-tone={message.tone} role="status">
          {message.text}
        </p>
      )}
    </form>
  );
}
