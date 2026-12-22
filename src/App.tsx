import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { GithubStats } from './components/GithubStats';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { WelcomeScreen } from './components/WelcomeScreen';

export const App: React.FC = () => {
  const [entered, setEntered] = useState(false);

  if (!entered) {
    return <WelcomeScreen onEnter={() => setEntered(true)} />;
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Hero />
        <About />
        <Projects />
        <GithubStats />
        <InteractiveTerminal />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
