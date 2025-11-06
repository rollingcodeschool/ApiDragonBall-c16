import { Button } from 'react-bootstrap';
import logo from './assets/Dragon_Ball_Z_logo.svg'
import CardPersonaje from './components/CardPersonaje';

function App() {
  return (
    <main className='container my-5 text-center'>
      <img src={logo} alt='logo dragon ball z' className='w-50'/>
      <CardPersonaje></CardPersonaje>
      <Button variant='warning'>Obtener personaje</Button>
    </main>
  );
}

export default App;
