import { Link } from 'react-router-dom'
import styled from "styled-components"

export const Circulo = styled(Link)`
  height: 64px;
  width: 64px;
  position: fixed;
  right: 80px;
  bottom: 60px;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  padding: 12px 20px;
  border-radius: 50%;
  text-decoration: none;
  font-size: 40px;
  background-color: #049c1e83;
  border: 1px solid #111  ;
`
