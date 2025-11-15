// src/App.jsx
import React, { useState } from 'react';
import Header from './components/Header/Header';
import Sidebar from './components/Sidebar/Sidebar';
import Dashboard from './components/Dashboard/Dashboard';
import Pacientes from './components/Pacientes/Pacientes';
import Telemedicina from './components/Telemedicina/Telemedicina';
import Profissionais from './components/Profissionais/Profissionais';
import Consultas from './components/Consultas/Consultas';
import Leitos from './components/Leitos/Leitos';
import Relatorios from './components/Relatorios/Relatorios';
import Seguranca from './components/Seguranca/Seguranca';
import Agenda from './components/Agenda/Agenda';
import Prontuarios from './components/Prontuarios/Prontuarios';
import Historico from './components/Historico/Historico';
import Exames from './components/Exames/Exames';



import styles from './App.module.css';
import { pacientes as pacientesData } from './data/pacientes';
import { consultas as consultasData } from './data/consultas';
import { leitos as leitosData } from './data/leitos';

export default function App() {
  const [userType, setUserType] = useState('admin'); // admin | medico | paciente
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifications, setNotifications] = useState(3);

  const data = {
    pacientes: pacientesData,
    consultas: consultasData,
    leitos: leitosData,
  };

  return (
    <div className={styles.app}>
      <Header
        userType={userType}
        setUserType={(t) => {
          setUserType(t);
          setCurrentPage('dashboard');
        }}
        notifications={notifications}
        setSidebarOpen={setSidebarOpen}
        sidebarOpen={sidebarOpen}
      />

      <div className={styles.layout}>
        <Sidebar
          userType={userType}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className={styles.main}>
          {/* Dashboard */}
          {currentPage === 'dashboard' && (
            <Dashboard
              consultas={data.consultas}
              leitos={data.leitos}
              pacientes={data.pacientes}
            />
          )}

          {/* Página de Pacientes */}
          {currentPage === 'pacientes' && (
            <Pacientes
              pacientes={data.pacientes}
              onView={(id) => console.log('ver paciente', id)}
              onEdit={(id) => console.log('editar paciente', id)}
              onDelete={(id) => console.log('deletar paciente', id)}
            />
          )}

          {/* Página de Telemedicina */}
          {currentPage === 'telemedicina' && (
            <Telemedicina
              consultas={data.consultas}
              onStart={(id) => console.log('iniciar teleconsulta', id)}
            />
          )}

          {/* Página de Profissionais */}
          {currentPage === 'profissionais' && <Profissionais />}

          {/* Página de Consultas */}
          {currentPage === 'consultas' && <Consultas />}

          {/* Página de Leitos */}
          {currentPage === 'leitos' && <Leitos />}

          {/* Página de Relatórios */}
          {currentPage === 'relatorios' && <Relatorios />}

          {/* Página de Segurança */}
          {currentPage === 'seguranca' && <Seguranca />}

          {/* Página de Agenda */}
          {currentPage === 'agenda' && <Agenda />}

          {/* Página de Prontuários */}
          {currentPage === 'prontuarios' && <Prontuarios />}

          {/* Página de Histórico */}
          {currentPage === 'historico' && <Historico />}

          {/* Página de Exames */}
          {currentPage === 'exames' && <Exames />}

          {/* Placeholder para outras páginas */}
          {currentPage !== 'dashboard' &&
            currentPage !== 'pacientes' &&
            currentPage !== 'telemedicina' &&
            currentPage !== 'profissionais' &&
            currentPage !== 'consultas' &&
            currentPage !== 'leitos' &&
            currentPage !== 'relatorios' &&
            currentPage !== 'seguranca' &&
            currentPage !== 'agenda' &&
            currentPage !== 'prontuarios' &&
            currentPage !== 'historico' && 
            currentPage !== 'exames' &&(
              <div className={styles.placeholder}>
                <h2>{currentPage}</h2>
                <p className="muted">Esta seção será implementada em breve.</p>
              </div>
            )}
        </main>
      </div>
    </div>
  );
}
