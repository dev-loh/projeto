import React, { useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Plus,
} from "lucide-react";
import styles from "./Agenda.module.css";

/**
 * ============================================
 * AGENDA — Bloco 1 + 2 + Parte inicial do 3
 * ============================================
 * - Agenda semanal
 * - Consultas mock
 * - Cores por tipo
 * - Botão "Nova Consulta"
 * - Modais: Nova, Editar, Cancelar
 */

export default function Agenda() {
  const [semanaAtual, setSemanaAtual] = useState(0);

  // 🔹 MODAIS
  const [modalNovo, setModalNovo] = useState(false);
  const [modalEditar, setModalEditar] = useState(false);
  const [modalCancelar, setModalCancelar] = useState(false);

  // 🔹 Consulta selecionada para edição/cancelamento
  const [consultaSelecionada, setConsultaSelecionada] = useState(null);

  // 🔹 Dias e horários
  const diasSemana = [
    "Segunda",
    "Terça",
    "Quarta",
    "Quinta",
    "Sexta",
    "Sábado",
    "Domingo",
  ];
  const horarios = Array.from({ length: 11 }, (_, i) => `${8 + i}:00`);

  // 🔹 CONSULTAS SIMULADAS (mock)
  const consultas = [
    {
      id: 1,
      dia: "Segunda",
      hora: "09:00",
      paciente: "Carlos Eduardo",
      tipo: "consulta",
    },
    {
      id: 2,
      dia: "Terça",
      hora: "11:00",
      paciente: "Maria Silva",
      tipo: "retorno",
    },
    {
      id: 3,
      dia: "Quarta",
      hora: "14:00",
      paciente: "João Pereira",
      tipo: "urgente",
    },
    {
      id: 4,
      dia: "Sexta",
      hora: "10:00",
      paciente: "Paula Torres",
      tipo: "consulta",
    },
  ];

  // 🔹 Cores dos tipos
  const tipoCor = {
    consulta: "#2563eb",
    retorno: "#16a34a",
    urgente: "#dc2626",
  };

  // 🔹 ABRIR MODAIS
  const abrirModalNovo = () => {
    setConsultaSelecionada(null);
    setModalNovo(true);
  };

  const abrirModalEditar = (consulta) => {
    setConsultaSelecionada(consulta);
    setModalEditar(true);
  };

  const abrirModalCancelar = (consulta) => {
    setConsultaSelecionada(consulta);
    setModalCancelar(true);
  };

  // 🔹 FECHAR MODAIS
  const fecharModais = () => {
    setModalNovo(false);
    setModalEditar(false);
    setModalCancelar(false);
    setConsultaSelecionada(null);
  };

  // 🔹 RENDERIZA EVENTO NO SLOT
  const renderConsulta = (dia, hora) => {
    const evento = consultas.find(
      (c) => c.dia === dia && c.hora === hora
    );

    if (!evento) return null;

    return (
      <div
        className={styles.evento}
        style={{ borderLeft: `4px solid ${tipoCor[evento.tipo]}` }}
        onClick={() => abrirModalEditar(evento)}
      >
        <strong>{evento.hora}</strong>
        <p>{evento.paciente}</p>
        <span
          className={styles.tag}
          style={{ background: tipoCor[evento.tipo] }}
        >
          {evento.tipo}
        </span>
      </div>
    );
  };

  return (
    <div className={styles.container}>
      {/* CABEÇALHO */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <CalendarDays size={28} className={styles.icon} />
          <div>
            <h2 className={styles.title}>Minha Agenda</h2>
            <p className={styles.subtitle}>
              Visualize e gerencie suas consultas da semana
            </p>
          </div>
        </div>

        <div className={styles.headerRight}>
          <div className={styles.navSemana}>
            <button onClick={() => setSemanaAtual(semanaAtual - 1)}>
              <ChevronLeft size={20} />
            </button>
            <span>Semana {semanaAtual + 1}</span>
            <button onClick={() => setSemanaAtual(semanaAtual + 1)}>
              <ChevronRight size={20} />
            </button>
          </div>

          <button
            className={styles.botaoNovaConsulta}
            onClick={abrirModalNovo}
          >
            <Plus size={18} />
            Nova Consulta
          </button>
        </div>
      </div>

      {/* GRADE DA AGENDA */}
      <div className={styles.gradeContainer}>
        {/* HORÁRIOS */}
        <div className={styles.colunaHorarios}>
          {horarios.map((h, i) => (
            <div key={i} className={styles.horarioItem}>
              {h}
            </div>
          ))}
        </div>

        {/* DIAS */}
        <div className={styles.grade}>
          {diasSemana.map((dia, idxDia) => (
            <div key={idxDia} className={styles.colunaDia}>
              <div className={styles.diaTitulo}>{dia}</div>

              {horarios.map((h, i) => (
                <div key={i} className={styles.slot}>
                  {renderConsulta(dia, h)}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* =====================================================
           MODAL — NOVA CONSULTA
         ===================================================== */}
      {modalNovo && (
        <div className={styles.overlay} onClick={fecharModais}>
          <div
            className={styles.modal}
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Nova Consulta</h3>

            <div className={styles.modalForm}>
              <label>Paciente</label>
              <input type="text" placeholder="Nome do paciente" />

              <label>Dia</label>
              <select>
                {diasSemana.map((dia, index) => (
                  <option key={index}>{dia}</option>
                ))}
              </select>

              <label>Horário</label>
              <select>
                {horarios.map((h, index) => (
                  <option key={index}>{h}</option>
                ))}
              </select>

              <label>Tipo</label>
              <select>
                <option value="consulta">Consulta</option>
                <option value="retorno">Retorno</option>
                <option value="urgente">Urgente</option>
              </select>
            </div>

            <div className={styles.modalActions}>
              <button className={styles.btnCancelar} onClick={fecharModais}>
                Fechar
              </button>

              <button className={styles.btnSalvar}>Salvar</button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================
           MODAL — EDITAR CONSULTA
         ===================================================== */}
      {modalEditar && consultaSelecionada && (
        <div className={styles.overlay} onClick={fecharModais}>
          <div
            className={styles.modal}
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Editar Consulta</h3>

            <div className={styles.modalForm}>
              <label>Paciente</label>
              <input
                type="text"
                defaultValue={consultaSelecionada.paciente}
              />

              <label>Dia</label>
              <select defaultValue={consultaSelecionada.dia}>
                {diasSemana.map((dia, index) => (
                  <option key={index}>{dia}</option>
                ))}
              </select>

              <label>Horário</label>
              <select defaultValue={consultaSelecionada.hora}>
                {horarios.map((h, index) => (
                  <option key={index}>{h}</option>
                ))}
              </select>

              <label>Tipo</label>
              <select defaultValue={consultaSelecionada.tipo}>
                <option value="consulta">Consulta</option>
                <option value="retorno">Retorno</option>
                <option value="urgente">Urgente</option>
              </select>
            </div>

            <div className={styles.modalActions}>
              <button className={styles.btnCancelar} onClick={fecharModais}>
                Fechar
              </button>

              <button className={styles.btnSalvar}>Salvar Alterações</button>

              <button
                className={styles.btnExcluir}
                onClick={() => {
                  fecharModais();
                  abrirModalCancelar(consultaSelecionada);
                }}
              >
                Cancelar Consulta
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================
           MODAL — CONFIRMAR CANCELAMENTO
         ===================================================== */}
      {modalCancelar && consultaSelecionada && (
        <div className={styles.overlay} onClick={fecharModais}>
          <div
            className={styles.modalConfirm}
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Cancelar Consulta</h3>

            <p>
              Deseja cancelar a consulta de{" "}
              <b>{consultaSelecionada.paciente}</b>?
              <br />
              Dia: <b>{consultaSelecionada.dia}</b> às{" "}
              <b>{consultaSelecionada.hora}</b>
            </p>

            <div className={styles.modalActions}>
              <button className={styles.btnCancelar} onClick={fecharModais}>
                Voltar
              </button>

              <button className={styles.btnExcluir}>
                Confirmar Cancelamento
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
