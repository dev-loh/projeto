import React from 'react';
import styles from './Telemedicina.module.css';
import { Video, Clipboard, Activity, Clock, User } from 'lucide-react';

/**
 * Telemedicina - Wellness Tech
 * - Sala de espera virtual com cards acolhedores
 * - Recursos da consulta (lista)
 * - Layout pensado para empatia + clareza
 *
 * Props:
 * - consultas: array de consultas (paciente, medico, hora, tipo, id)
 */
export default function Telemedicina({ consultas = [], onStart }) {
  return (
    <section className={styles.wrap} aria-labelledby="telemedicina-title">
      <div className={styles.hero}>
        <div className={styles.heroText}>
          <h2 id="telemedicina-title">Plataforma de Telemedicina</h2>
          <p>Conduza consultas online com segurança e uma experiência centrada no paciente.</p>
        </div>
        <div className={styles.heroIcon}>
          <div className={styles.pulse} aria-hidden />
          <Video size={32} />
        </div>
      </div>

      <div className={styles.columns}>
        <div className={styles.col}>
          <h3>Sala de Espera Virtual</h3>
          <div className={styles.waitList}>
            {consultas.length === 0 && (
              <div className={styles.empty}>Nenhuma consulta agendada.</div>
            )}
            {consultas.map(c => (
              <article key={c.id} className={styles.waitCard}>
                <div className={styles.info}>
                  <div className={styles.avatar}><User size={18} /></div>
                  <div>
                    <div className={styles.patientName}>{c.paciente}</div>
                    <div className={styles.sub}>{c.medico}</div>
                  </div>
                </div>

                <div className={styles.meta}>
                  <div className={styles.time}><Clock size={14}/> {c.hora}</div>
                  <div className={styles.type}>{c.tipo}</div>
                  <button
                    className={styles.startBtn}
                    onClick={() => (onStart ? onStart(c.id) : console.log('Iniciar', c.id))}
                    aria-label={`Iniciar consulta ${c.paciente}`}
                  >
                    Iniciar Consulta
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className={styles.colSide}>
          <h3>Recursos da Consulta</h3>
          <ul className={styles.resources}>
            <li><Clipboard size={16}/> Prontuário Eletrônico</li>
            <li><Activity size={16}/> Compartilhamento de Tela</li>
            <li><Clipboard size={16}/> Prescrição Digital</li>
            <li><Video size={16}/> Gravação Segura (quando autorizado)</li>
          </ul>

          <div className={styles.compliance}>
            <p><strong>Segurança:</strong> Comunicação criptografada e logs de auditoria.</p>
            <small className={styles.muted}>Conformidade com boas práticas de proteção de dados.</small>
          </div>
        </aside>
      </div>
    </section>
  );
}
