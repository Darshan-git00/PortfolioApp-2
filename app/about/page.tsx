import { AboutSection } from '@/components/about-section';
import { TerminalLayout } from '@/components/terminal-layout';

export default function AboutPage() {
  return (
    <TerminalLayout>
      <div className="mt-8">
        <div className="mt-8 max-w-3xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-mono text-green-400">About Me</h1>
            <span className="text-gray-500 font-mono text-sm">cat about.txt</span>
          </div>
          <AboutSection />
        </div>
      </div>
    </TerminalLayout>
  );
}
