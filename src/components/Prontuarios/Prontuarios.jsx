import React, { useState } from "react";
import styles from "./Prontuarios.module.css";

import {
  FileText,
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  FileDown,
  History,
  X,
} from "lucide-react";

export default function Prontuarios() {
  const [busca, setBusca] = useState("");
  const [filtroTipo, setFiltroTipo] = useState("todos");
  const [filtroStatus, setFiltroStatus] = useState("todos");

  // ==============================
  // ESTADOS DOS MODAIS
  // ==============================
  const [modalNovo, setModalNovo] = useState(false);
  const [modalEditar, setModalEditar] = useState(false);
  const [modalVisualizar, setModalVisualizar] = useState(false);
  const [modalExcluir, setModalExcluir] = useState(false);
  const [modalHistorico, setModalHistorico] = useState(false);

  // Prontuário selecionado (para visualizar/editar/excluir)
  const [prontuarioSelecionado, setProntuarioSelecionado] = useState(null);

  // ==============================
  // MOCK DE PRONTUÁRIOS
  // ==============================
  const [prontuarios, setProntuarios] = useState([
    {
      id: 1,
      paciente: "Carlos Eduardo",
      data: "12/03/2025",
      medico: "Dra. Ana Paula",
      tipo: "Consulta",
      status: "Aberto",
      descricao: "Paciente relatou dores lombares há 2 semanas.",
      observacoes: "Solicitado exame de raio-x e repouso.",
      historico: [
        {
          data: "12/03/2025",
          acao: "Prontuário criado",
          autor: "Dra. Ana Paula",
          detalhes: "Primeiro registro",
        },
        {
          data: "13/03/2025",
          acao: "Atualização",
          autor: "Dra. Ana Paula",
          detalhes: "Solicitado exame de imagem",
        },
      ],
    },
    {
      id: 2,
      paciente: "Maria Silva",
      data: "10/03/2025",
      medico: "Dr. Ricardo Gomes",
      tipo: "Exame",
      status: "Finalizado",
      descricao: "Exame de sangue de rotina.",
      observacoes: "Todos os parâmetros normais.",
      historico: [
        {
          data: "10/03/2025",
          acao: "Exame realizado",
          autor: "Dr. Ricardo Gomes",
          detalhes: "Coleta finalizada",
        },
      ],
    },
    {
      id: 3,
      paciente: "João Pereira",
      data: "09/03/2025",
      medico: "Dra. Letícia Souza",
      tipo: "Cirurgia",
      status: "Em andamento",
      descricao: "Cirurgia de apendicite.",
      observacoes: "Paciente estável no pós-operatório.",
      historico: [
        {
          data: "09/03/2025",
          acao: "Cirurgia iniciada",
          autor: "Dra. Letícia Souza",
          detalhes: "Entrada no centro cirúrgico",
        },
        {
          data: "09/03/2025",
          acao: "Cirurgia concluída",
          autor: "Dra. Letícia Souza",
          detalhes: "Procedimento bem-sucedido",
        },
      ],
    },
  ]);

  // ==============================
  // FILTRAGEM
  // ==============================
  const listaFiltrada = prontuarios.filter((p) => {
    const buscaLower = busca.toLowerCase();
    const matchBusca =
      p.paciente.toLowerCase().includes(buscaLower) ||
      p.medico.toLowerCase().includes(buscaLower);

    const matchTipo = filtroTipo === "todos" || p.tipo === filtroTipo;
    const matchStatus =
      filtroStatus === "todos" || p.status === filtroStatus;

    return matchBusca && matchTipo && matchStatus;
  });

  // ==============================
  // HANDLERS DOS MODAIS
  // ==============================
  const abrirNovo = () => {
    setProntuarioSelecionado(null);
    setModalNovo(true);
  };

  const abrirEditar = (p) => {
    setProntuarioSelecionado(p);
    setModalEditar(true);
  };

  const abrirVisualizar = (p) => {
    setProntuarioSelecionado(p);
    setModalVisualizar(true);
  };

  const abrirExcluir = (p) => {
    setProntuarioSelecionado(p);
    setModalExcluir(true);
  };

  const abrirHistorico = (p) => {
    setProntuarioSelecionado(p);
    setModalHistorico(true);
    setModalVisualizar(false);
  };

  const fecharModais = () => {
    setModalNovo(false);
    setModalEditar(false);
    setModalVisualizar(false);
    setModalExcluir(false);
    setModalHistorico(false);
    setProntuarioSelecionado(null);
  };

  // ============================================================
  // SALVAR — (MOCK)
  // ============================================================
  const salvarNovo = () => {
    alert("Novo prontuário criado! (mock)");
    fecharModais();
  };

  const salvarEdicao = () => {
    alert("Prontuário atualizado! (mock)");
    fecharModais();
  };

  // ============================================================
  // EXCLUIR — (MOCK)
  // ============================================================
  const excluirProntuario = () => {
    alert("Prontuário excluído! (mock)");
    fecharModais();
  };

  return (
    <div className={styles.container}>
      {/* ====================================================
          CABEÇALHO
      ==================================================== */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <FileText size={30} className={styles.icon} />
          <div>
            <h2 className={styles.title}>Prontuários</h2>
            <p className={styles.subtitle}>
              Gerencie os prontuários médicos dos pacientes
            </p>
          </div>
        </div>

        <button className={styles.btnNovo} onClick={abrirNovo}>
          <Plus size={18} /> Novo Prontuário
        </button>
      </div>

      {/* ====================================================
          BUSCA + FILTROS
      ==================================================== */}
      <div className={styles.filtros}>
        <div className={styles.campoBusca}>
          <Search size={18} />
          <input
            type="text"
            placeholder="Buscar por paciente ou médico..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>

        <div className={styles.campoSelect}>
          <Filter size={18} />
          <select
            value={filtroTipo}
            onChange={(e) => setFiltroTipo(e.target.value)}
          >
            <option value="todos">Tipo</option>
            <option value="Consulta">Consulta</option>
            <option value="Exame">Exame</option>
            <option value="Cirurgia">Cirurgia</option>
            <option value="Internação">Internação</option>
          </select>
        </div>

        <div className={styles.campoSelect}>
          <Filter size={18} />
          <select
            value={filtroStatus}
            onChange={(e) => setFiltroStatus(e.target.value)}
          >
            <option value="todos">Status</option>
            <option value="Aberto">Aberto</option>
            <option value="Em andamento">Em andamento</option>
            <option value="Finalizado">Finalizado</option>
          </select>
        </div>
      </div>

      {/* ====================================================
           TABELA (DESKTOP)
      ==================================================== */}
      <table className={styles.tabela}>
        <thead>
          <tr>
            <th>Paciente</th>
            <th>Data</th>
            <th>Médico</th>
            <th>Tipo</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {listaFiltrada.map((p) => (
            <tr key={p.id}>
              <td>{p.paciente}</td>
              <td>{p.data}</td>
              <td>{p.medico}</td>
              <td>{p.tipo}</td>
              <td>
                <span
                  className={`${styles.status} ${
                    styles["status" + p.status.replace(" ", "")]
                  }`}
                >
                  {p.status}
                </span>
              </td>

              <td className={styles.acoes}>
                <Eye size={18} onClick={() => abrirVisualizar(p)} />
                <Edit size={18} onClick={() => abrirEditar(p)} />
                <Trash2 size={18} onClick={() => abrirExcluir(p)} />
                <FileDown size={18} />
                <History size={18} onClick={() => abrirHistorico(p)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ====================================================
           CARDS (MOBILE)
      ==================================================== */}
      <div className={styles.listaCards}>
        {listaFiltrada.map((p) => (
          <div className={styles.card} key={p.id}>
            <h3>{p.paciente}</h3>

            <p><b>Data:</b> {p.data}</p>
            <p><b>Médico:</b> {p.medico}</p>
            <p><b>Tipo:</b> {p.tipo}</p>

            <p>
              <b>Status:</b>{" "}
              <span
                className={`${styles.status} ${
                  styles["status" + p.status.replace(" ", "")]
                }`}
              >
                {p.status}
              </span>
            </p>

            <div className={styles.cardAcoes}>
              <Eye size={20} onClick={() => abrirVisualizar(p)} />
              <Edit size={20} onClick={() => abrirEditar(p)} />
              <Trash2 size={20} onClick={() => abrirExcluir(p)} />
              <FileDown size={20} />
              <History size={20} onClick={() => abrirHistorico(p)} />
            </div>
          </div>
        ))}
      </div>

      {/* ====================================================
           MODAL — NOVO PRONTUÁRIO
      ==================================================== */}
      {modalNovo && (
        <div className={styles.overlay} onClick={fecharModais}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3>Novo Prontuário</h3>

            <div className={styles.modalForm}>
              <label>Paciente</label>
              <input type="text" placeholder="Nome do paciente" />

              <label>Médico Responsável</label>
              <input type="text" placeholder="Nome do médico" />

              <label>Data</label>
              <input type="date" />

              <label>Tipo</label>
              <select>
                <option>Consulta</option>
                <option>Exame</option>
                <option>Cirurgia</option>
                <option>Internação</option>
              </select>

              <label>Status</label>
              <select>
                <option>Aberto</option>
                <option>Em andamento</option>
                <option>Finalizado</option>
              </select>

              <label>Descrição</label>
              <textarea placeholder="Descrição detalhada..." />

              <label>Observações</label>
              <textarea placeholder="Observações gerais..." />
            </div>

            <div className={styles.modalActions}>
              <button className={styles.btnCancelar} onClick={fecharModais}>
                Fechar
              </button>

              <button className={styles.btnSalvar} onClick={salvarNovo}>
                Salvar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================
           MODAL — EDITAR PRONTUÁRIO
      ==================================================== */}
      {modalEditar && prontuarioSelecionado && (
        <div className={styles.overlay} onClick={fecharModais}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3>Editar Prontuário</h3>

            <div className={styles.modalForm}>
              <label>Paciente</label>
              <input
                type="text"
                defaultValue={prontuarioSelecionado.paciente}
              />

              <label>Médico Responsável</label>
              <input
                type="text"
                defaultValue={prontuarioSelecionado.medico}
              />

              <label>Data</label>
              <input type="date" />

              <label>Tipo</label>
              <select defaultValue={prontuarioSelecionado.tipo}>
                <option>Consulta</option>
                <option>Exame</option>
                <option>Cirurgia</option>
                <option>Internação</option>
              </select>

              <label>Status</label>
              <select defaultValue={prontuarioSelecionado.status}>
                <option>Aberto</option>
                <option>Em andamento</option>
                <option>Finalizado</option>
              </select>

              <label>Descrição</label>
              <textarea defaultValue={prontuarioSelecionado.descricao} />

              <label>Observações</label>
              <textarea defaultValue={prontuarioSelecionado.observacoes} />
            </div>

            <div className={styles.modalActions}>
              <button className={styles.btnCancelar} onClick={fecharModais}>
                Fechar
              </button>

              <button className={styles.btnSalvar} onClick={salvarEdicao}>
                Salvar Alterações
              </button>

              <button
                className={styles.btnExcluir}
                onClick={() => abrirExcluir(prontuarioSelecionado)}
              >
                Excluir
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================
           MODAL — VISUALIZAR PRONTUÁRIO
      ==================================================== */}
      {modalVisualizar && prontuarioSelecionado && (
        <div className={styles.overlay} onClick={fecharModais}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3>Prontuário de {prontuarioSelecionado.paciente}</h3>

            <div className={styles.modalForm}>
              <p><b>Médico:</b> {prontuarioSelecionado.medico}</p>
              <p><b>Data:</b> {prontuarioSelecionado.data}</p>
              <p><b>Tipo:</b> {prontuarioSelecionado.tipo}</p>
              <p><b>Status:</b> {prontuarioSelecionado.status}</p>

              <hr />

              <label>Descrição</label>
              <textarea disabled value={prontuarioSelecionado.descricao} />

              <label>Observações</label>
              <textarea disabled value={prontuarioSelecionado.observacoes} />
            </div>

            <div className={styles.modalActions}>
              <button className={styles.btnCancelar} onClick={fecharModais}>
                Fechar
              </button>

              <button
                className={styles.btnSalvar}
                onClick={() => abrirEditar(prontuarioSelecionado)}
              >
                Editar
              </button>

              <button
                className={styles.btnExcluir}
                onClick={() => abrirHistorico(prontuarioSelecionado)}
              >
                Histórico
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================
           MODAL — HISTÓRICO
      ==================================================== */}
      {modalHistorico && prontuarioSelecionado && (
        <div className={styles.overlay} onClick={fecharModais}>
          <div
            className={styles.modal}
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Histórico de alterações</h3>

            <div className={styles.historicoLista}>
              {prontuarioSelecionado.historico.map((h, index) => (
                <div key={index} className={styles.historicoItem}>
                  <p><b>{h.data}</b> — {h.acao}</p>
                  <p><i>{h.autor}</i></p>
                  <p>{h.detalhes}</p>
                  <hr />
                </div>
              ))}
            </div>

            <div className={styles.modalActions}>
              <button className={styles.btnCancelar} onClick={fecharModais}>
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================
           MODAL — EXCLUIR CONFIRMAÇÃO
      ==================================================== */}
      {modalExcluir && prontuarioSelecionado && (
        <div className={styles.overlay} onClick={fecharModais}>
          <div className={styles.modalConfirm} onClick={(e) => e.stopPropagation()}>
            <h3>Excluir Prontuário</h3>
            <p>
              Tem certeza que deseja excluir o prontuário de{" "}
              <b>{prontuarioSelecionado.paciente}</b>?
            </p>

            <div className={styles.modalActions}>
              <button className={styles.btnCancelar} onClick={fecharModais}>
                Cancelar
              </button>

              <button
                className={styles.btnExcluir}
                onClick={excluirProntuario}
              >
                Excluir
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
