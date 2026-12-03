"use client";

import { STEP_NAMES } from "@/lib/enquiry-schema";
import { cn } from "@/lib/cn";

/**
 * Four small gold diamonds on a hairline, like the stops on a printed
 * programme: filled for done, ringed for here, outlined for to come. Finished
 * steps are buttons, so the guest can step back to change an answer.
 */
export function StepIndicator({ step, reached, onGo }: { step: number; reached: number; onGo: (n: number) => void }) {
  return (
    <nav aria-label="Enquiry progress">
      <ol className="flex items-start">
        {STEP_NAMES.map((name, i) => {
          const n = i + 1;
          const done = n < step;
          const here = n === step;
          const canGo = n !== step && n <= reached;
          const marker = (
            <>
              <span
                aria-hidden="true"
                className={cn(
                  "relative block size-3.5 rotate-45 border transition-colors duration-(--duration-quick)",
                  done && "border-gold bg-gold",
                  here && "border-gold-deep bg-gold-deep ring-4 ring-gold/25",
                  !done && !here && "border-gold bg-transparent",
                )}
              />
              <span
                className={cn(
                  "mt-3 block text-[0.75rem] font-semibold tracking-[0.14em] uppercase",
                  here ? "text-(--fg)" : "text-(--fg-muted)",
                )}
              >
                {name}
              </span>
              <span className="sr-only">
                {done ? " (done)" : here ? " (current step)" : ""}, step {n} of {STEP_NAMES.length}
              </span>
            </>
          );
          return (
            <li
              key={name}
              aria-current={here ? "step" : undefined}
              className="relative flex flex-1 flex-col items-center"
            >
              {/* hairline to the next step */}
              {n < STEP_NAMES.length ? (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-[6px] left-[calc(50%+14px)] h-px w-[calc(100%-28px)]",
                    n < step ? "bg-gold" : "bg-(--line)",
                  )}
                />
              ) : null}
              {canGo ? (
                <button
                  type="button"
                  onClick={() => onGo(n)}
                  className="flex flex-col items-center rounded-btn px-1 hover:[&>span:nth-child(2)]:text-(--fg)"
                >
                  {marker}
                </button>
              ) : (
                <span className="flex flex-col items-center px-1">{marker}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
