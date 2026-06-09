export default function ColorPicker({
  corAtual,
  alterarCor
}) {
  return (
    <input
      type="color"
      value={corAtual}
      onChange={(e) =>
        alterarCor(e.target.value)
      }
    />
  )
}