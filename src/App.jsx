import { BrowserRouter, Route, Routes } from "react-router-dom"
import Header from "./components/Header"
import Inicio from "./pages/Inicio"
import Tendencias from "./pages/Tendencias"
import Categorias from "./pages/Categorias"
import Detalles from "./pages/Detalles"
import Footer from "./components/Footer"


const App = () => {
  return (
    <BrowserRouter>
    <div className="app">
    <Header/>
      <Routes>
        <Route path="/" element={<Inicio/>} />
        <Route path="/Inicio" element={<Inicio/>}/>
        <Route path="/Tendencias" element={<Tendencias/>}/>
        <Route path="/Categorias" element={<Categorias/>}/>
        <Route path="/Detalle/:id/:title" element={<Detalles/>}/>
        <Route path="*" element={<Inicio/>}/>
      </Routes>
    <Footer/>
    </div>
    </BrowserRouter>
  )
}

export default App
