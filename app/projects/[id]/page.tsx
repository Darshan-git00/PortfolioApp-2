'use client';

import { useParams } from 'next/navigation';
import { projects } from '@/data/projects';

export default function ProjectPage() {
  const params = useParams();
  const project = projects.find(p => p.id === params.id);

  if (!project) {
    return (
      <div className="min-h-screen bg-black text-green-400 p-8">
        <div className="pt-4 max-w-4xl mx-auto">
          <h1 className="text-2xl">Project not found</h1>
          <p className="mt-4">The project you're looking for doesn't exist or has been removed.</p>
          <a href="/projects" className="text-green-400 hover:underline mt-4 inline-block">
            ← Back to Projects
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <div className="pt-4 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <a href="/projects" className="text-green-400 hover:underline mb-8 inline-block">
          ← Back to Projects
        </a>
        <h1 className="text-4xl font-bold text-green-400 mb-2">{project.title}</h1>
        <p className="text-gray-400 mb-8">{project.description}</p>
        
        <div className="bg-gray-900 bg-opacity-50 p-6 rounded-lg mb-8">
          <h2 className="text-2xl font-semibold text-green-400 mb-4">Project Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-medium text-green-300">Technologies</h3>
              <p className="text-gray-300">{project.technologies.join(', ')}</p>
            </div>
            {project.role && (
              <div>
                <h3 className="font-medium text-green-300">Role</h3>
                <p className="text-gray-300">{project.role}</p>
              </div>
            )}
            {project.year && (
              <div>
                <h3 className="font-medium text-green-300">Year</h3>
                <p className="text-gray-300">{project.year}</p>
              </div>
            )}
            {(project.liveUrl || project.link) && (
              <div>
                <h3 className="font-medium text-green-300">Live Demo</h3>
                <a 
                  href={project.liveUrl || project.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-green-400 hover:underline"
                >
                  View Project
                </a>
              </div>
            )}
          </div>
        </div>

        <div className="prose prose-invert max-w-none">
          <h2 className="text-2xl font-semibold text-green-400 mb-4">Overview</h2>
          <p className="text-gray-300 mb-6">
            {project.longDescription || 'No additional details available for this project.'}
          </p>
          
          {project.features && project.features.length > 0 && (
            <>
              <h3 className="text-xl font-semibold text-green-400 mt-8 mb-4">Key Features</h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-300">
                {project.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </>
          )}
          
          {project.images && project.images.length > 0 && (
            <div className="mt-8">
              <h3 className="text-xl font-semibold text-green-400 mb-4">Screenshots</h3>
              <div className="grid grid-cols-1 gap-4">
                {project.images.map((image, index) => (
                  <img 
                    key={index}
                    src={image} 
                    alt={`${project.title} screenshot ${index + 1}`}
                    className="rounded-lg border border-gray-700 w-full h-auto"
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
