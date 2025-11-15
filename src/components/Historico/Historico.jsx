import React, { useMemo, useState } from "react";
import {
  Clock,
  Calendar,
  CheckCircle,
  FileText,
  Activity,
  Video,
  Search,
  Filter,
} from "lucide-react";
import styles from "./Historico.module.css";

/**
 * Histórico (visão do paciente)
 * - Layout: tabela simples (desktop) + lista responsiva
 * - Mostra Consultas, Exames, Teleconsultas e Prontuários
 * - Filtros: tipo + busca livre
 * - Sem modal (tudo visível na linha)
 * - Badges coloridos ao lado do tipo (opção 4:C)
 */

const MOCK = [
  {
    id: 1,
    tipo: "Consulta",
    titulo: "Consulta de retorno - coluna lombar",
    dataISO: "2025-11-12T14:30:00",
    medico: "Dra. Ana Paula",
    local: "Consultório 2",
    status: "Concluída",
    resumo: "Avaliação do quadro de dor lombar, medicação ajustada.",
  },
  {
    id: 2,
    tipo: "Exame",
    titulo: "Raio-X Coluna Lombar",
    dataISO: "2025-10-21T09:00:00",
    medico: "Serviço de Imagem",
    local: "Radiologia",
    status: "Disponível",
    resumo: "Imagens realizadas. Laudo disponível.",
  },
  {
    id: 3,
    tipo: "Teleconsulta",
    titulo: "Teleconsulta com Dr. Ricardo",
    dataISO: "2025-09-05T11:00:00",
    medico: "Dr. Ricardo Gomes",
    local: "Teleconsulta (online)",
    status: "Concluída",
    resumo: "Prescrição enviada via portal.",
  },
  {
    id: 4,
    tipo: "Prontuário",
    titulo: "Prontuário: Alta hospitalar",
    dataISO: "2025-08-30T16:00:00",
    medico: "Equipe Hospitalar",
    local: "Hospital VidaPlus",
    status: "Arquivo",
    resumo: "Alta pós-operatória, orientações e acompanhamento.",
  },
  {
    id: 5,
    tipo: "Consulta",
    titulo: "Consulta inicial - triagem",
    dataISO: "2025-11-01T08:45:00",
    medico: "Enfermeiro de Triagem",
    local: "Acolhimento",
    status: "Concluída",
    resumo: "Encaminhado para especialista.",
  },
];

function formatDate(iso) {
  const d = new Date(iso);
  const options = { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" };
  return d.toLocaleString("pt-BR", options);
}

const TYPE_INFO = {
  Consulta: { color: "#2563eb", icon: <CheckCircle size={16} /> },
  Exame: { color: "#16a34a", icon: <Activity size={16} /> },
  Teleconsulta: { color: "#7c3aed", icon: <Video size={16} /> },
  "Prontuário": { color: "#f59e0b", icon: <FileText size={16} /> },
};

export default function Historico() {
  const [busca, setBusca] = useState("");
  const [filtroTipo, setFiltroTipo] = useState("Todos");

  // ordena do mais recente para o mais antigo
  const eventos = useMemo(() => {
    const base = MOCK.slice().sort((a, b) => new Date(b.dataISO) - new Date(a.dataISO));
    return base;
  }, []);

  const listaFiltrada = useMemo(() => {
    return eventos.filter((e) => {
      const matchTipo = filtroTipo === "Todos" || e.tipo === filtroTipo;
      const q = busca.trim().toLowerCase();
      const matchBusca =
        !q ||
        e.titulo.toLowerCase().includes(q) ||
        e.medico.toLowerCase().includes(q) ||
        e.resumo.toLowerCase().includes(q);
      return matchTipo && matchBusca;
    });
  }, [eventos, filtroTipo, busca]);

  return (
    <div className={styles.container}>
      {/* header */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <Clock size={28} className={styles.icon} />
          <div>
            <h2 className={styles.title}>Histórico</h2>
            <p className={styles.subtitle}>Seu extrato de atividades e atendimentos</p>
          </div>
        </div>

        <div className={styles.headerRight}>
          <div className={styles.filtroBusca}>
            <Search size={16} className={styles.searchIcon} />
            <input
              placeholder="Buscar por título, médico ou observação..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </div>

          <div className={styles.selectWrap}>
            <Filter size={14} />
            <select value={filtroTipo} onChange={(e) => setFiltroTipo(e.target.value)}>
              <option value="Todos">Todos</option>
              <option value="Consulta">Consultas</option>
              <option value="Exame">Exames</option>
              <option value="Teleconsulta">Teleconsultas</option>
              <option value="Prontuário">Prontuários</option>
            </select>
          </div>
        </div>
      </div>

      {/* tabela */}
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.colTipo}>Tipo</th>
              <th className={styles.colTitulo}>Evento</th>
              <th className={styles.colMedico}>Médico / Serviço</th>
              <th className={styles.colLocal}>Local</th>
              <th className={styles.colData}>Data</th>
              <th className={styles.colStatus}>Status</th>
            </tr>
          </thead>
          <tbody>
            {listaFiltrada.length === 0 ? (
              <tr>
                <td colSpan="6" className={styles.empty}>Nenhum evento encontrado.</td>
              </tr>
            ) : (
              listaFiltrada.map((e) => {
                const info = TYPE_INFO[e.tipo] || { color: "#94a3b8", icon: <FileText size={16} /> };
                return (
                  <tr key={e.id}>
                    <td className={styles.colTipo}>
                      <div className={styles.typeCell}>
                        <span className={styles.typeBadge} style={{ background: info.color }} />
                        <span className={styles.typeText}>{e.tipo}</span>
                      </div>
                    </td>

                    <td className={styles.colTitulo}>
                      <div className={styles.titleCell}>
                        <div className={styles.eventTitle}>{e.titulo}</div>
                        <div className={styles.eventResumo}>{e.resumo}</div>
                      </div>
                    </td>

                    <td className={styles.colMedico}>{e.medico}</td>
                    <td className={styles.colLocal}>{e.local}</td>
                    <td className={styles.colData}>
                      <Calendar size={14} className={styles.calendarIcon} />
                      <span>{formatDate(e.dataISO)}</span>
                    </td>
                    <td className={styles.colStatus}>
                      <span className={styles.status}>{e.status}</span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* lista responsiva (mobile) */}
      <div className={styles.cardsWrap}>
        {listaFiltrada.map((e) => {
          const info = TYPE_INFO[e.tipo] || { color: "#94a3b8", icon: <FileText size={16} /> };
          return (
            <div className={styles.card} key={e.id}>
              <div className={styles.cardHeader}>
                <div className={styles.cardType}>
                  <span className={styles.typeBadge} style={{ background: info.color }} />
                  <strong>{e.tipo}</strong>
                </div>
                <div className={styles.cardDate}>{formatDate(e.dataISO)}</div>
              </div>

              <div className={styles.cardBody}>
                <div className={styles.cardTitle}>{e.titulo}</div>
                <div className={styles.cardResumo}>{e.resumo}</div>
                <div className={styles.cardMeta}>
                  <span><b>Médico:</b> {e.medico}</span>
                  <span><b>Local:</b> {e.local}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
