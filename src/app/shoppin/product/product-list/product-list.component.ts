import { Component, OnInit } from '@angular/core';
import { Product } from 'src/app/admin/product/product';
import { ProductService } from 'src/app/admin/product/product.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {

  products: Array<Product> = [];

  constructor(
    private productService: ProductService
  ) { }

  ngOnInit() {
    this.productService.getProducts().subscribe(result=>{
      this.products = result;
    });
  }

}
