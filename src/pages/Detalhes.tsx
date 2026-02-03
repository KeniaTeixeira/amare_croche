import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

export function Detalhes() {
  return (
    <>
      <Header />
      <section className="bg-fundo min-h-screen">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 items-start">

          {/* Coluna de Texto */}
          <div className="py-12 px-8 md:px-16 flex flex-col justify-center">
            <h1 className="text-4xl font-bold mb-8 leading-tight text-center">
              Como funciona sua encomenda na AMARE
            </h1>

            <div className="space-y-8">
              {/* Descrição Principal */}
              <div>
                <p className="font-semibold text-xl leading-relaxed">
                  Cada peça AMARE é feita à mão, com carinho e atenção em cada detalhe.
                  Por isso, trabalhamos sob encomenda para garantir exclusividade e qualidade em cada bolsa.
                </p>
                {/* Aviso menor à direita */}
                <p className="text-sm text-right mt-2 max-w-[280px] ml-auto leading-tight text-[#46372A]">
                  ** Algumas peças podem estar disponíveis a pronta entrega, consulte no instagram
                </p>
              </div>

              {/* Prazo */}
              <div>
                <h3 className="text-xl font-bold flex items-center gap-2 mb-1">
                  Prazo para a produção
                  <img src="/icons/iconprazoProducao.svg" className="w-5 h-5" alt="" />
                </h3>
                <p className="text-xl font-light">
                  O prazo de produção para encomendas pode ser de 10 a 15 dias úteis. Esse tempo é fundamental para que a bolsa seja confeccionada com o padrão de qualidade que você merece.
                </p>
                {/* Aviso menor à direita */}
                <p className="text-sm text-right mt-2 max-w-[300px] ml-auto leading-tight text-[#46372A]">
                  ** Para peças feitas sob encomenda e personalizadas não se aplica o direito de arrependimento e troca.
                </p>
              </div>

              {/* Personalização */}
              <div>
                <h3 className="text-xl font-bold flex items-center gap-2 mb-1">
                  Personalização
                  <img src="/icons/iconPersonalizacao.svg" className="w-5 h-5" alt="" />
                </h3>
                <p className="text-xl font-light">
                  Conforme você personaliza, o valor pode ser ajustado automaticamente de acordo com os materiais selecionados.
                </p>
              </div>

              {/* Pagamento */}
              <div>
                <h3 className="text-xl font-bold flex items-center gap-2 mb-1">
                  Pagamento
                  <img src="/icons/iconPagamento.svg" className="w-5 h-5" alt="" />
                </h3>
                <p className="text-xl font-light">
                  Após a confirmação do pagamento, sua encomenda entra automaticamente na fila de produção e passa a ser confeccionada de acordo com a ordem dos pedidos.
                </p>
              </div>
            </div>
          </div>

          {/* Coluna da Imagem */}
          <div className="h-full">
            <img
              src="/produtos/bolsaMalu.jpeg"
              alt="Bolsa AMARE"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}