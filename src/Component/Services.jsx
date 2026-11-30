
import { motion } from 'framer-motion'
import {
  Code2,
  Palette,
  Megaphone,
  ArrowUpRight
} from 'lucide-react'

const services = [
  {
    number: '01',
    icon: Code2,
    title: 'Web Development',
    description:
      'Modern, responsive and high-performing websites built to give your business a strong online presence.',
    tags: ['React', 'Responsive Design', 'Modern UI']
  },
  {
    number: '02',
    icon: Palette,
    title: 'UI/UX & Design',
    description:
      'Clean and intuitive digital experiences designed around your brand and your audience.',
    tags: ['UI Design', 'User Experience', 'Prototyping']
  },
  {
    number: '03',
    icon: Megaphone,
    title: 'Social Media Design',
    description:
      'Creative social media visuals that help your brand communicate consistently and professionally.',
    tags: ['Social Posts', 'Brand Creatives', 'Visual Content']
  }
]

const Services = () => {
  return (
    <section id="services" className="bg-zinc-950 px-6 py-28">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-sky-400">
            What We Do
          </p>

          <h2 className="max-w-2xl text-4xl font-semibold tracking-tight text-zinc-100 md:text-6xl">
            Solutions built around
            <span className="text-zinc-500"> your growth.</span>
          </h2>

          <p className="mt-6 max-w-xl leading-7 text-zinc-400">
            From digital experiences to creative visuals, we help
            businesses build a stronger digital identity.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon

            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="group rounded-2xl border border-zinc-800 bg-zinc-900 p-7 transition-all duration-300 hover:-translate-y-2 hover:border-zinc-700"
              >
                <div className="mb-10 flex items-center justify-between">
                  <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-3">
                    <Icon size={24} className="text-sky-400" />
                  </div>

                  <span className="text-sm text-zinc-600">
                    {service.number}
                  </span>
                </div>

                <h3 className="mb-4 text-2xl font-semibold text-zinc-100">
                  {service.title}
                </h3>

                <p className="min-h-24 leading-7 text-zinc-400">
                  {service.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-zinc-800 px-3 py-1.5 text-xs text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-zinc-800 pt-5">
                  <span className="text-sm font-medium text-zinc-300">
                    Explore Service
                  </span>

                  <ArrowUpRight
                    size={19}
                    className="text-sky-400 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default Services;

