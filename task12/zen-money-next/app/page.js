'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  
  const [filterType, setFilterType] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterFrom, setFilterFrom] = useState('');
  const [filterTo, setFilterTo] = useState('');

  const loadData = async () => {
    try {
      const catRes = await fetch('/api/categories');
      const cats = await catRes.json();
      setCategories(cats);

      const params = new URLSearchParams();
      if (filterType) params.append('type', filterType);
      if (filterCategory) params.append('category_id', filterCategory);
      if (filterFrom) params.append('from', filterFrom);
      if (filterTo) params.append('to', filterTo);

      const trxRes = await fetch(`/api/transactions?${params.toString()}`);
      const trxs = await trxRes.json();
      setTransactions(trxs);
    } catch (err) {
      alert('Ошибка загрузки: ' + err.message);
    }
  };

  useEffect(() => {
    loadData();
  }, [filterType, filterCategory, filterFrom, filterTo]);

  const handleDelete = async (id) => {
    if (!confirm('Удалить?')) return;
    try {
      await fetch(`/api/transactions/${id}`, { method: 'DELETE' });
      loadData();
    } catch (err) {
      alert('Ошибка удаления');
    }
  };

  let income = 0, expense = 0;
  transactions.forEach(t => {
    if (t.category_type === 'income') income += t.amount;
    if (t.category_type === 'expense') expense += t.amount;
  });

  return (
    <main>
      <header>
        <h1>Zen-Money</h1>
        <Link href="/add">
          <button>Добавить операцию</button>
        </Link>
      </header>

      <section className="filters">
        <h2>Фильтры</h2>
        <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
          <option value="">Все типы</option>
          <option value="income">Доходы</option>
          <option value="expense">Расходы</option>
        </select>
        <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
          <option value="">Все категории</option>
          {categories.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <input type="date" value={filterFrom} onChange={(e) => setFilterFrom(e.target.value)} />
        <input type="date" value={filterTo} onChange={(e) => setFilterTo(e.target.value)} />
      </section>

      <section className="summary">
        <h2>Сводка</h2>
        <p>Доходы: <span>{income.toFixed(2)} BYN</span></p>
        <p>Расходы: <span>{expense.toFixed(2)} BYN</span></p>
        <p>Баланс: <span>{(income - expense).toFixed(2)} BYN</span></p>
      </section>

      <section className="transactions-list">
        <h2>Операции</h2>
        <div id="transactions-container">
          {transactions.length === 0 && <p>Нет операций</p>}
          {transactions.map(t => (
            <div key={t.id} className={`transaction ${t.category_type}`}>
              <div>
                <strong>{t.category_name}</strong> — {t.amount} BYN
                <br /><small>{t.date} {t.comment}</small>
              </div>
              <div>
                <Link href={`/transaction/${t.id}`}>
                  <button>👁</button>
                </Link>
                <button onClick={() => handleDelete(t.id)}>✖</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}