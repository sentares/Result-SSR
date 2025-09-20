import { UserName } from '@/entities/user'
import { SignInButton } from '@/features/auth/sign-in'
import { CreateEventLink } from '@/features/create-event'
import { useSession } from 'next-auth/react'
import Link from 'next/link'

export const Header = () => {
	const { status } = useSession()

	const renderAction = () => {
		if (status === 'unauthenticated') {
			return <SignInButton />
		}
		return <CreateEventLink />
	}

	return (
		<header className='sticky top-0 z-40 bg-white/70 backdrop-blur mb-8'>
			<div className='mx-auto max-w-5xl px-4 py-3 flex items-center justify-between'>
				<Link href='/' className='flex items-center gap-2 font-semibold'>
					<span className='flex h-6 w-6 items-center justify-center rounded bg-black text-white text-xs'>
						R
					</span>
					<span>Result School</span>
				</Link>

				<div className='flex items-center gap-3'>
					<UserName />
					{renderAction()}
				</div>
			</div>
		</header>
	)
}
