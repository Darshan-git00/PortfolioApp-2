import './globals.css'

export const metadata = {
  title: 'DARSHAN.EXE - Full Stack Architect',
  description: 'Revolutionary Full Stack Architect building next-gen applications with Java, Spring Boot, React, and AWS. Enter the matrix.',
  keywords: ['Full Stack Architect', 'Java', 'Spring Boot', 'React', 'AWS', 'Cyberpunk Portfolio'],
  openGraph: {
    title: 'DARSHAN.EXE - Terminal Portfolio',
    description: 'Revolutionary Full Stack Architect',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning style={{ scrollBehavior: 'smooth' }}>
      <body className="bg-black text-green-400 font-mono">
        {children}
      </body>
    </html>
  )
}
