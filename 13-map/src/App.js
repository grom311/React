import { useState } from 'react'
import './App.css'
import Button from './components/Button'
import Counter from './components/Counter'

const texts = ['Click me1!', 'Click me2!', 'Click me3!', 'Click me4!']
function App() {
  const [count, setCount] = useState(0)
  const incrCount = () => {
    setCount(count + 1)
  }
  return (
    <div className="App">
      <Counter count={count} />
      {texts.map((text, index) => {
        return <Button onClick={incrCount} text={text} key={index} />
      })}
      {/* <Button onClick={incrCount} text={texts[0]} />
      <Button onClick={incrCount} text={texts[1]} />
      <Button onClick={incrCount} text={texts[2]} />
      <Button onClick={incrCount} text={texts[3]} /> */}
    </div>
  )
}

export default App
