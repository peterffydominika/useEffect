import { useState, useEffect } from 'react'
import './App.css'

const ListaKomponens = ({ elemek }) => (
  <ol>
    {elemek.}
  </ol>
)

function App =() => {
  const [adatok, setAdatok] = useState([])

  useEffect(() => {
    fetch('https://itmp.sulla.hu/users')
    .then((res) => (res.ok ? res.json(): []))
    .then((tartalom) => setAdatok(tartalom));
  }, []) 
  return (
    <>
      
    </>
  )
}

export default App