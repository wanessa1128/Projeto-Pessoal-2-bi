import { useState } from "react"
import Grid from "./components/Grid"
import ColorPicker from "./components/ColorPicker"
import "./App.css"

function App() {
  const tamanho = 16

  const [pixels, setPixels] = useState(
    Array(tamanho * tamanho).fill("#ffffff")
  )

  const [corAtual, setCorAtual] = useState("#000000")

  function pintarPixel(indice) {
    const novaGrade = [...pixels]
    novaGrade[indice] = corAtual
    setPixels(novaGrade)
  }

  function limparTela() {
    setPixels(
      Array(tamanho * tamanho).fill("#ffffff")
    )
  }

  return (
    <div className="app">
      <h1>🎨 Pixel Art React</h1>

      <div className="ferramentas">
        <ColorPicker
          corAtual={corAtual}
          alterarCor={setCorAtual}
        />

        <button onClick={limparTela}>
          Limpar Tela
        </button>
      </div>

      <Grid
        pixels={pixels}
        pintarPixel={pintarPixel}
      />
    </div>
  )
}

export default App