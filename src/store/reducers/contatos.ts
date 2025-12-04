import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import Contato from "../../models/Contato";

type ContatoState = {
  itens: Contato[]
}

const initialState: ContatoState = {
  itens: [
      {
        id: 1,
        nome: 'Antonio',
        email: 'antonio123@gmail.com',
        telefone: '232137612'
      },
      {
        id: 2,
        nome: 'Vall',
        email: 'valquiria123@gmail.com',
        telefone: '276678678'
      },
      {
        id: 3,
        nome: 'Jociel',
        email: 'joci123@gmail.com',
        telefone: '263456733'
      },
      {
        id: 4,
        nome: 'Evandro',
        email: 'gabriel@gmail.com',
        telefone: '263456733'
      },
      {
        id: 5,
        nome: 'Nida',
        email: 'nida123@gmail.com',
        telefone: '263456733'
      }
    ]
}

const contatoSlice = createSlice({
  name: 'total',
  initialState,
  reducers: {
    remover: (state, action: PayloadAction<number>) => {
      state.itens = state.itens.filter(c => c.id !== action.payload)
    },
    editar: (state, action: PayloadAction<Contato>) => {
      const indexDaTarefa = state.itens.findIndex(c => c.id === action.payload.id)

      if (indexDaTarefa >= 0) {
        state.itens[indexDaTarefa] = action.payload
      }
    },
    criar: (state, action: PayloadAction<Contato>) => {
      const contatoJaExiste = state.itens.find(c => c.nome.toLowerCase() === action.payload.nome.toLowerCase())

      if (contatoJaExiste) {
        alert('Já existe um contato com esse nome')
      } else {
        state.itens.push(action.payload)
      }
    }
  }
})

export const { remover, editar, criar } = contatoSlice.actions
export default contatoSlice.reducer
