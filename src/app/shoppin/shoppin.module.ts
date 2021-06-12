import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartComponent } from './cart/cart.component';
import { CategoryBarComponent } from './category-bar/category-bar.component';
import { MenuItemComponent } from './category-bar/menu-item/menu-item.component';
import { ProdCardComponent } from './product/prod-card/prod-card.component';
import { ProdHorizontalListComponent } from './product/prod-horizontal-list/prod-horizontal-list.component';
import { ProductComponent } from './product/product.component';
import { SharedModule } from '../shared/shared.module';
import { HomeComponent } from './home/home.component';
import { MatCarouselModule } from '@ngbmodule/material-carousel';
import { ShoppinRoutingModule } from './shoppin-routing.module';
import { CartFloatingButtonComponent } from './cart/cart-floating-button/cart-floating-button.component';
import { ProductDetailComponent } from './product/product-detail/product-detail.component';
import { RatingComponent } from './rating/rating.component';
import { RatingSummaryComponent } from './rating/rating-summary/rating-summary.component';
import { RatingButtonComponent } from './rating/rating-button/rating-button.component';
import { CreateRatingComponent } from './rating/create-rating/create-rating.component';
import { AddToCartButtonComponent } from './cart/add-to-cart-button/add-to-cart-button.component';
import { OrderReviewComponent } from './order/order-review/order-review.component';
import { DeliveryComponent } from './delivery/delivery.component';
import { PaymentModule } from '../payment/payment.module';
import { PaymentPageComponent } from './payment-page/payment-page.component';
import { Browser } from 'protractor';
import { BrowserModule } from '@angular/platform-browser';
import { OrderListComponent } from './order/order-list/order-list.component';
import { OrderDetailComponent } from './order/order-detail/order-detail.component';
import { TrackerViewComponent } from './delivery/tracker-view/tracker-view.component';
import { ViewSectionComponent } from './view-section/view-section.component';
import { ProductListComponent } from './product/product-list/product-list.component';

@NgModule({
  declarations: [
    CategoryBarComponent,
    MenuItemComponent,
    ProductComponent,
    ProdHorizontalListComponent,
    ProdCardComponent,
    CartComponent,
    HomeComponent,
    CartFloatingButtonComponent,
    ProductDetailComponent,
    RatingComponent,
    RatingSummaryComponent,
    RatingButtonComponent,
    CreateRatingComponent,
    AddToCartButtonComponent,
    OrderReviewComponent,
    DeliveryComponent,
    PaymentPageComponent,
    OrderListComponent,
    OrderDetailComponent,
    TrackerViewComponent,
    ViewSectionComponent,
    ProductListComponent
  ],
  imports: [
    SharedModule,
    MatCarouselModule,
    ShoppinRoutingModule,
    PaymentModule
  ],
  exports: [CategoryBarComponent],
  entryComponents:[CreateRatingComponent]
})
export class ShoppinModule { }
