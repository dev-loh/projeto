import React, { useState } from "react";
import { Shield, Lock, Users, FileText } from "lucide-react";
import styles from "./Seguranca.module.css";

/**
 * ============================================
 * COMPONENTE: Segurança (Configurações Gerais)
 * ============================================
 * - Abas: Autenticação | Permissões | Logs
 * - Layout moderno, responsivo e temático
 * - Base para painéis interativos (próximos blocos)
 */

export default function Seguranca() {
  const [abaAtiva, setAbaAtiva] = useState("autenticacao");

  const renderConteudo = () => {
    switch (abaAtiva) {
      case "autenticacao":
  return (
    <div className={styles.painel}>
      <h3>Configurações de Autenticação</h3>
      <p>
        Ajuste suas opções de login, defina políticas de senha e ative a
        autenticação em duas etapas (2FA) para maior segurança.
      </p>

      {/* BLOCO: STATUS DE CONTA */}
      <div className={styles.cardStatus}>
        <div>
          <h4>Status da Conta</h4>
          <p>
            <strong>Senha:</strong> Atualizada há 32 dias <br />
            <strong>2FA:</strong>{" "}
            <span className={styles.statusAtivo}>Ativo</span> <br />
            <strong>Sessões:</strong> 2 ativas
          </p>
        </div>
        <button className={styles.botaoPrimario}>Gerenciar Sessões</button>
      </div>

      {/* BLOCO: POLÍTICA DE SENHA */}
      <div className={styles.cardConfig}>
        <h4>Política de Senha</h4>
        <ul>
          <li>✅ Mínimo de 8 caracteres</li>
          <li>✅ Deve conter letra maiúscula e número</li>
          <li>⚠️ Recomenda-se uso de caractere especial</li>
        </ul>
        <button className={styles.botaoSecundario}>Alterar Senha</button>
      </div>

      {/* BLOCO: AUTENTICAÇÃO 2FA */}
      <div className={styles.cardConfig}>
        <h4>Autenticação em Duas Etapas (2FA)</h4>
        <p>
          A autenticação de dois fatores está <b>ativada</b>. Para reforçar sua
          segurança, você pode redefinir o dispositivo de verificação.
        </p>
        <div className={styles.acaoRow}>
          <button className={styles.botaoPrimario}>Redefinir 2FA</button>
          <button className={styles.botaoSecundario}>Desativar</button>
        </div>
      </div>
    </div>
  );
  
      case "permissoes":
  return (
    <div className={styles.painel}>
      <h3>Permissões de Usuários</h3>
      <p>
        Gerencie o acesso de cada tipo de usuário aos módulos do sistema.
        Você pode editar permissões, adicionar novos perfis ou suspender
        acessos temporariamente.
      </p>

      {/* TABELA DE PERMISSÕES */}
      <div className={styles.tabelaPermissoes}>
        <table>
          <thead>
            <tr>
              <th>Perfil</th>
              <th>Acesso aos Módulos</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Administrador</td>
              <td>Todos os módulos</td>
              <td><span className={styles.statusAtivo}>Ativo</span></td>
              <td>
                <button className={styles.botaoSecundario}>Editar</button>
              </td>
            </tr>
            <tr>
              <td>Médico</td>
              <td>Consultas, Pacientes, Relatórios</td>
              <td><span className={styles.statusAtivo}>Ativo</span></td>
              <td>
                <button className={styles.botaoSecundario}>Editar</button>
              </td>
            </tr>
            <tr>
              <td>Atendente</td>
              <td>Pacientes, Consultas</td>
              <td><span className={styles.statusAtivo}>Ativo</span></td>
              <td>
                <button className={styles.botaoSecundario}>Editar</button>
              </td>
            </tr>
            <tr>
              <td>Visitante</td>
              <td>Visualização limitada</td>
              <td><span className={styles.statusInativo}>Restrito</span></td>
              <td>
                <button className={styles.botaoSecundario}>Gerenciar</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className={styles.acaoRow}>
        <button className={styles.botaoPrimario}>Adicionar Perfil</button>
        <button className={styles.botaoSecundario}>Exportar Relatório</button>
      </div>
    </div>
  );


      case "logs":
  return (
    <div className={styles.painel}>
      <h3>Logs de Atividades</h3>
      <p>
        Monitore as ações realizadas no sistema — incluindo logins, tentativas
        falhas e alterações de segurança — para garantir rastreabilidade e
        proteção.
      </p>

      {/* FILTRO SIMPLES */}
      <div className={styles.filtroLogs}>
        <input
          type="text"
          placeholder="Buscar por usuário ou ação..."
          className={styles.inputFiltro}
        />
        <button className={styles.botaoPrimario}>Filtrar</button>
      </div>

      {/* LISTA DE LOGS */}
      <div className={styles.listaLogs}>
        {[
          {
            usuario: "Admin",
            acao: "Login realizado com sucesso",
            data: "11/11/2025 14:22",
            tipo: "sucesso",
          },
          {
            usuario: "Dr. Lucas",
            acao: "Tentativa de login falhou (senha incorreta)",
            data: "11/11/2025 13:40",
            tipo: "erro",
          },
          {
            usuario: "Lorena",
            acao: "Alterou permissões do perfil 'Atendente'",
            data: "11/11/2025 12:55",
            tipo: "info",
          },
          {
            usuario: "Sistema",
            acao: "Sessão encerrada automaticamente por inatividade",
            data: "11/11/2025 11:30",
            tipo: "alerta",
          },
        ].map((log, i) => (
          <div key={i} className={`${styles.logItem} ${styles[log.tipo]}`}>
            <div>
              <h4>{log.acao}</h4>
              <p>
                <strong>Usuário:</strong> {log.usuario} <br />
                <strong>Data:</strong> {log.data}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.acaoRow}>
        <button className={styles.botaoSecundario}>Exportar Logs</button>
        <button className={styles.botaoPrimario}>Limpar Histórico</button>
      </div>
    </div>
  );

      default:
        return null;
    }
  };

  return (
    <div className={styles.container}>
      {/* CABEÇALHO */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <Shield size={28} className={styles.icon} />
          <div>
            <h2 className={styles.title}>Segurança</h2>
            <p className={styles.subtitle}>
              Configure autenticação, permissões e monitoramento do sistema.
            </p>
          </div>
        </div>
      </div>

      {/* ABAS DE NAVEGAÇÃO */}
      <div className={styles.abas}>
        <button
          onClick={() => setAbaAtiva("autenticacao")}
          className={`${styles.aba} ${
            abaAtiva === "autenticacao" ? styles.ativa : ""
          }`}
        >
          <Lock size={18} />
          Autenticação
        </button>
        <button
          onClick={() => setAbaAtiva("permissoes")}
          className={`${styles.aba} ${
            abaAtiva === "permissoes" ? styles.ativa : ""
          }`}
        >
          <Users size={18} />
          Permissões
        </button>
        <button
          onClick={() => setAbaAtiva("logs")}
          className={`${styles.aba} ${
            abaAtiva === "logs" ? styles.ativa : ""
          }`}
        >
          <FileText size={18} />
          Logs
        </button>
      </div>

      {/* CONTEÚDO DA ABA ATIVA */}
      <div className={styles.conteudo}>{renderConteudo()}</div>
    </div>
  );
}
