import { useState } from "react";

export const BusquedaCliente = () => {
  const [clienteId, setClienteId] = useState("");
  const [resultado, setResultado] = useState(null);

  const buscar = async () => {
    const res = await fetch(
      `http://localhost:8080/busqueda-cliente/${clienteId}`
    );
    const data = await res.json();
    setResultado(data);
  };

  return (
    <div
      style={{
        margin: "20px",
        padding: "20px",
        background: "white",
        borderRadius: "8px",
      }}
    >
      <h2>Buscar Cliente</h2>
      <input
        type="number"
        placeholder="ID del cliente"
        value={clienteId}
        onChange={(e) => setClienteId(e.target.value)}
      />
      <button onClick={buscar}>Buscar</button>

      {resultado && (
        <div>
          <h3>Casos del Cliente {resultado.cliente_id}</h3>
          <table border="1" className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Descripción</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {resultado.casos.map((caso) => (
                <tr key={caso.id}>
                  <td>{caso.id}</td>
                  <td>{caso.descripcion}</td>
                  <td>{caso.estado}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>Contactos previos</h3>
          {resultado.contactos.length > 0 ? (
            <ul>
              {resultado.contactos.map((c) => (
                <li key={c.id}>
                  {c.tipo}: {c.valor}
                </li>
              ))}
            </ul>
          ) : (
            <p>Sin contactos registrados</p>
          )}
        </div>
      )}
    </div>
  );
};
