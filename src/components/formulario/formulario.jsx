import React, { useState } from "react";
import "./formulario.css";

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

  // Manejar cambios en los inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Enviar formulario
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validación mínima
    const { remito, direccion, barrioCiudad, codigoPostal } = formData;
    if (!remito || !direccion || !barrioCiudad || !codigoPostal) {
      setMensaje("Por favor completá todos los campos obligatorios");
      return;
    }

    try {
      const res = await fetch("http://localhost:3001/api/envios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.ok) {
        setMensaje("✅ Envío guardado correctamente");
        // Limpiar formulario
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
      setMensaje("❌ Error de conexión con el servidor");
    }
  };

  return (
    <div className="form-container">
      <form className="formulario" onSubmit={handleSubmit}>
        <h2>Formulario de Envío</h2>

        <div className="form-grid">
          <div className="form-group">
            <label>Remito *</label>
            <input
              type="text"
              name="remito"
              placeholder="Ingrese remito"
              value={formData.remito}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>N° Interno</label>
            <input
              type="text"
              name="interno"
              placeholder="Ingrese número interno"
              value={formData.interno}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Dirección *</label>
            <input
              type="text"
              name="direccion"
              placeholder="Ingrese dirección"
              value={formData.direccion}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Barrio / Ciudad *</label>
            <input
              type="text"
              name="barrioCiudad"
              placeholder="Ingrese barrio o ciudad"
              value={formData.barrioCiudad}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Código Postal *</label>
            <input
              type="text"
              name="codigoPostal"
              placeholder="Ingrese código postal"
              value={formData.codigoPostal}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Nombre</label>
            <input
              type="text"
              name="nombre"
              placeholder="Ingrese nombre"
              value={formData.nombre}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Bultos</label>
            <input
              type="number"
              name="bultos"
              placeholder="0"
              value={formData.bultos}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Pallet</label>
            <input
              type="number"
              name="pallet"
              placeholder="0"
              value={formData.pallet}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Valor $</label>
            <input
              type="number"
              name="valor"
              placeholder="0"
              value={formData.valor}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>M³</label>
            <input
              type="number"
              step="0.01"
              name="m3"
              placeholder="0.00"
              value={formData.m3}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Kilos</label>
            <input
              type="number"
              step="0.01"
              name="kilos"
              placeholder="0.00"
              value={formData.kilos}
              onChange={handleChange}
            />
          </div>
        </div>

        <button type="submit" className="btn-submit">
          Guardar
        </button>

        {mensaje && <p style={{ marginTop: "10px" }}>{mensaje}</p>}
      </form>
    </div>
  );
}

export default Formulario;
