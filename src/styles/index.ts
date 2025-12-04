import styled, { createGlobalStyle } from 'styled-components'

const EstiloGlobal = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Roboto, sans-serif;
    list-style: none;

    body {
      background-color: #d1d1d1c7;
    }
  }
`

export const Container = styled.div`
  display: flex;
  max-width: 1300px;
  width: 100%;
  margin: 0 auto;
`

export const MainContainer = styled.div`
  max-height: 550px;
  margin-top: 40px;
  overflow-y: auto;
  scrollbar-width: none;
`

export default EstiloGlobal
