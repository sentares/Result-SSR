import {
	CreateEventSchema,
	JoinEventSchema,
	LeaveEventSchema,
	UpdateEventSchema,
} from '@/shared/api'
import { prisma } from '../db'
import { isAuth, procedure, router } from '../trpc'
import { z } from 'zod'
import { TRPCError } from '@trpc/server'

export const eventRouter = router({
	findMany: procedure.query(async ({ ctx: { user } }) => {
		const events = await prisma.event.findMany({
			include: {
				participations: true,
			},
		})

		return events.map(({ participations, ...event }) => ({
			...event,
			isJoined: participations.some(({ userId }) => userId === user?.id),
		}))
	}),
	findUnique: procedure
		.input(
			z.object({
				id: z.number(),
			})
		)
		.use(isAuth)
		.query(({ input }) => {
			return prisma.event.findUnique({
				where: input,
				select: {
					title: true,
					description: true,
					date: true,
					authorId: true,
					author: {
						select: {
							id: true,
							name: true,
						},
					},
					participations: {
						select: {
							user: {
								select: {
									name: true,
								},
							},
						},
					},
				},
			})
		}),
	create: procedure
		.input(CreateEventSchema)
		.use(isAuth)
		.mutation(({ input, ctx: { user } }) => {
			return prisma.event.create({
				data: {
					authorId: user.id,
					...input,
				},
			})
		}),
	join: procedure
		.input(JoinEventSchema)
		.use(isAuth)
		.mutation(({ input, ctx: { user } }) => {
			return prisma.participation.create({
				data: {
					eventId: input.id,
					userId: user.id,
				},
			})
		}),
	leave: procedure
		.input(LeaveEventSchema)
		.use(isAuth)
		.mutation(({ input, ctx: { user } }) => {
			return prisma.participation.delete({
				where: {
					userId_eventId: { userId: user.id, eventId: input.id },
				},
			})
		}),
	update: procedure
		.input(UpdateEventSchema)
		.use(isAuth)
		.mutation(({ input, ctx: { user } }) => {
			const { id, ...data } = input

			return prisma.event
				.findUnique({
					where: { id },
					select: { authorId: true },
				})
				.then(event => {
					if (!event) throw new TRPCError({ code: 'NOT_FOUND' })
					if (event.authorId !== user.id)
						throw new TRPCError({ code: 'FORBIDDEN' })

					return prisma.event.update({
						where: { id },
						data,
					})
				})
		}),
})
