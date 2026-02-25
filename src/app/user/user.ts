import { Component } from '@angular/core';
import { DUMMY_USERS } from '../dummy-users';

const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class UserComponent {
  selecteduser = DUMMY_USERS[randomIndex];

  get imagePath() {
    return `assets/users/${this.selecteduser.avatar}`;
    //return `assets/users/` + this.selecteduser.avatar;
  }

  onSelectUser() {
    console.log('Clicked!');
  }
}
