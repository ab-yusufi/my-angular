import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TodoFormComponent } from './components/todo-form/todo-form.component';
import { TodosComponent } from './components/todos/todos.component';
import { HeaderComponent } from './layout/header/header.component';

import {FormsModule} from '@angular/forms';
import {ReactiveFormsModule} from '@angular/forms'


import {FontAwesomeModule} from '@fortawesome/angular-fontawesome';
import { LoginFormComponent } from './login-form/login-form/login-form.component';
import { TodoAppComponent } from './todo-app/todo-app/todo-app.component';


@NgModule({
  declarations: [
    AppComponent,
    TodoFormComponent,
    TodosComponent,
    HeaderComponent,
    LoginFormComponent,
    TodoAppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    FontAwesomeModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
