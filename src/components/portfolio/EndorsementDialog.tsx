"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent,
  type SyntheticEvent,
} from "react";
import {
  LIMITS,
  validateEndorsement,
  type FieldErrors,
} from "@/lib/endorsements/rules";
import { CardCorners, SANS, SERIF } from "./parts";

const FIELD_ORDER = ["quote", "rating", "name", "role"] as const;
const NETWORK_ERROR = "Your endorsement couldn't be sent. Please try again.";
const RATINGS = [1, 2, 3, 4, 5];

// How long each part of the sequence takes, in ms. Keep in step with globals.css.
const VEIL_FADE = 500;
const LETTER_FADE = 450;
const THANKS_FADE = 600;
const THANKS_HOLD = 1500;

type Scene = { veil: boolean; letter: boolean; thanks: boolean };
const HIDDEN: Scene = { veil: false, letter: false, thanks: false };

let openLetter: (() => void) | null = null;

/** Opens the letter; called by the "Leave your thoughts..." card. */
export function openEndorsementDialog() {
  openLetter?.();
}

function FieldError({ id, text }: { id: string; text?: string }) {
  if (!text) return null;
  return (
    <p id={id} className="pf-end-error">
      {text}
    </p>
  );
}

/**
 * The endorsement letter. Opening darkens and blurs the page and brings in a
 * letter card. Sending fades the card, shows "Thank you", then fades the page
 * back in.
 */
export default function EndorsementDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const timers = useRef<number[]>([]);
  const sent = useRef(false);
  const [scene, setScene] = useState<Scene>(HIDDEN);
  const [status, setStatus] = useState<"idle" | "sending">("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [quoteLength, setQuoteLength] = useState(0);
  const [thanked, setThanked] = useState(false);

  const shownRating = hovered || rating;

  // Runs steps one after another, each after its own delay.
  function play(steps: [number, () => void][]) {
    clearTimers();
    let at = 0;
    for (const [delay, step] of steps) {
      at += delay;
      timers.current.push(window.setTimeout(step, at));
    }
  }

  function clearTimers() {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current.length = 0;
  }

  function open() {
    const box = dialog.current;
    if (!box || box.open) return;
    setScene(HIDDEN);
    box.showModal();
    play([
      [20, () => setScene({ veil: true, letter: false, thanks: false })],
      [120, () => setScene({ veil: true, letter: true, thanks: false })],
    ]);
  }

  function dismiss() {
    if (status === "sending") return;
    play([
      [0, () => setScene({ veil: true, letter: false, thanks: false })],
      [LETTER_FADE - 150, () => setScene(HIDDEN)],
      [VEIL_FADE, () => dialog.current?.close()],
    ]);
  }

  function thankAndClose() {
    play([
      [0, () => setScene({ veil: true, letter: false, thanks: false })],
      [
        LETTER_FADE,
        () => {
          setThanked(true);
          setScene({ veil: true, letter: false, thanks: true });
        },
      ],
      [
        THANKS_FADE + THANKS_HOLD,
        () => setScene({ veil: true, letter: false, thanks: false }),
      ],
      [THANKS_FADE, () => setScene(HIDDEN)],
      [VEIL_FADE, () => dialog.current?.close()],
    ]);
  }

  // However the letter closes, a sent letter is cleared for the next visitor.
  function afterClose() {
    clearTimers();
    setScene(HIDDEN);
    setThanked(false);
    if (!sent.current) return;
    sent.current = false;
    form.current?.reset();
    setRating(0);
    setHovered(0);
    setQuoteLength(0);
    setErrors({});
    setStatus("idle");
  }

  // Point the opener at this render's open(); stop any pending steps on unmount.
  useEffect(() => {
    openLetter = open;
  });
  useEffect(() => {
    const pending = timers.current;
    return () => {
      openLetter = null;
      pending.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  function showErrors(target: HTMLFormElement, next: FieldErrors) {
    setErrors(next);
    const first = FIELD_ORDER.find((field) => next[field]);
    if (first) {
      target.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const target = event.currentTarget;
    const data = Object.fromEntries(new FormData(target));
    setFormError("");

    const check = validateEndorsement(data);
    if (!check.ok) {
      showErrors(target, check.errors);
      return;
    }

    setErrors({});
    setStatus("sending");
    try {
      const response = await fetch("/api/endorsements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...check.value, website: data.website }),
      });
      const result = await response.json().catch(() => ({}));
      if (response.ok) {
        sent.current = true;
        thankAndClose();
        return;
      }
      setStatus("idle");
      if (result.errors) showErrors(target, result.errors);
      else setFormError(result.error ?? NETWORK_ERROR);
    } catch {
      setStatus("idle");
      setFormError(NETWORK_ERROR);
    }
  }

  // Escape plays the closing fade instead of snapping shut.
  function onCancel(event: SyntheticEvent<HTMLDialogElement>) {
    event.preventDefault();
    dismiss();
  }

  // A click on the darkened page around the letter closes it; the text stays.
  function onBackdropClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) dismiss();
  }

  const invalid = (field: keyof FieldErrors) =>
    errors[field]
      ? {
          "aria-invalid": true as const,
          "aria-describedby": `end-${field}-error`,
        }
      : {};

  return (
    <dialog
      id="endorsement-form"
      ref={dialog}
      className="pf-end-dialog"
      aria-labelledby="end-title"
      data-veil={scene.veil ? "on" : "off"}
      data-letter={scene.letter ? "on" : "off"}
      data-thanks={scene.thanks ? "on" : "off"}
      onCancel={onCancel}
      onClose={afterClose}
      style={{ fontFamily: SANS }}
    >
      <div className="pf-end-veil" aria-hidden="true" />
      <div className="pf-end-stage" onClick={onBackdropClick}>
        <div className="pf-end-card">
          <CardCorners />
          <button
            type="button"
            className="pf-end-close"
            aria-label="Close"
            onClick={dismiss}
          >
            ✕
          </button>
          <form ref={form} onSubmit={submit} noValidate>
            <p className="pf-end-kicker">Leave an endorsement</p>
            <h2
              id="end-title"
              className="pf-end-title"
              style={{ fontFamily: SERIF }}
            >
              Dear Luka,
            </h2>

            <div className="pf-end-field">
              <label className="pf-end-label" htmlFor="end-quote">
                Your endorsement
              </label>
              <textarea
                id="end-quote"
                name="quote"
                rows={4}
                maxLength={LIMITS.quote.max}
                placeholder="Write a few words about working with Luka…"
                onChange={(e) => setQuoteLength(e.target.value.length)}
                style={{ fontFamily: SERIF }}
                {...invalid("quote")}
              />
              <p className="pf-end-count">
                {quoteLength} / {LIMITS.quote.max}
              </p>
              <FieldError id="end-quote-error" text={errors.quote} />
            </div>

            <fieldset
              className="pf-end-field"
              aria-describedby={errors.rating ? "end-rating-error" : undefined}
            >
              <legend className="pf-end-label">Your rating</legend>
              <div className="pf-end-stars" onMouseLeave={() => setHovered(0)}>
                {RATINGS.map((value) => (
                  <label key={value} onMouseEnter={() => setHovered(value)}>
                    <input
                      type="radio"
                      name="rating"
                      value={value}
                      checked={rating === value}
                      onChange={() => setRating(value)}
                      aria-label={`${value} out of 5 stars`}
                    />
                    <span aria-hidden="true">
                      {value <= shownRating ? "★" : "☆"}
                    </span>
                  </label>
                ))}
              </div>
              <FieldError id="end-rating-error" text={errors.rating} />
            </fieldset>

            <div className="pf-end-sign">
              <div className="pf-end-field">
                <label className="pf-end-label" htmlFor="end-name">
                  Your name
                </label>
                <input
                  id="end-name"
                  name="name"
                  autoComplete="name"
                  maxLength={LIMITS.name.max}
                  {...invalid("name")}
                />
                <FieldError id="end-name-error" text={errors.name} />
              </div>

              <div className="pf-end-field">
                <label className="pf-end-label" htmlFor="end-role">
                  How you know Luka
                </label>
                <input
                  id="end-role"
                  name="role"
                  placeholder="Professor, friend…"
                  autoComplete="off"
                  maxLength={LIMITS.role.max}
                  {...invalid("role")}
                />
                <FieldError id="end-role-error" text={errors.role} />
              </div>
            </div>

            {/* Hidden from people; bots that fill every field reveal themselves. */}
            <div className="pf-end-trap" aria-hidden="true">
              <label>
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            {formError && (
              <p className="pf-end-error" role="alert">
                {formError}
              </p>
            )}
            <button
              type="submit"
              className="pf-leave-btn pf-end-submit"
              disabled={status === "sending"}
            >
              <span data-lt-shine="" aria-hidden="true" />
              <span style={{ position: "relative" }}>
                {status === "sending" ? "Sending…" : "Leave endorsement"}
              </span>
            </button>
          </form>
        </div>
      </div>
      <p
        className="pf-end-thanks"
        role="status"
        style={{ fontFamily: SERIF }}
      >
        {thanked ? "Thank you" : ""}
      </p>
    </dialog>
  );
}
