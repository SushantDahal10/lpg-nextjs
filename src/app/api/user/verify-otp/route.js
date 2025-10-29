import { NextResponse } from 'next/server'
import { otpStore } from '../send-otp/route.js' // import the in-memory OTP store

export async function POST(req) {
  try {
    const { email, otp } = await req.json()
    if (!email || !otp) {
      return NextResponse.json({ error: 'Email and OTP are required' }, { status: 400 })
    }

    const record = otpStore.get(email)
    if (!record) {
      return NextResponse.json({ error: 'No OTP found for this email. Please request again.' }, { status: 400 })
    }

    if (Date.now() > record.expiresAt) {
      otpStore.delete(email)
      return NextResponse.json({ error: 'OTP expired. Please request a new one.' }, { status: 400 })
    }

    if (record.otp !== otp) {
      return NextResponse.json({ error: 'Invalid OTP' }, { status: 400 })
    }

    // OTP is valid → remove it from store
    otpStore.delete(email)

    return NextResponse.json({ message: 'OTP verified successfully' })
  } catch (error) {
    console.error('Verify OTP Error:', error)
    return NextResponse.json({ error: 'Failed to verify OTP' }, { status: 500 })
  }
}
