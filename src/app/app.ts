import { Component, signal } from '@angular/core';
import { User } from './users';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {

  protected readonly title = signal('webform');

  users: User[] = [];
  user: User = new User(0,"", "", 0);
  form: FormGroup;
  constructor(public formBuilder: FormBuilder) {
    this.form = this.formBuilder.group({
      id: [0],
      firstname: ['', Validators.required],
      lastname: ['', Validators.required],
      age: [0, Validators.required]});
  }
  headers: string[] = ['ID', 'First Name', 'Last Name', 'Age'];
  addUser() {
    const newUser = this.form.value;
   // this user.length === 0 ? newUser.id = 1 : newUser.id = this.user.id + 1;
   this.user = new User(this.users.length + 1, newUser.firstname, newUser.lastname, newUser.age);
    this.users.push(this.user);
    this.form.reset();
  }
}
