import './App.css'
import Clicker from './components/Clicker'

function App() {

  return (
    <>
      <section id="center">
        <div>
          <h1>Demo click</h1>
        </div>
        <Clicker text="Click me!" initialCount={0} increment={1} />
        <Clicker text="Click me!" initialCount={10} increment={-1} />
      </section>
    </>
  )
}

export default App
