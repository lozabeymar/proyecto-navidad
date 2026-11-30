import { useState } from 'react';
function Contador() {
  const [contador, funcion] = useState(0);
  return (
    <div>
      <h1>Contador Navideño</h1>
      <h1> {contador} </h1>
      <button className = "btn btn-danger" onClick = {() => funcion(contador + 1)}>
        Aumentar
      </button>

      <button className = "btn btn-success" onClick = {() => funcion(contador - 1)}>
        Disminuir
      </button>

      <button className = "btn btn-warning" onClick = {() => funcion(0)}>
        Reiniciar
      </button>
    </div>

  );
}

export default Contador;