import Link from 'next/link';
import Image from 'next/image';
import Container from '@/components/Container';
import Button from '@/components/Button';
import Reveal from '@/components/Reveal';
import SectionDivider from '@/components/SectionDivider';

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <Container className="pt-16 pb-20 sm:pt-24 sm:pb-28">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <Reveal className="max-w-3xl" direction="right" delayMs={100} durationMs={1100}>
              <p className="text-sm tracking-wide uppercase text-ficus-green/80 mb-6">Tech Consultancy</p>
              <h1 className="font-serif text-5xl sm:text-6xl leading-tight text-balance enter enter-up" style={{ ['--enter-delay' as any]: '180ms', ['--enter-duration' as any]: '1100ms' }}>
              Rooted in ideas.
              <br />
              Built for growth.
            </h1>
              <p className="mt-6 text-lg/8 text-zinc-700 max-w-2xl enter enter-up" style={{ ['--enter-delay' as any]: '260ms', ['--enter-duration' as any]: '1100ms' }}>
              Ficus helps ideas evolve into exceptional digital products through
              strategy, design, and development.
            </p>
              <div className="mt-10 flex gap-4 enter enter-up" style={{ ['--enter-delay' as any]: '340ms', ['--enter-duration' as any]: '1100ms' }}>
              <Button asChild>
                <Link href="/contact">Let’s talk</Link>
              </Button>
              <Link
                href="#services"
                className="self-center text-ficus-green hover:underline"
              >
                Explore services
              </Link>
            </div>
            </Reveal>
            <Reveal className="relative hidden md:block" direction="left" delayMs={220} durationMs={1100}>
              <Image
                src="/Ficus-Leaf.svg"
                alt="Ficus logo"
                width={460}
                height={560}
                priority
                className="ml-auto w-[320px] lg:w-[420px] xl:w-[460px] h-auto drop-shadow-[0_8px_40px_rgba(0,0,0,0.06)]"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      <SectionDivider />

      <section id="about">
        <Container className="py-16 sm:py-24">
          <div className="max-w-3xl mx-auto text-center">
            <Reveal direction="up" delayMs={80} durationMs={1100}>
              <h2 className="font-serif text-3xl sm:text-4xl">About</h2>
            </Reveal>
            <Reveal direction="up" delayMs={160} durationMs={1100}>
              <p className="mt-6 text-lg/8 text-zinc-700">
                We combine thoughtful strategy with scalable design and robust
                engineering. Our approach is calm, collaborative, and grounded in
                outcomes. Whether you’re validating a new idea or refining an
                existing product, we help you move with clarity.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <SectionDivider />

      <section id="services">
        <Container className="py-16 sm:py-24">
          <div className="max-w-6xl mx-auto text-center">
            <Reveal direction="up" delayMs={80} durationMs={1100}>
              <h2 className="font-serif text-3xl sm:text-4xl">Services</h2>
            </Reveal>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 justify-items-stretch">
            {[
              { title: 'Strategy', lines: ['Product vision', 'Roadmapping'] },
              { title: 'Design', lines: ['UX/UI', 'Prototyping'] },
              { title: 'Development', lines: ['Web apps', 'APIs'] },
              { title: 'Fractional CTO', lines: ['Architecture', 'Hiring'] },
            ].map((card) => (
              <Reveal
                key={card.title}
                direction="up"
                delayMs={120}
                className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-card transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="text-xl font-serif">{card.title}</div>
                <ul className="mt-4 space-y-1 text-zinc-600">
                  {card.lines.map((l) => (
                    <li key={l} className="flex items-center gap-2">
                      <span className="h-px w-4 bg-ficus-green/50" />
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <SectionDivider />

      <section>
        <Container className="py-16 sm:py-24">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="font-serif text-2xl sm:text-3xl">Have an idea taking root?</h3>
            <p className="mt-3 text-zinc-700">Let’s shape it together.</p>
            <div className="mt-6">
              <Button asChild>
                <Link href="/contact">Start a conversation</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}


