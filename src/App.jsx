import { Routes , Route} from "react-router-dom";
import Home from "./Pages/Home";
import Country from "./Pages/Country";
import Contact from "./Pages/Contact";
import About from "./Pages/About";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import './App.css'


function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/country" element={<Country />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer/>
    </div>
  );
   
}

export default App;
