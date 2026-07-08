import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user.html',
  styleUrls: ['./user.css'],
})
export class User {
  title = signal('User Component');
  name: string = 'Nitin Sasane';
  logoUrl: string = '/Assets/logo.png';


  counter: number = 0;

  incrementCounter() {
    this.counter++;
  }

  decrementCounter() {
    this.counter--;
  }


  showUser(userName: string) {
    alert(`Hello ${userName}!`);
  }

  showCoordinates(event: MouseEvent) {
    // console.log(`Mouse Coordinates: X=${event.clientX}, Y=${event.clientY}`);
    console.log(`Mouse coordinates : (${event.clientX}, ${event.clientY})`);

  }

  text: string ='';
  updaeText(event: Event) {ā
    this.text = (event.target as HTMLInputElement).value;
  }

  userName: string = '';


}