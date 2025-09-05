import Layout from '@/components/Layout'

export default function Projects() {
    return (
        <Layout>
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">
                    Security-Focused Projects
                </h1>

                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold mb-4 text-gray-900">
                        Coming Soon
                    </h2>
                    <p className="text-gray-700">
                        This section will showcase projects demonstrating cloud security concepts,
                        AWS security services implementation, and secure development practices.
                    </p>
                </div>
            </div>
        </Layout>
    )
}