import { useEffect, useState } from "react";

function Cabecera({ local }) {
  return <h1>{local}</h1>;
}

function Oferta() {
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <button onClick={() => setVisible(!visible)}>
        {visible ? "Ocultar oferta" : "Mostrar oferta"}
      </button>
      {visible && <p>Oferta: el segundo café sale a mitad de precio</p>}
    </div>
  );
}

function ListaProductos({ carta, pedir }) {
  return (
    <>
      {carta.map((p) => (
        <div key={p.id}>
          <Producto
            nombre={p.nombre}
            precio={p.precio}
            descripcion={p.descripcion}
          />
          <button onClick={() => pedir(p)}>Pedir</button>
        </div>
      ))}
    </>
  );
}

function Producto({ nombre, precio, descripcion }) {
  return (
    <div>
      {nombre}: {descripcion} - {precio}€
    </div>
  );
}

function Carrito({ pedido, quitar }) {
  return (
    <ul>
      {pedido.map((lp) => (
        <li key={lp.id}>
          {lp.nombre} - {lp.precio}&nbsp;
          <button onClick={() => quitar(lp.id)}>Eliminar</button>
        </li>
      ))}
    </ul>
  );
}

function DatosPersonales({ setComprador }) {
  const [nombre, setNombre] = useState("");
  const [nota, setNota] = useState("");

  const enviar = (e) => {
    e.preventDefault();
    const nomLimpio = nombre.trim();
    if (nomLimpio === "") {
      return;
    }
    setComprador(nomLimpio);
    setNombre("");
    setNota("");
  };

  return (
    <form onSubmit={enviar}>
      <input
        type="text"
        name="nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <br />
      <input
        type="text"
        name="nota"
        value={nota}
        onChange={(e) => setNota(e.target.value)}
      />
      <p>Número de caracteres: {nota.length}</p>
      <button>Añadir</button>
    </form>
  );
}

function App() {
  const [lineasPedido, setLineasPedido] = useState([]);
  const [comprador, setComprador] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);
  const [carta, setCarta] = useState([]);

  useEffect(() => {
    async function cargar() {
      try {
      const res = await fetch("/carta.json");
      if (!res.ok) {
        setError(true);
        setCargando(false);
        console.log("ERROR al cargar la carta");
        return;
      }
      setCarta(await res.json());
    }catch(e){
      setError(true);
      console.log(e);
    }
      setCargando(false);
    }
    cargar();
  }, []);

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

  if(cargando) return <p>Cargando...</p>;
  if(error) return <p>No se ha podido cargar la carta</p>;
  return (
    <>
      <Cabecera local="Balmaseda" />
      <ListaProductos carta={carta} pedir={pedir} />
      <Oferta />
      <DatosPersonales setComprador={setComprador} />
      <p>{comprador && "Pedido de " + comprador}</p>
      <Carrito pedido={lineasPedido} quitar={quitar} />
    </>
  );
}

export default App;
