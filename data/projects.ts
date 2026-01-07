export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  image?: string;
  images?: string[];
  technologies: string[];
  features: string[];
  liveUrl?: string;
  link?: string;
  role?: string;
  year?: string | number;
  challenges?: Array<{
    challenge: string;
    solution: string;
  }>;
}

export const projects: Project[] = [
  {
    id: 'project-1',
    title: 'Project One',
    description: 'A brief description of project one and what it does.',
    technologies: ['React', 'Node.js', 'MongoDB'],
    features: [
      'Feature one description',
      'Feature two description',
      'Feature three description',
    ],
    liveUrl: 'https://example.com/project-1',
    challenges: [
      {
        challenge: 'Challenge one',
        solution: 'How it was solved',
      },
    ],
  },
  // Add more projects as needed
];
