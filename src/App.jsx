import React from 'react'
import MensagemAoAbrir from './components/MensagemAoAbrir'
import ListaProdutos from './components/ListaProdutos'
import CadastrarTarefa from './components/CadastrarTarefa'
import ListaRecados from './components/ListaRecados'

const App = () => {
  return (
    <>
      <MensagemAoAbrir />
      <ListaProdutos />
      <CadastrarTarefa />
      <ListaRecados />
    </>
  )
}

export default App