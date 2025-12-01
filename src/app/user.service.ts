import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private _httpClient:HttpClient) { }
  createUser(data:any):Observable<any>{
    return this._httpClient.post("http://localhost:3000/users",data);
  }
  getUsers():Observable<any>{
    return this._httpClient.get("http://localhost:3000/users");
  }
}
