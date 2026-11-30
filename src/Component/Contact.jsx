
import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react'

const Contact = () => {
  return (
    <section id="contact" className="bg-zinc-950 px-6 py-28">
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 px-7 py-16 text-center md:px-16 md:py-24"
        >
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-sky-400">
            Let's Connect
          </p>

          <h2 className="mx-auto max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-zinc-100 md:text-6xl">
            Have an idea?
            <span className="block text-zinc-500">
              Let's make it happen.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-zinc-400">
            Whether you're starting something new or looking to
            strengthen your digital presence, we'd love to hear
            what you're working on.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:mohdfaiez2004@gmail.com"
              className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-7 py-4 font-semibold text-zinc-950 transition-colors hover:bg-sky-300"
            >
              <Mail size={18} />
              Get in Touch
              <ArrowUpRight size={18} />
            </a>
            <a
  href="https://www.instagram.com/pixelcraft.studio2004/"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-2 rounded-full border border-zinc-700 px-7 py-4 font-medium text-zinc-200 transition-colors hover:border-sky-400 hover:text-sky-400"
>
  Instagram
  <ArrowUpRight size={18} />
</a>
          </div>

        </motion.div>
      </div>
    </section>
  )
}

export default Contact
