import { useState, useEffect } from 'react'
import sadikPhoto from '../assets/Sadik.jpeg'

const roles = ['Software Developer', 'UI/UX Designer', 'Java Engineer', 'React Developer']

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setRoleIndex((i) => (i + 1) % roles.length)
    }
    return () => clearTimeout(timeout)
  }, [displayed, deleting, roleIndex])

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden" style={{ paddingTop: '80px' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[60%] h-full opacity-40"
          style={{ background: 'radial-gradient(ellipse 70% 80% at 80% 40%, rgba(13,148,136,0.1) 0%, transparent 70%)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-30"
          style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 59px, rgba(13,148,136,0.08) 59px, rgba(13,148,136,0.08) 60px), repeating-linear-gradient(90deg, transparent, transparent 59px, rgba(13,148,136,0.08) 59px, rgba(13,148,136,0.08) 60px)' }} />
      </div>

      <div className="max-w-6xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div>
          <div className="flex items-center gap-3 mb-5 text-[#0d9488] text-xs tracking-[0.2em] uppercase font-semibold" style={{ fontFamily: 'var(--font-mono)' }}>
            <span className="block w-8 h-px bg-[#0d9488]" />
            Computer Science & Engineering
          </div>

          <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight mb-5 text-[#0a0a0a]" style={{ fontFamily: 'var(--font-display)' }}>
            Mohammad<br />
            <span className="text-[#0d9488] italic">Sadikul</span><br />
            Islam
          </h1>

          <div className="text-lg text-[#78716c] mb-6 h-7 flex items-center gap-1" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.95rem' }}>
            <span className="text-[#0d9488]">&gt;</span>
            <span className="ml-2">{displayed}</span>
            <span className="blink text-[#0d9488] text-xl">|</span>
          </div>

          <p className="text-[#78716c] leading-relaxed max-w-md mb-8 text-[0.95rem] font-light">
            Passionate about building modern web applications and impactful digital solutions. Based in Sylhet, Bangladesh 🇧🇩
          </p>

          <div className="flex flex-wrap gap-3">
            <a href="#projects" className="px-6 py-3 bg-[#0d9488] text-white text-sm font-semibold tracking-wide rounded-lg hover:bg-[#0f766e] transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-teal-900/20">
              View Projects
            </a>
            <a href="#contact" className="px-6 py-3 border border-[#e2ddd8] text-[#0a0a0a] text-sm font-semibold tracking-wide rounded-lg hover:border-[#0d9488] hover:text-[#0d9488] transition-all duration-200 hover:-translate-y-0.5">
              Contact Me
            </a>
            <a href="https://github.com/Sadik15963" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-[#0a0a0a] text-white text-sm font-semibold tracking-wide rounded-lg hover:bg-[#1a1a1a] transition-all duration-200 hover:-translate-y-0.5">
              GitHub ↗
            </a>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="relative float">
            <div className="absolute -top-4 -right-4 w-full h-full border-2 border-[#0d9488] rounded-2xl z-0" />
            <div className="relative z-10 rounded-2xl overflow-hidden w-72 h-80 lg:w-80 lg:h-96">
              <img src={sadikPhoto} alt="Mohammad Sadikul Islam" className="w-full h-full object-cover object-top" />
              <div className="absolute bottom-4 left-4 right-4 bg-[#0a0a0a]/80 backdrop-blur-md rounded-xl p-3 border border-white/10">
                <div className="text-[#5eead4] text-xs tracking-widest uppercase mb-0.5" style={{ fontFamily: 'var(--font-mono)' }}>Currently</div>
                <div className="text-white text-sm font-semibold">4/1 Semester · CSE</div>
                <div className="text-white/50 text-xs">Metropolitan University, Sylhet</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[#78716c] text-[0.6rem] tracking-[0.2em] uppercase" style={{ fontFamily: 'var(--font-mono)' }}>Scroll</span>
        <div className="w-px h-10 bg-[#78716c] animate-bounce" />
      </div>
    </section>
  )
}
