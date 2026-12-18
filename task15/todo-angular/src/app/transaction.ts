import { Injectable } from '@angular/core';

export interface Transaction {
  id: number;
  amount: number;
  category: string;
  type: 'income' | 'expense';
  date: string;
  comment?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private transactions: Transaction[] = [
    { id: 1, amount: 1500, category: 'Зарплата', type: 'income', date: '2026-01-01', comment: 'Аванс' },
    { id: 2, amount: 300, category: 'Еда', type: 'expense', date: '2026-01-02', comment: 'Обед' }
  ];

  getTransactions(): Transaction[] {
    return this.transactions;
  }

  addTransaction(t: Omit<Transaction, 'id'>): void {
    const newId = this.transactions.length ? Math.max(...this.transactions.map(x => x.id)) + 1 : 1;
    this.transactions.push({ ...t, id: newId });
  }

  deleteTransaction(id: number): void {
    this.transactions = this.transactions.filter(t => t.id !== id);
  }
}