import { Suspense } from "react";
import { Container } from "@/components/layout/Container";
import { ContactForm } from "@/components/sections/ContactForm";

export function HomeContactSection() {
  return (
    <section className="wf-home-contact" aria-label="Contact WineFriend">
      <Container>
        <div className="wf-home-contact-form">
          <header className="wf-home-contact-heading">
            <h2>The Answer is wine!<br />What was the question?</h2>
            <p>Have a question or looking for something special? We&apos;d love to hear from you.</p>
          </header>
          <Suspense fallback={<div className="wf-contact-form" aria-busy="true" />}>
            <ContactForm showHeading={false} showWhatsApp={false} />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}
