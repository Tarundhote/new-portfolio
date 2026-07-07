import { Helmet } from 'react-helmet-async';
import PageTransition from '../components/PageTransition';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Skills from '../sections/Skills';
import Experience from '../sections/Experience';
import Education from '../sections/Education';
import Projects from '../sections/Projects';
import Contact from '../sections/Contact';

export default function Home() {
  return (
    <PageTransition>
      <Helmet>
        <title>Tarun Dhote | Senior Frontend Developer</title>
        <meta name="description" content="Award-winning Frontend Developer specializing in React.js, modern web design, and creating premium, scalable web applications." />
        <meta name="keywords" content="Tarun Dhote, Frontend Developer, React Developer, MERN Stack, UI/UX Designer, Portfolio" />
        <meta property="og:title" content="Tarun Dhote | Senior Frontend Developer" />
        <meta property="og:description" content="Award-winning Frontend Developer specializing in React.js, modern web design, and creating premium, scalable web applications." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Tarun Dhote | Senior Frontend Developer" />
        <meta name="twitter:description" content="Award-winning Frontend Developer specializing in React.js, modern web design, and creating premium, scalable web applications." />
      </Helmet>
      
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Education />
      <Projects />
      <Contact />
    </PageTransition>
  );
}
