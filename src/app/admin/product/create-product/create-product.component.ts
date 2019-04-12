import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { MatSnackBar, MatAutocompleteSelectedEvent,MatDialog, MatDialogRef, 
       } from '@angular/material';
import { TaxonomySelectorComponent } from './../../category/taxonomy-selector/taxonomy-selector.component';
import { DialogService } from './../../../shared/confirm-dialog/dialog.service';
import { ProductService } from './../product.service';
import { FacetService } from './../../facet/facet.service';
import { Product } from './../product';
import { Category } from './../../category/category';
import { Brand } from './../../brand/brand';
import { Facet } from './../../facet/facet';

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
  variableFacets: Array<Facet>=[];
  facets: Array<Facet>=[];

  	constructor(
  		private fb: FormBuilder,
  		private productService: ProductService,
      private facetService: FacetService
	) { 
  		
	}

  	ngOnInit() {
	  	this.productForm = this.fb.group({
	  		cntlName: ['', [Validators.required]],
	  		cntlLName: ['', [Validators.required]]
	  	});
  	}

    ngAfterViewInit(){
      this.productService.getProductById("5cab49b30f94220929573f8b")
      .subscribe((product)=>{
        this.product = product;
        if(this.product.desc.shortDesc !== undefined && this.product.desc.shortDesc[0].val !== undefined){
          this.shortDescription = this.product.desc.shortDesc[0].val;
        }
        if(this.product.desc.longDesc[0].val !== undefined){
          this.longDescription = this.product.desc.longDesc[0].val;
        }
        this.variableFacets=[];
        if(this.product.variants!==undefined && this.product.variants.attrs!==undefined){
          this.setVariableFacets();
        }
      })
    } 

    setVariableFacets(){
      var facet;
      for(var i=0;i<this.product.variants.attrs.length;i++){
        facet = this.facetService.getFacetByName(this.product.variants!.attrs[i]!.name);          
        if(facet){
          this.variableFacets.push(facet);
        }
      }
    }

    fileUploaded($event){
      if($event.status===200){
        $event.response = JSON.parse($event.response);
        this.product = $event.response.product;
      }else{
        alert(`Could not upload file ${$event.item.file.name}`);
      }
    }

    removeImage(item){
      var newAssets = this.removeImageEntry(item);
      this.productService.removeProductImage({id: this.product.id, item, newAssets})
      .subscribe((product)=>{
        this.product = product;
      });
    }

    removeImageEntry(item){
      var newAssets;
      for(var i=0; i<this.product.assets.imgs.length;i++){
        if(item.img.src === this.product.assets.imgs[i].img.src){
          newAssets = this.product.assets.imgs;
          newAssets.splice(i,1);
          return newAssets;
        }
      }
    }

  	createProduct(){
  		if(this.product.brand === null || this.product.brand === undefined){
  			alert("Brand is required.");
        return;
  		}

      if(this.product.id === undefined){
        this.productService.addProduct(this.product)
        .subscribe((product)=>{
          this.product = product;
        });
      }else{
        this.updateProduct();
      }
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

    saveFacetControlType($event){
      if(!this.product.variants){
        this.product.variants = {cnt:0, attrs: []};
      }
      
      this.product.variants.attrs = $event.variants;
      this.variableFacets = $event.variableFacets;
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
