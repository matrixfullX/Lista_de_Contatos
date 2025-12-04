import { useSelector } from "react-redux"
import type { RootReducer } from "../../store"
import { MainContainer } from "../../styles/index"
import Contato from "../../Components/Contato"

const ListaDeContatos = () => {
  const { itens } = useSelector((state: RootReducer) => state.contatos)
  return (
    <MainContainer>
      <ul>
        {itens.map((c) => (<li key={c.nome}>
          <Contato id={c.id}nome={c.nome} email={c.email} telefone={c.telefone} /></li>))}
      </ul>
    </MainContainer>
  )
}

export default ListaDeContatos
