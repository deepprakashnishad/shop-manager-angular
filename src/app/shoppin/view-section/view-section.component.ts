import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from 'src/app/admin/product/product';
import { ProductService } from 'src/app/admin/product/product.service';
import { Section } from 'src/app/admin/shoppin/section-editor/section';
import { SectionService } from 'src/app/admin/shoppin/section-editor/section.service';

@Component({
  selector: 'app-view-section',
  templateUrl: './view-section.component.html',
  styleUrls: ['./view-section.component.scss']
})
export class ViewSectionComponent implements OnInit {

  @Input() section: Section;
  products: Array<Product>;

  constructor(
    private productService: ProductService,
    private router: Router
  ) { }

  ngOnInit() {
    if(this.section.type.toLowerCase().includes("custom")){
      this.productService.getByIds(this.section.productIds).subscribe(result=>{
        this.products = result;
      });
    }else{
      /* this.productService.getByFilter(this.section.productIds).subscribe(result=>{
        this.products = result;
      }); */
    }
  }

  navigateToProductGrid(){
    console.log("Hello");
    console.log(this.section.type.toLowerCase());
    
    if(this.section.type.toLowerCase().includes("custom")){
      this.router.navigate(['product-list', {queryParams: {ids: this.section.productIds}}]);
    }
  }
}
