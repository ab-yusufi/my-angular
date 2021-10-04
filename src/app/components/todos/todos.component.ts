import { Component, OnInit } from '@angular/core';

// Service
import { TodoService } from 'src/app/service/todo.service';

// Model
import {Todo} from '../../model/Todo';

//FontAwesome Icons
import {faTrashAlt, faEdit, faStar} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-todos',
  templateUrl: './todos.component.html',
  styleUrls: ['./todos.component.css']
})
export class TodosComponent implements OnInit {

  faTrashAlt = faTrashAlt;
  faEdit = faEdit;
  faStar = faStar;
  todos: Todo[];
  singleTodo: Todo;

  constructor(private todoService: TodoService) {  
  }

  ngOnInit(): void {
    this.todoService.getTodos().subscribe(todos => {
      this.todos = todos;
    });

    this.todoService.currentTodo.subscribe(todo => this.singleTodo = todo);
  }

  //Checkbox - Completed Todo
  changeTodoStatus(todo: Todo){
    this.todoService.changeStatus(todo);
  }

  deleteTodo(todo: Todo){
    this.todoService.deleteTodo(todo);
  }

  //Star
  changeUrgent(todo: Todo){
    this.todoService.setUrgent(todo);
  }


  //For sharing data between siblings
  sendTodo(todo: Todo){
    this.todoService.changeTodo(todo)
  }


}
