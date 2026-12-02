import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Check, ChevronDown, Loader2, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";

import { trpc } from "@/lib/trpc";
import { AREAS_OF_INTEREST, inquirySchema, type AreaOfInterest, type InquiryInput } from "@shared/inquiry";

const FIELD_CLASS =
  "h-12 w-full rounded-xl border border-ink/10 bg-paper/70 px-4 text-base text-ink placeholder:text-slate-soft/70 transition focus:border-violet focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet/10 aria-[invalid=true]:border-destructive aria-[invalid=true]:ring-destructive/10 sm:text-sm";

type ContactFormProps = {
  defaultArea?: AreaOfInterest | null;
  selectionKey?: number;
};

function emptyValues(area?: AreaOfInterest | null): InquiryInput {
  return {
    name: "",
    company: "",
    email: "",
    areaOfInterest: area ?? "not-sure",
    message: "",
    website: "",
  };
}

export function ContactForm({ defaultArea, selectionKey }: ContactFormProps) {
  const [submitted, setSubmitted] = useState<{ name: string; reference?: string } | null>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  const form = useForm<InquiryInput>({
    resolver: zodResolver(inquirySchema),
    defaultValues: emptyValues(defaultArea),
  });

  const mutation = trpc.inquiry.submit.useMutation();
  const errors = form.formState.errors;

  useEffect(() => {
    if (defaultArea) {
      form.setValue("areaOfInterest", defaultArea, { shouldValidate: false });
    }
  }, [defaultArea, selectionKey, form]);

  useEffect(() => {
    if (submitted) {
      successHeadingRef.current?.focus();
    }
  }, [submitted]);

  const onSubmit = (values: InquiryInput) => {
    mutation.mutate(
      {
        ...values,
        name: values.name.trim(),
        company: values.company.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
      },
      {
        onSuccess: data => {
          setSubmitted({ name: values.name.trim().split(" ")[0] ?? values.name, reference: data.reference });
          form.reset(emptyValues(defaultArea));
        },
      }
    );
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl border border-ink/8 bg-white p-8 text-center shadow-[0_30px_80px_-40px_rgba(10,20,56,0.3)] sm:p-12"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-violet to-cyan text-white shadow-[0_16px_40px_-12px_rgba(91,27,255,0.7)]">
          <Check className="h-7 w-7" strokeWidth={2.5} />
        </span>
        <h3
          ref={successHeadingRef}
          tabIndex={-1}
          className="mt-6 font-display text-2xl font-semibold text-ink focus:outline-none"
        >
          Inquiry received, {submitted.name}.
        </h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-soft">
          Thank you — your message is with our team. We&apos;ll respond within one business day
          with a clear next step.
        </p>
        {submitted.reference && (
          <p className="mt-5 rounded-full bg-mist px-4 py-1.5 font-display text-xs text-slate-soft">
            Reference&nbsp;
            <span className="font-semibold text-ink">{submitted.reference}</span>
          </p>
        )}
        <button
          type="button"
          onClick={() => {
            setSubmitted(null);
            mutation.reset();
          }}
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-violet transition hover:text-violet-bright"
        >
          <RotateCcw className="h-4 w-4" />
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-ink/8 bg-white p-6 shadow-[0_30px_80px_-40px_rgba(10,20,56,0.3)] sm:p-9">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-display text-xl font-semibold text-ink">Tell us what you&apos;re working on</h3>
        <span className="hidden text-[0.65rem] uppercase tracking-[0.14em] text-slate-soft sm:block">
          * Required
        </span>
      </div>

      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="mt-6 space-y-5"
        noValidate
        aria-busy={mutation.isPending}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-slate-soft">
              Name *
            </label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              placeholder="Thandi Mokoena"
              required
              aria-required="true"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              className={FIELD_CLASS}
              {...form.register("name")}
            />
            {errors.name && (
              <p id="name-error" className="mt-1.5 text-xs text-destructive">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="company" className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-slate-soft">
              Company *
            </label>
            <input
              id="company"
              type="text"
              autoComplete="organization"
              placeholder="Your organisation"
              required
              aria-required="true"
              aria-invalid={Boolean(errors.company)}
              aria-describedby={errors.company ? "company-error" : undefined}
              className={FIELD_CLASS}
              {...form.register("company")}
            />
            {errors.company && (
              <p id="company-error" className="mt-1.5 text-xs text-destructive">
                {errors.company.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-slate-soft">
            Work email *
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.co.za"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={FIELD_CLASS}
            {...form.register("email")}
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs text-destructive">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="areaOfInterest" className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-slate-soft">
            Area of interest *
          </label>
          <div className="relative">
            <select
              id="areaOfInterest"
              required
              aria-required="true"
              aria-invalid={Boolean(errors.areaOfInterest)}
              aria-describedby={errors.areaOfInterest ? "area-error" : undefined}
              className={`${FIELD_CLASS} appearance-none pr-10`}
              {...form.register("areaOfInterest")}
            >
              {AREAS_OF_INTEREST.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-soft" />
          </div>
          {errors.areaOfInterest && (
            <p id="area-error" className="mt-1.5 text-xs text-destructive">
              {errors.areaOfInterest.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="message" className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-slate-soft">
            Message *
          </label>
          <textarea
            id="message"
            rows={5}
            placeholder="A little context: your environment, the problem you're solving, and the outcome you're after."
            required
            aria-required="true"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={`${FIELD_CLASS} h-auto resize-y py-3.5 leading-relaxed`}
            {...form.register("message")}
          />
          {errors.message && (
            <p id="message-error" className="mt-1.5 text-xs text-destructive">
              {errors.message.message}
            </p>
          )}
        </div>

        {/* Honeypot: hidden from people, tempting to bots. */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" type="text" tabIndex={-1} autoComplete="off" {...form.register("website")} />
        </div>

        {mutation.error && (
          <div
            role="alert"
            className="rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive"
          >
            {mutation.error.message}
          </div>
        )}

        <button
          type="submit"
          disabled={mutation.isPending}
          className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-violet px-6 text-sm font-medium text-white shadow-[0_16px_40px_-12px_rgba(91,27,255,0.8)] transition-all duration-300 hover:bg-violet-bright disabled:cursor-not-allowed disabled:opacity-70"
        >
          {mutation.isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending inquiry…
            </>
          ) : (
            <>
              Send inquiry
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </>
          )}
        </button>

        <p className="text-center text-[0.7rem] leading-relaxed text-slate-soft">
          Your details are used only to respond to this inquiry. We never share them.
        </p>
      </form>
    </div>
  );
}
