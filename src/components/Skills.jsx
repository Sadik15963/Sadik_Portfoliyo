const skillCategories = [
  {
    title: 'Programming Languages', icon: '⌨️',
    skills: [
      { name: 'Java', level: 80, stars: 4 },
      { name: 'JavaScript', level: 60, stars: 3 },
      { name: 'Python', level: 60, stars: 3 },
    ],
  },
  {
    title: 'Web Development', icon: '🌐',
    skills: [
      { name: 'HTML5 & CSS3', level: 80, stars: 4 },
      { name: 'React.js', level: 60, stars: 3 },
      { name: 'PHP & MySQL', level: 60, stars: 3 },
    ],
  },
  {
    title: 'Design & UX', icon: '🎨',
    skills: [
      { name: 'Figma', level: 80, stars: 4 },
      { name: 'Responsive Design', level: 80, stars: 4 },
      { name: 'UI/UX Principles', level: 80, stars: 4 },
    ],
  },
  {
    title: 'CS Concepts & Tools', icon: '🛠️',
    skills: [
      { name: 'OOP', level: 80, stars: 4 },
      { name: 'Data Structures', level: 60, stars: 3 },
      { name: 'Git & GitHub', level: 80, stars: 4 },
    ],
  },
]

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map((s) => (
        <span key={s} className={`text-xs ${s <= count ? 'text-[#5eead4]' : 'text-white/20'}`}>★</span>
      ))}
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="reveal">
          <div className="flex items-center gap-3 text-[#5eead4] text-xs tracking-[0.2em] uppercase font-semibold mb-3" style={{ fontFamily: 'var(--font-mono)' }}>
            <span className="block w-7 h-px bg-[#5eead4]" />
            Capabilities
          </div>
          <h2 className="text-4xl font-extrabold text-white mb-12" style={{ fontFamily: 'var(--font-display)' }}>
            Technical <em className="text-[#0d9488] italic not-italic">Skills</em>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((cat) => (
            <div key={cat.title} className="reveal p-6 border border-white/10 rounded-xl bg-white/5 hover:border-[#0d9488]/40 transition-all duration-300">
              <h3 className="flex items-center gap-2 text-xs font-semibold tracking-[0.15em] uppercase text-[#5eead4] mb-5 pb-3 border-b border-white/10" style={{ fontFamily: 'var(--font-mono)' }}>
                <span>{cat.icon}</span> {cat.title}
              </h3>
              <div className="space-y-4">
                {cat.skills.map((skill, i) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-sm text-white/80 font-medium">{skill.name}</span>
                      <StarRating count={skill.stars} />
                    </div>
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full rounded-full skill-bar-fill"
                        style={{ width: `${skill.level}%`, background: 'linear-gradient(90deg, #0d9488, #5eead4)', animationDelay: `${i * 0.1 + 0.2}s` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
