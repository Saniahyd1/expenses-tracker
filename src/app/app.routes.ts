import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { AddExpenseComponent } from './components/add-expense/add-expense';
import { ExpenseListComponent } from './components/expense-list/expense-list';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'add-expense', component: AddExpenseComponent },
  { path: 'expenses', component: ExpenseListComponent }
];