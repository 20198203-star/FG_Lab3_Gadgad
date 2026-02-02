import './App.css'
import { useState } from 'react'
import Header from './Header.tsx'
import Student from './Student.tsx'
import Button from './Button.tsx'
import Footer from './Footer.tsx'

function App() {
  const [count, setCount] = useState(0);
  return (
    <>
      <Header />
      <Student />
      <Button label="Save" onClick ={() => alert("Saved!")} />
      <Button label="Cancel" onClick ={() => alert("Cancelled!")} />
      <button onClick={() => setCount((count) => count + 1)} > count is {count}</button>
      <Footer />
    </>
  )
}

export default App
