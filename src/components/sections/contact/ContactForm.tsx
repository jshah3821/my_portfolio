"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { submitContactMessage } from "@/lib/contact";
import type { ContactForm as ContactFormContent } from "@/types/portfolio";
import { FormField } from "./FormField";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm({
  fields,
  submitLabel,
  submittingLabel,
  success,
  errorMessage,
}: ContactFormContent) {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const message = Object.fromEntries(
      Array.from(formData.entries(), ([key, value]) => [key, String(value)]),
    );

    setStatus("submitting");
    try {
      await submitContactMessage(message);
      setStatus("success");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="py-12 text-center" role="status">
        <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
          <Icon name="circle-check" className="h-8 w-8 text-primary" />
        </div>
        <h3 className="mb-2 font-display text-2xl text-foreground">{success.title}</h3>
        <p className="text-foreground/60">{success.message}</p>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2">
      {fields.map((field) => (
        <FormField key={field.name} {...field} />
      ))}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-medium whitespace-nowrap text-primary-foreground transition-all duration-300 outline-none hover:scale-[1.02] hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/20 focus-visible:ring-[3px] focus-visible:ring-primary/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 sm:col-span-2"
      >
        {submitting ? (
          <>
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
            {submittingLabel}
          </>
        ) : (
          <>
            {submitLabel}
            <Icon name="send" className="h-4 w-4" />
          </>
        )}
      </button>

      {status === "error" && (
        <p className="text-center text-sm text-red-400 sm:col-span-2" role="alert">
          {errorMessage}
        </p>
      )}
    </form>
  );
}
