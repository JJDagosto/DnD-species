import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './modules/Card'
import CardContainer from './modules/CardContainer'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'


function App() {
  const [count, setCount] = useState(0)
  
  

  return (
    <>
       <div style={{ width: '100%', textAlign: 'center', marginTop: '20px' }}>
        <img src={'https://logos-world.net/wp-content/uploads/2021/12/DnD-Symbol.png'} alt="DnD" className="image w-25" />
       </div>
       <CardContainer></CardContainer>
    </>
  )
}

export default App
