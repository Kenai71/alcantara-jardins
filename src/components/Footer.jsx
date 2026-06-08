import React from 'react';
import { InstagramLogo, FacebookLogo } from '@phosphor-icons/react';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer id="contato" className={styles.footer}>
      <div className={`container ${styles.footerContainer}`}>
        <div className={styles.brandCol}>
          <img src="/logo.png" alt="Alcântara Jardins Logo" className={styles.logo} />
          <p className="text-body">
            Cuidando do seu jardim com excelência, dedicação e profissionalismo.
          </p>
        </div>
        
        <div className={styles.linksCol}>
          <h4 className="text-h3" style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Contato</h4>
          <ul className={styles.linkList}>
            <li><a href="https://wa.me/5599999999999" target="_blank" rel="noopener noreferrer">(99) 99999-9999</a></li>
            <li><a href="mailto:contato@alcantarajardins.com.br">contato@alcantarajardins.com.br</a></li>
          </ul>
        </div>
        
        <div className={styles.socialCol}>
          <h4 className="text-h3" style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Redes Sociais</h4>
          <div className={styles.socialIcons}>
            <a href="#" aria-label="Instagram"><InstagramLogo size={24} weight="duotone" /></a>
            <a href="#" aria-label="Facebook"><FacebookLogo size={24} weight="duotone" /></a>
          </div>
        </div>
      </div>
      
      <div className={styles.copyright}>
        <div className="container">
          <p>© {new Date().getFullYear()} Alcântara Jardins. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
