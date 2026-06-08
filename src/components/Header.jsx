import React, { useState } from 'react';
import { List, X } from '@phosphor-icons/react';
import styles from './Header.module.css';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerContainer}`}>
        <div className={styles.logo}>
          <img src="/logo.png" alt="Alcântara Jardins Logo" />
        </div>
        
        <nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}>
          <ul className={styles.navList}>
            <li><a href="#inicio" onClick={() => setIsMenuOpen(false)}>Início</a></li>
            <li><a href="#servicos" onClick={() => setIsMenuOpen(false)}>Serviços</a></li>
            <li><a href="#contato" onClick={() => setIsMenuOpen(false)}>Contato</a></li>
          </ul>
          <a 
            href="https://wa.me/5599999999999" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-primary"
            onClick={() => setIsMenuOpen(false)}
          >
            Fale Conosco
          </a>
        </nav>

        <button 
          className={styles.mobileMenuBtn} 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={28} weight="bold" /> : <List size={28} weight="bold" />}
        </button>
      </div>
    </header>
  );
}
