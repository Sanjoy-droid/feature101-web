import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AnimateIn } from "@/components/animate-in";
import { faqs } from "@/lib/homepage-data";
import { SectionLabel } from "@/components/home/section-label";

export function FAQ() {
  return (
    <section className="border-t border-border/50 bg-muted/20">
      <div className="container py-12 md:py-24">
        <AnimateIn>
          <div className="mb-8 text-center md:mb-12">
            <SectionLabel>FAQ</SectionLabel>
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
              Common questions
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground sm:text-base md:mt-3">
              Everything you need to know before running the first command.
            </p>
          </div>
        </AnimateIn>
        <AnimateIn delay={80}>
          <div className="mx-auto max-w-2xl">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={faq.q}
                  value={`item-${i}`}
                  className="faq-accordion-item border-b border-border/50"
                >
                  <AccordionTrigger className="faq-accordion-trigger py-4 text-sm font-semibold tracking-tight text-left hover:text-brand hover:no-underline transition-colors sm:py-5 sm:text-base [&[data-state=open]]:text-brand">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground sm:pb-5">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
