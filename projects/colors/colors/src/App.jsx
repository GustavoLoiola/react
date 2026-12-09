import { getHex } from './colors.js'
import './App.css'
import './App.css'

const color = getHex();


function App() {
  return (
    <>
      <h1>Gerador de paleta de cores</h1>
      <p>{color}</p>
      <div style={{backgroundColor:color, height:1000}}></div>
    </>
  )
}


export default App