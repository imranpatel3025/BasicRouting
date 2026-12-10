import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { HomeDashboardComponent } from "./components/home-dashboard/home-dashboard.component";
import { UsersDashboardComponent } from "./components/users-dashboard/users-dashboard.component";
import { ProductDashboardComponent } from "./components/product-dashboard/product-dashboard.component";
import { FairsDashboardComponent } from "./components/fairs-dashboard/fairs-dashboard.component";

const routs: Routes = [
    {
        path: 'home',
        component: HomeDashboardComponent
    },
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },

    {
        path: 'users',
        component: UsersDashboardComponent
    },
    {
        path: 'products',
        component: ProductDashboardComponent
    },
    {
        path: 'fairs',
        component: FairsDashboardComponent
    }
];


@NgModule({
    imports: [RouterModule.forRoot(routs)],
    exports: [RouterModule]
})
export class AppRoutingDashboard {

}