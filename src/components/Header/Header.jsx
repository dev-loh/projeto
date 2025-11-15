import React from 'react';
import styles from './Header.module.css';
import { Activity, Bell, User, Menu, X } from 'lucide-react';

export default function Header({ userType, setUserType, notifications, setSidebarOpen, sidebarOpen }) {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <button
          className={styles.hamburger}
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Toggle menu"
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div className={styles.brand}>
          <div className={styles.logo}>
            <Activity size={18} />
          </div>
          <div>
            <div className={styles.title}>VidaPlus</div>
            <div className={styles.subtitle}>Sistema de Gestão Hospitalar</div>
          </div>
        </div>
      </div>

      <div className={styles.right}>
        <button className={styles.iconBtn} title="Notificações">
          <Bell size={18} />
          {notifications > 0 && <span className={styles.badge}>{notifications}</span>}
        </button>

        <div className={styles.profile}>
          <User size={16} />
          <div className={styles.profileText}>
            <div className={styles.name}>Admin</div>
            <select
              value={userType}
              onChange={(e) => setUserType(e.target.value)}
              className={styles.select}
              aria-label="Perfil de acesso"
            >
              <option value="admin">Administrador</option>
              <option value="medico">Profissional de Saúde</option>
              <option value="paciente">Paciente</option>
            </select>
          </div>
        </div>
      </div>
    </header>
  );
}
