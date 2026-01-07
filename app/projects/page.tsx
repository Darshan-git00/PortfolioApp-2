import { ProjectsSection } from '@/components/projects-section';
import { TerminalLayout } from '@/components/terminal-layout';

export default function ProjectsPage() {
  return (
    <TerminalLayout>
      <div className="pt-4">
        <ProjectsSection />
      </div>
    </TerminalLayout>
  );
}
