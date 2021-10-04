import { Component, OnInit } from '@angular/core';

// Model
import {Todo} from '../../model/Todo';

//For Unique IDs
import {v4 as uuidv4} from 'uuid'; 

// Service
import {TodoService} from '../../service/todo.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.css']
})
export class TodoFormComponent implements OnInit {

  todoTitle: string;
  singleTodo: Todo;
  btnTitle: string = "Add Todo";
  hideCancel: boolean = false; //Hide Cancel Button

  constructor(private todoService: TodoService) {
  }

  ngOnInit(): void {
    this.todoService.currentTodo.subscribe(todo => {
      this.todoTitle = todo.title
      this.singleTodo = todo;
      this.hideCancel = false;
      this.btnTitle = "Update Todo";
    });
    this.hideCancel = true; 
    this.btnTitle = "Add Todo";
  }

  //When Add Button is Pressed
  handleAdd(){
    if(this.hideCancel){
      const newTodo:Todo = {
        id: uuidv4(),
        title: this.todoTitle,
        isCompleted: false,
        isUrgent: false,
        date: new Date(),
      }
      this.todoService.addTodo(newTodo);
    } else {
      this.singleTodo.title = this.todoTitle;
      this.todoService.updateTodo(this.singleTodo);
      this.hideCancel = true;
      this.btnTitle = "Add Todo";
    }
    this.todoTitle = "";
  }

  //When Cancel Button is Pressed
  cancelUpdate(){
    this.todoTitle = "";
    this.btnTitle = "Add Todo";
    this.hideCancel = true;
  }

}
