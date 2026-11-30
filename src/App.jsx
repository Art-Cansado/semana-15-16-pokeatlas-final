import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './pages/Home'
import Explorar from './pages/Explorar'
import Sobre from './pages/Sobre'
import NaoEncontrada from './pages/NaoEncontrada'
import Detalhes from './pages/Detalhes'
import Favoritos from './pages/Favoritos'
export default function App() {
  return <Routes><Route element={<Layout />}><Route index element={<Home />} /><Route path="explorar" element={<Explorar />} /><Route path="pokemon/:id" element={<Detalhes />} /><Route path="favoritos" element={<Favoritos />} /><Route path="sobre" element={<Sobre />} /><Route path="*" element={<NaoEncontrada />} /></Route></Routes>
}
