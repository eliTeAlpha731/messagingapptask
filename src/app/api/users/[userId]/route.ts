import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { validateUserInfo } from '@/utils/validation';

// PATCH /api/users/[userId] - Update user information
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  try {
    const { userId } = await params;
    const { nickname, profile_url } = await request.json();

    if (!nickname && profile_url === undefined) {
      return NextResponse.json(
        { error: 'At least one field (nickname or profile_url) is required' },
        { status: 400 }
      );
    }

    // Validate user info if nickname is provided
    if (nickname) {
      const userInfoValidation = validateUserInfo(nickname, profile_url);
      if (!userInfoValidation.isValid) {
        return NextResponse.json(
          { error: userInfoValidation.error },
          { status: 400 }
        );
      }
    }

    const client = await pool.connect();
    
    try {
      // Build dynamic query based on provided fields
      const updates = [];
      const values = [];
      let paramCount = 1;

      if (nickname) {
        updates.push(`nickname = $${paramCount}`);
        values.push(nickname);
        paramCount++;
      }

      if (profile_url !== undefined) {
        updates.push(`profile_url = $${paramCount}`);
        values.push(profile_url);
        paramCount++;
      }

      values.push(userId);

      const query = `
        UPDATE users 
        SET ${updates.join(', ')} 
        WHERE user_id = $${paramCount} 
        RETURNING *
      `;

      const result = await client.query(query, values);

      if (result.rows.length === 0) {
        return NextResponse.json(
          { error: 'User not found' },
          { status: 404 }
        );
      }

      return NextResponse.json(
        { message: 'User updated successfully', user: result.rows[0] },
        { status: 200 }
      );
    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Error updating user:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
