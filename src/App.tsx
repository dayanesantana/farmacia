import Home from "./pages/home/Home";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import ListaCategoria from "./components/categoria/listacategoria/ListaCategoria";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import FormCategoria from "./components/categoria/formcategoria/FormCategoria";
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from "react-toastify";
import DeletarCategoria from "./components/categoria/deletarcategoria/DeletarCategoria";

function App() {
  return (
    <>
      <ToastContainer />
      <BrowserRouter>
        <Navbar />
        <div className="min-h-[80vh]">
          <Routes>
            <Route path="/" element={<Home />} />  
            <Route path="/home" element={<Home />} />           
            <Route path="/categorias" element={<ListaCategoria />} />
            <Route path="/cadastrarcategoria" element={<FormCategoria />} />
            <Route path="/editarcategoria/:id" element={<FormCategoria />} />
            <Route path="/deletarcategoria/:id" element={<DeletarCategoria />} />
          </Routes>
        </div>
        <Footer />
      </BrowserRouter>
    </>
  );
}
export default App;
