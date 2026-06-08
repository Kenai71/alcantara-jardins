import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Footer } from './components/Footer';
import { WhatsAppBtn } from './components/WhatsAppBtn';

function App() {
  return (
    <>
      <Header />
      
      <main>
        <Hero />
        <Services />
      </main>

      <Footer />
      <WhatsAppBtn />
    </>
  );
}

export default App;
