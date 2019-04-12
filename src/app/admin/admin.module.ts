import { NgModule } from '@angular/core';
import { SharedModule } from './../shared/shared.module';
import { QuillModule } from 'ngx-quill';
import { AdminRoutingModule } from './admin-routing.module';
import { BrandComponent } from './brand/brand.component';
import { AddEditBrandComponent } from './brand/add-edit-brand/add-edit-brand.component';
import { ViewBrandComponent } from './brand/view-brand/view-brand.component';
import { FacetComponent } from './facet/facet.component';
import { AddEditFacetComponent } from './facet/add-edit-facet/add-edit-facet.component';
import { ViewFacetComponent } from './facet/view-facet/view-facet.component';
import { FacetChipInputComponent } from './facet/facet-chip-input/facet-chip-input.component';
import { FacetInputComponent } from './facet/facet-input/facet-input.component';
import { CategoryComponent } from './category/category.component';
import { AddEditCategoryComponent } from './category/add-edit-category/add-edit-category.component';
import { ViewCategoryComponent } from './category/view-category/view-category.component';
import { CategoryChipInputComponent } from './category/category-chip-input/category-chip-input.component';
import { CategoryTreeDatabase } from './category/CategoryTreeDatabase';
import { CategoryTreeComponent } from './category/category-tree/category-tree.component';
import { CategoryTreeNodeComponent } from './category/category-tree-node/category-tree-node.component';
import { ProductComponent } from './product/product.component';
import { CreateProductComponent } from './product/create-product/create-product.component';
import { UpdateProductComponent } from './product/update-product/update-product.component';
import { ProductListComponent } from './product/product-list/product-list.component';
import { ProductDetailComponent } from './product/product-detail/product-detail.component';
import { BrandSelectorComponent } from './brand/brand-selector/brand-selector.component';
import { TaxonomySelectorComponent } from './category/taxonomy-selector/taxonomy-selector.component';
import { FacetValueComponent } from './facet/facet-value/facet-value.component';
import { FileUploaderComponent } from './product/file-uploader/file-uploader.component';
import { FacetControlComponent } from './facet/facet-control/facet-control.component';
import { VariantComponent } from './product/variant/variant.component';


@NgModule({
  declarations: [
  	BrandComponent, 
  	AddEditBrandComponent, 
  	ViewBrandComponent, 
  	FacetComponent, 
  	AddEditFacetComponent, 
  	ViewFacetComponent, 
  	FacetChipInputComponent,
    CategoryComponent,
    AddEditCategoryComponent,
    ViewCategoryComponent,
    FacetInputComponent,
    CategoryChipInputComponent,
    CategoryTreeComponent,
    CategoryTreeNodeComponent,
    ProductComponent,
    CreateProductComponent,
    UpdateProductComponent,
    ProductListComponent,
    ProductDetailComponent,
    BrandSelectorComponent,
    TaxonomySelectorComponent,
    FacetValueComponent,
    FileUploaderComponent,
    FacetControlComponent,
    VariantComponent
  ],
  imports: [
    SharedModule,
    QuillModule,
    AdminRoutingModule
  ],
  exports: [
    AddEditBrandComponent, 
    ViewBrandComponent, 
    FacetChipInputComponent,
    FacetInputComponent
  ],
  entryComponents:[
    AddEditBrandComponent, 
    ViewBrandComponent, 
    AddEditFacetComponent,
    AddEditCategoryComponent,
    CategoryTreeNodeComponent
  ],
  providers:[CategoryTreeDatabase]
})
export class AdminModule { }
