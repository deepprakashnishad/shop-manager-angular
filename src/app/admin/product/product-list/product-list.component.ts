import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import {SelectionModel} from '@angular/cdk/collections';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';

import { ProductService } from './../product.service';
import { Product } from './../product';
import { NotifierService } from 'angular-notifier';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent {

  displayedColumns: string[] = ['name', 'attr', 'status', 'actions', 'select'];
  dataSource: MatTableDataSource<Product>;

  selection = new SelectionModel<Product>(true, []);

  @ViewChild('paginator') paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

	productList: Array<Product>=[]

  constructor(
  	private productService: ProductService,
    private notifierService: NotifierService
  ) { 
    this.productService.getProducts().subscribe(products => {
      this.productList = products
      this.dataSource = new MatTableDataSource<Product>(this.productList)
      this.dataSource.paginator = this.paginator;
      this.dataSource.filterPredicate = ((item, filter):boolean=>{
        console.log(item);
        return item.name.toLowerCase().includes(filter) || 
          item.brand.sname.includes(filter) ||
          item.lname.toLowerCase().includes(filter)
      })
      this.dataSource.sortingDataAccessor = (item, property) => {
        switch(property) {
          case 'name': return item.name;
          default: return item[property];
        }
      };
      
      this.dataSource.sort = this.sort;
    })
  }

  sortData(sort: MatSort) { this.dataSource.sort = this.sort; }

  applyFilter(filterValue: string) {
    this.dataSource.filter = filterValue.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  selectionToggle(event, product: Product){
    product.status = event.checked?"Active":"Inactive";
    this.productService.updateProduct(product).subscribe(result=>{
      if(result['success']){
        this.notifierService.notify("success", `${product.name} status changed to ${product.status}`);
      }
    });
  }

  /** Whether the number of selected elements matches the total number of rows. */
  /* isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  } */

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  /* masterToggle() {
    this.isAllSelected() ?
        this.selection.clear() :
        this.dataSource.data.forEach(row => this.selection.select(row));
  } */

}
