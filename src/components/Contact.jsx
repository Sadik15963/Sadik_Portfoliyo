import { useState } from 'react'

const contactLinks = [
  { icon: '📧', label: 'Email', value: 'sadikulmc12@gmail.com', href: 'mailto:sadikulmc12@gmail.com' },
  { icon: '🔗', label: 'LinkedIn', value: 'mohammad-sadikul-islam', href: 'https://www.linkedin.com/in/mohammad-sadikul-islam-b069513a5/' },
  { icon: '💻', label: 'GitHub', value: 'github.com/Sadik15963', href: 'https://github.com/Sadik15963' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3000)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <section id="contact" className="py-24 bg-[#f8f5f0]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="reveal">
            <div className="flex items-center gap-3 text-[#0d9488] text-xs tracking-[0.2em] uppercase font-semibold mb-3" style={{ fontFamily: 'var(--font-mono)' }}>
              <span className="block w-7 h-px bg-[#0d9488]" />
              Let's Connect
            </div>
            <h2 className="text-4xl font-extrabold text-[#0a0a0a] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              Get in <em className="text-[#0d9488] italic not-italic">Touch</em>
            </h2>
            <p className="text-sm text-[#78716c] leading-relaxed mb-8 font-light">
              I'm open to internship opportunities, collaborations, and exciting projects. Whether you have a question or just want to say hello — my inbox is always open!
            </p>
            <div className="space-y-3">
              {contactLinks.map((link) => (
                <a key={link.label} href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-white border border-[#e2ddd8] rounded-xl hover:border-[#0d9488] hover:translate-x-1 transition-all duration-200">
                  <span className="text-xl w-8 text-center">{link.icon}</span>
                  <div>
                    <div className="text-xs font-semibold text-[#0a0a0a] tracking-wide">{link.label}</div>
                    <div className="text-xs text-[#78716c]">{link.value}</div>
                  </div>
                  <span className="ml-auto text-[#0d9488] text-sm">→</span>
                </a>
              ))}
            </div>
          </div>

          <div className="reveal">
            <form onSubmit={handleSubmit} className="bg-white border border-[#e2ddd8] rounded-2xl p-8 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                {['name', 'email'].map((field) => (
                  <div key={field}>
                    <label className="block text-xs font-semibold tracking-widest uppercase text-[#78716c] mb-1.5" style={{ fontFamily: 'var(--font-mono)' }}>
                      {field.charAt(0).toUpperCase() + field.slice(1)}
                    </label>
                    <input type={field === 'email' ? 'email' : 'text'} name={field} value={form[field]} onChange={handleChange}
                      placeholder={field === 'name' ? 'Your name' : 'your@email.com'} required
                      className="w-full px-3 py-2.5 text-sm border border-[#e2ddd8] rounded-lg bg-[#f8f5f0] text-[#0a0a0a] placeholder:text-[#c2b9b0] focus:outline-none focus:border-[#0d9488] transition-colors" />
                  </div>
                ))}
              </div>
              <div>
                <label className="block text-xs font-semibold tracking-widest uppercase text-[#78716c] mb-1.5" style={{ fontFamily: 'var(--font-mono)' }}>Subject</label>
                <input type="text" name="subject" value={form.subject} onChange={handleChange} placeholder="What's this about?" required
                  className="w-full px-3 py-2.5 text-sm border border-[#e2ddd8] rounded-lg bg-[#f8f5f0] text-[#0a0a0a] placeholder:text-[#c2b9b0] focus:outline-none focus:border-[#0d9488] transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-semibold tracking-widest uppercase text-[#78716c] mb-1.5" style={{ fontFamily: 'var(--font-mono)' }}>Message</label>
                <textarea name="message" value={form.message} onChange={handleChange} rows={4} placeholder="Tell me about your project..." required
                  className="w-full px-3 py-2.5 text-sm border border-[#e2ddd8] rounded-lg bg-[#f8f5f0] text-[#0a0a0a] placeholder:text-[#c2b9b0] focus:outline-none focus:border-[#0d9488] transition-colors resize-none" />
              </div>
              <button type="submit"
                className={`w-full py-3 text-sm font-semibold tracking-wide rounded-lg transition-all duration-200 ${sent ? 'bg-green-500 text-white' : 'bg-[#0d9488] text-white hover:bg-[#0f766e] hover:-translate-y-0.5 shadow-lg shadow-teal-900/20'}`}>
                {sent ? '✓ Message Sent!' : 'Send Message ✉'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
