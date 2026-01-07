'use client'

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

const TerminalHero = () => {
  const [text, setText] = useState('')
  const [currentLine, setCurrentLine] = useState(0)
  const [glitch, setGlitch] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [currentTime, setCurrentTime] = useState('')
  const [matrixElements, setMatrixElements] = useState<Array<{id: number, left: number, top: number, delay: number, duration: number, char: string}>>([])
  const [isHovering, setIsHovering] = useState(false)
  const [typingSpeed, setTypingSpeed] = useState(40)
  const terminalRef = useRef<HTMLDivElement>(null)

  const techStack: Array<{ name: string; level: string; description: string }> = [
    { name: 'JAVA', level: 'Expert', description: 'Java 8, Lambda, Streams, Multithreading' },
    { name: 'SPRING', level: 'Expert', description: 'Core, Boot, MVC, IoC, DI' },
    { name: 'REACT', level: 'Advanced', description: 'ES6+, HTML5, CSS3, JavaScript' },
    { name: 'AWS', level: 'Advanced', description: 'EC2, S3, IAM, Lambda, ECS, EKS' },
    { name: 'DATABASES', level: 'Advanced', description: 'MySQL, JDBC, SQL' },
    { name: 'TOOLS', level: 'Proficient', description: 'Git, Maven, Eclipse, VS Code, Figma' }
  ]

  useEffect(() => {
    setMounted(true)
    setCurrentTime(new Date().toLocaleTimeString())
    
    // Generate matrix elements once when mounted
    const customChars = ['@', '#', '$', '%', '&', '*', '+', '=', '?']
    const matrix = [...Array(50)].map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 4,
      char: customChars[Math.floor(Math.random() * customChars.length)]
    }))
    setMatrixElements(matrix)
    
    // Removed floating elements for better performance and cleaner UI
    
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString())
    }, 1000)
    
    return () => clearInterval(timer)
  }, [])

  const lines = [
    '> SYSTEM INITIALIZED',
    '> PROFILE LOADED',
    '> SYSTEM READY'
  ]

  const fullText = 'HEY ! I\'M DARSHAN'
  const introText = 'SOFTWARE ENGINEER | JAVA | REACT | AWS'
  const [glitchText, setGlitchText] = useState('')
  
  // Glitch effect for the main heading
  useEffect(() => {
    if (!mounted || !text.startsWith('HELLO')) return
    
    const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?'
    let glitchInterval: NodeJS.Timeout
    
    const startGlitch = () => {
      let iterations = 0
      const maxIterations = 5 + Math.floor(Math.random() * 10)
      
      glitchInterval = setInterval(() => {
        if (iterations >= maxIterations) {
          setGlitchText('')
          clearInterval(glitchInterval)
          setTimeout(startGlitch, 2000 + Math.random() * 3000)
          return
        }
        
        const chars = fullText.split('').map((char, i) => {
          if (char === ' ') return ' '
          if (Math.random() > 0.3) return char
          return glitchChars[Math.floor(Math.random() * glitchChars.length)]
        })
        
        setGlitchText(chars.join(''))
        iterations++
      }, 50)
    }
    
    startGlitch()
    return () => clearInterval(glitchInterval)
  }, [text, mounted])

  useEffect(() => {
    if (!mounted) return
    
    if (currentLine < lines.length) {
      const timer = setTimeout(() => {
        setText(lines[currentLine])
        setCurrentLine(currentLine + 1)
      }, 800)
      return () => clearTimeout(timer)
    } else {
      // Start typing the main text
      let index = 0
      const typeInterval = setInterval(() => {
        if (index <= fullText.length) {
          setText(fullText.slice(0, index))
          index++
          // Vary typing speed for more natural effect
          setTypingSpeed(30 + Math.random() * 40)
        } else {
          clearInterval(typeInterval)
          // Trigger glitch effect
          setTimeout(() => setGlitch(true), 500)
          setTimeout(() => setGlitch(false), 1000)
        }
      }, typingSpeed)
      return () => clearInterval(typeInterval)
    }
  }, [currentLine, mounted])

  useEffect(() => {
    if (!mounted) return
    
    const handleMouseMove = (e: MouseEvent) => {
      if (terminalRef.current) {
        const rect = terminalRef.current.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width
        const y = (e.clientY - rect.top) / rect.height
        
        terminalRef.current.style.transform = `
          perspective(1000px)
          rotateY(${(x - 0.5) * 15}deg)
          rotateX(${(y - 0.5) * -15}deg)
          scale3d(${isHovering ? 1.02 : 1}, ${isHovering ? 1.02 : 1}, 1)
        `
      }
    }

    const handleMouseEnter = () => setIsHovering(true)
    const handleMouseLeave = () => {
      setIsHovering(false)
      if (terminalRef.current) {
        terminalRef.current.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)'
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    if (terminalRef.current) {
      terminalRef.current.addEventListener('mouseenter', handleMouseEnter)
      terminalRef.current.addEventListener('mouseleave', handleMouseLeave)
    }
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      if (terminalRef.current) {
        terminalRef.current.removeEventListener('mouseenter', handleMouseEnter)
        terminalRef.current.removeEventListener('mouseleave', handleMouseLeave)
      }
    }
  }, [mounted, isHovering])

  return (
    <section id="hero" style={{ minHeight: '100vh', backgroundColor: 'black', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', padding: '2rem' }}>
      {mounted && (
        <div className="matrix-rain">
          {matrixElements.map((element) => (
            <div
              key={element.id}
              className="matrix-char"
              style={{
                left: `${element.left}%`,
                top: `${element.top}%`,
                animationDelay: `${element.delay}s`,
                animationDuration: `${element.duration}s`
              }}
            >
              {element.char}
            </div>
          ))}
        </div>
      )}

      <div ref={terminalRef} style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: '90%', margin: '2rem auto', padding: '2rem' }}>
        <div className="terminal">
          <div className="terminal-header">
            <div className="terminal-dots">
              <div className="terminal-dot red"></div>
              <div className="terminal-dot yellow"></div>
              <div className="terminal-dot green"></div>
            </div>
            <div className="terminal-title">DARSHAN_OS_v2.0.25</div>
            <div className="terminal-time">{mounted ? currentTime : ''}</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div className="terminal-text" style={{ fontSize: '12px', marginBottom: '1rem', opacity: 0.8 }}>{'> NEURAL_INTERFACE_ACTIVE:'}</div>

            <div className="skill-card enhanced-skill" style={{ width: '100%', maxWidth: '900px', padding: '1.5rem', background: 'rgba(0, 255, 0, 0.03)', border: '1px solid rgba(0, 255, 0, 0.2)' }}>
              {currentLine < lines.length ? (
                <div>
                  {lines.slice(0, currentLine + 1).map((line, index) => (
                    <div key={index} className="terminal-text" style={{ fontSize: '14px', opacity: index === currentLine ? 1 : 0.7 }}>
                      {line}
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ position: 'relative' }}>
                  <div className="glitch-container" style={{ position: 'relative', display: 'inline-block' }}>
                    <div className="terminal-text" style={{ fontSize: '2.5rem', fontWeight: 'bold', letterSpacing: '2px', position: 'relative', color: '#00ff00' }}>
                      {glitchText || text}
                    </div>
                  </div>
                  {text === fullText && (
                    <>
                      <div className="terminal-text" style={{ fontSize: '1.5rem', marginTop: '1rem', color: '#95ff00ff' }}>{introText}</div>
                      
                      {/* Additional Content */}
                      <div style={{ marginTop: '2rem', textAlign: 'left' }}>
                        <div className="terminal-text" style={{ fontSize: '1rem', lineHeight: '1.6', color: '#f2f4f3ff', opacity: 0.9 }}>
                          I'm a Bengaluru-based engineer who enjoys building things that matter. I work across Spring Boot backends and React frontends to create fast, scalable, and practical solutions.
                        </div>
                        <div className="terminal-text" style={{ fontSize: '1rem', lineHeight: '1.6', color: '#f6f9f6ff', opacity: 0.9, marginTop: '1rem' }}>
                          My experience spans prediction systems, web applications, and a skill-first campus placement platform aimed at rethinking how hiring works.
                        </div>
                        <div className="terminal-text" style={{ fontSize: '1rem', lineHeight: '1.6', color: '#f2f2f2ff', opacity: 0.9, marginTop: '1rem' }}>
                          Curious, hands-on, and always learning I enjoy solving hard problems and exploring new technologies.
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      
    </section>
  )
};

export default TerminalHero;
