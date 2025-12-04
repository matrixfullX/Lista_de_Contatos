import { useSelector } from "react-redux"
import type { RootReducer } from "../../store"
import { Container } from "./styles"

const TotalDeContatos = () => {
  const total = useSelector((state: RootReducer) => state.contatos.itens.length)

  return (
    <>
      <Container>{total} CONTATOS</Container>
    </>
  )
}

export default TotalDeContatos
