'use client';

import { SectionWrapper, Container, SectionTitle } from './ui';
import { ContactInfo, ContactForm } from './contact';

export default function Contact() {

  return (
    <SectionWrapper id="contact" backgroundColor="secondary">
      <Container maxWidth="4xl">
        <SectionTitle>
          Get In Touch
        </SectionTitle>
        <div className="grid md:grid-cols-2 gap-12">
          <ContactInfo />
          <ContactForm />
        </div>
      </Container>
    </SectionWrapper>
  );
}
