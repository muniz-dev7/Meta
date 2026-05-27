import { useState } from "react";

const usuario = "admin";
const senha = "1234";

export default function App() {
  const [tela, setTela] = useState("login");
  const [inputUser, setInputUser] = useState("");
  const [inputSenha, setInputSenha] = useState("");
  const [erro, setErro] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const bg = darkMode ? "#1e1e1e" : "#f0f0f0";
  const cor = darkMode ? "#ffffff" : "#000000";
  const cardBg = darkMode ? "#2e2e2e" : "#ffffff";

  function fazerLogin() {
    if (inputUser === usuario && inputSenha === senha) {
      setErro("");
      setTela("admin");
    } else {
      setErro("Usuário ou senha incorretos!");
    }
  }

  function fazerLogout() {
    setInputUser("");
    setInputSenha("");
    setTela("login");
  }

  if (tela === "login") {
    return (
      <div style={{
        backgroundColor: bg,
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
      }}>
        <div style={{
          backgroundColor: cardBg,
          padding: "40px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          width: "300px",
        }}>
          <h2 style={{ color: cor, textAlign: "center", marginTop: 0 }}>Login</h2>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ color: cor, display: "block", marginBottom: "5px" }}>Usuário:</label>
            <input
              type="text"
              value={inputUser}
              onChange={(e) => setInputUser(e.target.value)}
              style={{ width: "100%", padding: "8px", boxSizing: "border-box", borderRadius: "4px", border: "1px solid #ccc" }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ color: cor, display: "block", marginBottom: "5px" }}>Senha:</label>
            <input
              type="password"
              value={inputSenha}
              onChange={(e) => setInputSenha(e.target.value)}
              style={{ width: "100%", padding: "8px", boxSizing: "border-box", borderRadius: "4px", border: "1px solid #ccc" }}
            />
          </div>

          {erro && (
            <p style={{ color: "red", textAlign: "center" }}>{erro}</p>
          )}

          <button
            onClick={fazerLogin}
            style={{
              width: "100%", padding: "10px",
              backgroundColor: "#4CAF50", color: "white",
              border: "none", borderRadius: "4px", cursor: "pointer",
              fontSize: "16px", marginBottom: "10px",
            }}
          >
            Entrar
          </button>

          <button
            onClick={() => setDarkMode(!darkMode)}
            style={{
              width: "100%", padding: "8px",
              backgroundColor: darkMode ? "#555" : "#ddd",
              color: cor, border: "none", borderRadius: "4px", cursor: "pointer",
            }}
          >
            {darkMode ? "☀️ Modo Claro" : "🌙 Modo Escuro"}
          </button>

          <p style={{ color: cor, fontSize: "12px", textAlign: "center", marginBottom: 0 }}>
            usuário: <b>admin</b> | senha: <b>1234</b>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      backgroundColor: bg,
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif",
      padding: "20px",
    }}>
      <div style={{
        backgroundColor: cardBg,
        padding: "20px",
        borderRadius: "8px",
        border: "1px solid #ccc",
        maxWidth: "500px",
        margin: "0 auto",
      }}>
        <h2 style={{ color: cor, marginTop: 0 }}>Página do Administrador</h2>
        <p style={{ color: cor }}>Bem-vindo, <b>{inputUser}</b>! Você está logado.</p>
        <hr />
        <p style={{ color: cor }}>Aqui ficaria o conteúdo restrito do sistema.</p>

        <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
          <button
            onClick={fazerLogout}
            style={{
              padding: "8px 16px",
              backgroundColor: "#e74c3c", color: "white",
              border: "none", borderRadius: "4px", cursor: "pointer",
            }}
          >
            Sair
          </button>

          <button
            onClick={() => setDarkMode(!darkMode)}
            style={{
              padding: "8px 16px",
              backgroundColor: darkMode ? "#555" : "#ddd",
              color: cor, border: "none", borderRadius: "4px", cursor: "pointer",
            }}
          >
            {darkMode ? "☀️ Modo Claro" : "🌙 Modo Escuro"}
          </button>
        </div>
      </div>
    </div>
  );
}
