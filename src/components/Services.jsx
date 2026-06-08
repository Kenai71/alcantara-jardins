import React from 'react';
import { Leaf, Tree, Scissors } from '@phosphor-icons/react';
import styles from './Services.module.css';

const services = [
  {
    id: 1,
    title: "Manutenção de Jardim",
    description: "Cuidado contínuo para manter seu jardim sempre saudável, verde e livre de pragas.",
    image: "/manutencao-jardim.png",
    icon: <Leaf size={32} weight="duotone" />
  },
  {
    id: 2,
    title: "Podagem de Árvores",
    description: "Técnicas profissionais para controle de crescimento, segurança e estética da sua árvore.",
    image: "/podagem-arvore1.png",
    icon: <Tree size={32} weight="duotone" />
  },
  {
    id: 3,
    title: "Podagem de Jardim",
    description: "Aparos precisos de arbustos e folhagens para um acabamento simétrico e elegante.",
    image: "/podagem-jardim.png",
    icon: <Scissors size={32} weight="duotone" />
  }
];

export function Services() {
  return (
    <section id="servicos" className={`section ${styles.servicesSection}`}>
      <div className="container">
        <div className={styles.header}>
          <h2 className="text-h2">Nossos Serviços</h2>
          <p className="text-body">
            Soluções completas e profissionais para transformar e manter a beleza da sua área verde.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((service) => (
            <article key={service.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                <img src={service.image} alt={service.title} className={styles.image} />
                <div className={styles.iconWrapper}>
                  {service.icon}
                </div>
              </div>
              <div className={styles.content}>
                <h3 className="text-h3">{service.title}</h3>
                <p className="text-body">{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
