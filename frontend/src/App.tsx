import { useState } from 'react'

function App() {

  const [message, setMessage] = useState('')

  useState(() => {
    fetch('http://localhost:3000/message')
      .then(response => response.text())
      .then(data => setMessage(data))
      .catch(error => setMessage(error.message))
  }, [])

  return (
    <>
      <h1>Message: {message} </h1>
    </>
  )
}

export default App
