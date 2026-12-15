export default function Card( {hex} ) {
    
    return ( <div className="card" style={{backgroundColor: hex}}>

                <span className="card-hex">{hex.toUpperCase()}</span>

        </div>
    )
}