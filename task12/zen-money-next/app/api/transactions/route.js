import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const category_id = searchParams.get('category_id');
    const type = searchParams.get('type');
    const from = searchParams.get('from');
    const to = searchParams.get('to');

    let query = `
      SELECT t.*, c.type AS category_type, c.name AS category_name
      FROM transactions t
      JOIN categories c ON t.category_id = c.id
      WHERE 1=1
    `;
    const params = [];
    if (category_id) { query += ' AND t.category_id = ?'; params.push(category_id); }
    if (type) { query += ' AND c.type = ?'; params.push(type); }
    if (from) { query += ' AND t.date >= ?'; params.push(from); }
    if (to) { query += ' AND t.date <= ?'; params.push(to); }
    query += ' ORDER BY t.date DESC, t.id DESC';

    const transactions = db.prepare(query).all(...params);
    return NextResponse.json(transactions);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { amount, category_id, date, comment } = body;
    if (!amount || amount <= 0 || !category_id || !date) {
      return NextResponse.json({ error: 'Неверные данные' }, { status: 400 });
    }
    const cat = db.prepare('SELECT id FROM categories WHERE id = ?').get(category_id);
    if (!cat) return NextResponse.json({ error: 'Категория не существует' }, { status: 400 });
    
    const info = db.prepare('INSERT INTO transactions (amount, category_id, date, comment) VALUES (?, ?, ?, ?)').run(amount, category_id, date, comment || null);
    return NextResponse.json({ id: info.lastInsertRowid, amount, category_id, date, comment }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}