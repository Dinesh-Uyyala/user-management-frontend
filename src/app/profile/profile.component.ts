import { Component } from '@angular/core';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent {
  profileData:any={};
constructor(private _authService:AuthService){
  _authService.getCurrentUser().subscribe(
    (data:any)=>{
      console.log(data);
      this.profileData=data;
    }
  )
}
}
