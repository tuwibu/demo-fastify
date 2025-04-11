import { FastifyInstance } from 'fastify'

export default async (fastify: FastifyInstance) => {
  fastify.route({
    method: 'GET',
    url: '/',
    handler: async (request, reply) => {
      return reply.send({
        success: true,
        message: 'User fetched successfully',
      })
    },
  })
}
