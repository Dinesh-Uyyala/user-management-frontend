import { Component } from '@angular/core';
import { UserService } from '../user.service';

@Component({
  selector: 'app-users-list',
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.css']
})
export class UsersListComponent {
  users:any[]=[];
constructor(private _userService:UserService){
  _userService.getUsers().subscribe(
    (data:any)=>{
      console.log(data);
      this.users=data;
    },(err:any)=>{
      alert("Internal Server Error!");
    }
  )
}
}
