import React, { useState } from "react";
import styles from "./Exames.module.css";
import {
  FlaskRound,
  Activity,
  X,
  FileText,
  Calendar,
  User,
  MapPin,
  Image as ImageIcon,
} from "lucide-react";

export default function Exames() {
  const [modalExame, setModalExame] = useState(false);
  const [exameSelecionado, setExameSelecionado] = useState(null);

  // ==============================
  // MOCK DE EXAMES
  // ==============================
  const exames = [
    {
      id: 1,
      tipo: "Sangue",
      titulo: "Hemograma completo",
      data: "2025-10-12",
      status: "Disponível",
      medico: "Dra. Ana Paula",
      local: "Laboratório VidaPlus",
      laudo: "Hemograma dentro da normalidade. Sem alterações relevantes.",
      imagem: null,
    },
    {
      id: 2,
      tipo: "Imagem",
      titulo: "Raio-X da Coluna",
      data: "2025-09-20",
      status: "Disponível",
      medico: "Dr. Ricardo Gomes",
      local: "Centro de Imagem",
      laudo:
        "Leve retificação da lordose lombar. Sem evidências de fraturas ou luxações.",
      imagem:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Lumbar_Xray.jpg/640px-Lumbar_Xray.jpg",
    },
    {
      id: 3,
      tipo: "Urina",
      titulo: "Exame de Urina Tipo 1",
      data: "2025-08-14",
      status: "Em análise",
      medico: "Enf. Clara Silva",
      local: "Laboratório VidaPlus",
      laudo: "Amostra em processamento.",
      imagem: null,
    },
    {
      id: 4,
      tipo: "Tomografia",
      titulo: "TC Abdome Superior",
      data: "2025-07-05",
      status: "Disponível",
      medico: "Dr. Felipe Mendes",
      local: "Imagem Avançada",
      laudo:
        "Tomografia computadorizada do abdome sem alterações significativas.",
      imagem:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/CT_abdomen_normal.jpg/640px-CT_abdomen_normal.jpg",
    },
  ];

  const abrirModal = (exame) => {
    setExameSelecionado(exame);
    setModalExame(true);
  };

  const fecharModal = () => {
    setModalExame(false);
    setExameSelecionado(null);
  };

  const iconTipo = (tipo) => {
    switch (tipo) {
      case "Sangue":
        return <FlaskRound size={22} />;
      case "Urina":
        return <FlaskRound size={22} />;
      case "Imagem":
        return <ImageIcon size={22} />;
      case "Tomografia":
        return <Activity size={22} />;
      default:
        return <FileText size={22} />;
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Exames</h2>
      <p className={styles.subtitle}>Visualize seus exames e laudos disponíveis</p>

      <div className={styles.grid}>
        {exames.map((e) => (
          <div className={styles.card} key={e.id} onClick={() => abrirModal(e)}>
            <div className={styles.cardIcon}>{iconTipo(e.tipo)}</div>

            <h3 className={styles.cardTitle}>{e.titulo}</h3>
            <p className={styles.cardTipo}>{e.tipo}</p>

            <div className={styles.info}>
              <Calendar size={14} />
              <span>{new Date(e.data).toLocaleDateString("pt-BR")}</span>
            </div>

            <div className={styles.info}>
              <User size={14} />
              <span>{e.medico}</span>
            </div>

            <div className={styles.info}>
              <MapPin size={14} />
              <span>{e.local}</span>
            </div>

            <span
              className={`${styles.status} ${
                e.status === "Disponível" ? styles.disponivel : styles.analise
              }`}
            >
              {e.status}
            </span>
          </div>
        ))}
      </div>

      {/* ===========================
            MODAL EXAME
      ============================ */}
      {modalExame && exameSelecionado && (
        <div className={styles.overlay}>
          <div className={styles.modal}>
            <button className={styles.close} onClick={fecharModal}>
              <X size={20} />
            </button>

            <h2 className={styles.modalTitulo}>{exameSelecionado.titulo}</h2>

            <div className={styles.modalInfo}>
              <p>
                <b>Tipo:</b> {exameSelecionado.tipo}
              </p>
              <p>
                <b>Data:</b>{" "}
                {new Date(exameSelecionado.data).toLocaleDateString("pt-BR")}
              </p>
              <p>
                <b>Médico solicitante:</b> {exameSelecionado.medico}
              </p>
              <p>
                <b>Local:</b> {exameSelecionado.local}
              </p>
            </div>

            <h3 className={styles.sectionTitle}>Laudo</h3>
            <p className={styles.laudo}>{exameSelecionado.laudo}</p>

            {exameSelecionado.imagem && (
              <>
                <h3 className={styles.sectionTitle}>Imagem</h3>
                <img
                  src={exameSelecionado.imagem}
                  alt="prévia do exame"
                  className={styles.imagemPreview}
                />
              </>
            )}

            <button className={styles.verLaudoBtn}>
              Visualizar laudo completo
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
