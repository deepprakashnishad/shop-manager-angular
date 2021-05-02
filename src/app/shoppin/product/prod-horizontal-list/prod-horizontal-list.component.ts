import { ChangeDetectionStrategy, Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Product } from 'src/app/admin/product/product';
import { ProductService } from 'src/app/admin/product/product.service';

@Component({
  selector: 'app-prod-horizontal-list',
  templateUrl: './prod-horizontal-list.component.html',
  styleUrls: ['./prod-horizontal-list.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class ProdHorizontalListComponent implements OnInit {

  products: Array<Product> = [];

  constructor(
    private productService: ProductService
  ) { 
  }

  ngOnInit() {
    this.productService.getProducts().subscribe(result=>{
      this.products = result;
    });
  }

}
