import React from 'react';
import styles from './Pokedex.module.css';
// Importando a imagem do Clefairy (ajuste o caminho se necessário)
import ClefairyImage from '../assets/clefairy.png'; 

export default function Pokedex() { 
  return (
    <section className={styles.pokedexSection}>
      <div className={styles.container}>
        <h1 className={styles.mainTitle}>POKÉDEX</h1>
        
        <div className={styles.dataCard}>
            
            <h2 className={styles.cardHeader}>OBJETIVO DA POKÉDEX</h2>
            <p>
                Sua função primária é registrar informações essenciais dos pokemons que você capturar e em quais rotas eles sao vistos com maior frequência. São extremamente uteis para as pesquisas Pokémon.
            </p>

            {/* CONTAINER FLEX PARA IMAGEM E DADOS */}
            <div className={styles.pokemonInfo}>
                <img src={ClefairyImage} alt="Clefairy, o Pokémon Fada" className={styles.pokemonImage} />
                
                {/* O bloco de dados ao lado da imagem */}
                <div>
                    <h2 className={styles.cardHeader}>INFORMAÇÕES TÉCNICAS</h2>
                    <ul className={styles.dataList}>
                        <li><span className={styles.dataLabel}>Nº Pokédex:</span> #035</li>
                        <li><span className={styles.dataLabel}>Categoria:</span> Pokémon Fada</li>
                        <li><span className={styles.dataLabel}>Tipo:</span> Fada</li>
                        <li><span className={styles.dataLabel}>Altura:</span> 0.6 m</li>
                        <li><span className={styles.dataLabel}>Peso:</span> 7.5 kg</li>
                        <li><span className={styles.dataLabel}>Habilidade:</span> Cute Charm / Magic Guard</li>
                    </ul>
                </div>
            </div>
            {/* FIM DO CONTAINER FLEX */}
            
            <h2 className={styles.cardHeader}>ALERTA DA PROFESSORA</h2>
            <p className={styles.alertText}>
                "Lembre-se, Treinador! O Pokédex é uma ferramenta, mas o verdadeiro tesouro está no conhecimento que você registra em cada página. Boa sorte em sua jornada! - Prof. Juniper."
            </p>
        </div>
        
      </div>
    </section>
  );
}