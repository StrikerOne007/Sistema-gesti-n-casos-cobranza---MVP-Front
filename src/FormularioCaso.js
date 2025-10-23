import { useState } from "react";

export const FormularioCaso = () => {
  const [form, setForm] = useState({
    cliente_id: "",
    asesor_id: "",
    descripcion: "",
    estado: "Abierto",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://localhost:8080/registro-caso", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        cliente_id: parseInt(form.cliente_id),
        asesor_id: parseInt(form.asesor_id),
        descripcion: form.descripcion,
        estado: form.estado,
      }),
    });

    const data = await response.json();
    alert("Caso creado con ID: " + data.id);

    window.location.reload();

    // Limpiar formulario
    setForm({
      cliente_id: "",
      asesor_id: "",
      descripcion: "",
      estado: "Abierto",
    });
  };

  return (
    <div className="container-form">
      <form onSubmit={handleSubmit}>
        <fieldset>
          <legend>Formulario</legend>
          <h2>Registrar Nuevo Caso</h2>
          <div>
            <input
              type="number"
              placeholder="ID Cliente"
              value={form.cliente_id}
              onChange={(e) => setForm({ ...form, cliente_id: e.target.value })}
              required
            />
          </div>
          <div>
            <input
              type="number"
              placeholder="ID Asesor"
              value={form.asesor_id}
              onChange={(e) => setForm({ ...form, asesor_id: e.target.value })}
              required
            />
          </div>
          <div>
            <textarea
              placeholder="Descripción"
              value={form.descripcion}
              onChange={(e) =>
                setForm({ ...form, descripcion: e.target.value })
              }
              required
            />
          </div>
          <div>
            <select
              value={form.estado}
              onChange={(e) => setForm({ ...form, estado: e.target.value })}
            >
              <option>Abierto</option>
              <option>Cerrado</option>
            </select>
          </div>
          <button type="submit">Crear Caso</button>
        </fieldset>
      </form>
    </div>
  );
};
