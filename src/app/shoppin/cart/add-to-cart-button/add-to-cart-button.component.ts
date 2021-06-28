import { Component, Input, OnInit, SimpleChanges } from '@angular/core';
import { FormControl } from '@angular/forms';
import { NotifierService } from 'angular-notifier';
import { Product } from 'src/app/admin/product/product';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-add-to-cart-button',
  templateUrl: './add-to-cart-button.component.html',
  styleUrls: ['./add-to-cart-button.component.scss']
})
export class AddToCartButtonComponent implements OnInit {

  @Input("product") product: Product;
  qtyControl = new FormControl('');
  qty: number;

  constructor(
    private cartService: CartService,
    private notifierService: NotifierService
  ) { }

  ngOnInit() {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['product']){  
      this.cartService.changes.subscribe(result=>{
        if(result['key']==="cart"){
          this.qty = this.cartService.getItemQty(this.product.id);
        }
      });
      this.qty = this.cartService.getItemQty(this.product.id);
    }    
  }

  updateQuantity(qty){
    if(qty > this.product.maxAlwdQty){
      this.notifierService.notify("error", `Maximum allowed quantity is ${this.product.maxAlwdQty}`);
      return;
    }

    if(qty > this.product.qty){
      var msg = `Only ${this.product.qty} ${this.product.qty===1?'is': 'are'} available`;
      if(this.product.qty===0){
        msg = "Out of stock";
      }
      this.notifierService.notify("error", `Only ${this.product.qty} ${this.product.qty===1?'is': 'are'} available`);
      return;
    }
    this.qty = qty;
    this.cartService.updateCart(this.product, this.qty).subscribe(result=>{
      if(result){
        this.notifierService.notify("success", "Cart updated successfully");
      }else{
        this.notifierService.notify("success", "Cart updated successfully");
      }
    });
  }

}
