import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X, Bed } from "lucide-react";
import styles from "./ModalLeitoView.module.css";

/**
 * ============================================
 * COMPONENTE: ModalLeitoView
 * ============================================
 * - Mostra os detalhes de um leito
 * - Fechar com ESC ou clique fora
 * - Tema azul/branco (VidaPlus)
 * - Ícone: Bed
 */

export default function ModalLeitoView({ isOpen, onClose, leito }) {
  const modalRef = useRef(null);

  // Fecha com ESC
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  // Fecha clicando fora
  useEffect(() => {
    if (!isOpen) return;
    const handleClick = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) onClose();
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isOpen, onClose]);

  if (!isOpen || !leito) return null;

  return createPortal(
    <div className={styles.overlay}>
      <div className={styles.modal} ref={modalRef}>
        {/* HEADER */}
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.iconWrap}>
              <Bed size={22} />
            </div>
            <div>
              <h3 className={styles.title}>Detalhes do Leito</h3>
              <p className={styles.subtitle}>Informações completas deste leito</p>
            </div>
          </div>

          <button className={styles.close} onClick={onClose}>
            <X size={18} />
          </button>
        </header>

        {/* BODY */}
        <div className={styles.body}>
          <section className={styles.section}>
            <h4>Informações do Leito</h4>
            <div className={styles.infoGroup}>
              <p>
                <span>Número:</span> {leito.numero}
              </p>
              <p>
                <span>Tipo:</span> {leito.tipo}
              </p>
              <p>
                <span>Status:</span>{" "}
                <span
                  className={`${styles.status} ${
                    styles[leito.status.toLowerCase().replace(/\s/g, "")] || ""
                  }`}
                >
                  {leito.status}
                </span>
              </p>
              <p>
                <span>Paciente:</span> {leito.paciente}
              </p>
            </div>
          </section>
        </div>

        {/* FOOTER */}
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
