import { Component, OnInit } from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import { PasswordChecker } from './custom-validators/password-checker';

@Component({
  selector: 'app-login-form',
  templateUrl: './login-form.component.html',
  styleUrls: ['./login-form.component.css']
})
export class LoginFormComponent implements OnInit {
  title = 'login-form';
  registerForm: FormGroup;
  loginForm: FormGroup;
  submitted = false;
  loginSubmitted = false;
  signupMode: boolean = false;

  constructor(private formBuilder: FormBuilder){
  }
  ngOnInit(){
    this.registerForm = this.formBuilder.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      username: ['',[Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required, Validators.minLength(6)]]
    },{
      validators: PasswordChecker('password', 'confirmPassword')
    }) 

    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    })
  }

  changeMode(){
    this.signupMode = !this.signupMode;
  }

  get h(){
    return this.registerForm.controls;
  }

  get l(){
    return this.loginForm.controls;
  }
  onSubmit(){
    this.submitted = true;
    if(this.registerForm.invalid){
      return;
    }

    console.table(this.registerForm);
    console.table(this.registerForm.value);
  }

  onLoginSubmit(){
    this.loginSubmitted = true;
    if(this.loginForm.invalid){
      return;
    }
  }

  onReset(){
    this.submitted = false;
    this.registerForm.reset();
  }

  

}
