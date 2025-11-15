import React, { useState, useMemo } from "react";
import { Bed, Search, Eye, Edit3, Trash2, Plus } from "lucide-react";
import styles from "./Leitos.module.css";

// Importa os modais
import ModalLeitoView from "./ModalLeitoView";
import ModalLeitoEdit from "./ModalLeitoEdit";
import ModalLeitoDelete from "./ModalLeitoDelete";

export default function Leitos() {
  // ==========================
  // ESTADOS PRINCIPAIS
  // ==========================
  const [leitos, setLeitos] = useState([
    { id: 1, numero: "101", tipo: "Enfermaria", status: "Disponível", paciente: "—" },
    { id: 2, numero: "102", tipo: "UTI", status: "Ocupado", paciente: "Carlos Souza" },
    { id: 3, numero: "201", tipo: "Isolamento", status: "Em manutenção", paciente: "—" },
    { id: 4, numero: "202", tipo: "Enfermaria", status: "Ocupado", paciente: "Ana Paula" },
  ]);

  const [busca, setBusca] = useState("");

  // Estados de modal
  const [selectedLeito, setSelectedLeito] = useState(null);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  // ==========================
  // FUNÇÕES AUXILIARES
  // ==========================
  const leitosFiltrados = useMemo(() => {
    return leitos.filter(
      (l) =>
        l.numero.toLowerCase().includes(busca.toLowerCase()) ||
        l.paciente.toLowerCase().includes(busca.toLowerCase())
    );
  }, [busca, leitos]);

  const adicionarLeito = () => {
    const novo = {
      id: Date.now(),
      numero: `L-${leitos.length + 1}`,
      tipo: "Enfermaria",
      status: "Disponível",
      paciente: "—",
    };
    setLeitos((prev) => [...prev, novo]);
  };

  // ==========================
  // AÇÕES DOS MODAIS
  // ==========================
  const abrirVisualizar = (leito) => {
    setSelectedLeito(leito);
    setIsViewOpen(true);
  };

  const abrirEditar = (leito) => {
    setSelectedLeito(leito);
    setIsEditOpen(true);
  };

  const abrirExcluir = (leito) => {
    setSelectedLeito(leito);
    setIsDeleteOpen(true);
  };

  const salvarEdicao = (dadosAtualizados) => {
    setLeitos((prev) =>
      prev.map((l) => (l.id === dadosAtualizados.id ? dadosAtualizados : l))
    );
  };

  const confirmarExclusao = (id) => {
    setLeitos((prev) => prev.filter((l) => l.id !== id));
  };

  // ==========================
  // INTERFACE
  // ==========================
  return (
    <div className={styles.container}>
      {/* HEADER */}
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <Bed size={28} className={styles.icon} />
          <div>
            <h2 className={styles.title}>Leitos</h2>
            <p className={styles.subtitle}>
              Gerencie a ocupação e disponibilidade dos leitos hospitalares
            </p>
          </div>
        </div>

        <button className={styles.btnAdd} onClick={adicionarLeito}>
          <Plus size={18} /> Novo Leito
        </button>
      </div>

      {/* BUSCA */}
      <div className={styles.searchBar}>
        <Search size={16} />
        <input
          type="text"
          placeholder="Buscar por número ou paciente..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </div>

      {/* TABELA (DESKTOP) */}
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Número</th>
              <th>Tipo</th>
              <th>Status</th>
              <th>Paciente</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {leitosFiltrados.length > 0 ? (
              leitosFiltrados.map((l) => (
                <tr key={l.id}>
                  <td>{l.numero}</td>
                  <td>{l.tipo}</td>
                  <td>
                    <span
                      className={`${styles.status} ${
                        styles[l.status.toLowerCase().replace(/\s/g, "")]
                      }`}
                    >
                      {l.status}
                    </span>
                  </td>
                  <td>{l.paciente}</td>
                  <td className={styles.actions}>
                    <button
                      className={styles.btnView}
                      onClick={() => abrirVisualizar(l)}
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      className={styles.btnEdit}
                      onClick={() => abrirEditar(l)}
                    >
                      <Edit3 size={16} />
                    </button>
                    <button
                      className={styles.btnDelete}
                      onClick={() => abrirExcluir(l)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className={styles.empty}>
                  Nenhum leito encontrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* CARDS (MOBILE) */}
      <div className={styles.cardsWrapper}>
        {leitosFiltrados.length > 0 ? (
          leitosFiltrados.map((l) => (
            <div key={l.id} className={styles.card}>
              <div className={styles.cardHeader}>
                <h3>Leito {l.numero}</h3>
                <span
                  className={`${styles.status} ${
                    styles[l.status.toLowerCase().replace(/\s/g, "")]
                  }`}
                >
                  {l.status}
                </span>
              </div>
              <p>
                <strong>Tipo:</strong> {l.tipo}
              </p>
              <p>
                <strong>Paciente:</strong> {l.paciente}
              </p>
              <div className={styles.cardActions}>
                <button onClick={() => abrirVisualizar(l)}>
                  <Eye size={16} />
                </button>
                <button onClick={() => abrirEditar(l)}>
                  <Edit3 size={16} />
                </button>
                <button onClick={() => abrirExcluir(l)}>
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className={styles.empty}>Nenhum leito encontrado.</p>
        )}
      </div>

      {/* MODAIS */}
      <ModalLeitoView
        isOpen={isViewOpen}
        onClose={() => setIsViewOpen(false)}
        leito={selectedLeito}
      />
      <ModalLeitoEdit
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        leito={selectedLeito}
        onSave={salvarEdicao}
      />
      <ModalLeitoDelete
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        leito={selectedLeito}
        onConfirm={confirmarExclusao}
      />
    </div>
  );
}
