import { ArrowUpRight } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">

        <a href="#home" className="text-2xl font-bold tracking-tight text-zinc-100">
          PixelCraft<span className="text-sky-400">.</span>
        </a>

        <p className="text-sm text-zinc-500">
          © {new Date().getFullYear()} PixelCraft. All rights reserved.
        </p>

        <a
          href="#home"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-sky-400"
        >
          Back to top <ArrowUpRight size={16} />
        </a>

      </div>
    </footer>
  )
}

export default Footer