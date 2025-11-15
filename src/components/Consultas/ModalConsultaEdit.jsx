import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X, Edit3 } from "lucide-react";
import styles from "./ModalConsultaEdit.module.css";

/**
 * ============================================
 * COMPONENTE: ModalConsultaEdit
 * ============================================
 * - Permite editar uma consulta existente
 * - Campos: Paciente, Profissional, Data/Hora, Tipo, Status
 * - Tema: Azul e Branco (VidaPlus)
 * - Ícone: Edit3
 * - Validação simples antes de salvar
 * - Fechar com ESC ou clique fora
 */

export default function ModalConsultaEdit({ isOpen, onClose, consulta, onSave }) {
  const modalRef = useRef(null);

  const [formData, setFormData] = useState({
    paciente: "",
    profissional: "",
    dataHora: "",
    tipo: "Presencial",
    status: "Pendente",
  });

  // Atualiza dados ao abrir
  useEffect(() => {
    if (consulta) {
      setFormData({ ...consulta });
    }
  }, [consulta]);

  // Fecha ao pressionar ESC
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  // Fecha ao clicar fora
  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) onClose();
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  // Manipula mudanças nos inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Validação simples e salvar
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.paciente || !formData.profissional || !formData.dataHora) {
      alert("Por favor, preencha todos os campos obrigatórios.");
      return;
    }
    onSave(formData);
    onClose();
  };

  if (!isOpen) return null;

  return createPortal(
    <div className={styles.overlay}>
      <div className={styles.modal} ref={modalRef}>
        {/* ============ HEADER ============ */}
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.iconWrap}>
              <Edit3 size={22} />
            </div>
            <div>
              <h3 className={styles.title}>Editar Consulta</h3>
              <p className={styles.subtitle}>Atualize as informações abaixo</p>
            </div>
          </div>

          <button className={styles.close} onClick={onClose}>
            <X size={18} />
          </button>
        </header>

        {/* ============ FORM ============ */}
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label>Paciente</label>
            <input
              type="text"
              name="paciente"
              value={formData.paciente}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label>Profissional</label>
            <input
              type="text"
              name="profissional"
              value={formData.profissional}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label>Data / Hora</label>
            <input
              type="text"
              name="dataHora"
              value={formData.dataHora}
              onChange={handleChange}
              placeholder="Ex: 12/11/2025 - 09:30"
              required
            />
          </div>

          <div className={styles.row}>
            <div className={styles.formGroup}>
              <label>Tipo</label>
              <select name="tipo" value={formData.tipo} onChange={handleChange}>
                <option>Presencial</option>
                <option>Telemedicina</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label>Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option>Confirmada</option>
                <option>Pendente</option>
                <option>Cancelada</option>
                <option>Concluída</option>
              </select>
            </div>
          </div>

          {/* ============ FOOTER ============ */}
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
