import { Elysia } from 'elysia'

const API_HOST = process.env.API_HOST || 'http://localhost:3000'

const app = new Elysia()
  .get('/', () => 'Hello from BFF Service')
  .get('/api/data', () => ({
    message: 'Data from BFF',
    timestamp: new Date().toISOString()
  }))
  .listen(3000)

console.log(`BFF Service running at ${API_HOST}`)