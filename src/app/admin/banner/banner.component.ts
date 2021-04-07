import { Component, OnInit } from '@angular/core';
import { Banner } from './banner';
import { BannerService } from './banner.service';
import { NotifierService } from 'angular-notifier';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { BannerFormDialogComponent } from './banner-form-dialog/banner-form-dialog.component';

@Component({
  selector: 'app-banner',
  templateUrl: './banner.component.html',
  styleUrls: ['./banner.component.scss']
})
export class BannerComponent implements OnInit {

  banners: Array<Banner> = [];

  constructor(
    private dialog: MatDialog,
    private notifierService: NotifierService,
    private bannerService: BannerService
  ) { }

  ngOnInit() {
    this.bannerService.getBanners().subscribe(result=>{
      this.banners = result;
    });
  }

  openAddEditBannerDialog(banner: Banner){
    const dialogRef = this.dialog.open(BannerFormDialogComponent,{
      height: '800px',
      width: '1600px',
      data: banner
    });


    dialogRef.afterClosed().subscribe((result) => {
      if(result.success){
        this.banners.push(result.banner);
        
        
      }
    });
  }

  deleteBanner(id, index){
    this.bannerService.deleteBanner(id).subscribe(result=>{
      this.banners.splice(index, 1);
    });
  }
}
