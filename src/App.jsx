import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './components/Home';
import Navbar from './components/Navbar';
import './styles/general.css';
import './styles/navbar.css';
import SobreNosotros from './components/SobreNosotros';
import PaginaNo from './components/PaginaNo';
import Respuesta from './components/Respuesta';

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobreNosotros" element={<SobreNosotros />} />
          <Route path="/respuesta" element={<Respuesta />} />
          <Route path="*" element={<PaginaNo />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
