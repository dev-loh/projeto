import React, { useState, useMemo } from "react";
import { Search, Plus, Eye, Edit3, Trash2, Stethoscope } from "lucide-react";
import ModalProfissionalView from "./ModalProfissionalView";
import ModalProfissionalEdit from "./ModalProfissionalEdit";
import ModalProfissionalDelete from "./ModalProfissionalDelete";
import styles from "./Profissionais.module.css";

/**
 * Componente: Profissionais
 * Tema: Azul e Branco (VidaPlus / Wellness Tech)
 *
 * Funcionalidades:
 * - Lista de profissionais (mock local)
 * - Busca por nome
 * - Visualizar / Editar / Excluir com modais integrados
 * - Edição e exclusão refletem imediatamente na tabela
 */

export default function Profissionais() {
  /** ================================
   *  Estado principal da lista
   *  ================================ */
  const [profissionais, setProfissionais] = useState([
    {
      id: 1,
      nome: "Dr. João Silva",
      especialidade: "Cardiologia",
      registro: "CRM 12345-SP",
      status: "Ativo",
    },
    {
      id: 2,
      nome: "Enf. Ana Souza",
      especialidade: "Enfermagem Geral",
      registro: "COREN 56789-SP",
      status: "Em Plantão",
    },
    {
      id: 3,
      nome: "Dra. Beatriz Lima",
      especialidade: "Pediatria",
      registro: "CRM 67890-SP",
      status: "Folga",
    },
    {
      id: 4,
      nome: "Dr. Marcos Paulo",
      especialidade: "Ortopedia",
      registro: "CRM 23456-SP",
      status: "Inativo",
    },
  ]);

  /** ================================
   *  Estados de controle dos modais
   *  ================================ */
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedProfissional, setSelectedProfissional] = useState(null);

  /** ================================
   *  Estado do campo de busca
   *  ================================ */
  const [busca, setBusca] = useState("");

  // Filtro por nome
  const profissionaisFiltrados = useMemo(() => {
    return profissionais.filter((p) =>
      p.nome.toLowerCase().includes(busca.toLowerCase())
    );
  }, [busca, profissionais]);

  /** ================================
   *  Handlers principais
   *  ================================ */

  // Visualizar profissional
  const handleView = (profissional) => {
    setSelectedProfissional(profissional);
    setViewModalOpen(true);
  };

  // Editar profissional
  const handleEdit = (profissional) => {
    setSelectedProfissional(profissional);
    setEditModalOpen(true);
  };

  // Salvar alterações (vindo do ModalProfissionalEdit)
  const handleSaveEdit = (profAtualizado) => {
    setProfissionais((prev) =>
      prev.map((p) => (p.id === profAtualizado.id ? profAtualizado : p))
    );
  };

  // Excluir profissional
  const handleDelete = (profissional) => {
    setSelectedProfissional(profissional);
    setDeleteModalOpen(true);
  };

  // Confirmar exclusão
  const confirmDelete = (id) => {
    setProfissionais((prev) => prev.filter((p) => p.id !== id));
    setDeleteModalOpen(false);
    setSelectedProfissional(null);
  };

  return (
    <div className={styles.container}>
      {/* Header da página */}
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <Stethoscope size={28} className={styles.icon} />
          <div>
            <h2 className={styles.title}>Profissionais</h2>
            <p className={styles.subtitle}>
              Gestão de profissionais de saúde cadastrados no sistema
            </p>
          </div>
        </div>

        {/* Botão de novo profissional */}
        <button
          className={styles.btnAdd}
          onClick={() =>
            setProfissionais((prev) => [
              ...prev,
              {
                id: Date.now(),
                nome: "Novo Profissional",
                especialidade: "Especialidade",
                registro: "CRM/COREN",
                status: "Ativo",
              },
            ])
          }
        >
          <Plus size={18} />
          Novo Profissional
        </button>
      </div>

      {/* Campo de busca */}
      <div className={styles.searchBar}>
        <Search size={16} />
        <input
          type="text"
          placeholder="Buscar por nome..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </div>

      {/* Tabela de profissionais */}
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Nome</th>
              <th>Especialidade</th>
              <th>Registro</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>
            {profissionaisFiltrados.length > 0 ? (
              profissionaisFiltrados.map((prof) => (
                <tr key={prof.id}>
                  <td>{prof.nome}</td>
                  <td>{prof.especialidade}</td>
                  <td>{prof.registro}</td>
                  <td>
                    <span
                      className={`${styles.status} ${
                        styles[
                          prof.status
                            .toLowerCase()
                            .replace(" ", "_")
                            .replace("ã", "a")
                        ]
                      }`}
                    >
                      {prof.status}
                    </span>
                  </td>
                  <td className={styles.actions}>
                    <button
                      className={styles.btnView}
                      onClick={() => handleView(prof)}
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      className={styles.btnEdit}
                      onClick={() => handleEdit(prof)}
                    >
                      <Edit3 size={16} />
                    </button>
                    <button
                      className={styles.btnDelete}
                      onClick={() => handleDelete(prof)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className={styles.empty}>
                  Nenhum profissional encontrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modais */}
      <ModalProfissionalView
        isOpen={viewModalOpen}
        onClose={() => {
          setViewModalOpen(false);
          setSelectedProfissional(null);
        }}
        profissional={selectedProfissional}
      />

      <ModalProfissionalEdit
        isOpen={editModalOpen}
        onClose={() => {
          setEditModalOpen(false);
          setSelectedProfissional(null);
        }}
        profissional={selectedProfissional}
        onSave={handleSaveEdit}
      />

      <ModalProfissionalDelete
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setSelectedProfissional(null);
        }}
        onConfirm={confirmDelete}
        profissional={selectedProfissional}
      />
    </div>
  );
}
