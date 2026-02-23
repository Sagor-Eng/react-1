import Button from './components/Button'

function App() {
  return (
    <>
      <Button btnTxt={"About Me"} />
      <Button btnTxt={"Contact Me"} />
      <Button className={"underline border border-amber-500"} btnTxt={"My Service"} />
    </>
  )
}

export default App