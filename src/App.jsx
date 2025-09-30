import './App.css'
import Lista from './components/lista'
import Item from './components/item'
function App() {
const url = "https://photos5.appleinsider.com/archive/Mac092813.001.jpg"

  return (
    <>
      <h1>Melhores PC´s de todos os tempos.</h1 >
      <img src = {url}></img>
      <ul>
        <li>G - Gamer</li>
        <li>O - Office</li>
        <li>P - Pessoal</li>
        <li>S - Servidor</li>
      </ul>

      <h2>Vamos lá!</h2>
      <Lista></Lista>
    </>
  )
}

export default App
