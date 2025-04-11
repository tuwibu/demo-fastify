import { Static, Type } from '@sinclair/typebox'
import { FastifyInstance } from 'fastify'

export const BodySchema = Type.Object({
  name: Type.String(),
  email: Type.String(),
  password: Type.String(),
})

export default async (fastify: FastifyInstance) => {
  fastify.route<{
    Body: Static<typeof BodySchema>
  }>({
    method: 'POST',
    url: '/add',
    schema: {
      body: BodySchema,
    },
    handler: async (request, reply) => {
      const { name, email, password } = request.body
      return reply.send({
        success: true,
        data: {
          name,
          email,
          password,
        },
        message: 'User added successfully',
      })
    },
  })
}
