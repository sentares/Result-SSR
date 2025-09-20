import Link from 'next/link'

export const CreateEventLink = () => {
	return (
		<Link
			href='/events/create'
			className='rounded-md bg-emerald-500 px-3 py-2 text-white shadow-sm hover:bg-emerald-600 transition'
		>
			Создать событие
		</Link>
	)
}
