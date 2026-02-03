import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { useNavigate } from "react-router-dom";
/*
  import { useEffect, useState } from "react"
  import { getBolsas } from "../services/bolsasService"
  import type { Bolsa } from "../mocks/bolsas"
*/

export function Home() {
  const navigate = useNavigate();
  /*
      const [bolsas, setBolsas] = useState<Bolsa[]>([])
  
      useEffect(() => {
          getBolsas().then(setBolsas)
      }, [])
  */
  return (
    <>
      <Header></Header>
      <main className="">
        <div className="flex justify-between min-h-screen bg-fundo items-center">
          <div className="m-auto">
            <h1 className="font-normal text-7xl">Bolsas de Crochê</h1>
            <h1 className="font-light text-6xl" >Feitas à mão</h1>
            <p className="text-lg pt-10">Lindas, sofisticadas e feita a mão</p>
            <button className="mt-6 bg-botao p-2 px-6 rounded-2xl text-white hover:bg-botao-hover">VER COLEÇÃO</button>
          </div>
          <img src="/produtos/bolsaAmareColorMaoHome.png" alt="Bolsa" className="h-[500px]" />
        </div>

        {/* coleção em destaque */}
        <div className="min-h-screen bg-white flex flex-col items-center py-12">
          <h1 className="font-light text-3xl mb-10">Coleção em Destaque</h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl w-full px-6">
            {/* Produto 1 */}
            <div className="flex flex-col items-center">
              <img src="/produtos/bolsaAmare.jpeg" alt="Bolsa Amare" className="w-full h-[420px] object-cover mb-4 cursor-pointer" />
              <p className="text-2xl">Bolsa Amare</p>
              <p className="text-lg text-gray-600">R$ 120,00</p>
            </div> {/* Produto 2 */}
            <div className="flex flex-col items-center">
              <img src="/produtos/bolsaMalu.jpeg" alt="Bolsa Malu" className="w-full h-[420px] object-cover mb-4 cursor-pointer" />
              <p className="text-2xl">Bolsa Malu</p> <p className="text-lg text-gray-600">R$ 170,00</p>
            </div>
            {/* Produto 3 */}
            <div className="flex flex-col items-center">
              <img src="/produtos/bolsaLia.png" alt="Bolsa Lia" className="w-full h-[420px] object-cover mb-4 cursor-pointer" />
              <p className="text-2xl">Bolsa Lia</p>
              <p className="text-lg text-gray-600">R$ 140,00</p>
            </div>
          </div>
        </div>

        {/*
        // coleção em destaque com id
        <div className="min-h-screen bg-white flex flex-col items-center py-12">
          <h1 className="font-light text-3xl mb-10">Coleção em Destaque</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl w-full px-6">
            {bolsas
              .filter(bolsa => [1, 3, 7].includes(bolsa.id)) 
              .map((bolsa) => (
                <div key={bolsa.id} className="flex flex-col items-center group">
                  <div className="w-full h-[450px] overflow-hidden mb-4"> 
                    <img
                      src={bolsa.imagem}
                      alt={bolsa.nome}
                      className="w-full h-full object-cover cursor-pointer transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <p className="text-2xl">{bolsa.nome}</p>
                  <p className="text-lg text-gray-600">R$ {bolsa.preco},00</p>
                </div>
              ))}
          </div>
        </div>
        */}

        {/* encomende sua bolsa amare */}
        <div className="w-full bg-fundo py-16">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="flex items-center justify-center gap-2 text-3xl font-normal text-black mb-4">
              Encomende sua bolsa da AMARE
              <img
                src="icons/iconLove.svg"
                alt="Coração"
                className="inline-block align-middle w-10 h-10"
              />
            </h2>
            <p className="text-center font-light text-2xl text-black mb-10">
              Nossos produtos são 100% artesanais e cada detalhe é pensado com carinho e cuidado.
            </p>

            <div className="flex flex-col md:flex-row items-center gap-10">
              {/* Card de informações */}
              <div className="bg-[#D9D9D9] p-9 rounded-lg max-w-xl">
                <h3 className="font-bold text-center text-xl mb-2">Como funciona a sua encomenda AMARE</h3>

                <p className="text-xl font-medium mt-4">Personalização</p>
                <p className="text-lg font-light">
                  Escolha sua bolsa pronta ou personalize da forma que preferir.
                </p>

                <p className="text-xl font-medium mt-4">Confirmação</p>
                <p className="text-lg font-light">
                  Após o pagamento do valor total, sua encomenda é confirmada e entra na fila de produção.
                </p>

                <p className="text-xl font-medium mt-4">Produção e entrega</p>
                <p className="text-lg font-light">
                  Após a confirmação, o prazo de produção para encomendas pode ser de 10 a 15 dias úteis.
                </p>

                <button onClick={() => navigate("/detalhes")} className="mt-6 mx-auto block bg-botao hover:bg-botao-hover text-white px-6 p-2 rounded-2xl">
                  VER MAIS DETALHES
                </button>
              </div>

              {/* Imagem da bolsa */}
              <div className="mx-auto">
                <img
                  src="produtos/bolsaAmareBlack.png"
                  alt="Bolsa Amare"
                  className="w-full object-contain"
                />
              </div>

            </div>
          </div>
        </div>

        {/**personalize sua bolsa amare */}
        <div className="flex flex-col md:flex-row items-center bg-white">

          {/* Imagem da esquerda */}
          <div className="md:w-[40%] w-full flex justify-center">
            <img
              src="produtos/bolsaAmare.jpeg"
              alt="Bolsa AMARE"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Texto da direita */}
          <div className="flex-1 w-full flex flex-col text-center py-16">
            <h2 className="text-5xl font-medium mb-4">
              Personalize sua bolsa AMARE </h2>

            <p className="font-light text-3xl mb-2">
              Crie uma peça única, feita especialmente pra você.
            </p>
            <p className="font-light text-3xl mb-4">
              Escolha cores, correntes e detalhes
            </p>

            <div className="flex items-center justify-center gap-2 text-sm text-gray-600 mb-6">
              <img
                src="icons/atencao.svg"
                alt="Atenção"
                className="w-4 h-4"
              />
              <span>
                Atenção! A personalização pode alterar o valor final da sua bolsa.
              </span>
            </div>

            <button className="mt-6 mx-auto block bg-botao hover:bg-botao-hover text-white px-6 p-2 rounded-2xl">
              CRIAR MINHA BOLSA
            </button>
          </div>
        </div>

        {/**Footer */}
        <Footer></Footer>

      </main>
    </>
  )
}
