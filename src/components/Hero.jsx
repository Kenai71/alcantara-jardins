import React from 'react';
import { ArrowRight } from '@phosphor-icons/react';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section id="inicio" className={`section ${styles.hero}`}>
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.heroContent}>
          <h1 className="text-hero">
            Cuidamos do seu jardim com excelência
          </h1>
          <p className="text-body-large">
            Transformamos espaços verdes com serviços de manutenção e podagem profissional. 
            Mais vida e beleza para o seu ambiente.
          </p>
          <div className={styles.heroActions}>
            <a href="https://wa.me/5599999999999" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Solicitar Orçamento
              <ArrowRight weight="bold" />
            </a>
          </div>
        </div>
        
        <div className={styles.heroImageWrapper}>
          <div className={styles.imageDecoration}></div>
          <img 
            src="/podagem-arvores.png" 
            alt="Profissional realizando podagem de árvores" 
            className={styles.heroImage}
          />
        </div>
      </div>
    </section>
  );
}
