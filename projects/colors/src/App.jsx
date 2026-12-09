import { getHex } from './colors.js'
import { useState} from 'react'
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

          <div key={color.id}
            style={{backgroundColor:color.hex, height:200, flex:1}}
            >

            {color.hex}

          </div>

        ))}
      </div>
      
    </div>
  )
}