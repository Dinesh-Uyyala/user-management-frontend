import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../user.service';

@Component({
  selector: 'app-create-user',
  templateUrl: './create-user.component.html',
  styleUrls: ['./create-user.component.css']
})
export class CreateUserComponent {
  constructor(private _userService:UserService, private _router:Router){}
public registerForm:FormGroup=new FormGroup({
  name:new FormControl('',[Validators.required,Validators.minLength(6),Validators.maxLength(12)]),
  email:new FormControl('',[Validators.required,Validators.email]),
  password:new FormControl('',[Validators.required,Validators.pattern('^[A-Za-z0-9]+$')]),
})
register(){
  if(this.registerForm.valid){
      console.log(this.registerForm.value);
  this._userService.createUser(this.registerForm.value).subscribe(
    (data:any)=>{
      console.log(data);
      alert(data.message);
      this._router.navigateByUrl("/dashboard/users-list");
    },(err:any)=>{
      alert("Internal Server Error!");
    }
  )
  }else{
    alert("please fill all the required details");
  }

}
}
