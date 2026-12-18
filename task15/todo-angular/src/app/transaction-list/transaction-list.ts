import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TransactionService, Transaction } from '../transaction';

@Component({
  selector: 'app-transaction-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './transaction-list.html',
  styleUrl: './transaction-list.css'
})
export class TransactionList implements OnInit {
  transactions: Transaction[] = [];
  newAmount: number = 0;
  newCategory: string = '';
  newType: 'income' | 'expense' = 'expense';
  newComment: string = '';

  constructor(private transactionService: TransactionService) {}

  ngOnInit(): void {
    this.transactions = this.transactionService.getTransactions();
  }

  add(): void {
    if (this.newAmount <= 0) return;
    this.transactionService.addTransaction({
      amount: this.newAmount,
      category: this.newCategory || 'Без категории',
      type: this.newType,
      date: new Date().toISOString().split('T')[0],
      comment: this.newComment
    });
    this.transactions = this.transactionService.getTransactions();
    this.newAmount = 0;
    this.newCategory = '';
    this.newComment = '';
  }

  delete(id: number): void {
    this.transactionService.deleteTransaction(id);
    this.transactions = this.transactionService.getTransactions();
  }

  getIncome(): number {
    return this.transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  }

  getExpense(): number {
    return this.transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  }

  getBalance(): number {
    return this.getIncome() - this.getExpense();
  }
}