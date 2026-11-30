
import { motion } from 'framer-motion'
import { ArrowUpRight, Target, Lightbulb, Layers } from 'lucide-react'

const values = [
  {
    icon: Target,
    title: 'Purpose Driven',
    description: 'Every design and strategy starts with a clear purpose.'
  },
  {
    icon: Lightbulb,
    title: 'Creative Thinking',
    description: 'Fresh ideas and thoughtful creativity behind every project.'
  },
  {
    icon: Layers,
    title: 'Quality First',
    description: 'We focus on meaningful details and quality execution.'
  }
]

const About = () => {
  return (
    <section id="about" className="bg-zinc-950 px-6 py-28">
      <div className="mx-auto max-w-7xl">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-sky-400">
              About PixelCraft
            </p>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-zinc-100 md:text-6xl">
              More than just
              <span className="text-zinc-500"> digital services.</span>
            </h2>

            <p className="mt-7 leading-8 text-zinc-400">
              PixelCraft is an independent digital studio focused on
              helping businesses build a meaningful presence online.
              We bring together creativity, design and technology to
              turn ideas into digital experiences.
            </p>

            <p className="mt-5 leading-8 text-zinc-400">
              Our approach is simple: understand the vision, think
              creatively and deliver work that makes a difference.
            </p>

            <a
              href="#contact"
              className="mt-9 inline-flex items-center gap-2 font-semibold text-sky-400 transition-colors hover:text-sky-300"
            >
              Let's work together
              <ArrowUpRight size={19} />
            </a>
          </motion.div>

          {/* Right Values */}
          <div className="space-y-4">
            {values.map((value, index) => {
              const Icon = value.icon

              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="flex gap-5 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 transition-colors hover:border-zinc-700"
                >
                  <div className="h-fit rounded-xl bg-zinc-950 p-3">
                    <Icon size={23} className="text-sky-400" />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-zinc-100">
                      {value.title}
                    </h3>

                    <p className="mt-2 leading-7 text-zinc-400">
                      {value.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>

        </div>
      </div>
    </section>
  )
}

export default About
