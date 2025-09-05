import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  outputFileTracingRoot: __dirname,
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          /**
           * X-Frame-Options: DENY prevents clickjacking attacks, and stops the website from 
           * being embedded in <iframe> elements on other sites. 
           */
          {
            key: 'X-Frame-Options',
            value: 'DENY'
          },
          /**
           * X-Content-Type-Options: nosniff Prevents MIME type confusion attacks. It forces 
           * browsers to respect the declared content type. 
           */
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          /**
           * X-XSS-Protection: 1 Prevents cross-site scripting attacks. It enables the browser's
           * built-in XSS filter. 
           */
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          /**
           * Strict-Transport-Security max-age=... Prevents man-in-the-middle attacks. It forces 
           * HTTPS for 1 year, including all subdomains. 
           */
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains'
          }
        ]
      }
    ]
  }
}

export default nextConfig