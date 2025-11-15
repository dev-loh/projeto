import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X, Stethoscope } from "lucide-react";
import styles from "./ModalProfissionalEdit.module.css";

/**
 * ModalProfissionalEdit
 * - Modal para editar dados do profissional (com validação)
 *
 * Props:
 * - isOpen (bool)
 * - onClose (fn)
 * - profissional (obj) { id, nome, especialidade, registro, status }
 * - onSave (fn) -> retorna o profissional atualizado
 */
export default function ModalProfissionalEdit({ isOpen, onClose, profissional, onSave }) {
  const modalRef = useRef(null);
  const firstFieldRef = useRef(null);

  const [form, setForm] = useState({
    nome: "",
    especialidade: "",
    registro: "",
    status: "Ativo",
  });

  const [errors, setErrors] = useState({});

  // Carrega dados ao abrir
  useEffect(() => {
    if (isOpen && profissional) {
      setForm({
        nome: profissional.nome || "",
        especialidade: profissional.especialidade || "",
        registro: profissional.registro || "",
        status: profissional.status || "Ativo",
      });

      setTimeout(() => firstFieldRef.current?.focus(), 50);
    }
  }, [isOpen, profissional]);

  // Fechar com ESC
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  // Fechar ao clicar fora
  useEffect(() => {
    if (!isOpen) return;
    const onDown = (e) => {
      if (!modalRef.current) return;
      if (!modalRef.current.contains(e.target)) onClose();
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Validação dos obrigatórios: Nome, Especialidade, Registro
  const validate = () => {
    const newErrors = {};
    if (!form.nome.trim()) newErrors.nome = "Nome é obrigatório";
    if (!form.especialidade.trim()) newErrors.especialidade = "Especialidade é obrigatória";
    if (!form.registro.trim()) newErrors.registro = "Registro é obrigatório";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    onSave?.({ ...profissional, ...form });
    onClose(); // fechar ao salvar (confirmado por você)
  };

  return createPortal(
    <div className={styles.overlay} aria-hidden={!isOpen}>
      <div className={styles.modal} role="dialog" aria-modal="true" ref={modalRef}>
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.iconWrap}><Stethoscope size={20} /></div>
            <div>
              <h3 className={styles.title}>Editar Profissional</h3>
              <p className={styles.subtitle}>Atualize os dados do profissional</p>
            </div>
          </div>

          <button className={styles.close} onClick={onClose} aria-label="Fechar modal">
            <X size={18} />
          </button>
        </header>

        <div className={styles.body}>
          {/* Nome */}
          <div className={styles.field}>
            <label>Nome <span>*</span></label>
            <input
              ref={firstFieldRef}
              type="text"
              value={form.nome}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
              className={errors.nome ? styles.inputError : ""}
            />
            {errors.nome && <p className={styles.error}>{errors.nome}</p>}
          </div>

          {/* Especialidade */}
          <div className={styles.field}>
            <label>Especialidade <span>*</span></label>
            <input
              type="text"
              value={form.especialidade}
              onChange={(e) => setForm({ ...form, especialidade: e.target.value })}
              className={errors.especialidade ? styles.inputError : ""}
            />
            {errors.especialidade && <p className={styles.error}>{errors.especialidade}</p>}
          </div>

          {/* Registro */}
          <div className={styles.field}>
            <label>Registro (CRM/COREN) <span>*</span></label>
            <input
              type="text"
              value={form.registro}
              onChange={(e) => setForm({ ...form, registro: e.target.value })}
              className={errors.registro ? styles.inputError : ""}
            />
            {errors.registro && <p className={styles.error}>{errors.registro}</p>}
          </div>

          {/* Status */}
          <div className={styles.field}>
            <label>Status</label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              <option value="Ativo">Ativo</option>
              <option value="Inativo">Inativo</option>
              <option value="Em Plantão">Em Plantão</option>
              <option value="Folga">Folga</option>
            </select>
          </div>
        </div>

        <footer className={styles.footer}>
          <button className={styles.btnSecondary} onClick={onClose}>Cancelar</button>
          <button className={styles.btnPrimary} onClick={handleSave}>Salvar</button>
        </footer>
      </div>
    </div>,
    document.body
  );
}
