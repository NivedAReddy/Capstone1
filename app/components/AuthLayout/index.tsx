import Link from 'next/link'

interface AuthLayoutProps {
    children: React.ReactNode
    title: string
    subtitle: string
}

const AuthLayout = ({
    children,
    title,
    subtitle,
}: AuthLayoutProps) => {
    return (
        <div className="min-h-screen bg-white flex flex-col">
            <div className="w-full max-w-[1400px] mx-auto pt-8 px-4">
                <Link href="/" className="flex items-center space-x-2">
                    <svg
                        className="w-8 h-8 text-primary"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <path d="M21 10L12 5L3 10L12 15L21 10Z" />
                        <path d="M21 16L12 21L3 16" />
                    </svg>
                    <h1 className="font-semibold text-2xl text-primary">
                        Collegiate
                    </h1>
                </Link>
            </div>

            <div className="flex-grow flex items-center justify-center px-4">
                <div className="w-full max-w-md">
                    <div className="text-center mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">
                            {title}
                        </h2>

                        <p className="text-gray-600">
                            {subtitle}
                        </p>
                    </div>

                    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-8">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AuthLayout
