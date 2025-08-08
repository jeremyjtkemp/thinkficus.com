import Link from 'next/link';
import Image from 'next/image';
import Container from './Container';

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-zinc-200/70 bg-ficus-sand/90 backdrop-blur supports-[backdrop-filter]:bg-ficus-sand/60">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="group inline-flex items-center gap-3" aria-label="Ficus home">
          <Image
            src="/Ficus-Leaf.svg"
            alt="Ficus leaf"
            width={74}
            height={89}
            priority
            style={{ height: 36, width: 'auto' }}
          />
          <span className="font-serif text-2xl tracking-tight text-ficus-ink">Ficus</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/contact" className="hover:text-ficus-green">Contact</Link>
        </nav>
      </Container>
    </header>
  );
}


