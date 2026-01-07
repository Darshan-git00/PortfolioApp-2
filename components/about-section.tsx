'use client'

import React, { useState, useEffect, useRef } from 'react'
import { FaUser, FaBriefcase, FaGraduationCap, FaTerminal } from 'react-icons/fa'

export function AboutSection() {
  const [mounted, setMounted] = useState(false)
  const [activeTab, setActiveTab] = useState('profile')
  const terminalRef = useRef<HTMLDivElement>(null)

  const systemTabs = [
    { id: 'profile', label: 'USER_PROFILE', icon: FaUser },
    { id: 'experience', label: 'WORK_LOG', icon: FaBriefcase },
    { id: 'education', label: 'EDUCATION_RECORD', icon: FaGraduationCap },
  ]

  const aboutData = {
    objective: 'Detail-oriented engineering graduate passionate about building scalable software solutions. Seeking to contribute to a dynamic team through strong backend development skills and a commitment to continuous learning.',
    experience: [
      {
        title: 'Apprentice Software Developer',
        company: 'Pentagon Space Pvt Ltd',
        period: 'Jan 2025 - Aug 2025',
        description: 'Full-stack Java development (Servlets, JSP, JDBC), Agile workflows, UI debugging, backend design. Project: PetHub Web Application - Developed during apprenticeship to manage inventory and sales of pet foods and accessories.'
      },
      {
        title: 'Fellow',
        company: 'Polygnan Foundation',
        period: 'Oct 2025 - Present',
        description: 'Building an MVP, a skill-first campus placement Platform, challenging CGPA-based hiring norms.'
      }
    ],
    education: [
      {
        degree: 'Bachelor of Engineering in Information Science and Engineering',
        institution: 'Vivekananda Institute of Technology, Bengaluru',
        period: 'Dec 2021 - June 2025',
        cgpa: 'CGPA: 8.3'
      }
    ]
  }

  const userProfile = {
    name: 'H Darshan',
    title: 'Full Stack Java Developer',
    status: 'ACTIVE',
    clearance: 'LEVEL_2',
    description: aboutData.objective,
    specializations: [
      'Java 8', 'Spring Boot', 'React JS', 'MySQL',
      'AWS (EC2, S3, Lambda, ECS, EKS)', 'JavaScript (ES6+)',
      'HTML5', 'CSS3', 'JDBC', 'Servlets', 'JSP', 'MVC'
    ]
  }

  const workLog = aboutData.experience.map((exp, index) => ({
    id: index + 1,
    title: exp.title,
    company: exp.company,
    period: exp.period,
    status: 'COMPLETED',
    description: exp.description
  }))

  const educationRecords = aboutData.education.map((edu, index) => ({
    id: index + 1,
    degree: edu.degree,
    field: '',
    institution: edu.institution,
    location: 'Bengaluru',
    period: edu.period,
    gpa: edu.cgpa
  }))

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section style={{ minHeight: '100vh', backgroundColor: 'black', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', padding: '4rem 0' }}>
      {/* Matrix Background */}
      {mounted && (
        <div className="matrix-rain">
          {[...Array(20)].map((_, i) => (
            <div
              key={`about-matrix-${i}`}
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
              USER_DATABASE_v2.0.25
            </div>
            <div className="terminal-time">
              {mounted ? new Date().toLocaleTimeString() : ''}
            </div>
          </div>

          {/* Terminal Content */}
          <div className="terminal-content">
            {/* System Message */}
            <div className="terminal-text" style={{ marginBottom: '2rem' }}>
              {'> ACCESSING_USER_PROFILE...'}
              <span className="terminal-cursor"></span>
            </div>

            {/* Tab Navigation */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid rgba(0, 255, 0, 0.3)', paddingBottom: '1rem' }}>
              {systemTabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`command-line`}
                    style={{
                      background: activeTab === tab.id ? 'rgba(0, 255, 0, 0.2)' : 'rgba(0, 255, 0, 0.05)',
                      border: activeTab === tab.id ? '1px solid #00ff00' : '1px solid rgba(0, 255, 0, 0.3)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.75rem 1rem'
                    }}
                  >
                    <Icon size={14} />
                    <span style={{ color: '#00ff00', fontFamily: 'Courier New, monospace' }}>
                      {tab.label}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Tab Content */}
            {activeTab === 'profile' && (
              <div className="skill-card" style={{ padding: '2rem', marginBottom: '2rem' }}>
                <div className="terminal-text" style={{ marginBottom: '1rem', fontSize: '18px' }}>
                  {'> USER_PROFILE_DATA:'}
                </div>
                
                <div style={{ display: 'grid', gap: '1rem', marginBottom: '2rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid rgba(0, 255, 0, 0.2)' }}>
                    <span style={{ color: '#00ff00', fontFamily: 'Courier New, monospace' }}>NAME:</span>
                    <span style={{ color: '#ffffff', fontFamily: 'Courier New, monospace' }}>{userProfile.name}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid rgba(0, 255, 0, 0.2)' }}>
                    <span style={{ color: '#00ff00', fontFamily: 'Courier New, monospace' }}>TITLE:</span>
                    <span style={{ color: '#ffffff', fontFamily: 'Courier New, monospace' }}>{userProfile.title}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid rgba(0, 255, 0, 0.2)' }}>
                    <span style={{ color: '#00ff00', fontFamily: 'Courier New, monospace' }}>STATUS:</span>
                    <span style={{ 
                      padding: '0.25rem 0.75rem', 
                      background: 'rgba(0, 255, 0, 0.2)', 
                      border: '1px solid #00ff00',
                      borderRadius: '4px',
                      fontSize: '12px',
                      color: '#00ff00',
                      fontFamily: 'Courier New, monospace'
                    }}>
                      {userProfile.status}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid rgba(0, 255, 0, 0.2)' }}>
                    <span style={{ color: '#00ff00', fontFamily: 'Courier New, monospace' }}>CLEARANCE:</span>
                    <span style={{ color: '#ffffff', fontFamily: 'Courier New, monospace' }}>{userProfile.clearance}</span>
                  </div>
                </div>

                <div className="terminal-text" style={{ marginBottom: '1rem', fontSize: '14px' }}>
                  {'> DESCRIPTION:'}
                </div>
                <div style={{ 
                  padding: '1rem', 
                  background: 'rgba(0, 255, 0, 0.05)', 
                  border: '1px solid rgba(0, 255, 0, 0.3)',
                  borderRadius: '4px',
                  marginBottom: '2rem',
                  color: '#ffffff',
                  fontFamily: 'Courier New, monospace',
                  fontSize: '14px',
                  lineHeight: '1.6'
                }}>
                  <div style={{ marginBottom: '1rem' }}>
                    <strong style={{ color: '#00ff00' }}>Core Focus:</strong> Transform complex business challenges into scalable, production-ready applications that deliver real business value.
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <strong style={{ color: '#00ff00' }}>Problem-Solving:</strong> Fast learner with proven ability to master new technologies and deliver solutions under tight deadlines.
                  </div>
                  <div>
                    <strong style={{ color: '#00ff00' }}>Execution:</strong> Committed to writing clean, maintainable code and following best practices in software development.
                  </div>
                </div>

                <div className="terminal-text" style={{ marginBottom: '1rem', fontSize: '14px' }}>
                  {'> SPECIALIZATIONS:'}
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {userProfile.specializations.map((spec) => (
                    <span
                      key={spec}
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
                      [{spec}]
                    </span>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'experience' && (
              <div className="skill-card" style={{ padding: '2rem', marginBottom: '2rem' }}>
                <div className="terminal-text" style={{ marginBottom: '1rem', fontSize: '18px' }}>
                  {'> WORK_LOG_ENTRIES:'}
                </div>
                
                {workLog.map((log, index) => (
                  <div
                    key={log.id}
                    style={{
                      padding: '1.5rem',
                      border: '1px solid rgba(0, 255, 0, 0.3)',
                      borderRadius: '8px',
                      background: 'rgba(0, 255, 0, 0.05)',
                      marginBottom: '1rem',
                      animationDelay: `${index * 0.1}s`
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                      <div>
                        <div className="terminal-text" style={{ fontSize: '16px', color: '#00ff00' }}>
                          {log.title}
                        </div>
                        <div style={{ fontSize: '14px', color: '#00ff00', opacity: 0.8, fontFamily: 'Courier New, monospace' }}>
                          {log.company}
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <span style={{ 
                          padding: '0.25rem 0.5rem', 
                          background: 'rgba(0, 255, 0, 0.2)', 
                          border: '1px solid #00ff00',
                          borderRadius: '4px',
                          fontSize: '10px',
                          color: '#00ff00',
                          fontFamily: 'Courier New, monospace'
                        }}>
                          {log.status}
                        </span>
                        <span style={{ fontSize: '12px', color: '#00ff00', fontFamily: 'Courier New, monospace' }}>
                          {log.period}
                        </span>
                      </div>
                    </div>
                    <div style={{ 
                      padding: '1rem', 
                      background: 'rgba(0, 0, 0, 0.3)', 
                      borderLeft: '3px solid #00ff00',
                      fontSize: '13px',
                      color: '#ffffff',
                      fontFamily: 'Courier New, monospace'
                    }}>
                      {'$ ' + log.description}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'education' && (
              <div className="skill-card" style={{ padding: '2rem', marginBottom: '2rem' }}>
                <div className="terminal-text" style={{ marginBottom: '1rem', fontSize: '18px' }}>
                  {'> EDUCATION_RECORDS:'}
                </div>
                
                {educationRecords.map((edu, index) => (
                  <div
                    key={edu.id}
                    style={{
                      padding: '1.5rem',
                      border: '1px solid rgba(0, 255, 0, 0.3)',
                      borderRadius: '8px',
                      background: 'rgba(0, 255, 0, 0.05)',
                      marginBottom: '1rem',
                      animationDelay: `${index * 0.1}s`
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                      <div>
                        <div className="terminal-text" style={{ fontSize: '16px', color: '#00ff00' }}>
                          {edu.degree}
                        </div>
                        <div style={{ fontSize: '14px', color: '#00ff00', opacity: 0.8, fontFamily: 'Courier New, monospace' }}>
                          {edu.field}
                        </div>
                        <div style={{ fontSize: '13px', color: '#00ff00', opacity: 0.7, fontFamily: 'Courier New, monospace' }}>
                          {edu.institution} | {edu.location}
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <span style={{ 
                          padding: '0.25rem 0.5rem', 
                          background: 'rgba(0, 255, 0, 0.2)', 
                          border: '1px solid #00ff00',
                          borderRadius: '4px',
                          fontSize: '10px',
                          color: '#00ff00',
                          fontFamily: 'Courier New, monospace'
                        }}>
                          {edu.period}
                        </span>
                        <span style={{ fontSize: '12px', color: '#00ff00', fontFamily: 'Courier New, monospace' }}>
                          GPA: {edu.gpa}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Command Line Input */}
          <div className="command-line">
            <span className="command-prompt">$</span>
            <input
              type="text"
              placeholder="Type 'help' for available commands..."
              className="command-input"
              readOnly
            />
          </div>
        </div>
      </div>
    </section>
  )
}
