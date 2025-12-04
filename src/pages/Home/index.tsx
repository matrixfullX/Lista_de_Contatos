import BarraLateral from "../../containers/BarraLateral";
import ListaDeContatos from "../../containers/ListaDeContatos";
import BotaoAdicionar from '../../Components/BotaoAdicionar/';

const Home = () => (
  <>
    <BarraLateral mostrarTotal/>
    <ListaDeContatos />
    <BotaoAdicionar />
  </>
)

export default Home
