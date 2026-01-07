'use client'

import React, { useState, useEffect, useRef } from 'react'
import { FaServer, FaLaptopCode, FaCloud, FaDatabase, FaTerminal } from 'react-icons/fa'

export function SkillsSection() {
  const [mounted, setMounted] = useState(false)
  const [currentSkill, setCurrentSkill] = useState(0)
  const [hoveredSkill, setHoveredSkill] = useState<number | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const terminalRef = useRef<HTMLDivElement>(null)
  const skillModules = [
    {
      category: 'BACKEND_DEVELOPMENT',
      icon: FaServer,
      status: 'EXPERT',
      version: 'v2.5.0',
      skills: [
        { name: 'JAVA_8', proficiency: 95, status: 'EXPERT' },
        { name: 'SPRING_CORE', proficiency: 90, status: 'EXPERT' },
        { name: 'SPRING_BOOT', proficiency: 85, status: 'ADVANCED' },
        { name: 'SPRING_MVC', proficiency: 80, status: 'ADVANCED' },
        { name: 'JDBC_DATABASE_CONNECTIVITY', proficiency: 85, status: 'ADVANCED' },
        { name: 'REST_API_DESIGN', proficiency: 80, status: 'ADVANCED' }
      ]
    },
    {
      category: 'FRONTEND_DEVELOPMENT',
      icon: FaLaptopCode,
      status: 'ADVANCED',
      version: 'v3.1.2',
      skills: [
        { name: 'REACT_JS', proficiency: 75, status: 'ADVANCED' },
        { name: 'JAVASCRIPT_ES6+', proficiency: 85, status: 'ADVANCED' },
        { name: 'HTML5_CSS3', proficiency: 90, status: 'ADVANCED' },
        { name: 'JSP_SERVLETS', proficiency: 80, status: 'ADVANCED' },
        { name: 'JSP_MVC_PATTERN', proficiency: 75, status: 'ADVANCED' }
      ]
    },
    {
      category: 'CLOUD_PLATFORMS',
      icon: FaCloud,
      status: 'DEPLOYED',
      version: 'v1.8.0',
      skills: [
        { name: 'AWS_EC2', proficiency: 80, status: 'ADVANCED' },
        { name: 'AWS_S3', proficiency: 75, status: 'ADVANCED' },
        { name: 'AWS_LAMBDA', proficiency: 70, status: 'INTERMEDIATE' },
        { name: 'AWS_IAM', proficiency: 75, status: 'ADVANCED' }
      ]
    },
    {
      category: 'DATABASES',
      icon: FaDatabase,
      status: 'OPTIMIZED',
      version: 'v2.2.1',
      skills: [
        { name: 'SQL_MYSQL', proficiency: 85, status: 'ADVANCED' },
        { name: 'MONGODB', proficiency: 70, status: 'INTERMEDIATE' },
        { name: 'DATABASE_DESIGN', proficiency: 80, status: 'ADVANCED' }
      ]
    },
    {
      category: 'TOOLS_DEVOPS',
      icon: FaTerminal,
      status: 'ACTIVE',
      version: 'v2.5.0',
      skills: [
        { name: 'GIT_VERSION_CONTROL', proficiency: 90, status: 'ADVANCED' },
        { name: 'MAVEN_BUILD_TOOL', proficiency: 85, status: 'ADVANCED' },
        { name: 'ECLIPSE_IDE', proficiency: 80, status: 'ADVANCED' },
        { name: 'VS_CODE', proficiency: 85, status: 'ADVANCED' }
      ]
    }
  ]

  useEffect(() => {
    setMounted(true)
    const interval = setInterval(() => {
      setCurrentSkill((prev) => (prev + 1) % skillModules.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section style={{ minHeight: '100vh', backgroundColor: 'black', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', padding: '4rem 0' }}>
      {/* Matrix Background */}
      {mounted && (
        <div className="matrix-rain">
          {[...Array(25)].map((_, i) => (
            <div
              key={`skill-matrix-${i}`}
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
              SKILLS_MATRIX_v2.0.25
            </div>
            <div className="terminal-time">
              {mounted ? new Date().toLocaleTimeString() : ''}
            </div>
          </div>

          {/* Terminal Content */}
          <div className="terminal-content">
            {/* System Message */}
            <div className="terminal-text" style={{ marginBottom: '2rem' }}>
              {'> ANALYZING_SKILL_MODULES...'}
              <span className="terminal-cursor"></span>
            </div>

            {/* Current Module Display */}
            <div 
              className="skill-card enhanced-skill"
              style={{ 
                marginBottom: '2rem', 
                padding: '1.5rem',
                position: 'relative',
                overflow: 'hidden',
                cursor: 'pointer',
                transform: hoveredSkill !== null ? 'scale(1.02)' : 'scale(1)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
              onMouseEnter={() => setHoveredSkill(currentSkill)}
              onMouseLeave={() => setHoveredSkill(null)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  {React.createElement(skillModules[currentSkill].icon, { 
                    size: 24, 
                    style: { color: '#00ff00' } 
                  })}
                  <div>
                    <div className="terminal-text" style={{ fontSize: '18px', color: '#00ff00' }}>
                      {skillModules[currentSkill].category}
                    </div>
                    <div style={{ fontSize: '12px', color: '#00ff00', opacity: 0.7, fontFamily: 'Courier New, monospace' }}>
                      VERSION: {skillModules[currentSkill].version} | STATUS: {skillModules[currentSkill].status}
                    </div>
                  </div>
                </div>
              </div>

              {/* Skill Bars */}
              <div style={{ display: 'grid', gap: '1rem' }}>
                {skillModules[currentSkill].skills.map((skill, index) => (
                  <div 
                    key={skill.name} 
                    style={{ 
                      animationDelay: `${index * 0.1}s`,
                      opacity: hoveredSkill === currentSkill ? 1 : 0.9,
                      transform: hoveredSkill === currentSkill ? 'translateX(5px)' : 'translateX(0)',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <span style={{ color: '#00ff00', fontFamily: 'Courier New, monospace', fontSize: '14px' }}>
                        {skill.name}
                      </span>
                      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <span style={{ 
                          padding: '0.25rem 0.5rem', 
                          background: 'rgba(0, 255, 0, 0.2)', 
                          border: '1px solid #00ff00',
                          borderRadius: '4px',
                          fontSize: '10px',
                          color: '#00ff00',
                          fontFamily: 'Courier New, monospace'
                        }}>
                          {skill.status}
                        </span>
                        <span style={{ color: '#00ff00', fontFamily: 'Courier New, monospace', fontSize: '14px' }}>
                          {skill.proficiency}%
                        </span>
                      </div>
                    </div>
                    <div style={{ 
                      width: '100%', 
                      height: '8px', 
                      background: 'rgba(0, 255, 0, 0.1)', 
                      border: '1px solid rgba(0, 255, 0, 0.3)',
                      borderRadius: '4px',
                      overflow: 'hidden',
                      position: 'relative'
                    }}>
                      <div style={{
                        width: hoveredSkill === currentSkill ? `${skill.proficiency}%` : '0%',
                        height: '100%',
                        background: 'linear-gradient(90deg, #00ff00, #00cc00)',
                        borderRadius: '4px',
                        transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)',
                        boxShadow: hoveredSkill === currentSkill ? '0 0 15px rgba(0, 255, 0, 0.6)' : '0 0 10px rgba(0, 255, 0, 0.5)',
                        position: 'relative'
                      }}>
                        <div style={{
                          position: 'absolute',
                          top: 0,
                          right: 0,
                          width: '20px',
                          height: '100%',
                          background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3))',
                          animation: 'slide-right 2s ease-in-out infinite'
                        }} />
                      </div>
                    </div>
                  {/* Hover Effect Overlay */}
                  {hoveredSkill === index && (
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: 'linear-gradient(45deg, transparent, rgba(0, 255, 0, 0.03), transparent)',
                      pointerEvents: 'none',
                      animation: 'shimmer 1s ease-in-out infinite'
                    }} />
                  )}
                </div>
              ))}
            </div>

            {/* All Modules Overview */}
            <div className="terminal-text" style={{ marginBottom: '1rem' }}>
              {'> ALL_MODULES_STATUS:'}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
              {skillModules.map((module, index) => (
                <div
                  key={module.category}
                  className="skill-card enhanced-skill"
                  style={{
                    padding: '1rem',
                    cursor: 'pointer',
                    border: currentSkill === index ? '2px solid #00ff00' : '1px solid rgba(0, 255, 0, 0.3)',
                    background: currentSkill === index ? 'rgba(0, 255, 0, 0.1)' : hoveredSkill === index ? 'rgba(0, 255, 0, 0.08)' : 'rgba(0, 255, 0, 0.05)',
                    animationDelay: `${index * 0.1}s`,
                    transform: hoveredSkill === index ? 'translateY(-3px) scale(1.03)' : currentSkill === index ? 'translateY(-2px) scale(1.01)' : 'translateY(0) scale(1)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  onClick={() => {
                    setCurrentSkill(index)
                    setIsAnimating(true)
                    setTimeout(() => setIsAnimating(false), 500)
                  }}
                  onMouseEnter={() => setHoveredSkill(index)}
                  onMouseLeave={() => setHoveredSkill(null)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                    {React.createElement(module.icon, { 
                      size: 16, 
                      style: { color: '#00ff00' } 
                    })}
                    <div style={{ color: '#00ff00', fontFamily: 'Courier New, monospace', fontSize: '14px' }}>
                      {module.category}
                    </div>
                  </div>
                  <div style={{ fontSize: '11px', color: '#00ff00', opacity: 0.7, fontFamily: 'Courier New, monospace' }}>
                    {module.version} | {module.status}
                  </div>
                  <div style={{ display: 'flex', gap: '0.25rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                    {module.skills.slice(0, 3).map((skill) => (
                      <span
                        key={skill.name}
                        style={{
                          padding: '0.125rem 0.375rem',
                          background: 'rgba(0, 255, 0, 0.1)',
                          border: '1px solid rgba(0, 255, 0, 0.3)',
                          borderRadius: '2px',
                          fontSize: '10px',
                          color: '#00ff00',
                          fontFamily: 'Courier New, monospace'
                        }}
                      >
                        {skill.name.split('_')[0]}
                      </span>
                    ))}
                  </div>
                  
                  {/* Hover Effect Overlay */}
                  {hoveredSkill === index && (
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: 'linear-gradient(45deg, transparent, rgba(0, 255, 0, 0.03), transparent)',
                      pointerEvents: 'none',
                      animation: 'shimmer 1s ease-in-out infinite'
                    }} />
                  )}
                </div>
              ))}
            </div>

            {/* System Info */}
            <div className="terminal-text" style={{ marginBottom: '1rem', fontSize: '14px', opacity: 0.8 }}>
              {'> SYSTEM_INTEGRITY: 98.7% | MODULES_LOADED: 4/4 | LAST_UPDATE: ' + new Date().toLocaleDateString()}
            </div>

            {/* Command Line */}
            <div className="command-line">
              <span className="command-prompt">$</span>
              <input
                type="text"
                placeholder="Type 'skills --details' for more information..."
                className="command-input"
                readOnly
              />
            </div>
          </div>
        </div>
      </div>
    </div>
    </section>
  )
}
