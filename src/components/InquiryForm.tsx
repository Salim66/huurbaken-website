"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import { Link } from "@/i18n/navigation";
import { easeOutSoft } from "@/lib/motion";

type InquiryFormProps = {
  initialCity?: string;
};

type FormState = {
  name: string;
  email: string;
  phone: string;
  address: string;
  propertyType: string;
  units: string;
  occupancy: string;
  city: string;
  notes: string;
  consent: boolean;
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function InquiryForm({ initialCity = "" }: InquiryFormProps) {
  const t = useTranslations("form");
  const propertyTypes = t.raw("propertyTypes") as string[];
  const occupancyOptions = t.raw("occupancyOptions") as string[];
  const reduce = useReducedMotion();

  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const submittingRef = useRef(false);
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    address: "",
    propertyType: "",
    units: "",
    occupancy: "",
    city: initialCity,
    notes: "",
    consent: false,
  });

  // Region chips on the homepage pre-fill city without remounting the form.
  useEffect(() => {
    if (!initialCity) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync controlled prefill from parent region picker
    setForm((prev) =>
      prev.city === initialCity ? prev : { ...prev, city: initialCity },
    );
  }, [initialCity]);

  const steps = useMemo(
    () => [
      { id: 1, label: t("step1") },
      { id: 2, label: t("step2") },
      { id: 3, label: t("step3") },
    ],
    [t],
  );

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function validateStep(current: number): boolean {
    const nextErrors: FieldErrors = {};

    if (current === 1) {
      if (!form.name.trim()) nextErrors.name = t("nameError");
      if (!emailPattern.test(form.email.trim())) nextErrors.email = t("emailError");
      if (!form.phone.trim()) nextErrors.phone = t("phoneError");
    }

    if (current === 2) {
      if (!form.address.trim()) nextErrors.address = t("addressError");
      if (!form.propertyType) nextErrors.propertyType = t("propertyTypeError");
      if (!form.units.trim()) nextErrors.units = t("unitsError");
      if (!form.occupancy) nextErrors.occupancy = t("occupancyError");
      if (!form.city.trim()) nextErrors.city = t("cityError");
    }

    if (current === 3) {
      if (!form.consent) nextErrors.consent = t("consentError");
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function submit() {
    if (submittingRef.current || status === "loading") return;
    if (!validateStep(3)) return;

    submittingRef.current = true;
    setStatus("loading");

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      submittingRef.current = false;
    }
  }

  const stepMotion = reduce
    ? { initial: false, animate: { opacity: 1, x: 0 }, exit: undefined }
    : {
        initial: { opacity: 0, x: 12 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -10 },
      };

  if (status === "success") {
    return (
      <motion.div
        className="rounded-xl border border-line bg-white p-6 md:p-8"
        initial={reduce ? false : { opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={reduce ? { duration: 0 } : { duration: 0.35, ease: easeOutSoft }}
      >
        <div className="flex items-start gap-3">
          <motion.div
            initial={reduce ? false : { scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={
              reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 18 }
            }
          >
            <CheckCircle2 className="mt-0.5 text-forest" size={24} />
          </motion.div>
          <div>
            <h3 className="font-display text-xl font-semibold text-forest">
              {t("successTitle")}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-body">
              {t("successBody")}
            </p>
            <button
              type="button"
              className="btn-secondary mt-5 text-sm"
              onClick={() => {
                setStatus("idle");
                setStep(1);
                setForm({
                  name: "",
                  email: "",
                  phone: "",
                  address: "",
                  propertyType: "",
                  units: "",
                  occupancy: "",
                  city: initialCity,
                  notes: "",
                  consent: false,
                });
              }}
            >
              {t("successDismiss")}
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div
      id="inquiry"
      className="rounded-xl border border-line bg-white p-5 shadow-[var(--shadow-soft)] md:p-8"
    >
      <div className="mb-6">
        <p className="text-xs font-semibold tracking-wide text-body uppercase">
          {t("stepLabel", { current: step, total: 3 })}
        </p>
        <div className="mt-3 flex gap-2" aria-hidden>
          {steps.map((item) => (
            <div
              key={item.id}
              className="h-1.5 flex-1 overflow-hidden rounded-full bg-cream-soft"
            >
              <motion.div
                className="h-full rounded-full bg-forest"
                initial={false}
                animate={{ width: item.id <= step ? "100%" : "0%" }}
                transition={
                  reduce ? { duration: 0 } : { duration: 0.35, ease: easeOutSoft }
                }
              />
            </div>
          ))}
        </div>
        <p className="mt-3 font-display text-lg font-semibold text-forest">
          {steps[step - 1]?.label}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-body">{t("privacyNote")}</p>
      </div>

      <div className="relative min-h-[220px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            className="space-y-4"
            initial={stepMotion.initial}
            animate={stepMotion.animate}
            exit={stepMotion.exit}
            transition={
              reduce ? { duration: 0 } : { duration: 0.28, ease: easeOutSoft }
            }
          >
            {step === 1 ? (
              <>
                <Field label={t("name")} error={errors.name} required>
                  <input
                    className="input-field"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder={t("namePlaceholder")}
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                  />
                </Field>
                <Field label={t("email")} error={errors.email} required>
                  <input
                    type="email"
                    className="input-field"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder={t("emailPlaceholder")}
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                  />
                </Field>
                <Field label={t("phone")} error={errors.phone} required>
                  <input
                    type="tel"
                    className="input-field"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder={t("phonePlaceholder")}
                    autoComplete="tel"
                    aria-invalid={Boolean(errors.phone)}
                  />
                </Field>
              </>
            ) : null}

            {step === 2 ? (
              <>
                <Field label={t("address")} error={errors.address} required>
                  <input
                    className="input-field"
                    value={form.address}
                    onChange={(e) => update("address", e.target.value)}
                    placeholder={t("addressPlaceholder")}
                    autoComplete="street-address"
                    aria-invalid={Boolean(errors.address)}
                  />
                </Field>
                <Field label={t("city")} error={errors.city} required>
                  <input
                    className="input-field"
                    value={form.city}
                    onChange={(e) => update("city", e.target.value)}
                    placeholder={t("cityPlaceholder")}
                    aria-invalid={Boolean(errors.city)}
                  />
                </Field>
                <Field label={t("propertyType")} error={errors.propertyType} required>
                  <select
                    className="input-field"
                    value={form.propertyType}
                    onChange={(e) => update("propertyType", e.target.value)}
                    aria-invalid={Boolean(errors.propertyType)}
                  >
                    <option value="">{t("propertyTypePlaceholder")}</option>
                    {propertyTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </Field>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label={t("units")} error={errors.units} required>
                    <input
                      className="input-field"
                      value={form.units}
                      onChange={(e) => update("units", e.target.value)}
                      placeholder={t("unitsPlaceholder")}
                      inputMode="numeric"
                      aria-invalid={Boolean(errors.units)}
                    />
                  </Field>
                  <Field label={t("occupancy")} error={errors.occupancy} required>
                    <select
                      className="input-field"
                      value={form.occupancy}
                      onChange={(e) => update("occupancy", e.target.value)}
                      aria-invalid={Boolean(errors.occupancy)}
                    >
                      <option value="">{t("occupancyPlaceholder")}</option>
                      {occupancyOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>
              </>
            ) : null}

            {step === 3 ? (
              <>
                <Field label={t("notes")}>
                  <textarea
                    className="input-field min-h-[110px] resize-y"
                    value={form.notes}
                    onChange={(e) => update("notes", e.target.value)}
                    placeholder={t("notesPlaceholder")}
                  />
                </Field>

                <div className="rounded-lg bg-cream px-4 py-3 text-sm text-body">
                  <p>
                    <strong className="text-forest">{form.name}</strong> · {form.email}
                  </p>
                  <p className="mt-1">
                    {form.propertyType} · {form.units} · {form.occupancy}
                  </p>
                  <p className="mt-1">
                    {form.address}, {form.city}
                  </p>
                </div>

                <label className="flex items-start gap-3 text-sm text-body">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => update("consent", e.target.checked)}
                    className="mt-1 size-4 accent-forest"
                    aria-invalid={Boolean(errors.consent)}
                  />
                  <span>
                    {t("consent")}{" "}
                    <Link
                      href="/privacy"
                      className="font-semibold text-forest underline-offset-2 hover:underline"
                    >
                      {t("consentLink")}
                    </Link>
                  </span>
                </label>
                {errors.consent ? (
                  <p className="text-sm text-danger" role="alert">
                    {errors.consent}
                  </p>
                ) : null}
              </>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>

      {status === "error" ? (
        <p className="mt-4 text-sm text-danger" role="alert">
          {t("error")}
        </p>
      ) : null}

      <div className="mt-4 flex flex-wrap gap-3 pt-2">
        {step > 1 ? (
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setStep((s) => s - 1)}
          >
            {t("back")}
          </button>
        ) : null}

        {step < 3 ? (
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              if (validateStep(step)) setStep((s) => s + 1);
            }}
          >
            {t("next")}
          </button>
        ) : (
          <button
            type="button"
            className="btn-primary"
            disabled={status === "loading"}
            onClick={submit}
          >
            {status === "loading" ? (
              <>
                <Loader2 className="animate-spin" size={16} aria-hidden />
                {t("submitting")}
              </>
            ) : (
              t("submit")
            )}
          </button>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <label className="block space-y-1.5 text-sm">
      <span className="font-medium text-forest">
        {label}
        {required ? <span className="text-gold-deep"> *</span> : null}
      </span>
      {children}
      {error ? (
        <span className="block text-danger" role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}
