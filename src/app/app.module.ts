import { NgModule, NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {HttpClientModule } from '@angular/common/http';
import {AppRoutingModule} from './app-routing.module';
import { AuthenticationModule } from './authentication/authentication.module';
import {SharedModule} from './shared/shared.module';
import { AngularFireModule } from '@angular/fire';
import { AngularFireStorageModule, BUCKET } from '@angular/fire/storage';
import {AngularFireAuth} from '@angular/fire/auth';
import { AppComponent } from './app.component';
import { httpInterceptorProviders } from './http-interceptors/index';
import { NavigationComponent } from './navigation/navigation.component';
import { HomeComponent } from './shoppin/home/home.component';
import { environment } from '../environments/environment';
import { QuillModule } from 'ngx-quill';
import { NotifierModule, NotifierOptions } from 'angular-notifier';
import { CategoryBarComponent } from './shoppin/category-bar/category-bar.component';
import { MenuItemComponent } from './shoppin/category-bar/menu-item/menu-item.component';
import { MatCarouselModule } from '@ngbmodule/material-carousel';
import { ProductComponent } from './shoppin/product/product.component';
import { ProdHorizontalListComponent } from './shoppin/product/prod-horizontal-list/prod-horizontal-list.component';
import { ProdCardComponent } from './shoppin/product/prod-card/prod-card.component';
import { CartComponent } from './shoppin/cart/cart.component';
import { ShoppinModule } from './shoppin/shoppin.module';
import { AdminModule } from './admin/admin.module';
import { StaticPageComponent } from './static-page/static-page.component';

const notifierDefaultOptions: NotifierOptions = {
  position: {
      horizontal: {
          position: "right",
          distance: 12
      },
      vertical: {
          position: "bottom",
          distance: 12,
          gap: 10
      }
  },
  theme: "material",
  behaviour: {
      autoHide: 3000,
      onClick: false,
      onMouseover: "pauseAutoHide",
      showDismissButton: true,
      stacking: 4
  },
  animations: {
      enabled: true,
      show: {
          preset: "slide",
          speed: 300,
          easing: "ease"
      },
      hide: {
          preset: "fade",
          speed: 1000,
          easing: "ease",
      },
      shift: {
          speed: 300,
          easing: "ease"
      },
      overlap: 150
  }
};

@NgModule({
  declarations: [				
      AppComponent,
      NavigationComponent,
      StaticPageComponent
   ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    AuthenticationModule,
    NotifierModule.withConfig(notifierDefaultOptions),
    ShoppinModule,
    // AdminModule,
    SharedModule,
    QuillModule.forRoot(),
    AngularFireModule.initializeApp(environment.firebase, "fir-erp-944d6"),
    AngularFireStorageModule,
    AppRoutingModule,
    MatCarouselModule.forRoot()
  ],
  providers: [
    httpInterceptorProviders, AngularFireAuth, 
    { provide: BUCKET, useValue: 'fir-erp-944d6.appspot.com' },
  ],
  bootstrap: [AppComponent],
  schemas: [NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA]
})
export class AppModule { }
