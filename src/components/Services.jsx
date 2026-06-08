import React from 'react';
import { Leaf, Tree, Scissors, Plant, Drop, FlowerTulip } from '@phosphor-icons/react';
import styles from './Services.module.css';

const services = [
  {
    id: 1,
    title: "Paisagismo",
    description: "Projetos criativos e harmônicos para transformar seu ambiente em um verdadeiro oásis natural.",
    image: "/podagem-jardim.png",
    icon: <FlowerTulip size={32} weight="duotone" />
  },
  {
    id: 2,
    title: "Manutenção de Jardim",
    description: "Cuidado contínuo para manter seu jardim sempre saudável, verde e livre de pragas.",
    image: "/manutencao-jardim.png",
    icon: <Leaf size={32} weight="duotone" />
  },
  {
    id: 3,
    title: "Jardim Vertical",
    description: "Soluções inteligentes e elegantes para paredes verdes, otimizando espaço com beleza e frescor.",
    image: "/jardin-vertical.png",
    icon: <Plant size={32} weight="duotone" />
  },
  {
    id: 4,
    title: "Implantação de Jardim",
    description: "Execução completa de projetos paisagísticos, do plantio à preparação do solo.",
    image: "/implatacao-jardin.png",
    icon: <Drop size={32} weight="duotone" />
  },
  {
    id: 5,
    title: "Limpeza de Coqueiro",
    description: "Trabalho especializado em altura para limpeza, remoção de palhas secas e estética do seu coqueiro.",
    image: "/limpeza-coqueiro.png",
    icon: <Scissors size={32} weight="duotone" />
  },
  {
    id: 6,
    title: "Poda e Supressão de Árvore",
    description: "Técnicas profissionais e seguras para controle de crescimento, manejo de risco e remoção técnica.",
    image: "/podagem-arvore1.png",
    icon: <Tree size={32} weight="duotone" />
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
