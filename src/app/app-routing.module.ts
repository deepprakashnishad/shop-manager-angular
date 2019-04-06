import { NgModule } from '@angular/core';
import { Routes, RouterModule,PreloadAllModules } from '@angular/router';
import {AuthGuardService} from './authentication/auth-guard.service';
import {CanDeactivateGuardService} from './authentication/can-deactivate-guard.service';
import {AppComponent} from './app.component';
import {DashboardComponent} from './dashboard/dashboard.component';
import {HomeComponent} from './home/home.component';

const routes: Routes = [
	{
		path: '', 
		component: HomeComponent,
		canActivate: [AuthGuardService], 
    	canDeactivate:[CanDeactivateGuardService],
		data: { title: 'Home', permissions: []}
	},	

	{
		path: 'dashboard', 
		component: DashboardComponent,
		canActivate: [AuthGuardService], 
    	canDeactivate:[CanDeactivateGuardService],
		data: { title: 'Dashboard', permissions: []}
	},	

	{path: 'person', loadChildren: './person/person.module#PersonModule', canLoad: [AuthGuardService],
		data:{title: 'Person', resources: ['CREATE_PERSON', 'UPDATE_PERSON', 'DELETE_PERSON']}},

	{path: 'admin', loadChildren: './admin/admin.module#AdminModule', canLoad: [AuthGuardService],
		data:{title: 'Admin', resources: []}},
];

@NgModule({
  imports: [RouterModule.forRoot(routes,{
  	enableTracing: false,
  	preloadingStrategy: PreloadAllModules
  })],
  exports: [RouterModule],
})
export class AppRoutingModule { }
