import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  constructor(private _authService:AuthService, private _router:Router){}
public registerForm:FormGroup=new FormGroup({
  name:new FormControl('',[Validators.required,Validators.minLength(6),Validators.maxLength(12)]),
  email:new FormControl('',[Validators.required,Validators.email]),
  password:new FormControl('',[Validators.required,Validators.pattern('^[A-Za-z0-9]+$')]),
})
register(){
  if(this.registerForm.valid){
      console.log(this.registerForm.value);
  this._authService.register(this.registerForm.value).subscribe(
    (data:any)=>{
      console.log(data);
      alert(data.message);
      this._router.navigateByUrl("/");
    },(err:any)=>{
      alert("Internal Server Error!");
    }
  )
  }else{
    alert("please fill all the required details");
  }

}
}
