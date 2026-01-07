'use client'

import React, { useState, useEffect, useRef } from 'react'
import { FaExternalLinkAlt, FaGithub, FaFolder, FaCode, FaDatabase, FaCloud } from 'react-icons/fa'

export function ProjectsSection() {
  const [currentProject, setCurrentProject] = useState(0)
  const [mounted, setMounted] = useState(false)
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const terminalRef = useRef<HTMLDivElement>(null)

  const projects = [
    {
      id: 1,
      title: 'CATTLE_DISEASE_PREDICTION',
      problem: 'Veterinarians needed faster disease diagnosis to prevent outbreaks in livestock',
      solution: 'Built rule-based prediction system using Spring Boot and MVC for disease pattern classification',
      outcome: 'Enabled early diagnosis through structured data analysis, reducing outbreak response time',
      technologies: ['Java', 'Spring Boot', 'MySQL', 'MVC'],
      features: [
        'Built rule-based prediction system using Spring Boot and MVC',
        'Used historical data to classify disease patterns and forecast outbreaks',
        'Implemented backend logic and exposed endpoints for data access',
        'Enabled early diagnosis through structured data analysis'
      ],
      github: 'https://github.com/Darshan-git00',
      demo: '#',
      category: 'Full Stack',
      year: '2024',
      status: 'COMPLETED'
    },
    {
      id: 2,
      title: 'PETHUB_WEB_APPLICATION',
      problem: 'Pet supply businesses struggled with inventory management and online sales',
      solution: 'Developed full-stack web application for managing inventory and sales of pet products',
      outcome: 'Streamlined operations with React frontend and J2EE backend, increasing sales efficiency',
      technologies: ['J2EE', 'JSP', 'MySQL', 'React', 'HTML', 'CSS', 'JavaScript'],
      features: [
        'Developed during apprenticeship to manage inventory and sales',
        'Built backend using J2EE and JSP with MVC architecture',
        'Designed MySQL schemas for products, categories, users, and orders',
        'Integrated React frontend for dynamic browsing and cart management'
      ],
      github: 'https://github.com/Darshan-git00',
      demo: '#',
      category: 'Full Stack',
      year: '2025',
      status: 'COMPLETED'
    },
    {
      id: 3,
      title: 'POLYGNAN_MVP_PLATFORM',
      problem: 'Traditional campus hiring overlooked skilled students with lower CGPA scores',
      solution: 'Building skill-first campus placement platform challenging CGPA-based hiring norms',
      outcome: 'Currently in development as Fellow at Polygnan Foundation, aiming to democratize campus placements',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
      features: [
        'Building MVP for skill-first campus placement platform',
        'Challenging traditional CGPA-based hiring norms',
        'Focus on skills and practical experience over grades',
        'Currently under development as Fellow at Polygnan Foundation'
      ],
      github: 'https://github.com/Darshan-git00',
      demo: '#',
      category: 'Full Stack',
      year: '2025',
      status: 'IN_PROGRESS'
    }
  ]

  useEffect(() => {
    setMounted(true)
  }, [])

  const filteredProjects = projects; // Show all projects since we removed filters

  return (
    <section style={{ minHeight: '100vh', backgroundColor: 'black', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', padding: '4rem 0' }}>
      {/* Matrix Background */}
      {mounted && (
        <div className="matrix-rain">
          {[...Array(30)].map((_, i) => (
            <div
              key={`project-matrix-${i}`}
              className="matrix-char"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            >
              {String.fromCharCode(0x30A0 + Math.random() * 96)}
            </div>
          ))}
        </div>
      )}

      {/* Terminal Container */}
      <div
        ref={terminalRef}
        style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: '96rem', margin: '0 auto', padding: '2rem' }}
      >
        {/* Terminal Frame */}
        <div className="terminal">
          {/* Terminal Header */}
          <div className="terminal-header">
            <div className="terminal-dots">
              <div className="terminal-dot red"></div>
              <div className="terminal-dot yellow"></div>
              <div className="terminal-dot green"></div>
            </div>
            <div className="terminal-title">
              PROJECTS_DATABASE_v2.0.25
            </div>
            <div className="terminal-time">
              {mounted ? new Date().toLocaleTimeString() : ''}
            </div>
          </div>

          {/* Terminal Content */}
          <div className="terminal-content">
            {/* System Message */}
            <div className="terminal-text" style={{ marginBottom: '2rem' }}>
              {'> ACCESSING_PROJECTS_DATABASE...'}
              <span className="terminal-cursor"></span>
            </div>

            {/* Projects Display */}
            <div style={{ marginBottom: '2rem' }}>
              <div className="terminal-text" style={{ marginBottom: '1rem' }}>
                {'> LOADING_PROJECTS...'}
              </div>
              
              {filteredProjects.map((project, index) => (
                <div
                  key={project.id}
                  className="skill-card enhanced-project"
                  style={{
                    marginBottom: '1rem',
                    padding: '1.5rem',
                    border: hoveredProject === index ? '2px solid #00ff00' : '1px solid #00ff00',
                    borderRadius: '8px',
                    background: hoveredProject === index ? 'rgba(0, 255, 0, 0.1)' : 'rgba(0, 255, 0, 0.05)',
                    animationDelay: `${0.1 * index}s`,
                    transform: hoveredProject === index ? 'translateY(-5px) scale(1.02)' : 'translateY(0) scale(1)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  onMouseEnter={() => setHoveredProject(index)}
                  onMouseLeave={() => setHoveredProject(null)}
                  onClick={() => {
                    setIsAnimating(true)
                    setTimeout(() => setIsAnimating(false), 500)
                  }}
                >
                  {/* Project Header with Status */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <div className="terminal-text" style={{ color: '#00ff00', fontSize: '16px' }}>
                      {project.title}
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <div style={{ 
                        padding: '0.25rem 0.75rem', 
                        background: project.status === 'COMPLETED' ? 'rgba(0, 255, 0, 0.2)' : 'rgba(255, 165, 0, 0.2)', 
                        border: project.status === 'COMPLETED' ? '1px solid #00ff00' : '1px solid #ffa500',
                        borderRadius: '4px',
                        fontSize: '10px',
                        color: project.status === 'COMPLETED' ? '#00ff00' : '#ffa500',
                        fontFamily: 'Courier New, monospace'
                      }}>
                        {project.status}
                      </div>
                      <div style={{ 
                        padding: '0.25rem 0.75rem', 
                        background: 'rgba(0, 255, 0, 0.2)', 
                        border: '1px solid #00ff00',
                        borderRadius: '4px',
                        fontSize: '12px',
                        color: '#00ff00',
                        fontFamily: 'Courier New, monospace'
                      }}>
                        {project.year}
                      </div>
                    </div>
                  </div>

                  {/* Problem Statement */}
                  <div style={{ marginBottom: '1rem' }}>
                    <div className="terminal-text" style={{ fontSize: '12px', marginBottom: '0.5rem', opacity: 0.8 }}>
                      {'> PROBLEM:'}
                    </div>
                    <div className="terminal-text" style={{ fontSize: '14px', opacity: 0.9, paddingLeft: '1rem', borderLeft: '2px solid rgba(255, 0, 0, 0.5)' }}>
                      {project.problem}
                    </div>
                  </div>

                  {/* Solution */}
                  <div style={{ marginBottom: '1rem' }}>
                    <div className="terminal-text" style={{ fontSize: '12px', marginBottom: '0.5rem', opacity: 0.8 }}>
                      {'> SOLUTION:'}
                    </div>
                    <div className="terminal-text" style={{ fontSize: '14px', opacity: 0.9, paddingLeft: '1rem', borderLeft: '2px solid rgba(0, 255, 0, 0.5)' }}>
                      {project.solution}
                    </div>
                  </div>

                  {/* Outcome */}
                  <div style={{ marginBottom: '1rem' }}>
                    <div className="terminal-text" style={{ fontSize: '12px', marginBottom: '0.5rem', opacity: 0.8 }}>
                      {'> OUTCOME:'}
                    </div>
                    <div className="terminal-text" style={{ fontSize: '14px', opacity: 0.9, paddingLeft: '1rem', borderLeft: '2px solid rgba(0, 165, 255, 0.5)' }}>
                      {project.outcome}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div style={{ marginBottom: '1rem' }}>
                    <div className="terminal-text" style={{ fontSize: '12px', marginBottom: '0.5rem', opacity: 0.8 }}>
                      {'> TECHNOLOGIES:'}
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          style={{
                            padding: '0.25rem 0.5rem',
                            background: 'rgba(0, 255, 0, 0.1)',
                            border: '1px solid rgba(0, 255, 0, 0.5)',
                            borderRadius: '4px',
                            fontSize: '12px',
                            color: '#00ff00',
                            fontFamily: 'Courier New, monospace'
                          }}
                        >
                          [{tech}]
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Features */}
                  <div style={{ marginBottom: '1rem' }}>
                    <div className="terminal-text" style={{ fontSize: '12px', marginBottom: '0.5rem', opacity: 0.8 }}>
                      {'> KEY_FEATURES:'}
                    </div>
                    <div style={{ display: 'grid', gap: '0.5rem' }}>
                      {project.features.map((feature, idx) => (
                        <div key={idx} className="terminal-text" style={{ fontSize: '12px', opacity: 0.8, paddingLeft: '1rem' }}>
                          • {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Links */}
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="command-line enhanced-link"
                      style={{
                        textDecoration: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.5rem 1rem',
                        background: 'rgba(0, 255, 0, 0.1)',
                        border: '1px solid rgba(0, 255, 0, 0.5)',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        position: 'relative',
                        overflow: 'hidden'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(0, 255, 0, 0.2)'
                        e.currentTarget.style.borderColor = '#00ff00'
                        e.currentTarget.style.transform = 'translateY(-2px)'
                        e.currentTarget.style.boxShadow = '0 5px 15px rgba(0, 255, 0, 0.3)'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(0, 255, 0, 0.1)'
                        e.currentTarget.style.borderColor = 'rgba(0, 255, 0, 0.5)'
                        e.currentTarget.style.transform = 'translateY(0)'
                        e.currentTarget.style.boxShadow = 'none'
                      }}
                    >
                      <FaGithub size={14} />
                      <span style={{ color: '#00ff00', fontFamily: 'Courier New, monospace' }}>
                        VIEW_SOURCE
                      </span>
                    </a>
                  </div>
                  
                  {/* Hover Effect Overlay */}
                  {hoveredProject === index && (
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: 'linear-gradient(45deg, transparent, rgba(0, 255, 0, 0.05), transparent)',
                      pointerEvents: 'none',
                      animation: 'shimmer 1s ease-in-out infinite'
                    }} />
                  )}
                </div>
              ))}
            </div>

            {/* Command Line */}
            <div className="command-line">
              <span className="command-prompt">$</span>
              <input
                type="text"
                placeholder="Type 'help' for commands..."
                className="command-input"
                readOnly
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
