import React from 'react';
import { WhatsappLogo } from '@phosphor-icons/react';
import styles from './WhatsAppBtn.module.css';

export function WhatsAppBtn() {
  return (
    <a
      href="https://wa.me/5599999999999"
      target="_blank"
      rel="noopener noreferrer"
      className={styles.floatingBtn}
      aria-label="Entre em contato via WhatsApp"
    >
      <WhatsappLogo size={32} weight="fill" />
    </a>
  );
}
