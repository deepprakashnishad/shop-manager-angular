import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { Observable } from 'rxjs';
import { switchMap } from 'rxjs/internal/operators/switchMap';
import { Page } from '../admin/static-page/page';
import { StaticPageService } from '../admin/static-page/static-page.service';

@Component({
  selector: 'app-static-page',
  templateUrl: './static-page.component.html',
  styleUrls: ['./static-page.component.scss']
})
export class StaticPageComponent implements OnInit {

  page$: Observable<Page>;
  page: Page;

  constructor(
    private route: ActivatedRoute,
    private pageService: StaticPageService
  ) { }

  ngOnInit() {
    this.page$ = this.route.paramMap.pipe(
      switchMap((params: ParamMap) =>
      this.pageService.getPageById(params.get('id')))
    );

    this.page$.subscribe((page)=>{
      this.page = page;
    });
  }

}
