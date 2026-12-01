import { BrowserRouter,Router,Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import Footer from "./component/Footer";
import Navbar from "./component/Navbar";




function App() {

  return (
    <BrowserRouter>
    <Navbar />
    
    <Routes>

      <Route path="/" element={<Home />} />
      <Route path="/Favorites" element={<Favorites />} />

      </Routes>
      <Footer />

      </BrowserRouter>
  );
}
export default App;
