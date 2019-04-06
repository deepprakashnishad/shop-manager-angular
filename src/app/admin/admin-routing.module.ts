import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AuthGuardService } from './../authentication/auth-guard.service';
import { CanDeactivateGuardService } from './../authentication/can-deactivate-guard.service';
import { BrandComponent } from './brand/brand.component';
import { FacetComponent } from './facet/facet.component';
import { CategoryComponent } from './category/category.component';
import { ProductComponent } from './product/product.component';
import { ProductListComponent } from './product/product-list/product-list.component';
import { ProductDetailComponent } from './product/product-detail/product-detail.component';
import { CreateProductComponent } from './product/create-product/create-product.component';
import { UpdateProductComponent } from './product/update-product/update-product.component';

const routes: Routes = [
	
	{
		path: 'brand', 
		component: BrandComponent,
		canActivate: [AuthGuardService], 
    	canDeactivate:[CanDeactivateGuardService],
		data: { title: 'Brands', permissions: ['CREATE_BRAND', 'UPDATE_BRAND', 'DELETE_BRAND']}
	},

	{
		path: 'facet', 
		component: FacetComponent,
		canActivate: [AuthGuardService], 
    	canDeactivate:[CanDeactivateGuardService],
		data: { title: 'Attributes', permissions: ['CREATE_FACET', 'UPDATE_FACET', 'DELETE_FACET']}
	},	

	{
		path: 'category',
		component: CategoryComponent,
		canActivate: [AuthGuardService], 
    	canDeactivate:[CanDeactivateGuardService],
		data: { title: 'Category', permissions: ['CREATE_CATEGORY', 'UPDATE_CATEGORY', 'DELETE_CATEGORY']}		
	},

	{
		path: 'product',
		component: ProductComponent,
		canActivate: [AuthGuardService], 
    	canDeactivate:[CanDeactivateGuardService],
		data: { title: 'product', permissions: ['CREATE_PRODUCT', 'UPDATE_PRODUCT', 'DELETE_PRODUCT']},				
		children:[
			{
				path: '',
				component: ProductListComponent
			},
			{
				path: 'add',
				component: CreateProductComponent
			},
			{
				path: 'edit',
				component: UpdateProductComponent
			},
			{
				path: ':id',
				component: ProductDetailComponent
			},
		]
	}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
