'use client'

import { useState } from 'react'

const faqs = [
  {
    question: 'How do I order a new LPG cylinder?',
    answer: 'Go to "Book Cylinder" from your dashboard, select "New", choose a company, enter your address, and submit your order.'
  },
  {
    question: 'Can I exchange my old cylinder?',
    answer: 'Yes! Select "Exchange" in the "Book Cylinder" section. Our delivery agent will pick up your old cylinder and deliver the new one.'
  },
  {
    question: 'How can I track my order?',
    answer: 'You can track your order in the "My Orders" section or click the "Track" button on any order to see real-time status updates.'
  },
  {
    question: 'Can I change my delivery address?',
    answer: 'Yes, you can edit your address in the "Profile" section before placing an order.'
  },
  {
    question: 'What payment methods are accepted?',
    answer: 'We accept Cash on Delivery (COD) and Online Payment via our integrated payment gateway.'
  },
  {
    question: 'How do I contact my dealer?',
    answer: 'Dealer contact information is displayed on your order tracking page once your order is assigned.'
  }
]

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">Frequently Asked Questions</h1>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-xl shadow-md overflow-hidden">
              <button
                onClick={() => toggle(i)}
                className="w-full text-left px-6 py-4 flex justify-between items-center focus:outline-none"
              >
                <span className="font-semibold text-gray-800">{faq.question}</span>
                <span className="text-gray-500 text-xl">{openIndex === i ? '-' : '+'}</span>
              </button>
              {openIndex === i && (
                <div className="px-6 py-4 text-gray-600 border-t border-gray-200">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
