'use client'

import React, { useState, useEffect } from 'react'
import { FaGithub, FaLinkedin, FaEnvelope, FaTerminal, FaCode } from 'react-icons/fa'

export function Footer() {
  const [mounted, setMounted] = useState(false)
  const [systemTime, setSystemTime] = useState('')
  const networkEndpoints = [
    { icon: FaGithub, url: 'https://github.com/Darshan-git00', protocol: 'GIT_PROTOCOL', status: 'ONLINE' },
    { icon: FaLinkedin, url: 'https://www.linkedin.com/in/h-darshan/', protocol: 'SOCIAL_PROTOCOL', status: 'ACTIVE' },
    { icon: FaEnvelope, url: 'mailto:darshanprabhakar66@gmail.com', protocol: 'MAIL_PROTOCOL', status: 'ACTIVE' }
  ]

  useEffect(() => {
    setMounted(true)
    setSystemTime(new Date().toLocaleTimeString())
    const timer = setInterval(() => {
      setSystemTime(new Date().toLocaleTimeString())
    }, 1000)
    return () => clearInterval(timer)
  }, [])
    return (
    <footer style={{ 
      backgroundColor: 'black', 
      borderTop: '2px solid #00ff00',
      padding: '2rem 0',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Matrix Background */}
      {mounted && (
        <div className="matrix-rain">
          {[...Array(15)].map((_, i) => (
            <div
              key={`footer-matrix-${i}`}
              className="matrix-char"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`,
                opacity: 0.3
              }}
            >
              {String.fromCharCode(0x30A0 + Math.random() * 96)}
            </div>
          ))}
        </div>
      )}

      {/* Terminal Footer */}
      <div className="terminal" style={{ position: 'relative', zIndex: 10, maxWidth: '96rem', margin: '0 auto', padding: '0 2rem' }}>
        {/* Terminal Header */}
        <div className="terminal-header">
          <div className="terminal-dots">
            <div className="terminal-dot red"></div>
            <div className="terminal-dot yellow"></div>
            <div className="terminal-dot green"></div>
          </div>
          <div className="terminal-title">
            SYSTEM_TERMINAL_v2.0.25
          </div>
          <div className="terminal-time">
            {systemTime}
          </div>
        </div>

        {/* Terminal Content */}
        <div className="terminal-content" style={{ padding: '1.5rem 0' }}>
          {/* System Status */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr auto', 
            gap: '2rem', 
            marginBottom: '1.5rem',
            alignItems: 'center'
          }}>
            <div>
              <div className="terminal-text" style={{ fontSize: '14px', marginBottom: '0.5rem' }}>
                {'> SYSTEM_STATUS: ONLINE'}
              </div>
              <div className="terminal-text" style={{ fontSize: '12px', opacity: 0.8 }}>
                {'> DARSHAN_PRABHAKAR.EXE | FULL_STACK_ARCHITECT'}
              </div>
              <div className="terminal-text" style={{ fontSize: '12px', opacity: 0.8 }}>
                {'> BUILD_2025.01.18 | VERSION_2.0.25'}
              </div>
            </div>
            
            {/* Network Endpoints */}
            <div>
              <div className="terminal-text" style={{ fontSize: '12px', marginBottom: '0.5rem' }}>
                {'> NETWORK_ENDPOINTS:'}
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                {networkEndpoints.map((endpoint, index) => {
                  const Icon = endpoint.icon
                  return (
                    <a
                      key={endpoint.protocol}
                      href={endpoint.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="command-line"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.5rem 0.75rem',
                        background: 'rgba(0, 255, 0, 0.1)',
                        border: '1px solid rgba(0, 255, 0, 0.3)',
                        borderRadius: '6px',
                        textDecoration: 'none',
                        animationDelay: `${index * 0.1}s`
                      }}
                    >
                      <Icon size={12} style={{ color: '#00ff00' }} />
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                        <span style={{ 
                          fontSize: '10px', 
                          color: '#00ff00', 
                          opacity: 0.7, 
                          fontFamily: 'Courier New, monospace' 
                        }}>
                          {endpoint.protocol}
                        </span>
                        <span style={{ 
                          fontSize: '8px', 
                          color: '#00ff00', 
                          fontFamily: 'Courier New, monospace' 
                        }}>
                          {endpoint.status}
                        </span>
                      </div>
                    </a>
                  )
                })}
              </div>
            </div>
          </div>

          {/* System Info Line */}
          <div style={{ 
            borderTop: '1px solid rgba(0, 255, 0, 0.2)', 
            paddingTop: '1rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <div className="terminal-text" style={{ fontSize: '11px', opacity: 0.7 }}>
              {'© 2025 DARSHAN_PRABHAKAR.EXE | ALL_RIGHTS_RESERVED'}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FaCode size={12} style={{ color: '#ff0000' }} />
              <span className="terminal-text" style={{ fontSize: '11px', color: '#ff0000' }}>
                {'POWERED_BY_PASSION'}
              </span>
            </div>
          </div>

          {/* Command Line */}
          <div className="command-line" style={{ marginTop: '1rem' }}>
            <span className="command-prompt">$</span>
            <input
              type="text"
              placeholder="Type 'exit' to close terminal..."
              className="command-input"
              readOnly
              style={{ fontSize: '12px' }}
            />
          </div>
        </div>
      </div>
    </footer>
  )
}
