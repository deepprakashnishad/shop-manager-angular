import { NgModule } from '@angular/core';
import { Routes, RouterModule, PreloadAllModules } from '@angular/router';
import { AuthGuardService } from '../authentication/auth-guard.service';
import { CanDeactivateGuardService } from '../authentication/can-deactivate-guard.service';
import { HomeComponent } from './home/home.component';
import { OrderReviewComponent } from './order-review/order-review.component';
import { PaymentPageComponent } from './payment-page/payment-page.component';
import { ProductDetailComponent } from './product/product-detail/product-detail.component';

const routes: Routes = [
	{
		path: '', 
		component: HomeComponent,
		data: { title: 'Home', permissions: []}
	},
	{
		path: 'product/:id', 
		component: ProductDetailComponent,
		data: { title: 'Product Detail', permissions: []}
	},
	{
		path: 'order-review', 
		component: OrderReviewComponent,
		canActivate: [AuthGuardService], 
		canDeactivate:[CanDeactivateGuardService],
		data: { title: 'Order Review', isLoggedIn: true, loginErrorMessage:"Please login to checkout", permissions: []}
	},
	{
		path: 'payment-page', 
		component: PaymentPageComponent,
		canActivate: [AuthGuardService], 
		canDeactivate:[CanDeactivateGuardService],
		data: { title: 'Order Review', isLoggedIn: true, loginErrorMessage:"Please login to checkout", permissions: []}
	}
  ];
  

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ShoppinRoutingModule { }
