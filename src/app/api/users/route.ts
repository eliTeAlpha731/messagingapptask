import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { validateUserId, validateUserInfo } from '@/utils/validation';

// POST /api/users - Create a new user
export async function POST(request: NextRequest) {
  try {
    const { user_id, nickname, profile_url } = await request.json();

    if (!user_id || !nickname) {
      return NextResponse.json(
        { error: 'user_id and nickname are required' },
        { status: 400 }
      );
    }

    // Validate user ID
    const userIdValidation = validateUserId(user_id);
    if (!userIdValidation.isValid) {
      return NextResponse.json(
        { error: userIdValidation.error },
        { status: 400 }
      );
    }

    // Validate user info
    const userInfoValidation = validateUserInfo(nickname, profile_url);
    if (!userInfoValidation.isValid) {
      return NextResponse.json(
        { error: userInfoValidation.error },
        { status: 400 }
      );
    }

    const client = await pool.connect();
    
    try {
      // Check if user already exists
      const existingUser = await client.query(
        'SELECT user_id FROM users WHERE user_id = $1',
        [user_id]
      );

      if (existingUser.rows.length > 0) {
        return NextResponse.json(
          { message: 'User already exists', user_id },
          { status: 200 }
        );
      }

      // Insert new user
      const result = await client.query(
        'INSERT INTO users (user_id, nickname, profile_url) VALUES ($1, $2, $3) RETURNING *',
        [user_id, nickname, profile_url || null]
      );

      return NextResponse.json(
        { message: 'User created successfully', user: result.rows[0] },
        { status: 201 }
      );
    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Error creating user:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
