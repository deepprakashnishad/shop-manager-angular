import { Component, OnInit, ViewChild } from '@angular/core';
import readXlsxFile from 'read-excel-file';

@Component({
  selector: 'app-delivery-config',
  templateUrl: './delivery-config.component.html',
  styleUrls: ['./delivery-config.component.scss']
})
export class DeliveryConfigComponent implements OnInit {

  @ViewChild('fileInput') fileInput;
  tempPincodes: Array<string> = [];

  constructor() { }

  ngOnInit() {
  }

  onClickFileInputButton(): void {
    this.fileInput.nativeElement.click();
  }

  onChangeFileInput(): void {
    const files: File[] = this.fileInput.nativeElement.files;
    readXlsxFile(files[0]).then((rows) => {
      rows.forEach(row => {
        this.tempPincodes.push(row[0]);
        
      });
    })
  }

}
