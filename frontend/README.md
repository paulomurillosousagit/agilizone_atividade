Desafio Tecnico 

Como executar:

BACKEND

cd backend 
npm install
npm run start

FRONTEND

cd frontend 
npm install
npm run dev

Aplicação disponivel em:http://localhost:5173

Contratao da API
GET/entregadores lista todos os entregadores
[ { "id": 1, "nome": "João", "lat": -3.7319, "lng": -38.5267 },
 { "id": 2, "nome": "Maria", "lat": -3.7400, "lng": -38.5200 } ]
GET/pedidos lista todos os pedidos
[ { "id": 101, "cliente": "Cliente A", "lat": -3.7350, "lng": -38.5300 },
 { "id": 102, "cliente": "Cliente B", "lat": -3.7200, "lng": -38.5100 } ]
GET/atribuições retorna qual entregador foi atribuido a cada pedido

Minhas decisões

usei node.js com express no backend por ser a mesma linguagem do frontend
a distância é calculada em fórmula de Haversine, que considera a curvatura da terra e não um plano entao muda no calculo
cada entregador recebe no máximo 1 pedido por vez
se não tem entregador disponível a resposta informa o motivo dele não estar a disposição
organização para facil entendimento

O que eu faria se tivesse mais tempo

Permitir atualizar o status dos entregadores pela interface
Adicionar testes automatizados para validar os cálculos de distância e as regras de atribuição
Salvar as atribuições em banco de dados

O que aprendi durante o desafio

Durante o desafio tive que aprender como se utiliza a fórmula de Haversine pois leva em consideração a curvatura da terra
como também como funciona o useState e o useEffect dentro do react

LINKS:
https://pt.wikipedia.org/wiki/F%C3%B3rmula_de_haversine
https://react.dev/reference/react/useState
https://react.dev/reference/react/useEffect

links de consultas
https://www.youtube.com/watch?v=2RWsLmu8yVc
https://react.dev/learn/rendering-lists
https://pt.wikipedia.org/wiki/F%C3%B3rmula_de_haversine
https://react.dev/reference/react/useState
https://react.dev/reference/react/useEffect

Eu não usei ferramentas de IA (Copilot,ChatGPT, Claude,Cirsor ou similares) em nenhuma parte deste desafio

