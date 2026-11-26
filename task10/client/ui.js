export function renderTransactions(transactions, container, onEdit, onDelete) {
  container.innerHTML = '';

  if (transactions.length === 0) {
    container.innerHTML = '<p>Нет операций</p>';
    return;
  }

  transactions.forEach(t => {
    const div = document.createElement('div');
    const typeClass = t.category_type === 'income' ? 'income' : 'expense';
    div.className = `transaction ${typeClass}`;

    div.innerHTML = `
      <div>
        <strong>${t.category_name}</strong> — ${t.amount} BYN
        <br><small>${t.date} ${t.comment || ''}</small>
      </div>
      <div>
        <button class="edit-btn">✎</button>
        <button class="del-btn">✖</button>
      </div>
    `;

    div.querySelector('.edit-btn').onclick = () => onEdit(t);
    div.querySelector('.del-btn').onclick = () => onDelete(t.id);

    container.appendChild(div);
  });
}

export function renderSummary(transactions) {
  let income = 0;
  let expense = 0;

  transactions.forEach(t => {
    if (t.category_type === 'income') income += t.amount;
    if (t.category_type === 'expense') expense += t.amount;
  });

  document.getElementById('total-income').textContent = income.toFixed(2);
  document.getElementById('total-expense').textContent = expense.toFixed(2);
  document.getElementById('balance').textContent = (income - expense).toFixed(2);
}

export function renderCategories(categories, selectElements) {
  selectElements.forEach(select => {
    const currentValue = select.value;
    select.innerHTML = '<option value="">Все категории</option>';
    categories.forEach(c => {
      const option = document.createElement('option');
      option.value = c.id;
      option.textContent = c.name;
      select.appendChild(option);
    });
    select.value = currentValue;
  });
}