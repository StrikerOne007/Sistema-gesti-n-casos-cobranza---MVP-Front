import { useEffect, useState } from "react";

export const ListaCasos = () => {
  const [casos, setCasos] = useState([]);
  const [asesorId, setAsesorId] = useState("");

  const cargarCasos = async () => {
    const url = asesorId
      ? `http://localhost:8080/obtener-casos/${asesorId}`
      : "http://localhost:8080/obtener-todos-casos/";

    const res = await fetch(url);
    const data = await res.json();
    setCasos(data.casos);
  };

  useEffect(() => {
    cargarCasos();
  }, [asesorId]);

  return (
    <div>
      <div style={{ marginBottom: "10px" }}>
        <label>Filtrar por asesor: </label>
        <input
          type="number"
          placeholder="ID del asesor (vacío = todos)"
          value={asesorId}
          onChange={(e) => setAsesorId(e.target.value)}
        />
      </div>

      <table border={1} className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Descripción</th>
            <th>Estado</th>
            <th>Asesor</th>
          </tr>
        </thead>
        <tbody>
          {casos.map((caso) => (
            <tr key={caso.id}>
              <td>{caso.id}</td>
              <td>{caso.descripcion}</td>
              <td>{caso.estado}</td>
              <td>{caso.nombre}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
