import ContactFooter from './components/ContactFooter';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-coffee">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:border focus:border-coffee focus:bg-cream focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-coffee"
      >
        Pular para o conteúdo principal
      </a>

      <Header />

      <main id="conteudo-principal">
        <Hero />
        <Projects />
        <Skills />
        <ContactFooter />
      </main>
    </div>
  );
}
