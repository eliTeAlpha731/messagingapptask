import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';

// POST /api/channels - Create a new channel
export async function POST(request: NextRequest) {
  try {
    const { channel_url, created_by, chatmate_id } = await request.json();

    if (!channel_url || !created_by) {
      return NextResponse.json(
        { error: 'channel_url and created_by are required' },
        { status: 400 }
      );
    }

    const client = await pool.connect();
    
    try {
      // Check if channel already exists
      const existingChannel = await client.query(
        'SELECT channel_url FROM channels WHERE channel_url = $1',
        [channel_url]
      );

      if (existingChannel.rows.length > 0) {
        return NextResponse.json(
          { message: 'Channel already exists', channel_url },
          { status: 200 }
        );
      }

      // Insert new channel
      const result = await client.query(
        'INSERT INTO channels (channel_url, created_by, chatmate_id, message_count) VALUES ($1, $2, $3, $4) RETURNING *',
        [channel_url, created_by, chatmate_id || null, 0]
      );

      return NextResponse.json(
        { message: 'Channel created successfully', channel: result.rows[0] },
        { status: 201 }
      );
    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Error creating channel:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// GET /api/channels - Get all channels for a user
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { error: 'userId parameter is required' },
        { status: 400 }
      );
    }

    const client = await pool.connect();
    
    try {
      const result = await client.query(
        'SELECT * FROM channels WHERE (created_by = $1 OR chatmate_id = $1) AND deleted_flag = FALSE ORDER BY created_at DESC',
        [userId]
      );

      return NextResponse.json(
        { channels: result.rows },
        { status: 200 }
      );
    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Error fetching channels:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
