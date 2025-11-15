import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X, Trash2, Bed } from "lucide-react";
import styles from "./ModalLeitoDelete.module.css";

/**
 * ============================================
 * COMPONENTE: ModalLeitoDelete
 * ============================================
 * - Confirmação de exclusão de leito
 * - Fechar com ESC ou clique fora
 * - Destaque visual em vermelho
 * - Ícones: Bed + Trash2
 */

export default function ModalLeitoDelete({ isOpen, onClose, leito, onConfirm }) {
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
              <h3 className={styles.title}>Excluir Leito</h3>
              <p className={styles.subtitle}>
                Confirme para remover este leito permanentemente
              </p>
            </div>
          </div>

          <button className={styles.close} onClick={onClose}>
            <X size={18} />
          </button>
        </header>

        {/* BODY */}
        <div className={styles.body}>
          <p className={styles.text}>
            Tem certeza de que deseja excluir o leito{" "}
            <strong>nº {leito.numero}</strong>?
            <br />
            Esta ação não poderá ser desfeita.
          </p>

          <div className={styles.infoBox}>
            <p>
              <strong>Tipo:</strong> {leito.tipo}
            </p>
            <p>
              <strong>Status:</strong> {leito.status}
            </p>
            <p>
              <strong>Paciente:</strong> {leito.paciente}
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
              onConfirm(leito.id);
              onClose();
            }}
          >
            <Trash2 size={16} />
            Excluir Leito
          </button>
        </footer>
      </div>
    </div>,
    document.body
  );
}
