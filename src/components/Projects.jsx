const projects = [
  {
    emoji: '☕',
    title: 'Coffee Shop Management System',
    description: 'A Java-based application to manage coffee shop operations — ordering items, calculating bills, and handling menu selections. Built with clean OOP architecture demonstrating structured, efficient design.',
    tags: ['Java', 'OOP', 'Multithreading', 'Exception Handling'],
    github: 'https://github.com/Sadik15963/Shop',
    bg: '#fff7ed',
  },
  {
    emoji: '📸',
    title: 'Photography Club Platform',
    description: 'A full-stack web platform for photographers to share work, join events, and connect with a creative community. Features photo uploads, event management, and a personalized user dashboard.',
    tags: ['HTML/CSS', 'JavaScript', 'PHP', 'MySQL', 'PDO', 'Git'],
    github: 'https://github.com/Sadik15963/Photography_club',
    bg: '#f0fdfa',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="reveal">
          <div className="flex items-center gap-3 text-[#0d9488] text-xs tracking-[0.2em] uppercase font-semibold mb-3" style={{ fontFamily: 'var(--font-mono)' }}>
            <span className="block w-7 h-px bg-[#0d9488]" />
            My Work
          </div>
          <h2 className="text-4xl font-extrabold text-[#0a0a0a] mb-12" style={{ fontFamily: 'var(--font-display)' }}>
            Featured <em className="text-[#0d9488] italic not-italic">Projects</em>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div key={project.title} className="reveal group border border-[#e2ddd8] rounded-2xl overflow-hidden bg-[#f8f5f0] hover:border-[#0d9488] hover:shadow-2xl hover:shadow-teal-900/10 hover:-translate-y-2 transition-all duration-300">
              <div className="p-7 border-b border-[#e2ddd8]">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-5" style={{ background: project.bg }}>{project.emoji}</div>
                <h3 className="text-xl font-bold text-[#0a0a0a] mb-3" style={{ fontFamily: 'var(--font-display)' }}>{project.title}</h3>
                <p className="text-sm text-[#78716c] leading-relaxed">{project.description}</p>
              </div>
              <div className="p-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-0.5 text-xs border border-[#e2ddd8] rounded-full text-[#78716c]" style={{ fontFamily: 'var(--font-mono)' }}>{tag}</span>
                  ))}
                </div>
                <a href={project.github} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs font-semibold text-[#0d9488] hover:gap-2.5 transition-all duration-200"
                  style={{ fontFamily: 'var(--font-mono)' }}>
                  GitHub <span>→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
        <div className="reveal text-center mt-10">
          <a href="https://github.com/Sadik15963" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-[#e2ddd8] text-sm font-medium text-[#78716c] rounded-lg hover:border-[#0d9488] hover:text-[#0d9488] transition-all duration-200">
            View All on GitHub ↗
          </a>
        </div>
      </div>
    </section>
  )
}
