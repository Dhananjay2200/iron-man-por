"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { AnimatedItem, AnimatedSection } from "@/components/ui/AnimatedSection";

const telemetry = [
  { label: "Generative AI & LLM Agents", value: "LLM", note: "Generative AI • RAG • LangChain" },
  { label: "ML / Deep Learning", value: "PyTorch", note: "NumPy • Pandas • scikit-learn • OpenCV" },
  { label: "Retrieval & Search", value: "FAISS", note: "Hugging Face Embeddings • Tavily" },
  { label: "Backend & APIs", value: "FastAPI", note: "Pydantic v2 • SQL" },
];

const projects = [
  {
    icon: "🤖",
    code: "RAG",
    name: "AI Research Assistant – Agentic RAG Application",
    tech: "Python • Streamlit • LangChain • Groq • FAISS • Hugging Face Embeddings",
    href: "https://ai-research-assistant-c8nqhk2wdp6ruy5whyyhno.streamlit.app/",
    description:
      "Built an agentic research assistant that selects between PDF search, web search, Wikipedia, and Arxiv tools, combining general chat with multi-document RAG. Implemented FAISS semantic retrieval over uploaded PDFs with recursive chunking and MiniLM embeddings, and deployed it on Streamlit Community Cloud.",
  },
  {
    icon: "🧠",
    code: "CNN",
    name: "Food Image Classification using Deep Learning",
    tech: "Python • PyTorch • torchvision • CNN",
    href: "https://huggingface.co/spaces/Dk22000/foodvision_large",
    description:
      "Built FoodVision, an EfficientNet-B2 model classifying 101 food categories from the Food101 dataset, achieving 84.71% top-1 accuracy. Used custom dataloaders, image augmentation, and transfer learning with a reusable real-time inference pipeline.",
  },
  {
    icon: "🏠",
    code: "DQN",
    name: "NeuraHome OS – Reinforcement Learning Smart Home Operating System",
    tech: "Python • PyTorch (DQN) • Flask • React • Tailwind CSS",
    href: "https://automatedhomeai.netlify.app/",
    description:
      "Designed a real-time smart-home system where a Deep Q-Learning agent controls lighting, fan speed, AC, and energy usage across a multi-room simulated environment. Built a Flask REST API and React + Tailwind dashboard; deployed the model on Hugging Face Spaces and the UI on Netlify.",
  },
];

const certificates = [
  { icon: "⚡", name: "Udemy's Machine Learning A-Z", href: "https://www.udemy.com/certificate/UC-cfa4a5f3-4745-4591-92dc-388828411d9e/" },
  { icon: "🤖", name: "Udemy's AI A-Z", href: "https://drive.google.com/file/d/14FFuObimwOS21vAdLwIGvMM2vGVXPLRU/view?usp=drive_link" },
  { icon: "🧠", name: "Udemy's Deep Learning A-Z", href: "https://www.udemy.com/certificate/UC-4c341f4a-f418-4931-b6ef-d0537c2a8887/" },
  { icon: "🔥", name: "Udemy's PyTorch for Deep Learning Bootcamp", href: "https://www.udemy.com/certificate/UC-53544406-e022-40e0-8782-0777cf77c2fc/" },
];

export function SystemsNominal() {
  return (
    <section
      id="systems"
      className="relative border-t border-white/5 bg-background px-6 pb-28 pt-24 md:px-10 md:pb-40 md:pt-32"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-16 md:grid md:grid-cols-[5fr_4fr] md:gap-20">
        <AnimatedSection className="flex flex-col gap-8">
          <AnimatedItem>
            <EyebrowBadge>DHANANJAY // SYSTEMS NOMINAL</EyebrowBadge>
          </AnimatedItem>
          <AnimatedItem>
            <h2 className="max-w-[16ch] font-sans text-4xl font-semibold leading-[0.98] tracking-tighter text-foreground md:text-6xl">
              &ldquo;I build&hellip;{" "}
              <span className="text-accent">Intelligent Systems.</span>&rdquo;
            </h2>
          </AnimatedItem>
          <AnimatedItem>
            <p className="max-w-[48ch] font-sans text-base leading-relaxed text-zinc-400 md:text-lg">
              AI/ML engineering student with hands-on experience in Python, PyTorch,
              deep learning, reinforcement learning, computer vision, Generative AI,
              and RAG systems, with internship and project work including deployed
              end-to-end AI systems.
            </p>
          </AnimatedItem>
          <AnimatedItem>
            <a
              href="#footer"
              className="group inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-foreground backdrop-blur-md transition-all duration-200 hover:bg-white/[0.08] active:translate-y-[1px]"
            >
              View Projects
              <ArrowUpRight
                size={14}
                weight="bold"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </AnimatedItem>
        </AnimatedSection>

        <AnimatedSection className="flex flex-col divide-y divide-white/8 border-t border-white/8 font-mono md:mt-3">
          {telemetry.map((row) => (
            <AnimatedItem key={row.label}>
              <div className="flex items-baseline justify-between gap-6 py-5">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase tracking-[0.28em] text-zinc-500">
                    {row.label}
                  </span>
                  <span className="font-sans text-[13px] text-zinc-400">
                    {row.note}
                  </span>
                </div>
                <span className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                  {row.value}
                </span>
              </div>
            </AnimatedItem>
          ))}
        </AnimatedSection>
      </div>

      <div className="mx-auto mt-20 flex max-w-[1400px] flex-col gap-14 md:mt-28 md:gap-20">
        <AnimatedSection className="flex flex-col gap-8">
          <AnimatedItem>
            <EyebrowBadge>SELECTED PROJECTS // ARCHIVE</EyebrowBadge>
          </AnimatedItem>
          <AnimatedItem>
            <h2 className="max-w-[14ch] font-sans text-4xl font-semibold leading-[0.98] tracking-tighter text-foreground md:text-6xl">
              Built for <span className="text-accent">real-world use.</span>
            </h2>
          </AnimatedItem>
        </AnimatedSection>

        <AnimatedSection className="grid gap-5 font-mono md:grid-cols-3">
          {projects.map((project, index) => (
            <AnimatedItem key={project.name}>
              <a href={project.href} target="_blank" rel="noopener noreferrer" className="project-card group block h-full">
                <article className="relative flex h-full min-h-[390px] flex-col overflow-hidden rounded-[22px] border border-accent/20 bg-zinc-950/70 p-6 backdrop-blur-xl md:p-7">
                  <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/[0.08] blur-2xl transition-all duration-500 group-hover:bg-accent/[0.18] group-hover:scale-125" />
                  <div className="relative flex items-start justify-between gap-4">
                    <span className="project-emoji" aria-hidden>{project.icon}</span>
                    <span className="rounded-xl border border-accent/25 bg-accent/[0.06] px-3 py-2 text-[10px] font-semibold tracking-[0.2em] text-accent">
                      {project.code}
                    </span>
                  </div>
                  <span className="relative mt-7 text-[9px] uppercase tracking-[0.3em] text-accent/80">
                    {String(index + 1).padStart(2, "0")} // PROJECT SYSTEM
                  </span>
                  <h3 className="relative mt-3 font-sans text-xl font-semibold leading-tight tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent">
                    {project.name}
                  </h3>
                  <p className="relative mt-4 text-[10px] uppercase leading-relaxed tracking-[0.16em] text-zinc-500">
                    {project.tech}
                  </p>
                  <p className="relative mt-5 flex-1 font-sans text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>
                  <div className="relative mt-7 flex items-center justify-between border-t border-accent/15 pt-4 text-[10px] uppercase tracking-[0.2em]">
                    <span className="text-zinc-500 transition-colors group-hover:text-accent">System Online</span>
                    <span className="inline-flex items-center gap-1.5 text-accent">View Project <ArrowUpRight size={13} weight="bold" className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
                  </div>
                </article>
              </a>
            </AnimatedItem>
          ))}
        </AnimatedSection>

        <AnimatedSection className="flex flex-col gap-8">
          <AnimatedItem>
            <EyebrowBadge>CERTIFICATES // VERIFIED</EyebrowBadge>
          </AnimatedItem>
          <AnimatedItem>
            <div className="grid gap-5 font-mono sm:grid-cols-2 lg:grid-cols-4">
              {certificates.map((certificate, index) => (
                <a
                  key={certificate.name}
                  href={certificate.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certificate-card group relative overflow-hidden rounded-[20px] border border-accent/15 bg-zinc-950/70 p-5 backdrop-blur-xl"
                >
                  <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent/[0.06] blur-xl transition-all duration-500 group-hover:bg-accent/[0.16] group-hover:scale-125" />
                  <div className="relative flex items-start justify-between gap-3">
                    <span className="certificate-emoji" aria-hidden>{certificate.icon}</span>
                    <span className="text-[9px] tracking-[0.2em] text-accent/70">CERT // {String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="relative mt-6 min-h-[3.5rem] font-sans text-base font-semibold leading-tight text-foreground transition-colors duration-300 group-hover:text-accent">
                    {certificate.name}
                  </h3>
                  <div className="relative mt-5 flex items-center justify-between border-t border-accent/15 pt-3 text-[9px] uppercase tracking-[0.2em]">
                    <span className="text-zinc-500">Verified</span>
                    <span className="inline-flex items-center gap-1 text-accent">View <ArrowUpRight size={12} weight="bold" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
                  </div>
                </a>
              ))}
            </div>
          </AnimatedItem>
        </AnimatedSection>
      </div>
    </section>
  );
}
