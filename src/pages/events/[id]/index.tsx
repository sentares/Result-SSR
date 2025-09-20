import { EventDetail } from '@/entities/event'
import { trpc } from '@/shared/api'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { useRouter } from 'next/router'

export default function Event() {
	const router = useRouter()
	const session = useSession()

	const { data, isLoading } = trpc.event.findUnique.useQuery({
		id: Number(router.query.id),
	})

	if (isLoading) {
		return 'Loading...'
	}

	if (session.status === 'unauthenticated') {
		return 'Forbidden'
	}

	if (!data) {
		return 'No data'
	}

	return (
		<>
			<div className='flex items-center justify-between mb-6'>
				<h1 className='text-xl font-semibold'>Информация о событии</h1>
				{data.authorId === session.data?.user.id && (
					<Link
						href={`/events/${router.query.id}/edit`}
						className='rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500'
					>
						Редактировать событие
					</Link>
				)}
			</div>

			<EventDetail {...data} />
		</>
	)
}
