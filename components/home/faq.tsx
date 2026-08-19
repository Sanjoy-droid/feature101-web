import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AnimateIn } from "@/components/animate-in";
import { faqs } from "@/lib/homepage-data";
import { HomeSectionLabel } from "./home-section-label";

export function FAQ() {
  return (
    <section className="border-t border-border/50 bg-muted/20">
      <div className="container py-12 md:py-20">
        <AnimateIn>
          <div className="mb-8 text-center md:mb-12">
            <HomeSectionLabel>FAQ</HomeSectionLabel>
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
            <Accordion type="multiple" className="w-full">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={faq.q}
                  value={`item-${i}`}
                  className="border-b border-border/50 last:border-b-0"
                >
                  <AccordionTrigger
                    className="rounded-lg px-3 py-4 text-sm font-semibold tracking-tight text-left
                      no-underline hover:no-underline hover:bg-muted/40
                      data-[state=open]:text-brand
                      transition-colors duration-150
                      -mx-3 sm:py-5 sm:text-base"
                  >
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="px-3 pb-4 text-sm leading-relaxed text-muted-foreground sm:pb-5">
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
