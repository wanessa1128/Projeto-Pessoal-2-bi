export default function Pixel({ cor, aoPintar }) {
  return (
    <div
      className="pixel"
      style={{
        backgroundColor: cor
      }}
      onClick={aoPintar}
    />
  )
}