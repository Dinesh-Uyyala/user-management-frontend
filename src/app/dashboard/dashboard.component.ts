import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  adminLoggedIn:Boolean=true;
  constructor(private _authService:AuthService,private _router:Router){
   if(!this._authService.isAdmin()){
  this.adminLoggedIn=false;
}
  }
logout(){
  this._authService.logout();
  alert("Logout Successfully!");
  this._router.navigateByUrl("/");
}
}
