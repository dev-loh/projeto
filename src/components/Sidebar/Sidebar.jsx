import React from 'react';
import styles from './Sidebar.module.css';
import { Home, Users, Stethoscope, Calendar, Bed, Video, BarChart3, Shield } from 'lucide-react';

const MENU = {
  admin: [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'pacientes', icon: Users, label: 'Pacientes' },
    { id: 'profissionais', icon: Stethoscope, label: 'Profissionais' },
    { id: 'consultas', icon: Calendar, label: 'Consultas' },
    { id: 'leitos', icon: Bed, label: 'Leitos' },
    { id: 'telemedicina', icon: Video, label: 'Telemedicina' },
    { id: 'relatorios', icon: BarChart3, label: 'Relatórios' },
    { id: 'seguranca', icon: Shield, label: 'Segurança' }
  ],
  medico: [
    { id: 'dashboard', icon: Home, label: 'Início' },
    { id: 'agenda', icon: Calendar, label: 'Minha Agenda' },
    { id: 'pacientes', icon: Users, label: 'Pacientes' },
    { id: 'prontuarios', icon: BarChart3, label: 'Prontuários' },
    { id: 'telemedicina', icon: Video, label: 'Telemedicina' }
  ],
  paciente: [
    { id: 'dashboard', icon: Home, label: 'Início' },
    { id: 'consultas', icon: Calendar, label: 'Consultas' },
    { id: 'historico', icon: BarChart3, label: 'Histórico' },
    { id: 'exames', icon: BarChart3, label: 'Exames' },
    { id: 'telemedicina', icon: Video, label: 'Teleconsulta' }
  ]
};

export default function Sidebar({ userType='admin', currentPage, setCurrentPage, open=true, onClose }) {
  const menu = MENU[userType] || MENU.admin;

  return (
    <aside className={`${styles.sidebar} ${open ? styles.open : styles.closed}`}>
      <div className={styles.inner}>
        <nav className={styles.nav}>
          {menu.map(item => {
            const Icon = item.icon;
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`${styles.item} ${active ? styles.active : ''}`}
              >
                <Icon size={16} />
                <span className={styles.label}>{item.label}</span>
              </button>
            );
          })}
        </nav>
        <div className={styles.footer}>
          <small className={styles.version}>VidaPlus • v0.1</small>
        </div>
      </div>
    </aside>
  );
}
