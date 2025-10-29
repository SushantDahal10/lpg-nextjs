import { NextResponse } from 'next/server'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { pool } from '@/utils/db'

export async function POST(req) {
  try {
    const { full_name, email, password, role, phone } = await req.json()

    if (!full_name || !email || !password || !phone) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 })
    }

    // check if user exists
    const existingUser = await pool.query('SELECT * FROM users WHERE email=$1', [email])
    if (existingUser.rows.length > 0) {
      return NextResponse.json({ error: 'Email already registered' }, { status: 400 })
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // insert into db
    const result = await pool.query(
      `INSERT INTO users (full_name, email, password_hash, role, phone)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING user_id, full_name, email, role, phone`,
      [full_name, email, hashedPassword, role || 'user', phone]
    )

    const user = result.rows[0]

    const token = jwt.sign(
      { id: user.user_id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    )

    return NextResponse.json(
      { message: 'User registered successfully', user, token },
      { status: 201 }
    )
  } catch (error) {
    console.error('Register Error:', error)
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 })
  }
}
