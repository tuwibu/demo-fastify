import { FastifyRequest } from 'fastify'
import { Unauthorized } from './error'

const API_KEY = process.env.API_KEY

export const apiKeyMiddleware = async (request: FastifyRequest): Promise<void> => {
  const apiKey = request.headers['x-api-key']
  if (!apiKey || apiKey !== API_KEY) {
    throw new Unauthorized('Invalid API key')
  }
}