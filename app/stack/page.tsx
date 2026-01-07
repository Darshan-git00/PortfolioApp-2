import { TerminalLayout } from '@/components/terminal-layout';

export default function StackPage() {
  const sections = [
    {
      title: 'Languages',
      icon: '>',
      items: ['Java', 'JavaScript', 'SQL'],
    },
    {
      title: 'Frameworks',
      icon: '>',
      items: ['Spring Boot', 'Spring MVC', 'React'],
    },
    {
      title: 'Developer Tools',
      icon: '>',
      items: [
        'AWS',
        'EC2',
        'S3',
        'IAM',
        'Lambda',
        'ECS',
        'EKS',
        'MySQL',
        'JDBC',
        'Git',
        'Maven',
        'Eclipse',
        'VS Code',
        'Figma',
      ],
    },
  ];

  return (
    <TerminalLayout>
      <div className="max-w-6xl mx-auto px-2 sm:px-4">
        <div className="terminal-text" style={{ marginBottom: '1rem', textAlign: 'center', marginTop: '8rem' }}>
          {'> STACK'}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: '4rem' }}>
          {sections.map((section) => (
            <div
              key={section.title}
              className="skill-card enhanced-skill"
              style={{
                padding: '1.5rem',
                background: 'rgba(0, 255, 0, 0.03)',
                border: '1px solid rgba(0, 255, 0, 0.28)',
                boxShadow: '0 0 18px rgba(0, 255, 65, 0.10)',
                width: '820px',
                maxWidth: '100%',
                marginLeft: 'auto',
                marginRight: 'auto',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span
                  className="terminal-text"
                  style={{
                    marginBottom: 0,
                    fontSize: '1rem',
                    opacity: 0.95,
                    color: '#00ff00',
                    textShadow: '0 0 8px rgba(0, 255, 0, 0.45)',
                  }}
                >
                  {section.icon}
                </span>
                <div
                  className="terminal-text"
                  style={{
                    fontSize: '1.15rem',
                    marginBottom: 0,
                    color: '#00ff00',
                    textShadow: '0 0 10px rgba(0, 255, 0, 0.5)',
                  }}
                >
                  {section.title}
                </div>
              </div>

              <div
                style={{
                  height: '1px',
                  width: '100%',
                  background: 'rgba(0, 255, 0, 0.18)',
                  marginTop: '0.85rem',
                  marginBottom: '1rem',
                }}
              />

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {section.items.map((item) => (
                  <span
                    key={item}
                    className="command-line"
                    style={{
                      marginTop: 0,
                      color: '#00ff00',
                      textShadow: '0 0 8px rgba(0, 255, 0, 0.35)',
                      fontSize: '0.95rem',
                      lineHeight: 1.1,
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </TerminalLayout>
  );
}
