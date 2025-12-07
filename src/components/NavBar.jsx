import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Navbar.module.css'; // O CSS Module para os estilos

function NavBar() {
  return (
    <header className={styles.pokeballHeader}>
      <nav className={styles.navLinks}>
        {/* Usamos NavLink para dar destaque ao link ativo */}
        <NavLink to="/" end className={styles.navItem}>HOME</NavLink>
        <NavLink to="/pokedex" className={styles.navItem}>POKÉDEX</NavLink>
        <NavLink to="/comunidade" className={styles.navItem}>Comunidade</NavLink> 
        <NavLink to="/contato" className={styles.navItem}>CONTATO</NavLink>
      </nav>
      {/* O círculo central da Pokeball - Puramente visual */}
      <div className={styles.pokeballCenter}></div>
      {/* A linha preta superior para completar o visual da Pokebola */}
      <div className={styles.pokeballTopLine}></div>
    </header>
  );
}

export default NavBar;