import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X, Trash2 } from "lucide-react";
import styles from "./ModalConsultaDelete.module.css";

/**
 * ============================================
 * COMPONENTE: ModalConsultaDelete
 * ============================================
 * - Exibe uma confirmação antes de excluir a consulta
 * - Fechar com ESC ou clique fora
 * - Tema: Azul e Branco (VidaPlus)
 * - Ícone: Trash2
 * - Mensagem de confirmação padronizada
 */

export default function ModalConsultaDelete({ isOpen, onClose, onConfirm, consulta }) {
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
    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) onClose();
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  if (!isOpen || !consulta) return null;

  return createPortal(
    <div className={styles.overlay}>
      <div className={styles.modal} ref={modalRef}>
        {/* HEADER */}
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.iconWrap}>
              <Trash2 size={22} />
            </div>
            <div>
              <h3 className={styles.title}>Excluir Consulta</h3>
              <p className={styles.subtitle}>Confirme esta ação com atenção</p>
            </div>
          </div>

          <button className={styles.close} onClick={onClose}>
            <X size={18} />
          </button>
        </header>

        {/* BODY */}
        <div className={styles.body}>
          <p className={styles.text}>
            Excluir esta consulta irá remover permanentemente todas as suas informações do sistema.
          </p>
          <div className={styles.infoBox}>
            <p>
              <strong>Paciente:</strong> {consulta.paciente}
            </p>
            <p>
              <strong>Profissional:</strong> {consulta.profissional}
            </p>
            <p>
              <strong>Data/Hora:</strong> {consulta.dataHora}
            </p>
          </div>
        </div>

        {/* FOOTER */}
        <footer className={styles.footer}>
          <button className={styles.btnCancel} onClick={onClose}>
            Cancelar
          </button>
          <button
            className={styles.btnDelete}
            onClick={() => {
              onConfirm(consulta.id);
              onClose();
            }}
          >
            Excluir
          </button>
        </footer>
      </div>
    </div>,
    document.body
  );
}
