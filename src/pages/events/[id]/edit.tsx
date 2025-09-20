import { EditEventForm } from '@/features/edit-event'
import { CreateEventSchema, trpc } from '@/shared/api'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/router'

export default function EditEventPage() {
	const router = useRouter()
	const session = useSession()

	const eventId = Number(router.query.id)

	const { mutate } = trpc.event.update.useMutation()
	const { data, isLoading } = trpc.event.findUnique.useQuery({ id: eventId })

	if (isLoading) return 'Loading...'

	if (!data) return <div>Событие не найдено</div>

	if (data.authorId !== session.data?.user?.id)
		return <div>Нет прав на редактирование</div>

	const onSubmit = async (values: CreateEventSchema) => {
		await mutate({
			id: eventId,
			title: values.title.trim(),
			description: values.description?.trim() || undefined,
			date: new Date(values.date),
		})
		router.push(`/events/${eventId}`)
	}

	return (
		<div className='mx-auto max-w-4xl'>
			<EditEventForm
				eventId={eventId}
				initial={{
					...data,
				}}
				onSubmit={onSubmit}
			/>
		</div>
	)
}
