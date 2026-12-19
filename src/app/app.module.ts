import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { HomeDashboardComponent } from './components/home-dashboard/home-dashboard.component';
import { ProductDashboardComponent } from './components/product-dashboard/product-dashboard.component';
import { UsersDashboardComponent } from './components/users-dashboard/users-dashboard.component';
import { FairsDashboardComponent } from './components/fairs-dashboard/fairs-dashboard.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { AppRoutingDashboard } from 'src/app/app-routing.module';
import { ReactiveFormComponent } from './components/reactive-form/reactive-form.component';
import { ReactiveFormsModule } from '@angular/forms';
@NgModule({
  declarations: [
    AppComponent,
    HomeDashboardComponent,
    ProductDashboardComponent,
    UsersDashboardComponent,
    FairsDashboardComponent,
    NavbarComponent,
    ReactiveFormComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingDashboard,
    ReactiveFormsModule
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
