import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, Stethoscope } from 'lucide-react';
import styles from './ModalProfissionalView.module.css';

/**
 * ModalProfissionalView
 * - Modal de leitura para exibir dados do profissional (Opção A: simples e direto)
 *
 * Props:
 * - isOpen (bool)         -> controla visibilidade do modal
 * - onClose (fn)          -> callback ao fechar
 * - profissional (object) -> { id, nome, especialidade, registro, status }
 *
 * Comportamentos implementados:
 * - Fecha com ESC
 * - Fecha ao clicar fora do conteúdo
 * - Foco inicial no botão fechar (acessibilidade)
 * - Animação: fade + scale
 * - Render via portal (document.body) para evitar problemas de z-index
 */
export default function ModalProfissionalView({ isOpen, onClose, profissional = null }) {
  const modalRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    // foco acessível para o botão fechar
    const t = setTimeout(() => closeBtnRef.current?.focus(), 40);

    // listener ESC
    const onKey = (e) => {
      if (e.key === 'Escape') onClose && onClose();
    };
    document.addEventListener('keydown', onKey);

    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  // Clique fora fecha
  useEffect(() => {
    if (!isOpen) return;
    const onDown = (e) => {
      if (!modalRef.current) return;
      if (!modalRef.current.contains(e.target)) onClose && onClose();
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const p = profissional || {
    nome: '—',
    especialidade: '—',
    registro: '—',
    status: '—'
  };

  return createPortal(
    <div className={styles.overlay} role="presentation" aria-hidden={!isOpen}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-prof-title"
        ref={modalRef}
      >
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.iconWrap}>
              <Stethoscope size={20} />
            </div>
            <div>
              <h3 id="modal-prof-title" className={styles.title}>Visualizar Profissional</h3>
              <p className={styles.subtitle}>Informações rápidas do profissional</p>
            </div>
          </div>

          <button
            className={styles.close}
            onClick={() => onClose && onClose()}
            aria-label="Fechar modal"
            ref={closeBtnRef}
          >
            <X size={18} />
          </button>
        </header>

        <div className={styles.body}>
          {/* Layout simples e direto (Opção A) */}
          <div className={styles.row}>
            <span className={styles.label}>Nome</span>
            <span className={styles.value}>{p.nome}</span>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>Especialidade</span>
            <span className={styles.value}>{p.especialidade}</span>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>Registro (CRM/COREN)</span>
            <span className={styles.value}>{p.registro}</span>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>Status</span>
            <span className={`${styles.value} ${p.status === 'Inativo' ? styles.statusGray : ''}`}>
              {p.status}
            </span>
          </div>
        </div>

        {/* footer intencionalmente limpo (sem botões extras) */}
      </div>
    </div>,
    document.body
  );
}
