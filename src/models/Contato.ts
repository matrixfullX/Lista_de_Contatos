class Contato {
  id: number
  nome: string
  email: string
  telefone: string

  constructor(id: number, titulo: string, email: string, telefone: string) {
    this.id = id
    this.nome = titulo
    this.email = email
    this.telefone = telefone
  }
}

export default Contato
