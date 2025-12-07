import React from 'react';
import styles from './Community.module.css';

export default function Community() {
  return (
    <section className={styles.communitySection}>
      <div className={styles.container}>
        <h1 className={styles.mainTitle}>JUNTE-SE À COMUNIDADE</h1>
        
        <div className={styles.card}>
          <h2 className={styles.header}>ENCONTRE OUTROS TREINADORES</h2>
          <p>
            O Mundo Pokémon é vasto demais para ser explorado sozinho. Use a Comunidade para se conectar com outros treinadores, encontrar parceiros para trocas e participar de eventos regionais.
          </p>
          
          <h2 className={styles.header}>RECURSOS DA COMUNIDADE</h2>
          <ul className={styles.resourceList}>
            <li><span className={styles.label}>Rotas de Treinamento:</span> Compartilhe e descubra rotas eficientes para subir de nível seus Pokémons.</li>
            <li><span className={styles.label}>Eventos Locais:</span> Fique por dentro dos torneios e encontros de treinadores na sua região.</li>
            <li><span className={styles.label}>Grupos de Troca:</span> Encontre treinadores dispostos a trocar Pokémon raros ou de outras regiões.</li>
            <li><span className={styles.label}>Batalhas Amigáveis:</span> Desafie outros membros da comunidade para testar suas estratégias.</li>
          </ul>

        </div>
      </div>
    </section>
  );
}