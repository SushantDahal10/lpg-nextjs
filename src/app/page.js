'use client'
import { useRouter } from 'next/navigation'

export default function HomePage() {
  const router = useRouter()

  const handleUserLogin = () => router.push('/auth/login')

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-50 to-blue-200 flex-1 flex flex-col justify-center items-center text-center px-4 py-32 overflow-hidden">
        {/* Floating Decorative Circles */}
        <div className="absolute top-10 left-10 w-40 h-40 bg-blue-200 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-60 h-60 bg-green-200 rounded-full opacity-30 animate-pulse"></div>

        <h1 className="text-5xl md:text-6xl font-bold text-blue-700 mb-6">
          LPG Cylinder Delivery Made Easy
        </h1>
        <p className="text-lg md:text-xl text-gray-700 mb-10 max-w-3xl">
          Order new cylinders or exchange your old ones, delivered fast and safely by nearby verified dealers.
        </p>

        <div className="flex flex-wrap justify-center gap-6">
          <button
            className="bg-green-600 hover:bg-green-700 text-white px-10 py-4 rounded-2xl shadow-lg transition transform hover:-translate-y-1 hover:scale-105 font-semibold"
            onClick={() => router.push('/user/order?type=new')}
          >
            Order New Cylinder
          </button>
          <button
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-10 py-4 rounded-2xl shadow-lg transition transform hover:-translate-y-1 hover:scale-105 font-semibold"
            onClick={() => router.push('/user/order?type=exchange')}
          >
            Exchange Cylinder
          </button>
        </div>

        <div className="mt-12">
          <button
            onClick={handleUserLogin}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-12 py-4 rounded-3xl shadow-xl transition transform hover:-translate-y-1 hover:scale-105"
          >
            User Login / Register
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-700 mb-12">
            Why Choose Our Service?
          </h2>
          <div className="grid md:grid-cols-3 gap-10 text-center">
            <div className="p-8 shadow-lg rounded-2xl hover:shadow-2xl transition transform hover:-translate-y-1">
              <img src="/assets/icons/delivery.png" alt="Fast Delivery" className="mx-auto mb-4 w-16 h-16" />
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Get cylinders delivered to your home within hours from nearby dealers.</p>
            </div>
            <div className="p-8 shadow-lg rounded-2xl hover:shadow-2xl transition transform hover:-translate-y-1">
              <img src="/assets/icons/trusted.png" alt="Trusted Dealers" className="mx-auto mb-4 w-16 h-16" />
              <h3 className="text-xl font-semibold mb-2">Trusted Dealers</h3>
              <p className="text-gray-600">We partner only with verified local dealers to ensure safety and quality.</p>
            </div>
            <div className="p-8 shadow-lg rounded-2xl hover:shadow-2xl transition transform hover:-translate-y-1">
              <img src="/assets/icons/exchange.png" alt="Easy Exchange" className="mx-auto mb-4 w-16 h-16" />
              <h3 className="text-xl font-semibold mb-2">Easy Exchange</h3>
              <p className="text-gray-600">Exchange your old cylinder conveniently with our simple booking process.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call-to-Action Banner */}
      <section className="bg-blue-600 text-white py-16 mt-10 rounded-t-3xl">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Order Your Cylinder?</h2>
          <p className="mb-8 text-lg md:text-xl">Sign up or log in to start your hassle-free LPG delivery experience.</p>
          <button
            onClick={handleUserLogin}
            className="bg-white text-blue-600 px-12 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition transform hover:-translate-y-1 hover:scale-105"
          >
            Get Started
          </button>
        </div>
      </section>
    </div>
  )
}
