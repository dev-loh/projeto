import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import styles from './ModalPacienteView.module.css';

/**
 * ModalPacienteView
 * - Exibe informação básica do paciente (Visualizar: opção A)
 * - Props:
 *    - isOpen (bool) -> controla visibilidade
 *    - onClose (fn) -> callback ao fechar
 *    - paciente (obj) -> { id, nome, cpf, idade, status, ultimaConsulta }
 *
 * Comportamentos:
 * - Fecha com ESC
 * - Fecha ao clicar fora do modal
 * - Foco é direcionado para o botão de fechar ao abrir
 * - Animação: fade + scale
 */
export default function ModalPacienteView({ isOpen, onClose, paciente = null }) {
  const overlayRef = useRef(null);
  const closeBtnRef = useRef(null);
  const contentRef = useRef(null);

  // Cria listeners quando aberto: ESC e foco inicial
  useEffect(() => {
    if (!isOpen) return;

    // foco no botão fechar para acessibilidade
    const t = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    const onKey = (e) => {
      if (e.key === 'Escape') onClose && onClose();
    };
    document.addEventListener('keydown', onKey);

    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  // Clique fora fecha o modal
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

  // Não renderiza nada quando fechado (facilita integração)
  if (!isOpen) return null;

  // Conteúdo default caso paciente seja null
  const p = paciente || {
    nome: '—',
    cpf: '—',
    idade: '—',
    status: '—',
    ultimaConsulta: '—'
  };

  // Portal para body (melhor controle de z-index)
  return createPortal(
    <div className={styles.overlay} ref={overlayRef} role="presentation" aria-hidden={!isOpen}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title-paciente"
        ref={contentRef}
      >
        <header className={styles.header}>
          <div>
            <h3 id="modal-title-paciente" className={styles.title}>Visualizar Paciente</h3>
            <p className={styles.subtitle}>Informações básicas do paciente</p>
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
          {/* Campos básicos (Visualizar: A) */}
          <div className={styles.row}>
            <span className={styles.label}>Nome</span>
            <span className={styles.value}>{p.nome}</span>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>CPF</span>
            <span className={styles.value}>{p.cpf}</span>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>Idade</span>
            <span className={styles.value}>{p.idade} anos</span>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>Status</span>
            <span className={`${styles.value} ${p.status === 'Internado' ? styles.statusRed : styles.statusGreen}`}>
              {p.status}
            </span>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>Última Consulta</span>
            <span className={styles.value}>{p.ultimaConsulta}</span>
          </div>
        </div>

        {/* Footer intencionalmente simples (sem botão fechar no rodapé, conforme solicitado) */}
      </div>
    </div>,
    document.body
  );
}
