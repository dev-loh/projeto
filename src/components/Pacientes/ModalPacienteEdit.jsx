import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import styles from './ModalPacienteEdit.module.css';

/**
 * ModalPacienteEdit
 * - Permite editar dados básicos do paciente
 * - Campos: Nome, CPF, Idade, Status
 * - Status: Ativo, Internado, Alta, Aguardando Consulta
 *
 * Props:
 * - isOpen (bool)
 * - onClose (fn)
 * - paciente (obj)
 * - onSave (fn) -> retorna o paciente atualizado
 *
 * Comportamentos:
 * - Fecha com ESC
 * - Fecha ao clicar fora
 * - Foco inicial no primeiro input
 * - Validação simples
 * - Fecha imediatamente após salvar
 */
export default function ModalPacienteEdit({ isOpen, onClose, paciente, onSave }) {
  const [formData, setFormData] = useState({
    nome: '',
    cpf: '',
    idade: '',
    status: 'Ativo',
  });

  const overlayRef = useRef(null);
  const contentRef = useRef(null);
  const firstInputRef = useRef(null);

  // Preenche o formulário ao abrir com os dados do paciente
  useEffect(() => {
    if (isOpen && paciente) {
      setFormData({
        nome: paciente.nome || '',
        cpf: paciente.cpf || '',
        idade: paciente.idade || '',
        status: paciente.status || 'Ativo',
      });

      // foco no primeiro campo (Nome)
      setTimeout(() => firstInputRef.current?.focus(), 80);
    }
  }, [isOpen, paciente]);

  // Fecha com tecla ESC
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  // Fecha ao clicar fora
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

  // Atualiza os campos do formulário
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Validação e salvar
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validação simples
    if (!formData.nome.trim()) return alert('O nome é obrigatório.');
    if (!formData.cpf.trim()) return alert('O CPF é obrigatório.');
    if (!formData.idade || formData.idade <= 0)
      return alert('Idade inválida.');

    // Monta objeto atualizado
    const updated = {
      ...paciente,
      nome: formData.nome,
      cpf: formData.cpf,
      idade: formData.idade,
      status: formData.status,
    };

    onSave(updated); // Atualiza no estado do componente pai
    onClose(); // Fecha imediatamente (conforme sua escolha)
  };

  return createPortal(
    <div className={styles.overlay} ref={overlayRef}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-edit-title"
        ref={contentRef}
      >
        {/* Header */}
        <header className={styles.header}>
          <div>
            <h3 id="modal-edit-title" className={styles.title}>Editar Paciente</h3>
            <p className={styles.subtitle}>Atualize os dados do paciente</p>
          </div>
          <button
            className={styles.close}
            onClick={onClose}
            aria-label="Fechar modal"
          >
            <X size={18} />
          </button>
        </header>

        {/* Form */}
        <form className={styles.form} onSubmit={handleSubmit}>
          <label className={styles.label}>
            Nome
            <input
              ref={firstInputRef}
              type="text"
              name="nome"
              value={formData.nome}
              onChange={handleChange}
              className={styles.input}
              placeholder="Nome completo"
            />
          </label>

          <label className={styles.label}>
            CPF
            <input
              type="text"
              name="cpf"
              value={formData.cpf}
              onChange={handleChange}
              className={styles.input}
              placeholder="000.000.000-00"
            />
          </label>

          <label className={styles.label}>
            Idade
            <input
              type="number"
              name="idade"
              value={formData.idade}
              onChange={handleChange}
              className={styles.input}
              min="0"
            />
          </label>

          <label className={styles.label}>
            Status
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className={styles.select}
            >
              <option value="Ativo">Ativo</option>
              <option value="Internado">Internado</option>
              <option value="Alta">Alta</option>
              <option value="Aguardando Consulta">Aguardando Consulta</option>
            </select>
          </label>

          {/* Botões */}
          <div className={styles.actions}>
            <button type="button" className={styles.btnCancel} onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className={styles.btnSave}>
              Salvar
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
