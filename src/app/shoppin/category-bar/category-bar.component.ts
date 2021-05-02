import { Component, OnInit } from '@angular/core';
import { Category } from '../../admin/category/category';
import { CategoryService } from '../../admin/category/category.service';
import { CategoryTreeNode } from '../../admin/category/CategoryTreeNode';

@Component({
  selector: 'app-category-bar',
  templateUrl: './category-bar.component.html',
  styleUrls: ['./category-bar.component.scss']
})
export class CategoryBarComponent implements OnInit {

  categories: Array<CategoryTreeNode>;

  constructor(
    private categoryService: CategoryService
  ) { }

  ngOnInit() {
    this.categoryService.fetchCategoryTree().subscribe(result=>{
      this.categories = result;
    });
  }

}
