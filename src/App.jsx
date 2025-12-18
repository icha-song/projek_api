import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/index";
import GameDetail from "./pages/gameDetail";
import MainNavbar from "./components/navbar";
import Explore from "./pages/explore";
import Footer from "./components/footer";


function App() {
  return (
    <BrowserRouter>
      <MainNavbar />
      <Routes>
      
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/games/:id" element={<GameDetail />} />

      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
