import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import {Router, RouterModule, Routes} from "@angular/router";
import { RegisterComponent } from './register/register.component';
import { HomeComponent } from './home/home.component';
import { FormsModule} from "@angular/forms";
import { HttpClientModule, HTTP_INTERCEPTORS} from "@angular/common/http";
import { WelcomeComponent } from './welcome/welcome.component';
import { MenuComponent } from './menu/menu.component';
import { CheckoutComponent } from './checkout/checkout.component';
import { SuccessComponent } from './success/success.component';
import { MerchantWelcomeComponent } from './merchant-welcome/merchant-welcome.component';
import { MerchantMenuComponent } from './merchant-menu/merchant-menu.component';
import { AddItemComponent } from './add-item/add-item.component';
import { ContactUsComponent } from './contact-us/contact-us.component';
import { AuthGuard } from './auth.guard';
import { AuthInterceptor } from './auth.interceptor';

const appRoutes:Routes=[
  {path:'login',
  component:LoginComponent},
  {path:'register',
  component:RegisterComponent},
  {path:'welcome',
  component:WelcomeComponent,
  canActivate: [AuthGuard]
  },
  {path:'menu',
  component:MenuComponent,
  canActivate: [AuthGuard]
  },
  {path:'home',
  component:HomeComponent,
  canActivate: [AuthGuard]
  },
  {path:'checkout',
  component:CheckoutComponent,
  canActivate: [AuthGuard]
  },
  {path:'success',
  component:SuccessComponent,
  canActivate: [AuthGuard]
  },
  {path:'merchantWelcome',
  component:MerchantWelcomeComponent,
  canActivate: [AuthGuard]
  },
  {path:'merchantMenu',
  component:MerchantMenuComponent,
  canActivate: [AuthGuard]
  },
  {path:'',
  component:HomeComponent,
  canActivate: [AuthGuard]
  },
  {path:'addItem',
  component:AddItemComponent,
  canActivate: [AuthGuard]
  },
  {path:'contactUs',
  component:ContactUsComponent,
  canActivate: [AuthGuard]
  },
];

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    HomeComponent,
    WelcomeComponent,
    MenuComponent,
    CheckoutComponent,
    SuccessComponent,
    MerchantWelcomeComponent,
    MerchantMenuComponent,
    AddItemComponent,
    ContactUsComponent
  ],
  imports: [
    BrowserModule,
    RouterModule.forRoot(appRoutes,{useHash: true}),
    FormsModule,
    HttpClientModule,
    AppRoutingModule
  ],
  providers: [[{provide: HTTP_INTERCEPTORS, useClass : AuthInterceptor, multi: true}]],
  bootstrap: [AppComponent]
})
export class AppModule { }
