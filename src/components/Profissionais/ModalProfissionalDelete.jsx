import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, Trash2 } from 'lucide-react';
import styles from './ModalProfissionalDelete.module.css';

/**
 * ModalProfissionalDelete
 * Modal de confirmação para exclusão de um profissional.
 *
 * Props:
 * - isOpen (bool)         -> controla visibilidade
 * - onClose (fn)          -> callback ao fechar (pai deve limpar selected)
 * - onConfirm (fn)        -> callback quando usuário confirma exclusão
 * - profissional (object) -> { id, nome, ... } (opcional, usado para exibir nome)
 *
 * Comportamentos:
 * - Fecha com ESC
 * - Fecha ao clicar fora do conteúdo
 * - Foco inicial no botão de confirmar
 * - Render via portal em document.body
 *
 * Observação: Este modal usa a mensagem personalizada que você escolheu:
 * "Excluir este profissional irá remover permanentemente todas as suas informações do sistema. Confirmar exclusão?"
 */

export default function ModalProfissionalDelete({ isOpen, onClose, onConfirm, profissional = null }) {
  const contentRef = useRef(null);
  const confirmRef = useRef(null);

  // Quando aberto: foco no botão confirmar e adiciona listeners (ESC)
  useEffect(() => {
    if (!isOpen) return;

    // foco no botão confirmar para acessibilidade
    const t = setTimeout(() => {
      confirmRef.current?.focus();
    }, 40);

    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose && onClose();
      }
    };
    document.addEventListener('keydown', onKey);

    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  // Fecha ao clicar fora do conteúdo do modal
  useEffect(() => {
    if (!isOpen) return;

    const onDown = (e) => {
      if (!contentRef.current) return;
      if (!contentRef.current.contains(e.target)) {
        onClose && onClose();
      }
    };

    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const name = profissional?.nome ? `“${profissional.nome}”` : '';

  return createPortal(
    <div className={styles.overlay} role="presentation" aria-hidden={!isOpen}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-delete-title"
        ref={contentRef}
      >
        {/* Header: ícone + título + botão fechar */}
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.iconWrap}><Trash2 size={18} /></div>
            <div>
              <h3 id="modal-delete-title" className={styles.title}>Confirmar Exclusão</h3>
              <p className={styles.subtitle}>Excluir este profissional irá remover permanentemente todas as suas informações do sistema. Confirmar exclusão?</p>
            </div>
          </div>

          <button
            className={styles.close}
            onClick={() => onClose && onClose()}
            aria-label="Fechar"
          >
            <X size={16} />
          </button>
        </header>

        {/* Body com confirmação e nome do profissional */}
        <div className={styles.body}>
          <p className={styles.message}>
            Você está prestes a excluir {name}. Esta ação é permanente e não poderá ser desfeita.
          </p>

          <div className={styles.actions}>
            <button
              className={styles.btnCancel}
              onClick={() => onClose && onClose()}
            >
              Cancelar
            </button>

            <button
              className={styles.btnConfirm}
              onClick={() => { onConfirm && onConfirm(profissional?.id); }}
              ref={confirmRef}
            >
              Confirmar exclusão
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
