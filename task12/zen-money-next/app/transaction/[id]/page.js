'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

export default function TransactionDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [transaction, setTransaction] = useState(null);

  useEffect(() => {
    fetch(`/api/transactions/${id}`)
      .then(res => res.json())
      .then(data => setTransaction(data));
  }, [id]);

  const handleDelete = async () => {
    if (!confirm('Удалить?')) return;
    await fetch(`/api/transactions/${id}`, { method: 'DELETE' });
    router.push('/');
  };

  if (!transaction) return <p>Загрузка...</p>;

  return (
    <main>
      <header>
        <h1>Детали операции</h1>
        <Link href="/"><button>Назад</button></Link>
      </header>
      <section className="summary">
        <p><strong>Категория:</strong> {transaction.category_name} ({transaction.category_type})</p>
        <p><strong>Сумма:</strong> {transaction.amount} BYN</p>
        <p><strong>Дата:</strong> {transaction.date}</p>
        <p><strong>Комментарий:</strong> {transaction.comment || '—'}</p>
        <button onClick={handleDelete} style={{backgroundColor: '#e87a7a', marginTop: '10px'}}>Удалить операцию</button>
      </section>
    </main>
  );
}