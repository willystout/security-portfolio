import Layout from '@/components/Layout'

export default function Home() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <section className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Software Developer & Cloud Security Enthusiast
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            Building secure, scalable applications with React, Next.js, and AWS
          </p>
          <p className="text-lg text-gray-700">
            Currently expanding my expertise in cloud security practices and AWS security services.
          </p>
        </section>

        <section className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">
              Technical Skills
            </h2>
            <ul className="text-gray-700 space-y-2">
              <li>• React.js & Next.js</li>
              <li>• TypeScript & JavaScript</li>
              <li>• Python, Java, C</li>
              <li>• AWS Cloud Services</li>
              <li>• Security-First Development</li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">
              Security Focus
            </h2>
            <p className="text-gray-700">
              Learning cloud security through hands-on implementation.
              This portfolio demonstrates security best practices including
              secure headers, AWS security services, and defense-in-depth strategies.
            </p>
          </div>
        </section>
      </div>
    </Layout>
  )
}