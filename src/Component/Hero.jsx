
import { motion } from 'framer-motion'
import { ArrowUpRight, Sparkles } from 'lucide-react'

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-zinc-950 px-6 pt-28"
    >
      <div className="mx-auto w-full max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-4xl"
        >
          {/* Label */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-4 py-2">
            <Sparkles size={15} className="text-sky-400" />
            <span className="text-sm text-zinc-300">
              Independent Digital Studio
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl font-semibold leading-[1.1] tracking-tight text-zinc-100 sm:text-6xl md:text-7xl lg:text-8xl">
            We build digital
            <span className="block text-zinc-500">
              experiences that
            </span>
            <span className="block">
              make an impact<span className="text-sky-400">.</span>
            </span>
          </h1>

          {/* Description */}
          <p className="mt-8 max-w-xl text-base leading-8 text-zinc-400 md:text-lg">
            We help businesses build a stronger digital presence
            through thoughtful design, modern websites and creative
            digital solutions.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-7 py-4 font-semibold text-zinc-950 transition-all hover:bg-sky-300"
            >
              Start a Project
              <ArrowUpRight size={19} />
            </a>

            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-700 px-7 py-4 font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:bg-zinc-900"
            >
              Explore Our Work
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  )
}

export default Hero

