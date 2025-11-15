import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import styles from './ModalConfirmDelete.module.css';

/**
 * ModalConfirmDelete
 * - Modal simples para confirmar exclusão de um paciente
 * - Texto (escolha A): "Tem certeza que deseja excluir este paciente?"
 *
 * Props:
 * - isOpen (bool)
 * - onClose (fn)
 * - paciente (obj)
 * - onConfirm (fn) -> chamado quando o usuário confirma
 *
 * Comportamentos:
 * - Fechar com ESC
 * - Fechar ao clicar fora
 * - Foco inicial no botão Confirmar
 */
export default function ModalConfirmDelete({ isOpen, onClose, paciente, onConfirm }) {
  const contentRef = useRef(null);
  const confirmRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    // foco no botão confirmar
    setTimeout(() => confirmRef.current?.focus(), 50);

    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const onDown = (e) => {
      if (!contentRef.current) return;
      if (!contentRef.current.contains(e.target)) onClose();
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const name = paciente ? paciente.nome : '';

  return createPortal(
    <div className={styles.overlay} role="dialog" aria-modal="true">
      <div className={styles.modal} ref={contentRef} aria-labelledby="confirm-title">
        <header className={styles.header}>
          <div>
            <h3 id="confirm-title" className={styles.title}>Confirmar exclusão</h3>
            <p className={styles.subtitle}>Tem certeza que deseja excluir este paciente?</p>
          </div>
          <button className={styles.close} onClick={onClose} aria-label="Fechar">
            <X size={18} />
          </button>
        </header>

        <div className={styles.body}>
          <p className={styles.question}><strong>{name}</strong></p>

          <div className={styles.actions}>
            <button className={styles.btnCancel} onClick={onClose}>Cancelar</button>
            <button
              className={styles.btnConfirm}
              onClick={() => { onConfirm && onConfirm(); }}
              ref={confirmRef}
            >
              Excluir
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
