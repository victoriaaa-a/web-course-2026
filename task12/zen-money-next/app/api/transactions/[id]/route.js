import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(request, { params }) {
  try {
    const id = params.id;
    const transaction = db.prepare(`
      SELECT t.*, c.type AS category_type, c.name AS category_name
      FROM transactions t
      JOIN categories c ON t.category_id = c.id
      WHERE t.id = ?
    `).get(id);

    if (!transaction) {
      return NextResponse.json({ error: 'Транзакция не найдена' }, { status: 404 });
    }
    return NextResponse.json(transaction);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const id = params.id;
    const body = await request.json();
    const { amount, category_id, date, comment } = body;
    
    const trx = db.prepare('SELECT id FROM transactions WHERE id = ?').get(id);
    if (!trx) return NextResponse.json({ error: 'Транзакция не найдена' }, { status: 404 });
    
    db.prepare('UPDATE transactions SET amount = ?, category_id = ?, date = ?, comment = ? WHERE id = ?').run(amount, category_id, date, comment || null, id);
    return NextResponse.json({ message: 'Обновлено' });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const id = params.id;
    const info = db.prepare('DELETE FROM transactions WHERE id = ?').run(id);
    if (info.changes === 0) return NextResponse.json({ error: 'Транзакция не найдена' }, { status: 404 });
    return NextResponse.json({ message: 'Удалено' });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}