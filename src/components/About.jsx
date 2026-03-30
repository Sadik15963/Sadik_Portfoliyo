const stats = [
  { num: '2+', label: 'Projects Built' },
  { num: '5+', label: 'Technologies' },
  { num: 'GPA 5', label: 'SSC & HSC' },
  { num: '2026', label: 'Grad. Year' },
]

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="reveal">
            <div className="flex items-center gap-3 text-[#0d9488] text-xs tracking-[0.2em] uppercase font-semibold mb-3" style={{ fontFamily: 'var(--font-mono)' }}>
              <span className="block w-7 h-px bg-[#0d9488]" />
              Who I Am
            </div>
            <h2 className="text-4xl font-extrabold leading-tight text-[#0a0a0a] mb-6" style={{ fontFamily: 'var(--font-display)' }}>
              Crafting <em className="text-[#0d9488] not-italic italic">digital</em><br />experiences
            </h2>
            <div className="space-y-4 text-[#78716c] leading-relaxed text-sm font-light">
              <p>I'm a Computer Science & Engineering student at Metropolitan University, Sylhet, passionate about building modern, impactful web applications. I thrive at the intersection of clean code and beautiful design.</p>
              <p>My journey spans Java development, frontend engineering with React, UI/UX design in Figma, backend scripting with PHP & MySQL, and exploring machine learning with Python.</p>
              <p>When I'm not coding, I'm constantly learning — staying up-to-date with the latest in web technologies and AI to bring fresh ideas to every project.</p>
            </div>
          </div>

          <div className="reveal">
            <div className="grid grid-cols-2 gap-4">
              {stats.map(({ num, label }) => (
                <div key={label} className="group p-6 border border-[#e2ddd8] rounded-xl bg-[#f8f5f0] hover:border-[#0d9488] hover:-translate-y-1 transition-all duration-300">
                  <span className="block text-3xl font-extrabold text-[#0d9488] mb-1" style={{ fontFamily: 'var(--font-display)' }}>{num}</span>
                  <span className="text-xs text-[#78716c] tracking-wide">{label}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 p-5 border border-[#e2ddd8] rounded-xl bg-[#f8f5f0]">
              <h3 className="text-xs font-semibold tracking-widest uppercase text-[#0d9488] mb-3" style={{ fontFamily: 'var(--font-mono)' }}>Interests</h3>
              <div className="flex flex-wrap gap-2">
                {['Java Dev', 'Web Dev', 'UI/UX Design', 'AI & ML', 'Open Source', 'Problem Solving'].map((t) => (
                  <span key={t} className="px-3 py-1 text-xs bg-white border border-[#e2ddd8] rounded-full text-[#78716c] hover:border-[#0d9488] hover:text-[#0d9488] transition-colors">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
