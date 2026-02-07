import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getBolsas } from "../services/bolsasService";
import type { Bolsa } from "../mocks/bolsas";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

export function Personalize() {
  const [bolsas, setBolsas] = useState<Bolsa[]>([]);
  const [bolsaSelecionada, setBolsaSelecionada] = useState<Bolsa | null>(null);
  const [coresSelecionadas, setCoresSelecionadas] = useState<string[]>([]);
  const [extrasSelecionados, setExtrasSelecionados] = useState<string[]>([]);
  const [correnteSelecionada, setCorrenteSelecionada] = useState<string | null>(null,);
  const navigate = useNavigate();

  useEffect(() => {
    getBolsas().then((data) => {
      setBolsas(data);
      setBolsaSelecionada(data[0]);
    });
  }, []);

  const precoFinal = bolsaSelecionada
    ? bolsaSelecionada.preco +
    bolsaSelecionada.extrasDisponiveis
      .filter((e) => extrasSelecionados.includes(e.id))
      .reduce((acc, e) => acc + e.preco, 0)
    : 0;
  function selecionarCor(cor: string) {
    if (!bolsaSelecionada) return;

    setCoresSelecionadas((prev) => {
      // se clicar na mesma cor -> remove
      if (prev.includes(cor)) {
        return prev.filter((c) => c !== cor);
      }
      // se só pode 1 cor
      if (bolsaSelecionada.maxCores === 1) {
        return [cor];
      }

      // se pode 2 cores
      if (prev.length === 2) {
        return [prev[1], cor];
      }

      return [...prev, cor];
    });
  }

  function handleFinalizar() {
    if (!bolsaSelecionada) return;

    //Validação de Cores
    if (coresSelecionadas.length === 0) {
      alert("Por favor, selecione pelo menos uma cor para sua bolsa.");
      return;
    }

    //Validação de Correntes (se a bolsa tiver essa opção)
    const temCorrentesDisponiveis = bolsaSelecionada.correntesDisponiveis && bolsaSelecionada.correntesDisponiveis.length > 0;
    if (temCorrentesDisponiveis && !correnteSelecionada) {
      alert("Por favor, selecione o tipo de corrente (Dourada ou Prata).");
      return;
    }

    const extras = bolsaSelecionada.extrasDisponiveis.filter((e) =>
      extrasSelecionados.includes(e.id)
    );

    const dadosDoPedido = {
      nome: bolsaSelecionada.nome,
      tamanho: bolsaSelecionada.tamanho,
      imagem: bolsaSelecionada.imagem,
      precoBase: bolsaSelecionada.preco,
      cores: coresSelecionadas,
      corrente: correnteSelecionada,
      extras: extras,
      total: precoFinal
    };

    navigate("/pagamento", { state: { pedido: dadosDoPedido } });
  }
  return (
    <>
      <Header />
      <main className="bg-white min-h-screen pb-16">
        <div className="max-w-6xl mx-auto py-5">
          <h1 className="text-4xl font-light mb-10 text-center pb-4">
            Crie e personalize sua bolsa
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* ESQUERDA */}
            <div className="flex flex-col items-center">
              <div>
                <h1 className="text-2xl">Monte a bolsa ideal para você! </h1>
                <p className="text-xl font-light">
                  Personalize sua bolsa de crochê escolhendo cores, alças e
                  detalhes exclusivos
                </p>
                <div className="flex items-center justify-center gap-2 text-sm text-gray-600 mb-6">
                  <img
                    src="icons/atencao.svg"
                    alt="Atenção"
                    className="w-4 h-4"
                  />
                  <span className="pt-3">
                    Atenção!! A personalização pode alterar o valor da sua
                    bolsa. Fique atento a mudança no valor final
                  </span>
                </div>
                <p className="text-xl font-light">R$ {precoFinal},00</p>
              </div>
              {bolsaSelecionada && (
                <img
                  src={bolsaSelecionada.imagem}
                  alt={bolsaSelecionada.nome}
                  className="h-[400px] mb-4"
                />
              )}

              {bolsaSelecionada && (
                <>
                  <p className="text-xl font-medium">{bolsaSelecionada.nome}</p>
                  <p className="text-gray-500">{bolsaSelecionada.tamanho}</p>
                </>
              )}
            </div>

            {/* DIREITA */}
            <div className="bg-fundo rounded-xl p-8 flex flex-col h-[600px]">
              {/* ESCOLHA DA BOLSA */}
              <div className="mb-6">
                <p className="text-sm font-medium mb-2">Escolha a bolsa</p>
                <div className="flex flex-wrap gap-2">
                  {bolsas.map((bolsa) => (
                    <button
                      key={bolsa.id}
                      onClick={() => {
                        setBolsaSelecionada(bolsa);
                        setCoresSelecionadas([]);
                        setExtrasSelecionados([]);
                      }}
                      className={`px-4 py-1 rounded-lg border text-sm transition
                        ${bolsaSelecionada?.id === bolsa.id
                          ? "bg-marromfim text-white border-marromfim"
                          : "bg-transparent text-marromfim border-marromfim "
                        }`}
                    >
                      {bolsa.nome.replace("Bolsa ", "")}
                    </button>
                  ))}
                </div>
              </div>

              {/* CORES */}
              <div>
                <p className="text-sm font-medium mb-2">
                  {bolsaSelecionada?.maxCores === 2
                    ? "Escolha até 2 cores"
                    : "Escolha a cor"}
                </p>

                <div className="flex gap-2 flex-wrap">
                  {bolsaSelecionada?.coresDisponiveis.map((cor) => (
                    <button
                      key={cor}
                      onClick={() => selecionarCor(cor)}
                      style={{ backgroundColor: cor }}
                      className={`w-7 h-7 rounded-lg border-2 transition
                        ${coresSelecionadas.includes(cor)
                          ? "border-marromfim scale-105"
                          : "border-none"
                        }`}
                    />
                  ))}
                </div>
              </div>
              {/* Pré visualização das cores juntas */}
              {bolsaSelecionada?.maxCores === 2 &&
                coresSelecionadas.length === 2 && (
                  <div className="mt-2">
                    <p className="text-xs text-gray-600 mb-1">
                      Cores selecionadas:
                    </p>

                    <div
                      className="w-7 h-7 rounded-lg"
                      style={{
                        background: `linear-gradient(135deg,
                        ${coresSelecionadas[0]} 50%,
                        ${coresSelecionadas[1]} 50%
                        )`,
                      }}
                    />
                  </div>
                )}

              {/* CORRENTES */}
              {bolsaSelecionada?.correntesDisponiveis?.length && (
                <>
                  <div className="mt-6">
                    <p className="text-sm font-medium mb-2">Correntes</p>

                    <div className="flex gap-3">
                      {bolsaSelecionada.correntesDisponiveis.map((corrente) => (
                        <button
                          key={corrente}
                          onClick={() => setCorrenteSelecionada(corrente)}
                          className={`px-6 py-1 rounded-lg border border-marromfim text-sm transition
                              ${correnteSelecionada === corrente
                              ? "bg-marromfim text-white"
                              : "bg-transparent text-marromfim hover:bg-marromfim/20"
                            }
                            `}
                        >
                          {corrente}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <hr className="mt-4 border-marromfim/40" />

              {/* EXTRAS */}
              <div className="mb-6 mt-6">
                <p className="text-sm font-medium mb-2">Detalhes adicionais</p>

                <div className="space-y-2">
                  {bolsaSelecionada?.extrasDisponiveis.map((extra) => {
                    const selecionado = extrasSelecionados.includes(extra.id);

                    return (
                      <label
                        key={extra.id}
                        className={`flex items-center justify-between text-marromfim border border-marromfim rounded-lg px-3 py-2 text-sm cursor-pointer transition
                          ${selecionado
                            ? "bg-marromfim text-white"
                            : "bg-transparent hover:bg-marromfim/20"
                          }
                        `}
                      >
                        <span>
                          {extra.nome} (+R$ {extra.preco})
                        </span>

                        <input
                          type="checkbox"
                          checked={selecionado}
                          onChange={() =>
                            setExtrasSelecionados((prev) =>
                              selecionado
                                ? prev.filter((id) => id !== extra.id)
                                : [...prev, extra.id],
                            )
                          }
                          className="hidden"
                        />
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="mt-auto">
                <button onClick={handleFinalizar} className="w-full bg-botao hover:bg-botao-hover text-white px-6 p-2 rounded-2xl shadow-md">
                  FINALIZAR PEDIDO — R$ {precoFinal},00
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
