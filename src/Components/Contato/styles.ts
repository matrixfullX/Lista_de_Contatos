import styled from "styled-components";
import variaveis from "../../styles/variaveis";

export const Card = styled.div`
  margin-bottom: 20px;
  border-bottom: 1px solid #11111138;
  border-radius: 30px;
  padding: 20px 40px;
  padding-right: 650px;
  margin-left: 350px;
`

export const Input = styled.input`
  margin-bottom: 12px;
  padding: 6px 16px;
  border: 2px solid #575757ff;
  border-radius: 10px;
`

export const Nome = styled.h3`
  font-size: 18px;
  font-weight: bold;
`

export const Email = styled.p`
  margin-top: 8px;
`

export const Telefone = styled.p`
  margin-top: 8px;
`

export const Botao = styled.button`
  margin-top: 20px;
  margin-right: 12px;
  margin-left: 12px;
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid #111;
  background-color: #aaaaaaff;
  cursor: pointer;
`

export const BotaoSalvar = styled(Botao)`
  background-color: ${variaveis.verde};
`

export const BotaoCancelarRemover = styled(Botao)`
  background-color: ${variaveis.vermelho};
`
