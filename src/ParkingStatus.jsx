import { useEffect, useState } from "react";
import axios from "axios";

export default function ParkingStatus() {
  const [estado, setEstado] = useState({ distancia: 0, ocupado: false, tiempoOcupado: 0 });
  const [ubicacion, setUbicacion] = useState("Entrada principal"); 

  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const res = await axios.get("http://localhost:3000/estacionamiento");
        setEstado(res.data);
      } catch (error) {
        console.error("Error al obtener estado:", error);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatoTiempo = (segundos) => {
    const min = Math.floor(segundos / 60);
    const seg = segundos % 60;
    return `${min.toString().padStart(2, "0")}:${seg.toString().padStart(2, "0")}`;
  };

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      backgroundColor: "#f0f2f5",
      fontFamily: "Helvetica, Arial, sans-serif",
    }}>
      <div style={{
        backgroundColor: "#fff",
        padding: "40px",
        borderRadius: "15px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
        maxWidth: "400px",
        width: "100%",
        textAlign: "center"
      }}>
        <h1 style={{ marginBottom: "20px", color: "#333" }}>Estado del Estacionamiento</h1>
        <h2 style={{ marginBottom: "15px", color: "#555" }}>{ubicacion}</h2>
        <p style={{ fontSize: "18px", marginBottom: "10px" }}>Distancia: <strong>{estado.distancia} cm</strong></p>
        <p style={{ fontSize: "18px", marginBottom: "15px" }}>
          Estado:{" "}
          {estado.ocupado ? (
            <span style={{ color: "red", fontWeight: "bold" }}>🟥 Ocupado</span>
          ) : (
            <span style={{ color: "green", fontWeight: "bold" }}>🟩 Libre</span>
          )}
        </p>
        {estado.ocupado && (
          <p style={{ fontSize: "16px", color: "#333", marginBottom: "20px" }}>
            Tiempo ocupado: <strong>{formatoTiempo(estado.tiempoOcupado)}</strong>
          </p>
        )}
        <div style={{
          width: "120px",
          height: "120px",
          margin: "0 auto",
          borderRadius: "20px",
          backgroundColor: estado.ocupado ? "#ff4d4f" : "#52c41a",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "50px",
          color: "#fff",
          transition: "background-color 0.3s ease"
        }}>
          {estado.ocupado ? "🅧" : "✔"}
        </div>
      </div>
    </div>
  );
}
