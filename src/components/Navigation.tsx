import Link from 'next/link'

export default function Navigation() {
    return (
        <nav className="bg-gray-900 text-white p-4">
            <div className="max-w-6xl mx-auto flex justify-between items-center">
                <Link href="/" className="text-xl font-bold">
                    William Stout
                </Link>
                <div className="space-x-6">
                    <Link href="/" className="hover:text-blue-400 transition-colors">
                        Home
                    </Link>
                    <Link href="/projects" className="hover:text-blue-400 transition-colors">
                        Projects
                    </Link>
                    <Link href="/blog" className="hover:text-blue-400 transition-colors">
                        Security Blog
                    </Link>
                </div>
            </div>
        </nav>
    )
}