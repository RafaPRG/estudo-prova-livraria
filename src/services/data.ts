export interface ILivro {
  titulo: string
  imagemlivro: any
  autor: string
  ano: number
  paginas: number
  user: {
    name: string
    disponivel: boolean
  }
}
export const dados:ILivro[] = [
  {
    titulo: "O Médico e o Monstro",
    imagemlivro: require("../../assets/medicomonstro.jpg"),
    autor: "Jagunço Cunha",
    ano: 1990,
    paginas: 389,
    user: {
      name: "Humberto",
      disponivel: true
    }
  },
  {
    titulo: "Tarantula Venenosa",
    imagemlivro: require("../../assets/tarantula.jpg"),
    autor: "Gorbinho Cozido",
    ano: 2005,
    paginas: 213,
    user: {
      name: "Jucelino Freitas",
      disponivel: true
    }
  },
    {
    titulo: "Tubarões Brancos",
    imagemlivro: require("../../assets/tubaraobranco.jpg"),
    autor: "Richard Hasmussem",
    ano: 2015,
    paginas: 287,
    user: {
      name: "Calígolas Freire",
      disponivel: true
    }
  },
    {
    titulo: "Torresmo na Essência",
    imagemlivro: require("../../assets/torresmo.jpg"),
    autor: "Caroline Prado",
    ano: 2018,
    paginas: 338,
    user: {
      name: "Letícia Zatti",
      disponivel: true
    }
  },
    {
    titulo: "BOPE, Rio de Janeiro",
    imagemlivro: require("../../assets/bope.jpg"),
    autor: "Pimentel",
    ano: 2003,
    paginas: 225,
    user: {
      name: "Bruno Costa",
      disponivel: false
    }
  },
    {
    titulo: "Futebol é minha vida",
    imagemlivro: require("../../assets/adriano.jpg"),
    autor: "Adriano Imperador",
    ano: 2007,
    paginas: 187,
    user: {
      name: "Thalles Roberto",
      disponivel: true
    }
  }  
];