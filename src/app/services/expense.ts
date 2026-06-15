import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ExpenseService {

  expenses: any[] = [];

  getExpenses() {
    return this.expenses;
  }

  addExpense(expense: any) {
    this.expenses.push(expense);
  }

  deleteExpense(id: number) {
    this.expenses = this.expenses.filter(
      expense => expense.id !== id
    );
  }
}