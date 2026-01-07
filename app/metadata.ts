import { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    default: 'Darshan Prabhakar - Full Stack Developer',
    template: '%s | Darshan Prabhakar'
  },
  description: 'Innovative Full Stack Developer specializing in Java, Spring Boot, React, and AWS. Building scalable web applications with modern architectures and clean code practices.',
  keywords: [
    'Full Stack Developer',
    'Java Developer',
    'Spring Boot',
    'React Developer',
    'AWS Cloud',
    'Web Development',
    'Backend Developer',
    'Frontend Developer',
    'Software Engineer',
    'Portfolio',
    'Darshan Prabhakar'
  ],
  authors: [{ name: 'Darshan Prabhakar' }],
  creator: 'Darshan Prabhakar',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://darshan-portfolio.vercel.app',
    title: 'Darshan Prabhakar - Full Stack Developer',
    description: 'Innovative Full Stack Developer specializing in Java, Spring Boot, React, and cloud technologies.',
    siteName: 'Darshan Prabhakar Portfolio',
    images: [
      {
        url: '/Images/user.png',
        width: 1200,
        height: 630,
        alt: 'Darshan Prabhakar - Full Stack Developer'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Darshan Prabhakar - Full Stack Developer',
    description: 'Innovative Full Stack Developer specializing in Java, Spring Boot, React, and cloud technologies.',
    images: ['/Images/user.png'],
    creator: '@darshan_dev'
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code'
  },
  alternates: {
    canonical: 'https://darshan-portfolio.vercel.app'
  }
}
