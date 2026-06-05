import { useState, useEffect } from 'react'

function App() {
  const [entregadores, setEntregadores] = useState([])
  const [pedidos, setPedidos] = useState([])
  const [atribuicoes, setAtribuicoes] = useState([])

  useEffect(() => {
    fetch('http://localhost:3001/entregadores').then(r => r.json()).then(setEntregadores)
    fetch('http://localhost:3001/pedidos').then(r => r.json()).then(setPedidos)
    fetch('http://localhost:3001/atribuicoes').then(r => r.json()).then(itens => setAtribuicoes(itens))
  }, [])

  return (
    <div>
      <h1>Despachante de Logística</h1>

      <h2>Entregadores</h2>
      <ul>
        {entregadores.map(e => (
          <li key={e.id}>{e.name} — {e.status}</li>
        ))}
      </ul>

      <h2>Pedidos</h2>
      <ul>
        {pedidos.map(p => (
          <li key={p.id}>Pedido #{p.id} — lat: {p.pickup_lat}, lng: {p.pickup_lng}</li>
        ))}
      </ul>

      <h2>Atribuições</h2>
      <ul>
        {atribuicoes.map(a => (
          <li key={a.pedido}>
            Pedido #{a.pedido} →{' '}
            {a.entregador ? `${a.entregador} (${a.distancia_km} km)` : `Não atribuído: ${a.motivo}`}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App