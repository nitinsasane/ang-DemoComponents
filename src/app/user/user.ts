import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  title = signal('User Component');
  Name: string = 'Nitin Sasane';
}
