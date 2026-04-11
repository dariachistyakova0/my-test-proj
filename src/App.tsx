import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Energy } from './components/Energy'
import { Pythagoras } from './components/Pythagoras'
import { Cylinder } from './components/Cylinder'
import { Equation } from './components/Equation'
import { Sum } from './components/Sum'
import { Formula } from './components/Formula'
import { Logarithm } from './components/Logarithm'
import { UserProfile } from './components/UserProfile'
import { StepCounter } from './components/StepCounter'
import { TodoList } from './components/TodoList'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Колобок</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <TodoList/>
      <UserProfile
      firstname={'Даша'} 
      lastname={'Чистякова'}
      birhyear={2006}
      email='{oooo@.com}'/>
      <StepCounter/>
      <Energy />
      <Pythagoras/>
      <Cylinder/>
      <Equation/>
      <Sum/>
      <Formula/>
      <Logarithm/>
      </>
  )  
}
export default App