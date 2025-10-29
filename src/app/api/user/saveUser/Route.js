import { NextResponse } from 'next/server'
import { getAuth } from '@clerk/nextjs/server'
import { pool } from '@/utils/db' // your PostgreSQL connection

export async function POST(req) {
  try {
    // Get the signed-in user
    const { userId } = getAuth(req) // Clerk user ID
    if (!userId) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })

    const { full_name, email, phone } = await req.json()

    // Check if user already exists
    const existingUser = await pool.query('SELECT * FROM users WHERE clerk_id = $1', [userId])
    if (existingUser.rows.length > 0) {
      return NextResponse.json({ message: 'User already exists', user: existingUser.rows[0] })
    }

    // Insert new user
    const result = await pool.query(
      `INSERT INTO users (clerk_id, full_name, email, phone, password_hash)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [userId, full_name, email, phone, 'clerk_managed']
    )

    return NextResponse.json({ message: 'User saved', user: result.rows[0] })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}
