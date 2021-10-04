import { Injectable } from '@angular/core';
import { BehaviorSubject, of} from 'rxjs';
import {Todo} from '../model/Todo';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  todos: Todo[];
  todo = new BehaviorSubject<Todo>({
          id: "", 
          title: "", 
          isCompleted: false,
          isUrgent: false,
          date: new Date()
        });
  currentTodo = this.todo.asObservable();


  constructor() { 
    this.todos = [
      {
        id: "111",
        title: "Learn AngularJS",
        isCompleted: true,
        isUrgent: false,
        date: new Date(),
      },
      {
        id: "222",
        title: "Learn Android",
        isCompleted: false,
        isUrgent: false,
        date: new Date(),
      },
      {
        id: "333",
        title: "Learn Java",
        isCompleted: true,
        isUrgent: false,
        date: new Date(),
      },
    ]
  }

  //Get All Todos
  getTodos(){
    return of(this.todos);
  }

  //Add Todo
  addTodo(todo: Todo){
    this.todos.push(todo);
  }


  //Completed Checkbox
  changeStatus(todo: Todo){
    this.todos.map((singleTodo) => {
      if(singleTodo.id === todo.id){
        todo.isCompleted = !todo.isCompleted;
      }
    });
  }

  //Mark as Star
  setUrgent(todo: Todo){
    this.todos.map(singleTodo => {
      if(singleTodo.id === todo.id){
        todo.isUrgent = !todo.isUrgent;
      }
    })
  }
  
  deleteTodo(todo: Todo){
    const indexOfTodo = this.todos.findIndex(() => {
      currentObj => currentObj.id === todo.id;
    });

    this.todos.splice(indexOfTodo, 1);
  }

  updateTodo(todo: Todo){
    this.todos.map(singleTodo => {
      if(singleTodo.id === todo.id){
        singleTodo.title = todo.title;
      }
    })
  }

  //Methods for sharing data between sibling components
  changeTodo(todo: Todo){
    this.todo.next(todo);
  }

}
