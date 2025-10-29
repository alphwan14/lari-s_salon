/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      'images.unsplash.com',
      'plus.unsplash.com', 
      'unsplash.com',
      'images.pexels.com',
      'picsum.photos'
    ],
    formats: ['image/avif', 'image/webp'],
  },
  // Remove experimental if you don't have any experimental features
}

export default nextConfig