const express = require('express')
const cors = require('cors')
const fs = require('fs')

const app = express()
app.use(cors())
app.use(express.json())

function lerDados(arquivo) {
  return JSON.parse(fs.readFileSync(`./data/${arquivo}`, 'utf-8'))
}

function distancia(lat1, lng1, lat2, lng2) {
  const R = 6371
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLng = (lng2 - lng1) * Math.PI / 180
  const a = Math.sin(dLat/2) ** 2 +
            Math.cos(lat1 * Math.PI / 180) *
            Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLng/2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

app.get('/entregadores', (req, res) => {
  res.json(lerDados('couriers.json'))
})

app.get('/pedidos', (req, res) => {
  res.json(lerDados('orders.json'))
})

app.get('/atribuicoes', (req, res) => {
  const entregadores = lerDados('couriers.json')
  const pedidos = lerDados('orders.json')
  const disponiveis = entregadores.filter(e => e.status === 'available')
  const ocupados = new Set()
  const resultado = []

  for (const pedido of pedidos) {
    let melhorEntregador = null
    let menorDist = Infinity

    for (const entregador of disponiveis) {
      if (ocupados.has(entregador.id)) continue
      const d = distancia(pedido.pickup_lat, pedido.pickup_lng, entregador.lat, entregador.lng)
      if (d < menorDist) {
        menorDist = d
        melhorEntregador = entregador
      }
    }

    if (melhorEntregador) {
      ocupados.add(melhorEntregador.id)
      resultado.push({ pedido: pedido.id, entregador: melhor.name, distancia_km: menorDist.toFixed(2) })
    } else {
      resultado.push({ pedido: pedido.id, entregador: null, motivo: 'Nenhum entregador disponível' })
    }
  }

  res.json(resultado)
})

app.listen(3001, () => console.log('Backend rodando na porta 3001'))