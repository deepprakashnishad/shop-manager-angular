import { Component, OnInit } from '@angular/core';
import { Section } from 'src/app/admin/shoppin/section-editor/section';
import { SectionService } from 'src/app/admin/shoppin/section-editor/section.service';
import { Banner } from '../../admin/banner/banner';
import { BannerService } from '../../admin/banner/banner.service';

import SwiperCore, { EffectFlip, Pagination, Navigation } from "swiper/core";

// install Swiper modules
SwiperCore.use([EffectFlip, Pagination, Navigation]);

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

	banners: Array<Banner> = [];
	sections: Array<Section> = [];

	routeList = [
	    {path: '/admin/product', title: 'Product', permissions:[]},
	    {path: '/admin/category', title: 'Category'},
	    {path: '/admin/brand', title: 'Brand'},
	    {path: '/admin/facet', title: 'Attributes'},
	    // {path: '/admin/inventory', title: 'Inventory'},
	    {path: '/permission', title: 'Permissions'},
	    {path: '/role', title: 'Role'},
	    {path: '/person', title: 'Users'},
	    // {path: '/admin/price', title: 'Price'},
	    // {path: '/admin/store', title: 'Store'},
	];

  constructor(
	  private bannerService: BannerService,
	  private sectionService: SectionService
  ) {
   }

  ngOnInit() {
	this.bannerService.getBanners().subscribe(result=>{
		this.banners = result;
	});

	this.sectionService.getSections("status=Active").subscribe(result=>{
		this.sections = result;
	});
  }

}
