import { configureStore } from "@reduxjs/toolkit";
import contatosRecucer from './reducers/contatos'

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const store = configureStore({
  reducer: {
    contatos: contatosRecucer
  }
})

export type RootReducer = ReturnType<typeof store.getState>
export default store
