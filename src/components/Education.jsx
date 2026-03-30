const education = [
  { year: '2022 – Present', degree: 'B.Sc. in Computer Science & Engineering', school: 'Metropolitan University, Sylhet, Bangladesh', badge: 'Currently in 4/1 Semester', icon: '🎓' },
  { year: '2020', degree: 'Higher Secondary Certificate (HSC)', school: 'MC College, Sylhet', badge: 'GPA – 5.00', icon: '📚' },
  { year: '2018', degree: 'Secondary School Certificate (SSC)', school: 'Jalalabad Cantonment Board High School, Sylhet', badge: 'GPA – 5.00', icon: '🏫' },
]

export default function Education() {
  return (
    <section id="education" className="py-24 bg-[#f8f5f0]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="reveal">
          <div className="flex items-center gap-3 text-[#0d9488] text-xs tracking-[0.2em] uppercase font-semibold mb-3" style={{ fontFamily: 'var(--font-mono)' }}>
            <span className="block w-7 h-px bg-[#0d9488]" />
            Academic Journey
          </div>
          <h2 className="text-4xl font-extrabold text-[#0a0a0a] mb-12" style={{ fontFamily: 'var(--font-display)' }}>
            My <em className="text-[#0d9488] italic not-italic">Education</em>
          </h2>
        </div>
        <div className="relative">
          <div className="absolute left-5 top-2 bottom-2 w-px bg-[#e2ddd8]" />
          <div className="space-y-10">
            {education.map((edu) => (
              <div key={edu.degree} className="reveal flex gap-8 items-start pl-14 relative">
                <div className="absolute left-3 top-1.5 w-5 h-5 rounded-full border-2 border-[#0d9488] bg-[#f8f5f0] z-10" />
                <div className="flex-1 p-6 bg-white border border-[#e2ddd8] rounded-xl hover:border-[#0d9488] hover:shadow-lg hover:shadow-teal-900/5 hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-start justify-between flex-wrap gap-3 mb-2">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{edu.icon}</span>
                      <div>
                        <div className="text-[#0d9488] text-xs tracking-wider font-semibold mb-0.5" style={{ fontFamily: 'var(--font-mono)' }}>{edu.year}</div>
                        <h3 className="text-lg font-bold text-[#0a0a0a]" style={{ fontFamily: 'var(--font-display)' }}>{edu.degree}</h3>
                      </div>
                    </div>
                    <span className="px-3 py-1 text-xs font-medium bg-[#f0fdfa] text-[#0d9488] border border-[#ccfbf1] rounded-full whitespace-nowrap">{edu.badge}</span>
                  </div>
                  <p className="text-sm text-[#78716c] ml-11">{edu.school}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
