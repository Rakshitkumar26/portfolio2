'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { socials, personal } from '@/data/portfolio'
import { slideUp, slideLeft, slideRight } from '@/lib/animations'
import { Send, CheckCircle, ExternalLink } from 'lucide-react'

type Form = { name: string; email: string; subject: string; message: string }

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [form, setForm] = useState<Form>({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const [focus, setFocus] = useState<string | null>(null)

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }))

  const handleSend = () => {
    if (!form.name || !form.email || !form.message) return
    console.log('Sent:', form)
    setSent(true)
    setTimeout(() => {
      setSent(false)
      setForm({ name: '', email: '', subject: '', message: '' })
    }, 4000)
  }

  const fields = [
    { name: 'name', label: 'Your name', type: 'text', placeholder: 'e.g. Ada Lovelace', half: true },
    { name: 'email', label: 'Your email', type: 'email', placeholder: 'ada@lovelace.io', half: true },
    { name: 'subject', label: 'Subject', type: 'text', placeholder: 'What\'s this about?', half: false },
  ]

  return (
    <section id="contact" ref={ref} className="py-32 px-6 lg:px-10 bg-cream-dark relative overflow-hidden">
      {/* Ruled lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: 'repeating-linear-gradient(transparent, transparent 39px, #D4C9B0 39px, #D4C9B0 40px)',
          backgroundPositionY: '80px',
        }}
        aria-hidden="true"
      />
      {/* Left margin */}
      <div className="absolute left-[80px] top-0 bottom-0 w-px bg-rust/20 hidden lg:block" aria-hidden="true" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div variants={slideUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="flex items-center gap-4 mb-4">
          <span className="font-mono text-xs text-rust tracking-widest uppercase">§ 05</span>
          <div className="flex-1 h-px bg-ink/10" />
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-16 items-start">
          {/* Left: letter opener */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="lg:col-span-5"
          >
            <h2 className="font-serif font-black text-5xl sm:text-6xl text-ink leading-tight mb-8">
              Drop me<br />
              a <em className="italic text-rust">line.</em>
            </h2>

            <p className="font-sans text-base text-ink/60 leading-relaxed mb-10 max-w-sm">
              I read every message personally and reply within a day or two. No bots, no out-of-office, just a real human who loves talking craft.
            </p>

            {/* Social row */}
            <div className="space-y-4">
              <p className="font-mono text-xs text-ink/30 tracking-widest uppercase">Find me elsewhere</p>
              <div className="space-y-3">
                {socials.map((s) => (
                  <motion.a
                    key={s.platform}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 6 }}
                    className="flex items-center justify-between font-mono text-sm text-ink/60 hover:text-rust border-b border-ink/10 pb-3 group transition-colors"
                  >
                    <span>{s.platform}</span>
                    <div className="flex items-center gap-2 text-ink/30 group-hover:text-rust transition-colors">
                      <span className="text-xs">{s.handle}</span>
                      <ExternalLink size={11} />
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Direct email stamp */}
            <motion.div
              whileHover={{ rotate: -1, scale: 1.02 }}
              className="mt-10 inline-block bg-ink text-cream p-5 shadow-ink-md"
            >
              <div className="font-mono text-xs text-cream/50 tracking-widest uppercase mb-2">Or write directly</div>
              <a href={`mailto:${personal.email}`} className="font-serif font-bold text-lg hover:text-ochre transition-colors">
                {personal.email}
              </a>
            </motion.div>
          </motion.div>

          {/* Right: letter-paper form */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="lg:col-span-7"
          >
            <div className="bg-cream border-2 border-ink relative shadow-ink-lg">
              {/* Letter header */}
              <div className="border-b-2 border-ink px-8 py-5 flex items-center justify-between">
                <div>
                  <div className="font-mono text-xs text-ink/40 tracking-widest uppercase">New message</div>
                  <div className="font-mono text-xs text-ink/30 mt-0.5">To: {personal.email}</div>
                </div>
                <div
                  className="font-serif italic text-sm text-rust border border-rust/30 px-3 py-1"
                  style={{ transform: 'rotate(1deg)' }}
                >
                  Personal
                </div>
              </div>

              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-20 gap-5 px-8"
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: -10 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    >
                      <CheckCircle size={52} className="text-sage" />
                    </motion.div>
                    <p className="font-serif font-bold text-2xl text-ink text-center">Message sent!</p>
                    <p className="font-sans text-sm text-ink/50 text-center max-w-xs">
                      Your letter is in my inbox. Expect a reply soon.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div key="form" className="p-8 space-y-5">
                    {/* Name + email row */}
                    <div className="grid sm:grid-cols-2 gap-5">
                      {fields.filter((f) => f.half).map(({ name, label, type, placeholder }) => (
                        <div key={name}>
                          <label className="block font-mono text-xs text-ink/40 tracking-widest uppercase mb-2">
                            {label}
                          </label>
                          <input
                            type={type}
                            name={name}
                            value={form[name as keyof Form]}
                            onChange={onChange}
                            onFocus={() => setFocus(name)}
                            onBlur={() => setFocus(null)}
                            placeholder={placeholder}
                            className={`w-full bg-transparent border-b-2 font-sans text-sm text-ink placeholder:text-ink/30 py-2 outline-none transition-colors ${
                              focus === name ? 'border-rust' : 'border-ink/20 hover:border-ink/40'
                            }`}
                          />
                        </div>
                      ))}
                    </div>

                    {/* Subject */}
                    {fields.filter((f) => !f.half).map(({ name, label, type, placeholder }) => (
                      <div key={name}>
                        <label className="block font-mono text-xs text-ink/40 tracking-widest uppercase mb-2">
                          {label}
                        </label>
                        <input
                          type={type}
                          name={name}
                          value={form[name as keyof Form]}
                          onChange={onChange}
                          onFocus={() => setFocus(name)}
                          onBlur={() => setFocus(null)}
                          placeholder={placeholder}
                          className={`w-full bg-transparent border-b-2 font-sans text-sm text-ink placeholder:text-ink/30 py-2 outline-none transition-colors ${
                            focus === name ? 'border-rust' : 'border-ink/20 hover:border-ink/40'
                          }`}
                        />
                      </div>
                    ))}

                    {/* Message */}
                    <div>
                      <label className="block font-mono text-xs text-ink/40 tracking-widest uppercase mb-2">
                        Message
                      </label>
                      <div
                        className="relative"
                        style={{
                          backgroundImage: 'repeating-linear-gradient(transparent, transparent 27px, #D4C9B020 27px, #D4C9B020 28px)',
                        }}
                      >
                        <textarea
                          name="message"
                          value={form.message}
                          onChange={onChange}
                          onFocus={() => setFocus('message')}
                          onBlur={() => setFocus(null)}
                          rows={6}
                          placeholder="Tell me what's on your mind..."
                          className={`w-full bg-transparent border-b-2 font-sans text-sm text-ink placeholder:text-ink/30 py-2 outline-none resize-none leading-7 transition-colors ${
                            focus === 'message' ? 'border-rust' : 'border-ink/20'
                          }`}
                        />
                      </div>
                    </div>

                    {/* Send button */}
                    <div className="flex items-center justify-between pt-2">
                      <span className="font-mono text-xs text-ink/30">
                        {Object.values(form).filter(Boolean).length}/4 fields complete
                      </span>
                      <motion.button
                        onClick={handleSend}
                        disabled={!form.name || !form.email || !form.message}
                        whileHover={{ x: 4, boxShadow: '4px 4px 0 #1A1208' }}
                        whileTap={{ scale: 0.96 }}
                        className="inline-flex items-center gap-3 bg-ink text-cream font-mono text-xs tracking-widest uppercase px-7 py-4 hover:bg-rust transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-ink-sm"
                      >
                        <Send size={13} />
                        Send letter
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
