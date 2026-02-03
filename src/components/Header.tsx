import { useState } from "react";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/logo/logo_amare_preto.png";

export function Header() {
  const [openSearch, setOpenSearch] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  {/* Pra iniciar as paginas no topo */}
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <header className="relative px-10 py-12">
      <div className="flex items-center justify-between">
        {/* Menu esquerdo */}
        <nav className="flex gap-5">
          <a href="#" className="hover:opacity-70">Produtos</a>
          <a href="#" className="hover:opacity-70">Sobre nós</a>
          <a href="#" className="hover:opacity-70">Contato</a>
        </nav>

        {/* Logo central */}
        <div className="absolute left-1/2 -translate-x-1/2 cursor-pointer">
          <img src={logo} alt="AMARE" className="h-12" onClick={()=> navigate("/")} />
        </div>

        {/* Área direita - Pesquisa */}
        <div className="flex items-center gap-3">
          <img
            src="../public/icons/pesquisa.svg"
            alt="pesquisa"
            className="h-5 cursor-pointer"
            onClick={() => setOpenSearch(true)}
          />

          {openSearch && (
            <>
              {/* para capturar clique fora */}
              <div className="fixed inset-0 z-10" onClick={() => setOpenSearch(false)}
              />

              {/* Campo de busca */}
              <div className="absolute right-7 z-20">
                <input
                  type="text" placeholder="Pesquisar..."
                  className="w-64 border border-gray-300 rounded-full outline-none px-4 py-1 bg-transparent"
                />
              </div>
            </>
          )}
          
        </div>
      </div>
    </header>
  );
}
