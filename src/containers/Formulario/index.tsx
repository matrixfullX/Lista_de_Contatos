import { useState, type FormEvent } from "react"
import { useDispatch } from 'react-redux'
import { Container } from '../../Components/Formulario/styles'
import { Form, Titulo, Input, Botao } from "./styles"
import Contato from "../../models/Contato"
import { criar } from "../../store/reducers/contatos"
import { useNavigate } from "react-router-dom"

const Formulario = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [ nome, setNome ] = useState('')
  const [ email, setEmail ] = useState('')
  const [ telefone, setTelefone ] = useState('')

  const criarContato = (evento: FormEvent) => {
    evento.preventDefault()
    const novoId = Math.floor(Math.random() * 10000)
    const contatoParaAdicionar = new Contato(novoId, nome, email, telefone)

    dispatch(criar(contatoParaAdicionar))
    navigate('/')
  }
  return (
    <Container>
    <Titulo>Novo Contato</Titulo>
    <Form onSubmit={criarContato}>
      <Input value={nome} onChange={e => setNome(e.target.value)} type="text" placeholder="Nome" />
      <Input value={email} onChange={e => setEmail(e.target.value)} type="text" placeholder="Email" />
      <Input value={telefone} onChange={e => setTelefone(e.target.value)} type="number" placeholder="Telefone" />
      <Botao type="submit">Cadastrar</Botao>
    </Form>
  </Container>
  )
}

export default Formulario
