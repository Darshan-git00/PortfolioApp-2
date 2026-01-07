import TerminalHero from '@/components/terminal-hero';
import { TerminalLayout } from '@/components/terminal-layout';

export default function HomePage() {
  return (
    <TerminalLayout>
      <div className="mt-8">
        <TerminalHero />
      </div>
    </TerminalLayout>
  );
}
