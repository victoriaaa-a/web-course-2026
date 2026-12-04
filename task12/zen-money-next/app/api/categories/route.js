import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
  try {
    const categories = db.prepare('SELECT * FROM categories').all();
    return NextResponse.json(categories);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, type } = body;
    if (!name || !type || !['income', 'expense'].includes(type)) {
      return NextResponse.json({ error: 'Нужны name и type' }, { status: 400 });
    }
    const info = db.prepare('INSERT INTO categories (name, type) VALUES (?, ?)').run(name, type);
    return NextResponse.json({ id: info.lastInsertRowid, name, type }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}