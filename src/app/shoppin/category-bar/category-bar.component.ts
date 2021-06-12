import { trigger, state, style, transition, animate } from '@angular/animations';
import { Component, OnInit } from '@angular/core';
import { Category } from '../../admin/category/category';
import { CategoryService } from '../../admin/category/category.service';
import { CategoryTreeNode } from '../../admin/category/CategoryTreeNode';

@Component({
  selector: 'app-category-bar',
  templateUrl: './category-bar.component.html',
  styleUrls: ['./category-bar.component.scss'],
  animations: [
		trigger('openClose', [
			state('open', style({
				opacity: 1,
				transform: 'translateX(0%)'
			})),
			state('closed', style({
				opacity: 0,
				transform: 'translateX(100%)'
			})),
			transition('open => closed', [
				animate('300ms')
			]),
			transition('closed => open', [
				animate('300ms')
			]),
		])
	]
})
export class CategoryBarComponent implements OnInit {

  categories: Array<CategoryTreeNode>;
  isCategoryBarOpen: boolean = false;

  constructor(
    private categoryService: CategoryService
  ) { 
    console.log("Haribol");
  }

  ngOnInit() {
    this.categoryService.fetchCategoryTree().subscribe(result=>{
      this.categories = result;
    });
  }

  toggleCategoryDrawer(){

  }

  open(){
    this.isCategoryBarOpen = true;
  }
}
