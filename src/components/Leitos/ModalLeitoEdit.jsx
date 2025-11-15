import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X, Edit3 } from "lucide-react";
import styles from "./ModalLeitoEdit.module.css";

/**
 * ============================================
 * COMPONENTE: ModalLeitoEdit
 * ============================================
 * - Permite editar informações de um leito
 * - Campos: Número (não editável), Tipo, Status, Paciente
 * - Tema azul/branco (VidaPlus)
 * - Ícone: Edit3
 * - Validação simples antes de salvar
 * - Fechar com ESC ou clique fora
 */

export default function ModalLeitoEdit({ isOpen, onClose, leito, onSave }) {
  const modalRef = useRef(null);

  const [formData, setFormData] = useState({
    id: "",
    numero: "",
    tipo: "",
    status: "",
    paciente: "",
  });

  // Atualiza dados ao abrir o modal
  useEffect(() => {
    if (leito) setFormData({ ...leito });
  }, [leito]);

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

  // Manipula inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Valida e salva
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.tipo || !formData.status) {
      alert("Preencha todos os campos obrigatórios!");
      return;
    }
    onSave(formData);
    onClose();
  };

  if (!isOpen || !leito) return null;

  return createPortal(
    <div className={styles.overlay}>
      <div className={styles.modal} ref={modalRef}>
        {/* HEADER */}
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.iconWrap}>
              <Edit3 size={22} />
            </div>
            <div>
              <h3 className={styles.title}>Editar Leito</h3>
              <p className={styles.subtitle}>Atualize as informações deste leito</p>
            </div>
          </div>

          <button className={styles.close} onClick={onClose}>
            <X size={18} />
          </button>
        </header>

        {/* FORM */}
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label>Número do Leito</label>
            <input
              type="text"
              name="numero"
              value={formData.numero}
              readOnly
              className={styles.readOnly}
            />
          </div>

          <div className={styles.formGroup}>
            <label>Tipo</label>
            <select name="tipo" value={formData.tipo} onChange={handleChange}>
              <option>Enfermaria</option>
              <option>UTI</option>
              <option>Isolamento</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label>Status</label>
            <select name="status" value={formData.status} onChange={handleChange}>
              <option>Disponível</option>
              <option>Ocupado</option>
              <option>Em manutenção</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label>Paciente</label>
            <input
              type="text"
              name="paciente"
              value={formData.paciente}
              onChange={handleChange}
              placeholder="Nome do paciente ou — se vazio"
            />
          </div>

          {/* FOOTER */}
          <footer className={styles.footer}>
            <button
              type="button"
              className={styles.btnCancel}
              onClick={onClose}
            >
              Cancelar
            </button>
            <button type="submit" className={styles.btnSave}>
              Salvar Alterações
            </button>
          </footer>
        </form>
      </div>
    </div>,
    document.body
  );
}
