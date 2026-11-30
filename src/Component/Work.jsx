
import { motion } from 'framer-motion'
import { ArrowUpRight, Code2 } from 'lucide-react'

const projects = [
  {
    number: '01',
    category: 'AI / Web Application',
    title: 'Pixflow',
    link: 'https://pixflow-2-0-786.vercel.app/',
    description:
      'An AI-powered interface generator that transforms ideas into modern UI designs with live previews.',
    stack: ['React', 'Tailwind CSS', 'Gemini API'],
    color: 'from-sky-500/20 to-zinc-900'
  },
  {
    number: '02',
    category: 'E-Commerce',
    title: 'Forcart',
    link: 'https://forcart-hjya.vercel.app/',
    description:
      'A modern e-commerce experience with product browsing, category navigation and shopping features.',
    stack: ['React', 'Tailwind CSS', 'React Router'],
    color: 'from-indigo-500/20 to-zinc-900'
  },
]

const Work = () => {
  return (
    <section id="work" className="bg-zinc-950 px-6 py-28">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-sky-400">
            Selected Work
          </p>

          <h2 className="max-w-2xl text-4xl font-semibold tracking-tight text-zinc-100 md:text-6xl">
            Ideas turned into
            <span className="text-zinc-500"> digital experiences.</span>
          </h2>

          <p className="mt-6 max-w-xl leading-7 text-zinc-400">
            A look at some of the projects and experiments built with
            creativity and technology.
          </p>
        </motion.div>

        {/* Project Grid */}
        <div className="grid gap-6 md:grid-cols-2">

          {projects.map((project, index) => (
            <motion.a
              key={project.number}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.title} live website`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group block overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 transition-colors duration-300 hover:border-sky-400/50"
            >
              {/* Project Preview */}
              <div className={`relative flex aspect-[16/9] items-center justify-center overflow-hidden bg-gradient-to-br ${project.color}`}>
                <div className="flex flex-col items-center gap-4 transition-transform duration-500 group-hover:scale-110">
                  <div className="rounded-2xl border border-white/10 bg-zinc-950 p-5">
                    <Code2 size={38} className="text-sky-400" />
                  </div>

                  <span className="text-3xl font-semibold tracking-tight text-white">
                    {project.title}
                    <span className="text-sky-400">.</span>
                  </span>
                </div>

                <span className="absolute left-6 top-6 text-xs font-medium text-zinc-400">
                  PROJECT {project.number}
                </span>
              </div>

              {/* Project Details */}
              <div className="p-7">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-sky-400">
                  {project.category}
                </p>

                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-semibold text-zinc-100">
                    {project.title}
                  </h3>

                  <ArrowUpRight
                    size={22}
                    className="text-zinc-500 transition-colors group-hover:text-sky-400"
                  />
                </div>

                <p className="mt-4 leading-7 text-zinc-400">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-zinc-800 px-3 py-1.5 text-xs text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex items-center gap-2 text-sm font-semibold text-sky-400">
                  Live Preview
                  <ArrowUpRight size={16} />
                </div>
              </div>
            </motion.a>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Work

