'use client'

import React, { useState, useEffect, useRef } from 'react'
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaPaperPlane, FaTerminal } from 'react-icons/fa'

export function ContactSection() {
  const [mounted, setMounted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const terminalRef = useRef<HTMLDivElement>(null)

  const contactChannels = [
    {
      icon: FaEnvelope,
      protocol: 'EMAIL_PROTOCOL',
      address: 'darshanprabhakar66@gmail.com',
      status: 'ACTIVE',
      href: 'mailto:darshanprabhakar66@gmail.com'
    },
    {
      icon: FaPhone,
      protocol: 'VOICE_CHANNEL',
      address: '+91 9902215280',
      status: 'AVAILABLE',
      href: 'tel:+919902215280'
    },
    {
      icon: FaMapMarkerAlt,
      protocol: 'LOCATION_DATA',
      address: 'Bengaluru, India',
      status: 'STATIC',
      href: '#'
    }
  ]

  const networkNodes = [
    { icon: FaGithub, url: 'https://github.com/Darshan-git00', label: 'GITHUB' },
    { icon: FaLinkedin, url: 'https://www.linkedin.com/in/h-darshan/', label: 'LINKEDIN' }
  ]

  const validateTransmission = () => {
    const newErrors: { [key: string]: string } = {}

    if (!formData.name.trim()) {
      newErrors.name = 'NAME_FIELD_REQUIRED'
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'NAME_MIN_LENGTH_2'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'EMAIL_FIELD_REQUIRED'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'INVALID_EMAIL_FORMAT'
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'SUBJECT_FIELD_REQUIRED'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'MESSAGE_FIELD_REQUIRED'
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'MESSAGE_MIN_LENGTH_10'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const transmitMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateTransmission()) return

    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      // Simulate transmission protocol
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      setSubmitStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
      setErrors({})
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section style={{ minHeight: '100vh', backgroundColor: 'black', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', padding: '4rem 0' }}>
      {/* Matrix Background */}
      {mounted && (
        <div className="matrix-rain">
          {[...Array(35)].map((_, i) => (
            <div
              key={`contact-matrix-${i}`}
              className="matrix-char"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            >
              {(() => {
  const customChars = ['@', '#', '$', '%', '&', '*', '+', '=', '?']
  return customChars[Math.floor(Math.random() * customChars.length)]
})()}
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
              COMMUNICATION_TERMINAL_v2.0.25
            </div>
            <div className="terminal-time">
              {mounted ? new Date().toLocaleTimeString() : ''}
            </div>
          </div>

          {/* Terminal Content */}
          <div className="terminal-content">
            {/* System Message */}
            <div className="terminal-text" style={{ marginBottom: '2rem' }}>
              {'> INITIALIZING_COMMUNICATION_PROTOCOLS...'}
              <span className="terminal-cursor"></span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
              {/* Contact Channels */}
              <div>
                <div className="terminal-text" style={{ marginBottom: '1rem', fontSize: '16px' }}>
                  {'> AVAILABLE_CHANNELS:'}
                </div>
                {contactChannels.map((channel, index) => (
                  <a
                    key={channel.protocol}
                    href={channel.href}
                    className="skill-card"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '1rem',
                      border: '1px solid rgba(0, 255, 0, 0.3)',
                      borderRadius: '8px',
                      background: 'rgba(0, 255, 0, 0.05)',
                      marginBottom: '1rem',
                      textDecoration: 'none',
                      animationDelay: `${index * 0.1}s`
                    }}
                  >
                    {React.createElement(channel.icon, { 
                      size: 16, 
                      style: { color: '#00ff00' } 
                    })}
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '12px', color: '#00ff00', opacity: 0.7, fontFamily: 'Courier New, monospace' }}>
                        {channel.protocol}
                      </div>
                      <div style={{ fontSize: '14px', color: '#ffffff', fontFamily: 'Courier New, monospace' }}>
                        {channel.address}
                      </div>
                    </div>
                    <div style={{ 
                      padding: '0.25rem 0.5rem', 
                      background: 'rgba(0, 255, 0, 0.2)', 
                      border: '1px solid #00ff00',
                      borderRadius: '4px',
                      fontSize: '10px',
                      color: '#00ff00',
                      fontFamily: 'Courier New, monospace'
                    }}>
                      {channel.status}
                    </div>
                  </a>
                ))}
              </div>

              {/* Network Nodes */}
              <div>
                <div className="terminal-text" style={{ marginBottom: '1rem', fontSize: '16px' }}>
                  {'> NETWORK_NODES:'}
                </div>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                  {networkNodes.map((node, index) => {
                    const Icon = node.icon
                    return (
                      <a
                        key={node.label}
                        href={node.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="command-line"
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          padding: '0.75rem 1rem',
                          background: 'rgba(0, 255, 0, 0.1)',
                          border: '1px solid rgba(0, 255, 0, 0.5)',
                          borderRadius: '8px',
                          textDecoration: 'none',
                          animationDelay: `${index * 0.1}s`
                        }}
                      >
                        <Icon size={16} style={{ color: '#00ff00' }} />
                        <span style={{ color: '#00ff00', fontFamily: 'Courier New, monospace', fontSize: '12px' }}>
                          {node.label}
                        </span>
                      </a>
                    )
                  })}
                </div>

                {/* Resume Download */}
                <div className="terminal-text" style={{ marginBottom: '1rem', fontSize: '14px' }}>
                  {'> DOWNLOAD_CREDENTIALS:'}
                </div>
                <a
                  href="Images\Darshan's Resume.pdf" 
                  download
                  className="command-line"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.75rem 1.5rem',
                    background: 'rgba(0, 255, 0, 0.1)',
                    border: '1px solid rgba(0, 255, 0, 0.5)',
                    borderRadius: '8px',
                    textDecoration: 'none'
                  }}
                >
                  <FaPaperPlane size={14} style={{ color: '#00ff00' }} />
                  <span style={{ color: '#00ff00', fontFamily: 'Courier New, monospace' }}>
                    DOWNLOAD RESUME
                  </span>
                </a>
              </div>
            </div>

            {/* Message Transmission Form */}
            <div className="skill-card" style={{ padding: '2rem', marginBottom: '2rem' }}>
              <div className="terminal-text" style={{ marginBottom: '1rem', fontSize: '18px' }}>
                {'> TRANSMIT_MESSAGE:'}
              </div>

              <form onSubmit={transmitMessage} style={{ display: 'grid', gap: '1rem' }}>
                <div>
                  <div className="terminal-text" style={{ fontSize: '12px', marginBottom: '0.5rem' }}>
                    {'> SENDER_NAME:'}
                  </div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="command-input"
                    placeholder="Enter sender identifier..."
                    disabled={isSubmitting}
                    style={{ 
                      width: '100%', 
                      background: 'rgba(0, 0, 0, 0.5)', 
                      border: errors.name ? '1px solid #ff0000' : '1px solid rgba(0, 255, 0, 0.3)',
                      color: '#00ff00',
                      fontFamily: 'Courier New, monospace',
                      padding: '0.75rem'
                    }}
                  />
                  {errors.name && (
                    <div style={{ color: '#ff0000', fontSize: '12px', marginTop: '0.25rem', fontFamily: 'Courier New, monospace' }}>
                      {'! ' + errors.name}
                    </div>
                  )}
                </div>

                <div>
                  <div className="terminal-text" style={{ fontSize: '12px', marginBottom: '0.5rem' }}>
                    {'> RETURN_ADDRESS:'}
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="command-input"
                    placeholder="sender@domain.com"
                    disabled={isSubmitting}
                    style={{ 
                      width: '100%', 
                      background: 'rgba(0, 0, 0, 0.5)', 
                      border: errors.email ? '1px solid #ff0000' : '1px solid rgba(0, 255, 0, 0.3)',
                      color: '#00ff00',
                      fontFamily: 'Courier New, monospace',
                      padding: '0.75rem'
                    }}
                  />
                  {errors.email && (
                    <div style={{ color: '#ff0000', fontSize: '12px', marginTop: '0.25rem', fontFamily: 'Courier New, monospace' }}>
                      {'! ' + errors.email}
                    </div>
                  )}
                </div>

                <div>
                  <div className="terminal-text" style={{ fontSize: '12px', marginBottom: '0.5rem' }}>
                    {'> MESSAGE_SUBJECT:'}
                  </div>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="command-input"
                    placeholder="Enter transmission subject..."
                    disabled={isSubmitting}
                    style={{ 
                      width: '100%', 
                      background: 'rgba(0, 0, 0, 0.5)', 
                      border: errors.subject ? '1px solid #ff0000' : '1px solid rgba(0, 255, 0, 0.3)',
                      color: '#00ff00',
                      fontFamily: 'Courier New, monospace',
                      padding: '0.75rem'
                    }}
                  />
                  {errors.subject && (
                    <div style={{ color: '#ff0000', fontSize: '12px', marginTop: '0.25rem', fontFamily: 'Courier New, monospace' }}>
                      {'! ' + errors.subject}
                    </div>
                  )}
                </div>

                <div>
                  <div className="terminal-text" style={{ fontSize: '12px', marginBottom: '0.5rem' }}>
                    {'> MESSAGE_BODY:'}
                  </div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="command-input"
                    placeholder="Type your message here..."
                    disabled={isSubmitting}
                    style={{ 
                      width: '100%', 
                      background: 'rgba(0, 0, 0, 0.5)', 
                      border: errors.message ? '1px solid #ff0000' : '1px solid rgba(0, 255, 0, 0.3)',
                      color: '#00ff00',
                      fontFamily: 'Courier New, monospace',
                      padding: '0.75rem',
                      resize: 'none'
                    }}
                  />
                  {errors.message && (
                    <div style={{ color: '#ff0000', fontSize: '12px', marginTop: '0.25rem', fontFamily: 'Courier New, monospace' }}>
                      {'! ' + errors.message}
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="command-line"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    padding: '1rem',
                    background: isSubmitting ? 'rgba(255, 0, 0, 0.2)' : 'rgba(0, 255, 0, 0.1)',
                    border: isSubmitting ? '1px solid #ff0000' : '1px solid rgba(0, 255, 0, 0.5)',
                    borderRadius: '8px',
                    cursor: isSubmitting ? 'not-allowed' : 'pointer',
                    fontFamily: 'Courier New, monospace',
                    fontSize: '14px'
                  }}
                >
                  {isSubmitting ? (
                    <>
                      <div style={{ 
                        width: '16px', 
                        height: '16px', 
                        border: '2px solid #ff0000', 
                        borderTop: '2px solid transparent',
                        borderRadius: '50%',
                        animation: 'spin 1s linear infinite'
                      }} />
                      <span style={{ color: '#ff0000' }}>TRANSMITTING...</span>
                    </>
                  ) : (
                    <>
                      <FaPaperPlane size={14} style={{ color: '#00ff00' }} />
                      <span style={{ color: '#00ff00' }}>TRANSMIT_MESSAGE</span>
                    </>
                  )}
                </button>
              </form>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <div style={{ 
                  marginTop: '1rem',
                  padding: '1rem', 
                  background: 'rgba(0, 255, 0, 0.1)', 
                  border: '1px solid #00ff00',
                  borderRadius: '8px',
                  textAlign: 'center'
                }}>
                  <div style={{ color: '#00ff00', fontFamily: 'Courier New, monospace', fontSize: '14px' }}>
                    {'> TRANSMISSION_SUCCESSFUL'}
                  </div>
                  <div style={{ color: '#00ff00', opacity: 0.8, fontFamily: 'Courier New, monospace', fontSize: '12px', marginTop: '0.5rem' }}>
                    {'Message received. Awaiting response...'}
                  </div>
                </div>
              )}

              {submitStatus === 'error' && (
                <div style={{ 
                  marginTop: '1rem',
                  padding: '1rem', 
                  background: 'rgba(255, 0, 0, 0.1)', 
                  border: '1px solid #ff0000',
                  borderRadius: '8px',
                  textAlign: 'center'
                }}>
                  <div style={{ color: '#ff0000', fontFamily: 'Courier New, monospace', fontSize: '14px' }}>
                    {'> TRANSMISSION_FAILED'}
                  </div>
                  <div style={{ color: '#ff0000', opacity: 0.8, fontFamily: 'Courier New, monospace', fontSize: '12px', marginTop: '0.5rem' }}>
                    {'Connection timeout. Please retry transmission.'}
                  </div>
                </div>
              )}
            </div>

            {/* Command Line */}
            <div className="command-line">
              <span className="command-prompt">$</span>
              <input
                type="text"
                placeholder="Type 'help' for available commands..."
                className="command-input"
                readOnly
              />
            </div>

            {/* Strong CTA Section */}
            <div className="skill-card" style={{ 
              padding: '2rem', 
              marginTop: '2rem', 
              background: 'rgba(0, 255, 0, 0.1)', 
              border: '2px solid #00ff00',
              textAlign: 'center',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(45deg, transparent, rgba(0, 255, 0, 0.05), transparent)',
                animation: 'shimmer 3s ease-in-out infinite'
              }} />
              
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div className="terminal-text" style={{ fontSize: '20px', marginBottom: '1rem', color: '#00ff00' }}>
                  {'> READY_TO_COLLABORATE?'}
                </div>
                <div style={{ 
                  fontSize: '16px', 
                  color: '#ffffff', 
                  marginBottom: '1.5rem', 
                  fontFamily: 'Courier New, monospace',
                  lineHeight: '1.6'
                }}>
                  I'm actively seeking opportunities where I can apply my full-stack development skills 
                  to build innovative solutions. Let's discuss how my expertise in Java, Spring Boot, and modern web technologies 
                  can contribute to your team's success.
                </div>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="command-line"
                    style={{
                      padding: '1rem 2rem',
                      background: 'rgba(0, 255, 0, 0.2)',
                      border: '2px solid #00ff00',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontFamily: 'Courier New, monospace',
                      fontSize: '16px',
                      fontWeight: 'bold',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(0, 255, 0, 0.3)'
                      e.currentTarget.style.transform = 'translateY(-3px)'
                      e.currentTarget.style.boxShadow = '0 5px 20px rgba(0, 255, 0, 0.4)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(0, 255, 0, 0.2)'
                      e.currentTarget.style.transform = 'translateY(0)'
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                  >
                    START_CONVERSATION
                  </button>
                  <a
                    href="Images\Darshan's Resume.pdf"
                    download
                    className="command-line"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '1rem 2rem',
                      background: 'rgba(0, 255, 0, 0.05)',
                      border: '1px solid rgba(0, 255, 0, 0.5)',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontFamily: 'Courier New, monospace',
                      fontSize: '16px',
                      textDecoration: 'none',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(0, 255, 0, 0.15)'
                      e.currentTarget.style.borderColor = '#00ff00'
                      e.currentTarget.style.transform = 'translateY(-3px)'
                      e.currentTarget.style.boxShadow = '0 5px 20px rgba(0, 255, 0, 0.3)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(0, 255, 0, 0.05)'
                      e.currentTarget.style.borderColor = 'rgba(0, 255, 0, 0.5)'
                      e.currentTarget.style.transform = 'translateY(0)'
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                  >
                    <FaPaperPlane size={16} style={{ color: '#00ff00' }} />
                   <a href="/Images/Darshan's Resume.pdf" style={{ color: '#00ff00' }}>
  DOWNLOAD RESUME
</a>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
