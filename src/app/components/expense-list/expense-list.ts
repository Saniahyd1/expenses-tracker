import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExpenseService } from '../../services/expense';

@Component({
  selector: 'app-expense-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './expense-list.html'
})
export class ExpenseListComponent {

  constructor(public expenseService: ExpenseService) {}

  deleteExpense(id: number) {
    this.expenseService.deleteExpense(id);
  }
}