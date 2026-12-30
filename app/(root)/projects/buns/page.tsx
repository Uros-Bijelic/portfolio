'use client';

import { IconArrowUpRight, IconBrandGithub } from '@tabler/icons-react';
import Image from 'next/image';
import Link from 'next/link';

const techStack = [
  'Next.js',
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Server Actions',
  'Resend',
  'Sonner',
  'Vercel',
];

const learnings = [
  'Used a Server Action with Resend to handle the contact form, keeping the API key on the server without building a separate backend.',
  'Built a lightweight bilingual setup with React Context and typed translations, so a missing string is caught by TypeScript.',
  'Created scroll reveal animations and a hide-on-scroll header with browser APIs, without adding an animation library.',
  'Turned real product content into a data-driven layout, so products can be added or edited in one place.',
];

const challenges = [
  'Making product photos with different crops and proportions look consistent and correctly sized next to each other.',
  'Presenting products, brand story, and contact details on a single page without it feeling long or crowded.',
  'Keeping the design minimal so the photography stays in focus, while the layout still works well from mobile to desktop.',
];

function SectionCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-[28px] border border-white/10 bg-[#0b1012]/88 p-6 shadow-[0_18px_60px_rgba(0,0,0,0.25)] backdrop-blur-xl md:p-7">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/42">
        {title}
      </p>
      <div className="mt-4 text-sm leading-7 text-white/66 md:text-base">
        {children}
      </div>
    </div>
  );
}

export default function BunsPage() {
  return (
    <section className="min-h-screen bg-[#050506] text-white">
      <div className="bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.14),transparent_28%),radial-gradient(circle_at_top_right,rgba(56,189,248,0.14),transparent_24%),linear-gradient(180deg,#0d0e14_0%,#050506_100%)]">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-24 sm:pt-28 md:px-6 md:pb-20 md:pt-36">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-white/42">
                Case Study / Brand Website
              </p>
              <h1 className="mt-4 text-[2rem] font-semibold leading-tight tracking-[-0.06em] text-white sm:text-4xl md:text-6xl md:leading-[1.04]">
                Buns
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/66 md:text-lg">
                A bilingual website for a premium bakery brand, presenting its burger buns and milk bread and giving customers a direct way to order or ask for samples.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {techStack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full px-4 py-2 text-sm chip"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  href="https://buns.rs"
                  target="_blank"
                  className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-cyan-200 via-cyan-300 to-sky-300 px-5 py-3 text-sm font-semibold text-black transition hover:brightness-110"
                >
                  Live website
                  <IconArrowUpRight size={18} stroke={1.8} />
                </Link>
                <Link
                  href="https://github.com/Uros-Bijelic/marko-pavlovic-buns"
                  target="_blank"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-white/82 transition hover:border-white/20 hover:bg-white/8"
                >
                  Source code
                  <IconBrandGithub size={18} stroke={1.8} />
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[28px] border border-white/10 bg-[#0b1012]/88 p-5">
                <p className="text-xs uppercase tracking-[0.28em] text-white/42">
                  Scope
                </p>
                <p className="mt-3 text-xl font-semibold leading-tight tracking-[-0.05em] sm:text-2xl">
                  Brand website with a product showcase, Serbian and English content, and an email contact form.
                </p>
              </div>
              <div className="rounded-[28px] border border-white/10 bg-[#0b1012]/88 p-5">
                <p className="text-xs uppercase tracking-[0.28em] text-white/42">
                  Focus
                </p>
                <p className="mt-3 text-sm leading-7 text-white/62">
                  The goal was to let the products speak for themselves through a clean, fast, and easy to scan single page.
                </p>
              </div>
            </div>
          </div>

          <div className="fade-up-delay-1 mt-10 overflow-hidden rounded-[32px] border border-white/10 bg-[#0b1012]/88 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop-blur-xl md:p-5">
            <Image
              src="/assets/images/buns-desk-mob.png"
              alt="Buns preview"
              width={1400}
              height={660}
              className="h-auto w-full rounded-[24px]"
              priority
            />
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="fade-up">
              <SectionCard title="Overview">
              <p>
                Buns is a single page website for a bakery brand whose customers range from burger restaurants and food trucks to hotels, catering, and private events. It brings together the product range, the story behind the recipe, and a contact form, all available in Serbian and English.
              </p>
              </SectionCard>
            </div>

            <div className="fade-up-delay-1">
              <SectionCard title="Problem">
              <p>
                The brand needed a place online where potential customers could see what each product is, who it is made for, and how to order it or request a sample, without digging through social media posts.
              </p>
              </SectionCard>
            </div>

            <div className="fade-up-delay-2">
              <SectionCard title="Learnings">
              <ul className="space-y-3">
                {learnings.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              </SectionCard>
            </div>

            <div className="fade-up-delay-3">
              <SectionCard title="Challenges">
              <ul className="space-y-3">
                {challenges.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              </SectionCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
