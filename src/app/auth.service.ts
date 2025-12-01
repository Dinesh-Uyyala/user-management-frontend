import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
private currentUser$=new BehaviorSubject<any|null>(null);
  constructor(private _httpClient:HttpClient, private _router:Router) {
    const saved=sessionStorage.getItem('currentUser');
    if(saved){
      this.currentUser$.next(JSON.parse(saved));
    }
   }
  login(data:any):Observable<any>{
    return this._httpClient.post<any>("http://localhost:3000/auth/login",data).pipe(
      tap(res=>{
        sessionStorage.setItem('token',res.token);
        sessionStorage.setItem('currentUser',JSON.stringify(res.user));
        this.currentUser$.next(res.user)
      })
    )
  }
  register(data:any):Observable<any>{
    return this._httpClient.post("http://localhost:3000/auth/register-admin",data);
  }

  getToken(){
    return sessionStorage.getItem('token');
  }
  getCurrentUser(){
    return this.currentUser$.asObservable();
  }
  isLoggedIn(){
    return this.getToken();
  }
  isAdmin(){
    return this.currentUser$.value?.role==='admin';
  }
  logout(){
    return this.currentUser$.next(null);
  }
}
