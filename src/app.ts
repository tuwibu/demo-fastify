import autoload from '@fastify/autoload'
import cors from '@fastify/cors'
import fastifyStatic from '@fastify/static'
import dotenv from 'dotenv'
import fastify from 'fastify'
import multer from 'fastify-multer'
import path from 'path'
import errorPlugin from './plugins/error'
import logger from './helpers/logger'
dotenv.config()
const app = fastify({
  logger: false,
})
app.register(errorPlugin)
// middleware
app.register(cors)
app.register(multer.contentParser)
app.register(fastifyStatic, {
  root: path.resolve(__dirname, '../public'),
  prefix: '/public/',
})
// handle error
app.setNotFoundHandler((request, reply) => {
  reply.status(404).send({
    success: false,
    message: `Route ${request.method}:${request.url} not found`,
  })
})
app.setErrorHandler((error, request, reply) => {
  return reply.status(error?.statusCode || 500).send({
    success: false,
    message: error.message,
  })
})

app.register(autoload, {
  dir: path.resolve(__dirname, 'routes'),
  dirNameRoutePrefix: true,
  routeParams: true,
})
app.get('/', async (request, reply) => {
  reply.send({
    copyright: `© ${new Date().getFullYear()} demo`,
  })
})

app.listen(
  {
    port: parseInt(process.env.PORT || '5000'),
    host: '0.0.0.0',
  },
  async (err, address) => {
    if (err) {
      console.error(err)
      process.exit(1)
    }
    logger.info(`Server is running on ${address}`)
  },
)
