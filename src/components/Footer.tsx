import logo from "../assets/logo/logo_amare_preto.png";
export function Footer() {
  return (
    <footer className="w-full bg-fundo py-12">
      <div className="max-w-7xl mx-auto px-10">

        <div className="flex flex-col md:flex-row justify-between items-start mb-8">

          {/* Coluna esquerda */}
          <div className="space-y-2 text-sm">
            <p>Sobre nós</p>
            <p>Contato</p>
            <p>Política de privacidade</p>
          </div>

          {/* Centro */}
          <div className="flex flex-col items-center space-y-4">
            <img src={logo} alt="" className="h-14"/>

            <div className="flex gap-4">
              <img src="/icons/iconLove.svg" className="w-5 h-5" />
              <img src="/icons/iconLove.svg" className="w-5 h-5" />
              <img src="/icons/iconLove.svg" className="w-5 h-5" />
              <img src="/icons/iconLove.svg" className="w-5 h-5" />
            </div>
          </div>

          {/* Coluna direita */}
          <div className="space-y-2 text-sm text-right">
            <p>Pagamento</p>
            <p>Trocas e devoluções</p>
            <p>Conservação dos produtos</p>
          </div>
        </div>

        {/* Linha inferior */}
        <div className="text-center text-xs text-gray-600">
          2026, AMARE, Todos os direitos reservados, Amare
        </div>
      </div>
    </footer>
  );
}
