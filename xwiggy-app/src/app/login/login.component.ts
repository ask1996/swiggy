import { Component, OnInit } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Router} from "@angular/router";
import {AppComponent, TokenRes} from "../app.component";
import { LoginService } from '../login.service';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  model:Login={
    username:'',
    password:''
  };

  message:string=null;

  constructor(private http:HttpClient, private router:Router, private loginService: LoginService) { }

  ngOnInit() {
    if(sessionStorage.length>0)
      this.router.navigate(['welcome']);
  }

  sendFeedback(): void {
    let url = "http://localhost:8081/token";
    let key='userData';
    this.http.post<TokenRes>(url,this.model).subscribe(
      res => {
        // localStorage.setItem(key,JSON.stringify(res));
        this.loginService.loginUser(res.token);
        sessionStorage.setItem(key,JSON.stringify(res));
        // if(res!=null && !res.merchant) {
        //   this.router.navigate(['welcome']);
        // }
        // if(res!=null && res.merchant){
        //   this.router.navigate(['merchantWelcome']);
        // }
        if(res==null) {
          this.message = "Username Or Password is Wrong";
          this.loginService.logOut();
        } else {
          this.router.navigate(['welcome']);
        }
      },
      err=>{
        console.log([this.model]);
        alert("An error has occurred while logging in");
      }
    )
  }
}

export interface Login {
  username:string;
  password:string;
}


