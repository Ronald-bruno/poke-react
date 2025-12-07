import React from 'react'; // Essencial!
import styles from "./Home.module.css";
// import ProfessorImg from '../assets/professor.png'; // Exemplo: Se você colocar a imagem em src/assets

export default function Home() {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        {/* Novo Título */}
        <h1 className={styles.mainTitle}>BEM-VINDO AO MUNDO POKÉMON</h1> 
        
        {/* Espaço para a imagem da Professora */}
        <div className={styles.professorImage}></div> 

        <p>
          Inicie sua jornada! Aqui você encontrará informações sobre as suas quatro rotas principais para se tornar um mestre Pokémon.
        </p>
      </div>
    </section>
  );
}