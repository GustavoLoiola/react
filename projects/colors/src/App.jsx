import { getHex } from './colors.js'
import { useState} from 'react'
import Card from './components/Card.jsx'
import './App.css'
import './App.css'


function generatePalete() {
  return Array.from(
    {length:5}, (_, i) => ({
    id: i,
    hex: getHex(),
  }
))
}


export default function App() {

  
  const[palete, setPalete] = useState(generatePalete());

  return (
    <div>
      <h1>Gerador de paleta de cores</h1>
      <button onClick={()=> setPalete(generatePalete())}>Gerar nova paleta</button>
      
      <div style={{display: 'flex'}}>
        {palete.map((color) => (

          <Card key={color.id} hex={color.hex}>

          </Card>

        ))}
      </div>

    </div>
  )
}