import { useSession } from 'next-auth/react'

export const UserName = () => {
	const { data } = useSession()

	return (
		<div
			className='text-gray-700 hover:text-gray-900 transition'
			aria-label='Профиль'
		>
			{data?.user?.name ?? 'Профиль'} <span aria-hidden> ← </span>
		</div>
	)
}
