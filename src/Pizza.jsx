import { useState, useEffect } from 'react'
import './App.css'

const PizzaCard = ({ pizza }) => (
  <article className="pizza-card">
    <img
      className="pizza-image"
      src={pizza.image || pizza.image_url || pizza.kep || ''}
      alt={pizza.name || `pizza-${pizza.id}`}
    />
    <div className="card-body">
      <h3 className="pizza-title">{pizza.name}</h3>
      <div className="pizza-id">ID: {pizza.id}</div>
    </div>
  </article>
)

const KartyaKomponens = ({ elemek = [] }) => (
  <div className="pizza-grid">
    {elemek.map((pizza) => (
      <PizzaCard key={pizza.id ?? pizza.name} pizza={pizza} />
    ))}
  </div>
)

export const Pizza = () => {
  const [pizzak, setPizzak] = useState([])

  useEffect(() => {
    fetch('https://pizza.sulla.hu/pizza')
      .then((res) => (res.ok ? res.json() : Promise.resolve([])))
      .then((tartalom) => {
        const lista = Array.isArray(tartalom) ? tartalom : Object.values(tartalom ?? {})
        setPizzak(lista)
      })
  }, [])

  return (
    <div className="pizza-section">
      <h2>Pizzák</h2>
      <KartyaKomponens elemek={pizzak} />
    </div>
  )
}
  
  export default Pizza