import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';

export const metadata = {
  title: 'Your Name · Developer & Creative Technologist',
  description: 'Full-stack developer fluent in Next.js, Node.js, the Adobe Suite, and data analysis.',
};

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
