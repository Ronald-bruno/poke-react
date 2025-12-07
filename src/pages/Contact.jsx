import React from 'react';
import styles from './Contact.module.css';

export default function Contact() {
  // A função de envio seria implementada aqui (ex: enviar para um backend ou serviço)
  const handleSubmit = (event) => {
    event.preventDefault();
    alert('Mensagem de Pesquisa enviada com sucesso! A Equipe Pokédex agradece seu contato.');
  };

  return (
    <section className={styles.contactSection}>
      <div className={styles.container}>
        <h1 className={styles.mainTitle}>FALE CONOSCO</h1>
        
        <div className={styles.card}>
          <h2 className={styles.header}>Mensagem de Pesquisa</h2>
          <p>
            Tem alguma descoberta Pokémon, dúvida sobre rotas, ou precisa de suporte técnico? Envie uma mensagem!
          </p>
          
          <form className={styles.contactForm} onSubmit={handleSubmit}>
            
            <label htmlFor="name" className={styles.label}>Nome do Treinador:</label>
            <input type="text" id="name" name="name" required className={styles.input} />
            
            <label htmlFor="email" className={styles.label}>E-mail de Contato:</label>
            <input type="email" id="email" name="email" required className={styles.input} />
            
            <label htmlFor="subject" className={styles.label}>Assunto da Mensagem:</label>
            <select id="subject" name="subject" required className={styles.select}>
              <option value="">Selecione um Assunto</option>
              <option value="discovery">Nova Descoberta Pokémon</option>
              <option value="route_info">Dúvida sobre Rota</option>
              <option value="support">Suporte Técnico</option>
              <option value="feedback">Feedback Geral</option>
            </select>
            
            <label htmlFor="message" className={styles.label}>Conteúdo da Mensagem:</label>
            <textarea id="message" name="message" rows="5" required className={styles.textarea} />
            
            <button type="submit" className={styles.submitButton}>
              Enviar Mensagem de Pesquisa 🚀
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}