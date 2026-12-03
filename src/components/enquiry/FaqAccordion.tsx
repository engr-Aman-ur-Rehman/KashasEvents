"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { faqs } from "@/data/faqs";
import { TbcText } from "@/components/ui/TbcText";

/** The FAQs as an accordion (Radix: real buttons, arrow keys between questions, one open at a time). */
export function FaqAccordion() {
  return (
    <Accordion.Root type="single" collapsible className="border-t border-(--line)">
      {faqs.map((f, i) => (
        <Accordion.Item key={f.q} value={`faq-${i}`} className="border-b border-(--line)">
          <Accordion.Header>
            <Accordion.Trigger className="group flex min-h-14 w-full items-center justify-between gap-4 py-3 text-left font-medium transition-colors hover:text-(--accent-text) active:opacity-70">
              {f.q}
              <span
                aria-hidden="true"
                className="relative size-3.5 shrink-0 text-(--accent-text) before:absolute before:top-1/2 before:left-0 before:h-px before:w-full before:bg-current after:absolute after:top-0 after:left-1/2 after:h-full after:w-px after:bg-current after:transition-transform after:duration-(--duration-quick) group-data-[state=open]:after:scale-y-0"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="faq-content overflow-hidden text-small text-(--fg-muted)">
            <p className="pb-5">
              {f.answer}
              {f.answer && f.tbc ? " " : null}
              {f.tbc ? <TbcText note={f.tbc} /> : null}
            </p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
