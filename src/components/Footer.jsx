import React from 'react';
import styles from './Footer.module.css';

// O ano atual é 2025, conforme as instruções
const anoAtual = 2025; 

function Footer() {
  return (
    <footer className={styles.pokeballFooter}>
      <div className={styles.footerContent}>
        <span>© {anoAtual} Pokémon Company.</span>
        <span>Poké-Center.</span>
      </div>
    </footer>
  );
}

export default Footer;