import { ContactSection } from '@/components/contact-section';
import { TerminalLayout } from '@/components/terminal-layout';

export default function ContactPage() {
  return (
    <TerminalLayout>
      <div className="mt-8">
        <div className="mt-8 max-w-2xl mx-auto px-4 sm:px-6">
          <ContactSection />
        </div>
      </div>
    </TerminalLayout>
  );
}
