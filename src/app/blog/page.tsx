import Layout from '@/components/Layout'

export default function Blog() {
    return (
        <Layout>
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">
                    Security Learning Log
                </h1>

                <article className="bg-white p-6 rounded-lg shadow-md mb-6">
                    <h2 className="text-2xl font-semibold mb-4 text-gray-900">
                        Understanding Security Headers
                    </h2>
                    <p className="text-sm text-gray-500 mb-4">
                        Week 1 - Foundation Security
                    </p>
                    <div className="text-gray-700 space-y-4">
                        <p>
                            Today I implemented four essential security headers in my Next.js portfolio.
                            Here's what I learned about each one:
                        </p>

                        <div className="bg-gray-50 p-4 rounded">
                            <h3 className="font-semibold mb-2">X-Frame-Options: DENY</h3>
                            <p>Prevents clickjacking attacks by stopping my site from being embedded in iframes on other sites.</p>
                        </div>

                        <div className="bg-gray-50 p-4 rounded">
                            <h3 className="font-semibold mb-2">X-Content-Type-Options: nosniff</h3>
                            <p>Forces browsers to respect declared content types, preventing MIME confusion attacks.</p>
                        </div>

                        <div className="bg-gray-50 p-4 rounded">
                            <h3 className="font-semibold mb-2">Strict-Transport-Security</h3>
                            <p>Enforces HTTPS connections for one year, protecting against man-in-the-middle attacks.</p>
                        </div>

                        <p>
                            Next week: Implementing AWS IAM roles and S3 bucket security policies.
                        </p>
                    </div>
                </article>
            </div>
        </Layout>
    )
}