import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X, ClipboardList } from "lucide-react";
import styles from "./ModalConsultaView.module.css";

/**
 * ============================================
 * COMPONENTE: ModalConsultaView
 * ============================================
 * - Mostra os detalhes de uma consulta
 * - Fechar com ESC ou clique fora
 * - Layout dividido: Dados da Consulta / Status e Tipo
 * - Tema: Azul e Branco (VidaPlus)
 * - Ícone: ClipboardList
 * - Comentários detalhados linha a linha
 */

export default function ModalConsultaView({ isOpen, onClose, consulta }) {
  const modalRef = useRef(null);

  // Fecha ao pressionar ESC
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  // Fecha ao clicar fora
  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  // Se o modal não estiver aberto, não renderiza nada
  if (!isOpen || !consulta) return null;

  return createPortal(
    <div className={styles.overlay}>
      <div className={styles.modal} ref={modalRef}>
        {/* ================= HEADER ================= */}
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.iconWrap}>
              <ClipboardList size={22} />
            </div>
            <div>
              <h3 className={styles.title}>Detalhes da Consulta</h3>
              <p className={styles.subtitle}>
                Visualize as informações completas desta consulta
              </p>
            </div>
          </div>

          {/* Botão de fechar (X) */}
          <button
            className={styles.close}
            onClick={onClose}
            aria-label="Fechar modal"
          >
            <X size={18} />
          </button>
        </header>

        {/* ================= BODY ================= */}
        <div className={styles.body}>
          {/* Bloco 1: Dados da Consulta */}
          <section className={styles.section}>
            <h4>Dados da Consulta</h4>
            <div className={styles.infoGroup}>
              <p>
                <span>Paciente:</span> {consulta.paciente}
              </p>
              <p>
                <span>Profissional:</span> {consulta.profissional}
              </p>
              <p>
                <span>Data/Hora:</span> {consulta.dataHora}
              </p>
            </div>
          </section>

          {/* Bloco 2: Tipo e Status */}
          <section className={styles.section}>
            <h4>Status e Tipo</h4>
            <div className={styles.infoGroup}>
              <p>
                <span>Tipo:</span> {consulta.tipo}
              </p>
              <p>
                <span>Status:</span>{" "}
                <span
                  className={`${styles.status} ${
                    styles[consulta.status.toLowerCase()]
                  }`}
                >
                  {consulta.status}
                </span>
              </p>
            </div>
          </section>
        </div>

        {/* ================= FOOTER ================= */}
        <footer className={styles.footer}>
          <button className={styles.btnClose} onClick={onClose}>
            Fechar
          </button>
        </footer>
      </div>
    </div>,
    document.body
  );
}
