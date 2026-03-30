export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-3">
        <span className="text-white/30 text-xs tracking-widest" style={{ fontFamily: 'var(--font-mono)' }}>
          © {year} Mohammad Sadikul Islam
        </span>
        <span className="text-white/30 text-xs" style={{ fontFamily: 'var(--font-mono)' }}>
          Built with React + Tailwind CSS · Sylhet 🇧🇩
        </span>
        <a href="https://github.com/Sadik15963" target="_blank" rel="noopener noreferrer"
          className="text-[#5eead4] text-xs hover:text-[#0d9488] transition-colors" style={{ fontFamily: 'var(--font-mono)' }}>
          github.com/Sadik15963 ↗
        </a>
      </div>
    </footer>
  )
}
