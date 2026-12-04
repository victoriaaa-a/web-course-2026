'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AddTransaction() {
  const router = useRouter();
  const [categories, setCategories] = useState([]);
  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [date, setDate] = useState('');
  const [comment, setComment] = useState('');

  useEffect(() => {
    fetch('/api/categories')
      .then(res => res.json())
      .then(data => setCategories(data));
    setDate(new Date().toISOString().split('T')[0]);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!amount || amount <= 0 || !categoryId || !date) {
      alert('Заполните поля корректно!');
      return;
    }
    try {
      await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: parseFloat(amount),
          category_id: parseInt(categoryId),
          date,
          comment
        })
      });
      router.push('/');
    } catch (err) {
      alert('Ошибка: ' + err.message);
    }
  };

  return (
    <main>
      <header>
        <h1>Добавить операцию</h1>
        <Link href="/"><button>Назад</button></Link>
      </header>
      <form onSubmit={handleSubmit} className="add-transaction">
        <input type="number" placeholder="Сумма" step="0.01" value={amount} onChange={e => setAmount(e.target.value)} required />
        <select value={categoryId} onChange={e => setCategoryId(e.target.value)} required>
          <option value="">Выберите категорию</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <input type="date" value={date} onChange={e => setDate(e.target.value)} required />
        <input type="text" placeholder="Комментарий" value={comment} onChange={e => setComment(e.target.value)} />
        <button type="submit">Сохранить</button>
      </form>
    </main>
  );
}