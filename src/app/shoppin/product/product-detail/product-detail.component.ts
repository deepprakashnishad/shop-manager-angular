import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from 'src/app/admin/product/product';
import { ProductService } from 'src/app/admin/product/product.service';
import {
  trigger,
  state,
  style,
  animate,
  transition,
} from '@angular/animations';
import { fade } from 'src/app/animation';


@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss'],
  animations: fade
})
export class ProductDetailComponent implements OnInit {

  product: Product = new Product();
  selectedImage: string;
  enableAnimation = false;
  state = 'in';

  constructor(
    private productService: ProductService,
    private activatedRoute: ActivatedRoute
  ) { }

  ngOnInit() {
    const productId = this.activatedRoute.snapshot.paramMap.get("id");

    this.productService.getProductById(productId).subscribe(result=>{
      this.product = result;
      this.selectedImage = this.product.assets.imgs[0]['downloadUrl'];
    });
  }

  onImageSelected(url){
    this.selectedImage = url;
    this.enableAnimation = true;
    this.toggleState();
  }

  onDone($event) {
    if (this.enableAnimation) {
      this.toggleState();
      this.enableAnimation = false;
    }
  }

  toggleState() {
      this.state = this.state === 'in' ? 'out' : 'in';
  }

}
