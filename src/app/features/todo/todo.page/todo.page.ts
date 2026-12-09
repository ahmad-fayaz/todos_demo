import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-todo.page',
  styleUrl: './todo.page.css',
  templateUrl: './todo.page.html',
})
export class TodoPage {
  todos: string[] = [];
}
