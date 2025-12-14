import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/index";
import GameDetail from "./pages/gameDetail";
import MainNavbar from "./components/navbar";
import Explore from "./pages/explore";


function App() {
  return (
    <BrowserRouter>
      <MainNavbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/games/:id" element={<GameDetail />} />
                <Route path="/explore" element={<Explore />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;