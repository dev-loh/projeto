import React, { useState, useMemo } from "react";
import {
  CalendarDays,
  Search,
  Eye,
  Edit3,
  Trash2,
  Plus,
} from "lucide-react";
import styles from "./Consultas.module.css";

import ModalConsultaView from "./ModalConsultaView";
import ModalConsultaEdit from "./ModalConsultaEdit";
import ModalConsultaDelete from "./ModalConsultaDelete";

/**
 * ===========================================
 * COMPONENTE: Consultas (com modais integrados)
 * ===========================================
 * - Layout híbrido (tabela + cards)
 * - Tema azul/branco (VidaPlus)
 * - Busca por paciente
 * - Modais integrados: visualizar, editar, excluir
 * - Dados simulados em estado local
 */

export default function Consultas() {
  // ===============================
  // Estado principal da lista
  // ===============================
  const [consultas, setConsultas] = useState([
    {
      id: 1,
      paciente: "Maria Silva",
      profissional: "Dr. João Almeida",
      dataHora: "12/11/2025 - 09:30",
      tipo: "Presencial",
      status: "Confirmada",
    },
    {
      id: 2,
      paciente: "Carlos Souza",
      profissional: "Dra. Beatriz Lima",
      dataHora: "13/11/2025 - 14:00",
      tipo: "Telemedicina",
      status: "Pendente",
    },
    {
      id: 3,
      paciente: "Ana Paula",
      profissional: "Dr. Marcos Paulo",
      dataHora: "14/11/2025 - 10:00",
      tipo: "Presencial",
      status: "Cancelada",
    },
    {
      id: 4,
      paciente: "Rafael Costa",
      profissional: "Enf. Ana Souza",
      dataHora: "15/11/2025 - 11:15",
      tipo: "Telemedicina",
      status: "Concluída",
    },
  ]);

  // ===============================
  // Busca
  // ===============================
  const [busca, setBusca] = useState("");

  const consultasFiltradas = useMemo(() => {
    return consultas.filter((c) =>
      c.paciente.toLowerCase().includes(busca.toLowerCase())
    );
  }, [busca, consultas]);

  // ===============================
  // Controle dos modais
  // ===============================
  const [modalView, setModalView] = useState(false);
  const [modalEdit, setModalEdit] = useState(false);
  const [modalDelete, setModalDelete] = useState(false);
  const [consultaSelecionada, setConsultaSelecionada] = useState(null);

  // ===============================
  // Handlers principais
  // ===============================
  const abrirModalView = (consulta) => {
    setConsultaSelecionada(consulta);
    setModalView(true);
  };

  const abrirModalEdit = (consulta) => {
    setConsultaSelecionada(consulta);
    setModalEdit(true);
  };

  const abrirModalDelete = (consulta) => {
    setConsultaSelecionada(consulta);
    setModalDelete(true);
  };

  // Adiciona nova consulta fictícia
  const adicionarConsulta = () => {
    const nova = {
      id: Date.now(),
      paciente: "Novo Paciente",
      profissional: "Profissional",
      dataHora: "16/11/2025 - 08:00",
      tipo: "Presencial",
      status: "Pendente",
    };
    setConsultas((prev) => [...prev, nova]);
  };

  // Atualiza consulta (usado no modal de edição)
  const salvarConsulta = (dados) => {
    setConsultas((prev) =>
      prev.map((c) => (c.id === dados.id ? { ...dados } : c))
    );
  };

  // Exclui consulta (usado no modal de exclusão)
  const excluirConsulta = (id) => {
    setConsultas((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className={styles.container}>
      {/* ===============================
          CABEÇALHO
         =============================== */}
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <CalendarDays size={28} className={styles.icon} />
          <div>
            <h2 className={styles.title}>Consultas</h2>
            <p className={styles.subtitle}>
              Acompanhe e gerencie todas as consultas agendadas
            </p>
          </div>
        </div>

        <button className={styles.btnAdd} onClick={adicionarConsulta}>
          <Plus size={18} /> Nova Consulta
        </button>
      </div>

      {/* ===============================
          BARRA DE BUSCA
         =============================== */}
      <div className={styles.searchBar}>
        <Search size={16} />
        <input
          type="text"
          placeholder="Buscar por paciente..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </div>

      {/* ===============================
          TABELA DE CONSULTAS (DESKTOP)
         =============================== */}
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Paciente</th>
              <th>Profissional</th>
              <th>Data / Hora</th>
              <th>Tipo</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {consultasFiltradas.length > 0 ? (
              consultasFiltradas.map((c) => (
                <tr key={c.id}>
                  <td>{c.paciente}</td>
                  <td>{c.profissional}</td>
                  <td>{c.dataHora}</td>
                  <td>{c.tipo}</td>
                  <td>
                    <span
                      className={`${styles.status} ${
                        styles[c.status.toLowerCase()]
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                  <td className={styles.actions}>
                    <button
                      className={styles.btnView}
                      onClick={() => abrirModalView(c)}
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      className={styles.btnEdit}
                      onClick={() => abrirModalEdit(c)}
                    >
                      <Edit3 size={16} />
                    </button>
                    <button
                      className={styles.btnDelete}
                      onClick={() => abrirModalDelete(c)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className={styles.empty}>
                  Nenhuma consulta encontrada.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ===============================
          CARDS DE CONSULTAS (MOBILE)
         =============================== */}
      <div className={styles.cardsWrapper}>
        {consultasFiltradas.length > 0 ? (
          consultasFiltradas.map((c) => (
            <div key={c.id} className={styles.card}>
              <div className={styles.cardHeader}>
                <h3>{c.paciente}</h3>
                <span
                  className={`${styles.status} ${
                    styles[c.status.toLowerCase()]
                  }`}
                >
                  {c.status}
                </span>
              </div>
              <p>
                <strong>Profissional:</strong> {c.profissional}
              </p>
              <p>
                <strong>Data/Hora:</strong> {c.dataHora}
              </p>
              <p>
                <strong>Tipo:</strong> {c.tipo}
              </p>
              <div className={styles.cardActions}>
                <button onClick={() => abrirModalView(c)}>
                  <Eye size={16} />
                </button>
                <button onClick={() => abrirModalEdit(c)}>
                  <Edit3 size={16} />
                </button>
                <button onClick={() => abrirModalDelete(c)}>
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className={styles.empty}>Nenhuma consulta encontrada.</p>
        )}
      </div>

      {/* ===============================
          MODAIS
         =============================== */}
      <ModalConsultaView
        isOpen={modalView}
        onClose={() => setModalView(false)}
        consulta={consultaSelecionada}
      />

      <ModalConsultaEdit
        isOpen={modalEdit}
        onClose={() => setModalEdit(false)}
        consulta={consultaSelecionada}
        onSave={salvarConsulta}
      />

      <ModalConsultaDelete
        isOpen={modalDelete}
        onClose={() => setModalDelete(false)}
        consulta={consultaSelecionada}
        onConfirm={excluirConsulta}
      />
    </div>
  );
}
