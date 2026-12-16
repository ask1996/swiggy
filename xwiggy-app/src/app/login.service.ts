import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  constructor() { }

  loginUser(token){
    localStorage.setItem("token", token);
    return true;
  }

  isLoggedIn(){
    let token = localStorage.getItem("token");
    if(token==null){
      return false;
    } else {
      return true;
    }
  }

  logOut(){
    localStorage.removeItem("token");
    return true;
  }
  getToken(){
    return localStorage.getItem("token");
  }
}
