import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home"
import { Detalhes } from "./pages/Detalhes";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/detalhes" element={<Detalhes />} />
        <Route path="/colecao" element={<Colecao />} />
        <Route path="/personalizar" element={<Personalize />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
