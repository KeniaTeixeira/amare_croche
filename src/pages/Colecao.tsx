import { useEffect, useState } from "react";
import { getBolsas } from "../services/bolsasService";
import type { Bolsa } from "../mocks/bolsas";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

export function Colecao() {
  const [bolsas, setBolsas] = useState<Bolsa[]>([]);

  useEffect(() => {
    getBolsas().then(setBolsas);
  }, []);

  return (
    <>
      <Header />
      <div className="bg-fundo">
        <main className="max-w-6xl mx-auto px-4 py-12">
          <h1 className="text-3xl text-center mb-12 font-normal">
            Coleção AMARE
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
            {bolsas.map((bolsa) => (
              <div
                key={bolsa.id}
                className="bg-[#d9d9d9] shadow-xl flex flex-col overflow-hidden"
              >
                {/* IMAGENS ------- */}
                <div className="relative w-full h-80 overflow-hidden border-b border-gray-300 group cursor-pointer">
                  {/* IMAGEM PRINCIPAL */}
                  <img
                    src={bolsa.imagem}
                    alt={bolsa.nome}
                    className={`w-full h-full object-cover transition-all duration-700 
                        ${
                        bolsa.imagemHover
                        ? "absolute inset-0 opacity-100 group-hover:opacity-0"
                        : "transform group-hover:scale-110"
                        }`}
                  />

                  {/* SEGUNDA IMAGEM */}
                  {bolsa.imagemHover && (
                    <img
                      src={bolsa.imagemHover}
                      alt={`${bolsa.nome} - vista alternativa`}
                      className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 opacity-0 group-hover:opacity-100"
                    />
                  )}
                </div>

                {/* CONTEÚDO */}
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-[22px] font-medium leading-tight">
                    {bolsa.nome}
                  </h3>
                  <p className="text-lg text-[#555] mt-1">
                    R${" "}
                    {bolsa.preco.toLocaleString("pt-BR", {
                      minimumFractionDigits: 2,
                    })}
                  </p>

                  {/* BOTÃO */}
                  <div className="mt-auto pt-4 flex justify-end">
                    <button className="bg-botao hover:bg-botao-hover text-white px-6 p-2 rounded-2xl shadow-md">
                      COMPRAR
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}
