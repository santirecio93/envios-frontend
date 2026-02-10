import React, { useState } from "react";
import "./formulario.css";

const BACKEND_URL =
  process.env.REACT_APP_BACKEND_URL ||
  "https://backend2-production-2432.up.railway.app";

function Formulario() {
  const [formData, setFormData] = useState({
    remito: "",
    interno: "",
    direccion: "",
    barrioCiudad: "",
    codigoPostal: "",
    nombre: "",
    bultos: "",
    pallet: "",
    valor: "",
    m3: "",
    kilos: "",
  });

  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { remito, direccion, barrioCiudad, codigoPostal } = formData;
    if (!remito || !direccion || !barrioCiudad || !codigoPostal) {
      setMensaje("Por favor completá todos los campos obligatorios");
      return;
    }

    try {
      setEnviando(true);
      const res = await fetch(`${BACKEND_URL}/api/envios`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.ok) {
        setMensaje("✅ Envío guardado correctamente");
        setFormData({
          remito: "",
          interno: "",
          direccion: "",
          barrioCiudad: "",
          codigoPostal: "",
          nombre: "",
          bultos: "",
          pallet: "",
          valor: "",
          m3: "",
          kilos: "",
        });
      } else {
        setMensaje("❌ Error guardando el envío");
      }
    } catch (error) {
      console.error(error);
      setMensaje("❌ Error de conexión con el backend");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="form-container">
      <form className="formulario" onSubmit={handleSubmit}>
        <h2>Formulario de Envío</h2>

        <input name="remito" placeholder="Remito *" value={formData.remito} onChange={handleChange} />
        <input name="interno" placeholder="Interno" value={formData.interno} onChange={handleChange} />
        <input name="direccion" placeholder="Dirección *" value={formData.direccion} onChange={handleChange} />
        <input name="barrioCiudad" placeholder="Barrio / Ciudad *" value={formData.barrioCiudad} onChange={handleChange} />
        <input name="codigoPostal" placeholder="Código Postal *" value={formData.codigoPostal} onChange={handleChange} />
        <input name="nombre" placeholder="Nombre" value={formData.nombre} onChange={handleChange} />
        <input name="bultos" type="number" placeholder="Bultos" value={formData.bultos} onChange={handleChange} />
        <input name="pallet" type="number" placeholder="Pallet" value={formData.pallet} onChange={handleChange} />
        <input name="valor" type="number" placeholder="Valor" value={formData.valor} onChange={handleChange} />
        <input name="m3" type="number" step="0.01" placeholder="M3" value={formData.m3} onChange={handleChange} />
        <input name="kilos" type="number" step="0.01" placeholder="Kilos" value={formData.kilos} onChange={handleChange} />

        <button type="submit" disabled={enviando}>{enviando ? "Enviando..." : "Guardar"}</button>

        {mensaje && <p>{mensaje}</p>}
      </form>
    </div>
  );
}

export default Formulario;
