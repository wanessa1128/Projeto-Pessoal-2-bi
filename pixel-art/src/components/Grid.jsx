import Pixel from "./Pixel";

export default function Grid({ pixels, pintarPixel }) {
  return (
    <div className="grade">
      {pixels.map((cor, indice) => (
        <Pixel
          key={indice}
          cor={cor}
          aoPintar={() =>
            pintarPixel(indice)
          }
        />
      ))}
    </div>
  )
}