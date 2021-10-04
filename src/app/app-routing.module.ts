import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginFormComponent } from './login-form/login-form/login-form.component';
import { TodoAppComponent } from './todo-app/todo-app/todo-app.component';
const routes: Routes = [
  {path: 'login-form', component: LoginFormComponent},
  {path: 'todo-app', component: TodoAppComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
