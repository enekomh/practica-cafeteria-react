import { useState } from "react";

const carta = [
  { id: 1, nombre: "Café solo", precio: 1.20, descripcion: "Un café solo" },
  { id: 2, nombre: "Cortado", precio: 1.40, descripcion: "Un cortado" },
  { id: 3, nombre: "Té", precio: 1.50, descripcion: "Un té" },
  { id: 4, nombre: "Tostada", precio: 2.00, descripcion: "El avocado-toast de toda la vida" },
  { id: 5, nombre: "Zumo de naranja", precio: 2.20, descripcion: "Vitaminas a precio desorbitados" },
];



function Cabecera({ local }) {
  return <h1>{local}</h1>
}

function Oferta() {
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <button onClick={() => setVisible(!visible)}>{visible ? "Ocultar oferta":"Mostrar oferta"}</button>
      {visible && <p>Oferta: el segundo café sale a mitad de precio</p>}
    </div>
  );
}



function ListaProductos({ carta, pedir }) {
  return (
    <>
      {carta.map((p) => (
        <div key={p.id}>
          <Producto nombre={p.nombre} precio={p.precio} descripcion={p.descripcion} />
          <button onClick={() => pedir(p)}>Pedir</button>
      </div>
      ))}
    </>
  )
}

function Producto({ nombre, precio, descripcion }) {
  return (
    <div>{nombre}: {descripcion} - {precio}€</div>

  )
}

function Carrito({pedido, quitar}){
  
  
  return (
    <ul>
      {pedido.map((lp) => 
        <li key={lp.id}>{lp.nombre} - {lp.precio}&nbsp;<button onClick={() => quitar(lp.id)}>Eliminar</button></li>
      )}
    </ul>
  );
}


function App() {
  const [lineasPedido, setLineasPedido] = useState([]);

  function pedir(p) {
    const linea = {
      id: Date.now(),
      nombre: p.nombre,
      precio: p.precio,
    };
    setLineasPedido([...lineasPedido, linea]);
  }

  function quitar(pid) {
    setLineasPedido(lineasPedido.filter((lp) => lp.id !== pid));
  }

  return (
    <>
      <Cabecera local="Balmaseda" />
      <ListaProductos carta={carta} pedir={pedir}/>
      <Oferta />
      <Carrito pedido={lineasPedido} quitar={quitar} />


    </>
  )
}



export default App
