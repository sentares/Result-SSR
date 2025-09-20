import { signIn } from 'next-auth/react'

type SignInButtonProps = { className?: string; children?: React.ReactNode }
export const SignInButton = ({
	className,
	children = 'Войти →',
}: SignInButtonProps) => {
	return (
		<button
			onClick={() => signIn()}
			className={
				className ??
				'rounded-md  px-3 py-2 hover:bg-black hover:text-white transition'
			}
		>
			{children}
		</button>
	)
}
