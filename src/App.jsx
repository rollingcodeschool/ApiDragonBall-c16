import { Button } from 'react-bootstrap';
import logo from './assets/Dragon_Ball_Z_logo.svg'
import CardPersonaje from './components/CardPersonaje';
import { useEffect, useState } from 'react';

function App() {
  const [personaje, setPersonaje] = useState({})

  useEffect(()=>{
    obtenerPersonaje()
  },[])

const obtenerPersonaje = async()=>{
  try{
    const response = await fetch('https://dragonball-api.com/api/characters/1')
    console.log(response)
    if(response.status === 200){
      const datos = await response.json()
      console.log(datos)
      setPersonaje(datos)
    }
  }catch(error){
    console.error(error)
  }
}

  return (
    <main className='container my-5 text-center'>
      <img src={logo} alt='logo dragon ball z' className='w-50'/>
      <CardPersonaje personaje={personaje}></CardPersonaje>
      <Button variant='warning'>Obtener personaje</Button>
    </main>
  );
}

export default App;
