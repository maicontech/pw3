import './App.css'
import HelloWorld from './components/HelloWorld'

function App() {

  const name = 'Banana'
  const newNome = name.toUpperCase()
  const url = "https://www.nacozinhadahelo.com.br/wp-content/uploads/2022/07/receita-de-bolinho-de-chuva-1.jpg"

  function Soma(a, b){
    return a+b
  }

  return (
    <div className="App">
      <h1>Olá Pessoas</h1>
      <p>Meu apelido: {newNome}</p>
      <p>Soma: {Soma(12, 24)}</p>
      <img src={url} alt='Bolinho de chuva' />
    </div>
  )
}

export default App
