import React, { useState, useMemo } from "react";
import {
  BarChart3,
  Calendar,
  Filter,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import styles from "./Relatorios.module.css";

/**
 * ============================================
 * COMPONENTE: Relatórios (Dashboard Dinâmico)
 * ============================================
 * - Filtros de período e tipo de relatório
 * - Atualização dinâmica de gráficos e cards
 * - Animações suaves (Recharts)
 * - Tema azul/branco VidaPlus
 */

export default function Relatorios() {
  const [periodo, setPeriodo] = useState({ inicio: "", fim: "" });
  const [tipo, setTipo] = useState("geral");

  // ==========================
  // DADOS SIMULADOS
  // ==========================
  const dataConsultas = [
    { mes: "Jan", consultas: 40 },
    { mes: "Fev", consultas: 65 },
    { mes: "Mar", consultas: 80 },
    { mes: "Abr", consultas: 72 },
    { mes: "Mai", consultas: 90 },
    { mes: "Jun", consultas: 110 },
  ];

  const dataLeitos = [
    { name: "Disponíveis", value: 58, fill: "#16a34a" },
    { name: "Ocupados", value: 35, fill: "#f59e0b" },
    { name: "Manutenção", value: 7, fill: "#dc2626" },
  ];

  // ==========================
  // CARDS DINÂMICOS
  // ==========================
  const cards = useMemo(() => {
    switch (tipo) {
      case "consultas":
        return [
          { titulo: "Consultas do Mês", valor: 312, cor: "#2563eb", icone: "📅" },
          { titulo: "Média Diária", valor: 18, cor: "#16a34a", icone: "📈" },
          { titulo: "Canceladas", valor: 5, cor: "#dc2626", icone: "⚠️" },
        ];
      case "leitos":
        return [
          { titulo: "Leitos Totais", valor: 84, cor: "#2563eb", icone: "🛏️" },
          { titulo: "Ocupados", valor: 42, cor: "#f59e0b", icone: "🏥" },
          { titulo: "Disponíveis", valor: 38, cor: "#16a34a", icone: "✅" },
        ];
      case "pacientes":
        return [
          { titulo: "Pacientes Ativos", valor: 124, cor: "#2563eb", icone: "🧍‍♀️" },
          { titulo: "Novos Hoje", valor: 8, cor: "#16a34a", icone: "➕" },
          { titulo: "Altas Médicas", valor: 3, cor: "#f59e0b", icone: "📋" },
        ];
      case "profissionais":
        return [
          { titulo: "Profissionais Ativos", valor: 57, cor: "#2563eb", icone: "👩‍⚕️" },
          { titulo: "Em Plantão", valor: 14, cor: "#16a34a", icone: "⏱️" },
          { titulo: "Em Férias", valor: 2, cor: "#f59e0b", icone: "🌴" },
        ];
      default:
        return [
          { titulo: "Pacientes Ativos", valor: 124, cor: "#2563eb", icone: "🧍‍♂️" },
          { titulo: "Consultas Realizadas", valor: 312, cor: "#16a34a", icone: "📅" },
          { titulo: "Leitos Ocupados", valor: 42, cor: "#f59e0b", icone: "🛏️" },
          { titulo: "Taxa de Ocupação", valor: "78%", cor: "#dc2626", icone: "📊" },
        ];
    }
  }, [tipo]);

  return (
    <div className={styles.container}>
      {/* CABEÇALHO */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <BarChart3 size={28} className={styles.icon} />
          <div>
            <h2 className={styles.title}>Relatórios</h2>
            <p className={styles.subtitle}>
              Visualize indicadores e métricas do hospital em tempo real
            </p>
          </div>
        </div>
      </div>

      {/* FILTROS */}
      <div className={styles.filtros}>
        <div className={styles.filtroGroup}>
          <label>Período:</label>
          <div className={styles.datas}>
            <div className={styles.dataInput}>
              <Calendar size={16} />
              <input
                type="date"
                value={periodo.inicio}
                onChange={(e) =>
                  setPeriodo((p) => ({ ...p, inicio: e.target.value }))
                }
              />
            </div>
            <span className={styles.separador}>—</span>
            <div className={styles.dataInput}>
              <Calendar size={16} />
              <input
                type="date"
                value={periodo.fim}
                onChange={(e) =>
                  setPeriodo((p) => ({ ...p, fim: e.target.value }))
                }
              />
            </div>
          </div>
        </div>

        <div className={styles.filtroGroup}>
          <label>Tipo de Relatório:</label>
          <div className={styles.selectWrap}>
            <Filter size={16} />
            <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
              <option value="geral">Geral</option>
              <option value="consultas">Consultas</option>
              <option value="leitos">Leitos</option>
              <option value="pacientes">Pacientes</option>
              <option value="profissionais">Profissionais</option>
            </select>
          </div>
        </div>
      </div>

      {/* CARDS DE INDICADORES */}
      <div className={styles.cardsContainer}>
        {cards.map((card, i) => (
          <div
            key={i}
            className={styles.card}
            style={{ borderTop: `4px solid ${card.cor}` }}
          >
            <div className={styles.cardContent}>
              <div className={styles.cardIcon}>{card.icone}</div>
              <div>
                <h4 className={styles.cardTitle}>{card.titulo}</h4>
                <p className={styles.cardValue}>{card.valor}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* GRÁFICOS */}
      <div className={styles.graficosContainer}>
        <div className={styles.graficoBox}>
          <h3 className={styles.graficoTitulo}>Consultas por Mês</h3>
          <BarChart
            width={500}
            height={280}
            data={dataConsultas}
            margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="mes" stroke="#475569" />
            <YAxis stroke="#475569" />
            <Tooltip />
            <Bar
              dataKey="consultas"
              fill="#2563eb"
              radius={[6, 6, 0, 0]}
              animationDuration={800}
            />
          </BarChart>
        </div>

        <div className={styles.graficoBox}>
          <h3 className={styles.graficoTitulo}>Distribuição de Leitos</h3>
          <PieChart width={300} height={300}>
            <Pie
              data={dataLeitos}
              dataKey="value"
              cx="50%"
              cy="50%"
              outerRadius={90}
              label
              animationDuration={800}
            >
              {dataLeitos.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </div>
      </div>
    </div>
  );
}
