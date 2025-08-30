import './App.css'
import Wrapper from './components/Wrapper'

function App() {
  return (
    <div className="App">
      <Wrapper color="lightblue">
        <h2>Text inside in the Wrapper</h2>
        <button>Click me</button>
      </Wrapper>
      <Wrapper color="lightgreen">
        <h2>Gren Text</h2>
        <input type="text" placeholder="Enter text" />
      </Wrapper>
    </div>
  )
}

export default App
