

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion } from 'framer-motion'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Work', href: '#work' },
    { name: 'About', href: '#about' },
  ]

  return (
    <motion.nav
     initial={{
        y: -200,
        opacity: 0,
     }}animate={{
        opacity: 1,
        y: 0,
     }}transition={{
        duration:0.7,
     }}

    className="fixed left-0 top-0 z-50 w-full border-b border-zinc-800/70 bg-zinc-950 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Logo */}
       
{/* Logo */}
<a
  href="#home"
  className="flex items-center gap-2.5"
  aria-label="KalaCraftz Home"
>
  <span className="bg-gradient-to-br from-blue-500 to-cyan-400 bg-clip-text text-4xl font-extrabold leading-none text-transparent">
    K
  </span>

  <span className="text-2xl font-bold tracking-tight text-zinc-100">
    KalaCraftz
  </span>
</a>


        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-zinc-400 transition-colors duration-200 hover:text-zinc-100"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Contact Button */}
        <a
          href="#contact"
          className="hidden rounded-full bg-sky-400 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-300 md:block"
        >
          Let's Talk
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-zinc-200 transition-colors hover:text-white md:hidden"
          aria-label="Toggle navigation"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-zinc-800 bg-zinc-950 px-6 py-5 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block py-3 text-zinc-400 transition-colors hover:text-white"
            >
              {link.name}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="mt-3 inline-block font-medium text-zinc-100"
          >
            Let's Talk →
          </a>
        </div>
      )}
    </motion.nav>
  )
}

export default Navbar
