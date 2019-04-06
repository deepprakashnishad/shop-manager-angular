import { Component, OnInit, ViewChild } from '@angular/core';

import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { MatSnackBar, MatAutocompleteSelectedEvent,MatDialog, MatDialogRef, 
       } from '@angular/material';
import { TaxonomySelectorComponent } from './../../category/taxonomy-selector/taxonomy-selector.component';
import { DialogService } from './../../../shared/confirm-dialog/dialog.service';
import { ProductService } from './../product.service';
import { Product } from './../product';
import { Category } from './../../category/category';
import { Brand } from './../../brand/brand';

@Component({
  selector: 'app-create-product',
  templateUrl: './create-product.component.html',
  styleUrls: ['./create-product.component.scss']
})
export class CreateProductComponent implements OnInit {

	@ViewChild(TaxonomySelectorComponent)
	private taxonomyComponent: TaxonomySelectorComponent;

	product: Product = new Product();
	brands: Array<Brand>;
	filteredBrands: Array<Brand>;
	productForm: FormGroup;
  shortDescription: string;
  longDescription: string;

  	constructor(
  		private fb: FormBuilder,
  		private productService: ProductService
	) { 
  		
	}

  	ngOnInit() {
	  	this.productForm = this.fb.group({
	  		cntlName: ['', [Validators.required]],
	  		cntlLName: ['', [Validators.required]]
	  	});
  	}

  	createProduct(){
  		console.log(this.product);
  		/*if(this.product.brand === null || this.product.brand === undefined){
  			alert("Brand is required.");
  		}

  		this.productService.addProduct(this.product)
  		.subscribe((product)=>{
  			this.product = product;
  		});*/
  	}

  	brandSelected(brand: Brand){
  		this.product.brand = brand;
  	}

  	saveTaxonomy(){
  		this.product.taxonomies = this.taxonomyComponent.getTaxonomy();
      this.updateProduct();
  	}

    saveFacets($event, facetType){
      if(facetType==="primary"){
        this.product.attrs = $event;
      }else if(facetType==="secondary"){
        this.product.sattrs = $event;
      }
      this.updateProduct();
    }

    saveDescription(){
      this.product.desc = {
        shortDesc:[
          {
            lang: "en",
            val: this.shortDescription
          }
        ],
        longDesc:[
          {
            lang: "en",
            val: this.longDescription
          }
        ]
      };

      this.updateProduct();
    }

    updateProduct(){
      if(this.product.hasOwnProperty("id") && this.product.id !== undefined){
        this.productService.updateProduct(this.product)
        .subscribe((product)=>{
          this.product = product;
        });
      }else{
        console.log(this.product);
      }
    }
}
