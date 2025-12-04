import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { remover, editar } from '../../store/reducers/contatos'
import * as S from './styles'
import ContatoClass from '../../models/Contato'

type Props = ContatoClass

const Contato = ({ id, nome: nomeOriginal, email: emailOriginal, telefone: telefoneOriginal}: Props) => {
  const dispatch = useDispatch()
  const [ estaEditando, setEstaEditando ] = useState(false)
  const [ nome, setNome ] = useState('')
  const [ email, setEmail ] = useState('')
  const [ telefone, setTelefone ] = useState('')

  return (
  <S.Card>
    {estaEditando ? (
      <>
        <S.Input placeholder='Nome' value={nome} onChange={(e) => setNome(e.target.value)} />
        <S.Input placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} />
        <S.Input placeholder='Telefone' value={telefone} onChange={(e) => setTelefone(e.target.value)} />
        <S.BotaoSalvar
          onClick={() => {
            if (!nome.trim() || !email.trim() || !telefone.trim()) {
              alert('Preencha todos os campos !')
            return
          }
          dispatch(editar({
            id,
            nome,
            email,
            telefone
          }))
        setEstaEditando(false)
      }}>
    Salvar
</S.BotaoSalvar>
        <S.BotaoCancelarRemover onClick={() => {
          setEstaEditando(false)
          setNome(nomeOriginal)
      }}>Cancelar</S.BotaoCancelarRemover>
      </>
    ) : (
      <>
        <S.Nome>{nomeOriginal}</S.Nome>
        <S.Email>{emailOriginal}</S.Email>
        <S.Telefone>{telefoneOriginal}</S.Telefone>
        <S.Botao onClick={() => setEstaEditando(true)}>Editar</S.Botao>
        <S.BotaoCancelarRemover onClick={() => dispatch(remover(id))}>Remover</S.BotaoCancelarRemover>
      </>
    )}
  </S.Card>
  )
}

export default Contato
