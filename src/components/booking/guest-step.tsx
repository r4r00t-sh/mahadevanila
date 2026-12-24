"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useId, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { VEHICLE_LABELS } from "@/lib/booking/labels";
import {
  guestDetailsSchema,
  type GuestDetails,
  type GuestDetailsInput,
} from "@/lib/validations/booking";

type GuestStepProps = {
  childrenCount: number;
  defaultValues?: GuestDetails;
  onBack: () => void;
  onComplete: (guest: GuestDetails) => void;
};

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="text-sm text-clay-600">
      {message}
    </p>
  );
}

function Agreement({ id, error, children, ...props }: { id: string; error?: string; children: ReactNode } & React.ComponentProps<typeof Checkbox>) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-start gap-3">
        <Checkbox id={id} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : undefined} {...props} />
        <label htmlFor={id} className="text-[0.9375rem] leading-relaxed text-forest-900/85">
          {children}
        </label>
      </div>
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

const inlineLink = "underline underline-offset-2 hover:text-clay-600";

export function GuestStep({ childrenCount, defaultValues, onBack, onComplete }: GuestStepProps) {
  const id = useId();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<GuestDetailsInput, unknown, GuestDetails>({
    resolver: zodResolver(guestDetailsSchema),
    defaultValues: defaultValues ?? {
      name: "",
      email: "",
      phone: "",
      arrivalTime: "",
      specialRequests: "",
      childrenAges: [],
      wildlifeAck: false,
      termsAccepted: false,
      cancellationAccepted: false,
    },
    shouldFocusError: true,
  });

  const described = (name: string, error?: unknown) => ({
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-${name}-error` : undefined,
  });

  const ageErrors = Array.isArray(errors.childrenAges) ? errors.childrenAges : [];
  const firstAgeError = ageErrors.find((e) => e?.message)?.message ?? errors.childrenAges?.message;

  return (
    <form onSubmit={handleSubmit(onComplete)} noValidate className="grid gap-10">
      <fieldset className="grid gap-6">
        <legend className="mb-2 font-display text-2xl text-forest-900">Lead guest</legend>
        <div className="flex flex-col gap-2">
          <Label htmlFor={`${id}-name`}>Full name</Label>
          <Input id={`${id}-name`} autoComplete="name" {...described("name", errors.name)} {...register("name")} />
          <FieldError id={`${id}-name-error`} message={errors.name?.message} />
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor={`${id}-email`}>Email</Label>
            <Input
              id={`${id}-email`}
              type="email"
              autoComplete="email"
              {...described("email", errors.email)}
              {...register("email")}
            />
            <FieldError id={`${id}-email-error`} message={errors.email?.message} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor={`${id}-phone`}>Mobile (WhatsApp preferred)</Label>
            <Input
              id={`${id}-phone`}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+91"
              {...described("phone", errors.phone)}
              {...register("phone")}
            />
            <FieldError id={`${id}-phone-error`} message={errors.phone?.message} />
          </div>
        </div>
        {childrenCount > 0 && (
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-forest-800">Children&apos;s ages at check-in</p>
            <div className="flex flex-wrap gap-3">
              {Array.from({ length: childrenCount }, (_, i) => (
                <div key={i} className="w-28">
                  <Select
                    aria-label={`Age of child ${i + 1}`}
                    defaultValue=""
                    aria-invalid={ageErrors[i] ? true : undefined}
                    {...register(`childrenAges.${i}`, { setValueAs: (v: string) => (v === "" ? undefined : Number(v)) })}
                  >
                    <option value="" disabled>
                      Age
                    </option>
                    {Array.from({ length: 18 }, (_, age) => (
                      <option key={age} value={age}>
                        {age === 0 ? "Under 1" : age}
                      </option>
                    ))}
                  </Select>
                </div>
              ))}
            </div>
            <FieldError id={`${id}-ages-error`} message={firstAgeError} />
          </div>
        )}
      </fieldset>

      <fieldset className="grid gap-6">
        <legend className="mb-2 font-display text-2xl text-forest-900">Arrival</legend>
        <div className="flex flex-col gap-3" role="radiogroup" {...described("vehicleType", errors.vehicleType)}>
          {(Object.keys(VEHICLE_LABELS) as (keyof typeof VEHICLE_LABELS)[]).map((value) => (
            <label key={value} className="flex cursor-pointer items-start gap-3 rounded-2xl border border-forest-900/10 bg-white/60 p-4">
              <input type="radio" value={value} className="mt-1 size-4 accent-clay-500" {...register("vehicleType")} />
              <span className="text-forest-900">
                {VEHICLE_LABELS[value]}
                {value === "REGULAR_NEED_PICKUP" && (
                  <span className="mt-1 block text-sm text-forest-900/65">
                    We will arrange the 4x4 pickup from the base point after we contact you.{" "}
                    <Link href="/getting-here" target="_blank" className={inlineLink}>
                      Getting here
                    </Link>
                  </span>
                )}
              </span>
            </label>
          ))}
          <FieldError id={`${id}-vehicleType-error`} message={errors.vehicleType?.message} />
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor={`${id}-arrival`}>
              Expected arrival time <span className="font-normal text-forest-900/50">(optional)</span>
            </Label>
            <Input id={`${id}-arrival`} type="time" {...described("arrivalTime", errors.arrivalTime)} {...register("arrivalTime")} />
            <FieldError id={`${id}-arrivalTime-error`} message={errors.arrivalTime?.message} />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor={`${id}-requests`}>
            Special requests <span className="font-normal text-forest-900/50">(optional)</span>
          </Label>
          <Textarea
            id={`${id}-requests`}
            rows={4}
            placeholder="Dietary needs, celebrations, accessibility…"
            {...described("specialRequests", errors.specialRequests)}
            {...register("specialRequests")}
          />
          <FieldError id={`${id}-specialRequests-error`} message={errors.specialRequests?.message} />
        </div>
      </fieldset>

      <fieldset className="grid gap-5 rounded-[2rem] bg-sage-100 p-6 md:p-8">
        <legend className="sr-only">Acknowledgements</legend>
        <Agreement id={`${id}-wildlife`} error={errors.wildlifeAck?.message} {...register("wildlifeAck")}>
          I have read the{" "}
          <Link href="/wildlife-safety" target="_blank" className={inlineLink}>
            wildlife safety guidelines
          </Link>{" "}
          and will share them with everyone in my group.
        </Agreement>
        <Agreement id={`${id}-terms`} error={errors.termsAccepted?.message} {...register("termsAccepted")}>
          I accept the{" "}
          <Link href="/legal/terms" target="_blank" className={inlineLink}>
            terms of stay
          </Link>
          .
        </Agreement>
        <Agreement id={`${id}-cancellation`} error={errors.cancellationAccepted?.message} {...register("cancellationAccepted")}>
          I have read the{" "}
          <Link href="/legal/cancellation" target="_blank" className={inlineLink}>
            cancellation policy
          </Link>
          .
        </Agreement>
      </fieldset>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button type="submit" size="lg" disabled={isSubmitting}>
          Review and send
        </Button>
      </div>
    </form>
  );
}
