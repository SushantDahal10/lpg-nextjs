import { NextResponse } from 'next/server'
import { sendEmail } from '@/utils/mailer'

// Temporary in-memory OTP storage
const otpStore = new Map() // { email => { otp, expiresAt } }

function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString() // 6-digit OTP
}

export async function POST(req) {
  try {
    const { email } = await req.json()
    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 })
    }

    // Generate OTP and set expiry (5 minutes)
    const otp = generateOTP()
    const expiresAt = Date.now() + 5 * 60 * 1000
    otpStore.set(email, { otp, expiresAt })

    // Send OTP via email
    await sendEmail({
      to: email,
      subject: 'Your OTP for Registration',
      text: `Your OTP is ${otp}. It is valid for 5 minutes.`,
    })

    console.log(`OTP for ${email}: ${otp}`) // for debugging

    return NextResponse.json({ message: 'OTP sent successfully' })
  } catch (error) {
    console.error('Send OTP Error:', error)
    return NextResponse.json({ error: 'Failed to send OTP' }, { status: 500 })
  }
}

// Export OTP store for verification
export { otpStore }
