// src/components/Dashboard/Dashboard.jsx
import React from 'react';
import styles from './Dashboard.module.css';
import { Users, Calendar, Bed, Video, User, Clock } from 'lucide-react';

export default function Dashboard({ pacientes=[], consultas=[], leitos=[] }) {
  return (
    <div className={styles.dashboard}>
      <div className={styles.cards}>
        <div className={styles.card + ' ' + styles.blue}>
          <div>
            <p className={styles.small}>Pacientes Ativos</p>
            <p className={styles.big}>1.247</p>
          </div>
          <Users size={36} />
        </div>

        <div className={styles.card + ' ' + styles.green}>
          <div>
            <p className={styles.small}>Consultas Hoje</p>
            <p className={styles.big}>48</p>
          </div>
          <Calendar size={36} />
        </div>

        <div className={styles.card + ' ' + styles.purple}>
          <div>
            <p className={styles.small}>Leitos Ocupados</p>
            <p className={styles.big}>67 / 120</p>
          </div>
          <Bed size={36} />
        </div>

        <div className={styles.card + ' ' + styles.orange}>
          <div>
            <p className={styles.small}>Telemedicina</p>
            <p className={styles.big}>12</p>
          </div>
          <Video size={36} />
        </div>
      </div>

      <div className={styles.grid}>
        <section className={styles.panel}>
          <h3>Próximas Consultas</h3>
          <div className={styles.list}>
            {consultas.map(c => (
              <div key={c.id} className={styles.consulta}>
                <div className={styles.left}>
                  <div className={styles.avatar}><User size={16} /></div>
                  <div>
                    <div className={styles.name}>{c.paciente}</div>
                    <div className={styles.sub}>{c.medico}</div>
                  </div>
                </div>
                <div className={styles.right}>
                  <div className={styles.hour}><Clock size={14}/> {c.hora}</div>
                  <div className={styles.tag + (c.tipo === 'Telemedicina' ? ' ' + styles.tagTele : '')}>
                    {c.tipo}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.panel}>
          <h3>Status dos Leitos</h3>
          <div className={styles.list}>
            {leitos.map(l => (
              <div key={l.numero} className={styles.leito}>
                <div>
                  <div className={styles.name}>Leito {l.numero} — {l.setor}</div>
                  <div className={styles.sub}>{l.paciente || '-'}</div>
                </div>
                <div className={styles.badge + ' ' + (
                  l.status === 'Ocupado' ? styles.badgeRed :
                  l.status === 'Disponível' ? styles.badgeGreen :
                  styles.badgeYellow
                )}>
                  {l.status}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
