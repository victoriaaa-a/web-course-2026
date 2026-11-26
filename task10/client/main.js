import * as api from './api.js';
import * as ui from './ui.js';

const form = document.getElementById('transaction-form');
const filterType = document.getElementById('filter-type');
const filterCategory = document.getElementById('filter-category');
const filterFrom = document.getElementById('filter-from');
const filterTo = document.getElementById('filter-to');
const applyFiltersBtn = document.getElementById('apply-filters');
const transactionsContainer = document.getElementById('transactions-container');
const categorySelect = document.getElementById('category');
const addCategoryBtn = document.getElementById('add-category-btn');
const themeToggle = document.getElementById('theme-toggle');

let allCategories = [];
let editingId = null;

async function init() {
  await loadCategories();
  await loadTransactions();
  restoreSettings();
}

async function loadCategories() {
  try {
    allCategories = await api.fetchCategories();
    ui.renderCategories(allCategories, [categorySelect, filterCategory]);
  } catch (err) {
    alert('Ошибка загрузки категорий: ' + err.message);
  }
}

async function loadTransactions() {
  try {
    const filters = {
      type: filterType.value,
      category_id: filterCategory.value,
      from: filterFrom.value,
      to: filterTo.value
    };
    localStorage.setItem('filters', JSON.stringify(filters));
    const transactions = await api.fetchTransactions(filters);
    ui.renderTransactions(transactions, transactionsContainer, handleEdit, handleDelete);
    ui.renderSummary(transactions);
  } catch (err) {
    alert('Ошибка загрузки операций: ' + err.message);
  }
}

form.onsubmit = async (e) => {
  e.preventDefault();

  const data = {
    amount: parseFloat(document.getElementById('amount').value),
    category_id: parseInt(categorySelect.value),
    date: document.getElementById('date').value,
    comment: document.getElementById('comment').value
  };

  if (data.amount <= 0 || !data.category_id || !data.date) {
    alert('Заполните поля корректно! Сумма должна быть больше 0.');
    return;
  }

  try {
    if (editingId) {
      await api.updateTransaction(editingId, data);
      editingId = null;
      form.querySelector('button[type="submit"]').textContent = 'Добавить';
    } else {
      await api.createTransaction(data);
    }
    form.reset();
    await loadTransactions();
  } catch (err) {
    alert('Ошибка: ' + err.message);
  }
};

function handleEdit(transaction) {
  document.getElementById('amount').value = transaction.amount;
  categorySelect.value = transaction.category_id;
  document.getElementById('date').value = transaction.date;
  document.getElementById('comment').value = transaction.comment || '';

  editingId = transaction.id;
  form.querySelector('button[type="submit"]').textContent = 'Сохранить';
}

async function handleDelete(id) {
  if (!confirm('Удалить операцию?')) return;
  try {
    await api.deleteTransaction(id);
    await loadTransactions();
  } catch (err) {
    alert('Ошибка удаления: ' + err.message);
  }
}

addCategoryBtn.onclick = async () => {
  const name = prompt('Название категории:');
  if (!name) return;
  const type = prompt('Тип (income или expense):');
  if (type !== 'income' && type !== 'expense') {
    alert('Тип должен быть income или expense');
    return;
  }
  try {
    await api.createCategory(name, type);
    await loadCategories();
  } catch (err) {
    alert('Ошибка: ' + err.message);
  }
};

applyFiltersBtn.onclick = () => loadTransactions();

themeToggle.onclick = () => {
  document.body.classList.toggle('dark-theme');
  const isDark = document.body.classList.contains('dark-theme');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
};

function restoreSettings() {
  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-theme');
  }
  const savedFilters = JSON.parse(localStorage.getItem('filters'));
  if (savedFilters) {
    filterType.value = savedFilters.type || '';
    filterCategory.value = savedFilters.category_id || '';
    filterFrom.value = savedFilters.from || '';
    filterTo.value = savedFilters.to || '';
  }
  document.getElementById('date').valueAsDate = new Date();
}

init();