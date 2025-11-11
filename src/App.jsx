import { Button } from "react-bootstrap";
import logo from "./assets/Dragon_Ball_Z_logo.svg";
import CardPersonaje from "./components/CardPersonaje";
import { useEffect, useState } from "react";

function App() {
  const [personaje, setPersonaje] = useState({});

  useEffect(() => {
    obtenerPersonaje();
  }, []);

  const obtenerPersonaje = async () => {
    try {
      const numeroAleatorio = Math.floor(Math.random() * 58) + 1;
      const response = await fetch(
        `https://dragonball-api.com/api/characters/${numeroAleatorio}`
      );
      console.log(response);
      if (response.status === 200) {
        const datos = await response.json();
        console.log(datos);
        setPersonaje(datos);
      }else if (response.status === 400){
        alert('No se pudo obtener los datos del personaje')
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <main className="container my-5 text-center">
      <img src={logo} alt="logo dragon ball z" className="w-50" />
      <CardPersonaje personaje={personaje}></CardPersonaje>
      <Button variant="warning" onClick={obtenerPersonaje}>Obtener personaje</Button>
    </main>
  );
}

export default App;
