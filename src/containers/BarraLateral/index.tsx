import { useNavigate } from "react-router-dom"
import TotalDeContatos from "../../Components/TotalDeContatos"
import { Botao } from "../Formulario/styles"
import { Container } from './styles'

  type Props = {
    mostrarTotal: boolean
  }

const BarraLateral = ({mostrarTotal}: Props) => {
  const navigate = useNavigate();
  return (
    <>
      <Container>
        {mostrarTotal ? (
          <TotalDeContatos />
        ) : (
          <Botao onClick={() => navigate('/')}>Voltar para a página Incial</Botao>
        )}
      </Container>
    </>
  )
}

export default BarraLateral
