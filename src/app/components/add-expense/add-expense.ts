import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ExpenseService } from '../../services/expense';

@Component({
  selector: 'app-add-expense',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-expense.html'
})
export class AddExpenseComponent {

  title = '';
  amount = 0;
  category = '';
  date = '';

  constructor(private expenseService: ExpenseService) {}

  saveExpense() {

    this.expenseService.addExpense({
      id: Date.now(),
      title: this.title,
      amount: this.amount,
      category: this.category,
      date: this.date
    });

    alert('Expense Added');

    this.title = '';
    this.amount = 0;
    this.category = '';
    this.date = '';
  }
}