import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  constructor(private _authService:AuthService,private _router:Router){}
public loginForm:FormGroup=new FormGroup({
  email:new FormControl('',[Validators.required,Validators.email]),
  password:new FormControl('',[Validators.required,Validators.pattern('^[A-Za-z0-9]+$')]),
})
login(){
if(this.loginForm.valid){
    console.log(this.loginForm);
  this._authService.login(this.loginForm.value).subscribe(
    (data:any)=>{
      console.log(data);
      this._router.navigateByUrl("/dashboard");
    },(err:any)=>{
      alert("Internal Server Error!")
    }
  )
  }else{
    alert("please fill all the required details");
  }
}
}
