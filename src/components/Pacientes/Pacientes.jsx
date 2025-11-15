import React, { useMemo, useState } from 'react';
import styles from './Pacientes.module.css';
import { Search, User, Edit2, Trash2, Eye } from 'lucide-react';
// Modais que já enviamos anteriormente
import ModalPacienteView from './ModalPacienteView';
import ModalPacienteEdit from './ModalPacienteEdit';
import ModalConfirmDelete from './ModalConfirmDelete';

/**
 * Pacientes.jsx
 * - Lista local (interna) de pacientes (escolha: Dados: A)
 * - Desktop: tabela com colunas e coluna Ações (Ícone + texto)
 * - Mobile: cards com 3 botões visíveis (Visualizar, Editar, Excluir)
 * - Integração com:
 *    - ModalPacienteView (visualizar)
 *    - ModalPacienteEdit (editar -> salva no estado local)
 *    - ModalConfirmDelete (confirma exclusão)
 *
 * Observações:
 * - Os modais foram implementados separadamente e importados aqui.
 * - Esse componente controla a lista em memória (sem persistência externa).
 */

/* ===== MOCK INICIAL (lista local, conforme seu pedido "A") ===== */
const INITIAL_PACIENTES = [
  { id: 1, nome: 'Maria Silva', cpf: '123.456.789-00', idade: 45, status: 'Ativo', ultimaConsulta: '2024-10-28' },
  { id: 2, nome: 'João Santos', cpf: '987.654.321-00', idade: 62, status: 'Internado', ultimaConsulta: '2024-11-02' },
  { id: 3, nome: 'Ana Costa', cpf: '456.789.123-00', idade: 34, status: 'Ativo', ultimaConsulta: '2024-11-01' },
  { id: 4, nome: 'Pedro Oliveira', cpf: '321.654.987-00', idade: 51, status: 'Aguardando Consulta', ultimaConsulta: '2024-10-30' }
];

export default function Pacientes() {
  // estado principal: lista de pacientes
  const [pacientes, setPacientes] = useState(INITIAL_PACIENTES);

  // busca / ordenação simples
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('nome');
  const [direction, setDirection] = useState('asc');

  // modais: view, edit, confirm delete
  const [viewOpen, setViewOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  // paciente atualmente selecionado (para view/edit/delete)
  const [selectedPaciente, setSelectedPaciente] = useState(null);

  /* ========= Filtragem + ordenação (memoizada) ========= */
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = pacientes.filter(p => {
      if (!q) return true;
      return (
        p.nome.toLowerCase().includes(q) ||
        (p.cpf || '').toLowerCase().includes(q)
      );
    });

    // ordenação simples baseada no campo sortBy
    const sorted = [...list].sort((a, b) => {
      const A = (a[sortBy] || '').toString().toLowerCase();
      const B = (b[sortBy] || '').toString().toLowerCase();
      if (A === B) return 0;
      if (direction === 'asc') return A < B ? -1 : 1;
      return A > B ? -1 : 1;
    });

    return sorted;
  }, [pacientes, query, sortBy, direction]);

  /* ======= Handlers para abrir modais ======= */
  const openView = (paciente) => {
    setSelectedPaciente(paciente);
    setViewOpen(true);
  };

  const openEdit = (paciente) => {
    setSelectedPaciente(paciente);
    setEditOpen(true);
  };

  const openConfirmDelete = (paciente) => {
    setSelectedPaciente(paciente);
    setConfirmOpen(true);
  };

  /* ======= Handlers para ações ======= */
  // Salva a edição no estado local (recebe paciente atualizado do modal)
  const handleSaveEdited = (updated) => {
    setPacientes(prev => prev.map(p => (p.id === updated.id ? updated : p)));
    // selectedPaciente pode atualizar automaticamente
    setSelectedPaciente(updated);
  };

  // Remove paciente após confirmação
  const handleDeleteConfirmed = (id) => {
    setPacientes(prev => prev.filter(p => p.id !== id));
    setConfirmOpen(false);
    // limpar seleção se estava selecionado
    if (selectedPaciente && selectedPaciente.id === id) {
      setSelectedPaciente(null);
    }
  };

  /* ======= UI ======= */
  return (
    <section className={styles.wrap} aria-labelledby="pacientes-title">
      {/* Header com título, busca e ações */}
      <div className={styles.header}>
        <h2 id="pacientes-title">Gestão de Pacientes</h2>

        <div className={styles.controls}>
          {/* Busca */}
          <div className={styles.search}>
            <Search size={16} />
            <input
              type="search"
              aria-label="Buscar paciente por nome ou CPF"
              placeholder="Buscar paciente ou CPF..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {/* Ações: ordenação / criar novo (cria um mock simples) */}
          <div className={styles.actions}>
            <label className={styles.sortLabel}>
              Ordenar por:
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Ordenar por"
              >
                <option value="nome">Nome</option>
                <option value="idade">Idade</option>
                <option value="ultimaConsulta">Última consulta</option>
              </select>
            </label>

            <button
              className={styles.iconBtn}
              title="Alternar direção"
              onClick={() => setDirection(d => (d === 'asc' ? 'desc' : 'asc'))}
            >
              {direction === 'asc' ? '↑' : '↓'}
            </button>

            <button
              className={styles.primaryBtn}
              onClick={() => {
                // Criar novo paciente fictício (exemplo)
                const nextId = Math.max(...pacientes.map(p => p.id)) + 1;
                const novo = {
                  id: nextId,
                  nome: `Novo Paciente ${nextId}`,
                  cpf: '000.000.000-00',
                  idade: 0,
                  status: 'Ativo',
                  ultimaConsulta: '-'
                };
                setPacientes(prev => [novo, ...prev]);
                // opcional: abrir edição imediata
                setSelectedPaciente(novo);
                setEditOpen(true);
              }}
            >
              + Novo Paciente
            </button>
          </div>
        </div>
      </div>

      {/* ======= TABELA (desktop) ======= */}
      <div className={styles.tableWrap} role="table" aria-label="Tabela de pacientes">
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Paciente</th>
              <th>CPF</th>
              <th>Idade</th>
              <th>Status</th>
              <th>Última Consulta</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map(p => (
              <tr key={p.id} className={styles.row}>
                <td>
                  <div className={styles.rowLeft}>
                    <div className={styles.avatar}><User size={16} /></div>
                    <div>
                      <div className={styles.name}>{p.nome}</div>
                      <div className={styles.muted}>{p.email || ''}</div>
                    </div>
                  </div>
                </td>

                <td className={styles.muted}>{p.cpf}</td>

                <td>{p.idade} anos</td>

                <td>
                  <span className={`${styles.badge} ${p.status === 'Internado' ? styles.badgeRed : styles.badgeGreen}`}>
                    {p.status}
                  </span>
                </td>

                <td className={styles.muted}>{p.ultimaConsulta}</td>

                {/* Ações: Ícone + Texto (opção 2 escolhida) */}
                <td>
                  <div className={styles.rowActionsText}>
                    <button className={styles.actionBtn} onClick={() => openView(p)} aria-label={`Ver ${p.nome}`}>
                      <Eye size={16} /> <span>Visualizar</span>
                    </button>

                    <button className={styles.actionBtn} onClick={() => openEdit(p)} aria-label={`Editar ${p.nome}`}>
                      <Edit2 size={16} /> <span>Editar</span>
                    </button>

                    <button className={styles.actionBtnDanger} onClick={() => openConfirmDelete(p)} aria-label={`Excluir ${p.nome}`}>
                      <Trash2 size={16} /> <span>Excluir</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td colSpan="6" className={styles.empty}>Nenhum paciente encontrado.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ======= CARDS (mobile) - visíveis via CSS em telas pequenas ======= */}
      <div className={styles.cards}>
        {filtered.map(p => (
          <article key={p.id} className={styles.card} aria-label={`Paciente ${p.nome}`}>
            <header className={styles.cardHead}>
              <div className={styles.cardLeft}>
                <div className={styles.avatar}><User size={18} /></div>
                <div>
                  <div className={styles.name}>{p.nome}</div>
                  <div className={styles.muted}>{p.cpf}</div>
                </div>
              </div>

              <div className={styles.cardStatus}>
                <span className={`${styles.badge} ${p.status === 'Internado' ? styles.badgeRed : styles.badgeGreen}`}>
                  {p.status}
                </span>
              </div>
            </header>

            <div className={styles.cardBody}>
              <div><strong>Idade:</strong> {p.idade} anos</div>
              <div className={styles.muted}><strong>Última:</strong> {p.ultimaConsulta}</div>
            </div>

            {/* Mobile ações: 3 botões visíveis (opção A escolhida) */}
            <footer className={styles.cardFooter}>
              <button className={styles.iconSmallAction} onClick={() => openView(p)} aria-label={`Visualizar ${p.nome}`}>
                <Eye size={16} /> <span>Visualizar</span>
              </button>

              <button className={styles.iconSmallAction} onClick={() => openEdit(p)} aria-label={`Editar ${p.nome}`}>
                <Edit2 size={16} /> <span>Editar</span>
              </button>

              <button className={styles.iconSmallActionDanger} onClick={() => openConfirmDelete(p)} aria-label={`Excluir ${p.nome}`}>
                <Trash2 size={16} /> <span>Excluir</span>
              </button>
            </footer>
          </article>
        ))}
      </div>

      {/* ======= MODAIS ======= */}
      <ModalPacienteView
        isOpen={viewOpen}
        onClose={() => setViewOpen(false)}
        paciente={selectedPaciente}
      />

      <ModalPacienteEdit
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
        paciente={selectedPaciente}
        onSave={(updated) => handleSaveEdited(updated)}
      />

      <ModalConfirmDelete
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        paciente={selectedPaciente}
        onConfirm={() => selectedPaciente && handleDeleteConfirmed(selectedPaciente.id)}
      />
    </section>
  );
}
