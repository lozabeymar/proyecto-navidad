
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Layout from './Layout';
import Inicio from './pages/Inicio';
import Carrusel from './pages/Carrusel';
import Contador from './pages/Contador';
import Galeria from './pages/Galeria';
import Libre from './pages/Libre';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>

          <Route index element={<Inicio />} />

          <Route path="Carrusel" element={<Carrusel />} />

          <Route path="Contador" element={<Contador />} />

          <Route path="Galeria" element={<Galeria />} />

          <Route path="Libre" element={<Libre />} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
