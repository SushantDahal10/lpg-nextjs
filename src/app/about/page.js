'use client'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-6">About Us</h1>
        <p className="text-center text-gray-600 mb-12">
          Welcome to our LPG delivery platform! We aim to make ordering and exchanging cylinders easy, fast, and reliable.
        </p>

        <div className="space-y-6 text-gray-700 text-lg">
          <p>
            Our platform connects customers with local LPG dealers to ensure timely deliveries and convenient services. Whether you need a new cylinder or want to exchange your old one, we've got you covered.
          </p>
          <p>
            We prioritize customer satisfaction, safety, and transparency. Our tracking system allows you to follow your order in real time and stay updated on the delivery status.
          </p>
          <p>
            Our team is committed to bringing modern technology and efficiency to LPG distribution, helping communities access essential fuel without any hassle.
          </p>
        </div>
      </div>
    </div>
  )
}
