export function Footer() {
  return (
    <footer
      id="footer"
      className="border-t border-white/5 bg-background px-6 py-14 md:px-10 md:py-16"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-10">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="flex max-w-[46ch] flex-col gap-4">
            <div className="flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.32em] text-foreground">
              <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_rgba(212,162,47,0.9)]" />
              Dhananjay Karena
            </div>
            <h2 className="font-sans text-3xl font-semibold tracking-tighter text-foreground md:text-5xl">
              Let&apos;s build intelligent systems.
            </h2>
            <p className="font-sans text-sm leading-relaxed text-zinc-400">
              AI/ML Engineer focused on Generative AI, deep learning, reinforcement learning, computer vision, and RAG systems.
            </p>
          </div>

          <div className="grid gap-6 font-mono text-[10px] uppercase tracking-[0.24em] sm:grid-cols-2">
            <div>
              <span className="text-zinc-500">Location</span>
              <p className="mt-2 text-zinc-300">Porbandar, Gujarat, India</p>
            </div>
            <div>
              <span className="text-zinc-500">Contact</span>
              <a href="mailto:dhananjaykarena@gmail.com" className="mt-2 block text-zinc-300 transition-colors hover:text-accent">dhananjaykarena@gmail.com</a>
            </div>
            <div>
              <span className="text-zinc-500">Education</span>
              <p className="mt-2 text-zinc-300">V.V.P Engineering College</p>
            </div>
            <div>
              <span className="text-zinc-500">Experience</span>
              <p className="mt-2 text-zinc-300">ISRO SAC &middot; 2 Months</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-white/5 pt-5 font-mono text-[10px] uppercase tracking-[0.24em]">
          <a href="https://www.linkedin.com/in/dhananjay-karena-547578339" target="_blank" rel="noopener noreferrer" className="text-zinc-400 transition-colors hover:text-accent">LinkedIn</a>
          <a href="https://github.com/Dhananjay2200" target="_blank" rel="noopener noreferrer" className="text-zinc-400 transition-colors hover:text-accent">GitHub</a>
          <a href="mailto:dhananjaykarena@gmail.com" className="text-zinc-400 transition-colors hover:text-accent">Email</a>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/5 pt-6 font-mono text-[10px] uppercase tracking-[0.28em] text-zinc-500 md:flex-row md:items-center md:justify-between">
          <span>Build 2026 &nbsp;&middot;&nbsp; Dhananjay Karena &nbsp;&middot;&nbsp; AI/ML Online</span>
          <span>Porbandar, Gujarat, India</span>
        </div>
      </div>
    </footer>
  );
}
