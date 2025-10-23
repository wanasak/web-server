import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { cors } from 'hono/cors'  

const app = new Hono()

app.use(cors())

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.get('/message', (c) => {
  return c.text(`This is a message from API ${new Date().toUTCString()}`)
})

serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
