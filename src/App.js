import "./App.css";
import { ListaCasos } from "./ListaCasos";
import { FormularioCaso } from "./FormularioCaso";
import { BusquedaCliente } from "./BusquedaCliente";

function App() {
  return (
    <div className="App">
      <h1>Sistema de Gestión de Casos - Cobranza</h1>
      <FormularioCaso />
      <BusquedaCliente />
      <ListaCasos />
    </div>
  );
}

export default App;
