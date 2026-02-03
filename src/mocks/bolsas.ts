export type OpcaoExtra = {
  id: string
  nome: string
  preco: number
}

export type Bolsa = {
  id: number
  nome: string
  preco: number
  imagem: string
  imagemHover?: string
  tamanho: string
  maxCores: number
  coresDisponiveis: string[]
  correntesDisponiveis?: string[]
  extrasDisponiveis: OpcaoExtra[]
}

export const bolsas: Bolsa[] = [
  {
    id: 1,
    nome: "Bolsa Amare",
    preco: 120,
    imagem: "/produtos/bolsaAmareBlack.png",
    imagemHover: "/produtos/bolsaAmare.jpeg",
    tamanho: "25x18",
    maxCores: 2,
    correntesDisponiveis: ["Dourada", "Prata"],
    coresDisponiveis: [
      "#000000",
      "#194C5F",
      "#423885",
      "#564637",
      "#7E0606",
      "#D77813",
      "#D02A7D",
      "#FFFFFF"
    ],
    extrasDisponiveis: [
      {
        id: "alca-corrente",
        nome: "Alça",
        preco: 80
      },
      {
        id: "forro",
        nome: "Forro",
        preco: 10
      }
    ]
  },
  {
    id: 2,
    nome: "Bolsa Lia",
    preco: 140,
    imagem: "/produtos/bolsaLiaFundo.png",
    tamanho: "23x16",
    maxCores: 1,
    coresDisponiveis: [
      "#1f3d4c",
      "#7a4a2e",
      "#d9c5a1",
      "#ffffff",
      "#000000"
    ],
    extrasDisponiveis: [
      {
        id: "corrente-prata",
        nome: "Corrente prata",
        preco: 55
      }
    ]
  },
  {
    id: 3,
    nome: "Bolsa Malu",
    preco: 170,
    imagem: "/produtos/bolsaMaluFundo.png",
    imagemHover: "/produtos/bolsaMalu.jpeg",
    tamanho: "26x20",
    maxCores: 1,
    coresDisponiveis: ["#000000"],
    extrasDisponiveis: []
  },
  {
    id: 4,
    nome: "Bolsa Roberto",
    preco: 180,
    imagem: "/produtos/bolsaAmareColorMaoHome.png",
    imagemHover: "/produtos/amarenomato.jpeg",
    tamanho: "28x22",
    maxCores: 1,
    correntesDisponiveis: ["Dourada", "Prata"],
    coresDisponiveis: ["#000000", "#ffffff"],
    extrasDisponiveis: [
      {
        id: "corrente-ouro",
        nome: "Corrente dourada",
        preco: 65
      }
    ]
  }
]
