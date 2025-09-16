import React, {useState, useEffect} from "react";

function ContadorCurtidas(){

  const [curtidas, setCurtidas] = useState(0)

  useEffect(() => {
    document.title = 'Curtidas';
    if (curtidas >= 5){
      document.getElementById("limite").innerHTML = "Curtidas em alta!"
    }
    }
  )
  const Curtir = () => {
  setCurtidas(curtidas + 1)
  }

  return(
    <div>
      <h2>Contador de Curtidas</h2>
      <p>{curtidas} curtidas</p>
      <button onClick={Curtir}>Curtir</button>
      <p id="limite"></p>
    </div>
  )
}

export default ContadorCurtidas;