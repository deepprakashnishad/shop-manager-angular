import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';

@Component({
  selector: 'app-uploader',
  templateUrl: './uploader.component.html',
  styleUrls: ['./uploader.component.scss']
})
export class UploaderComponent {

  isHovering: boolean;
  @Input() displayUploadedFiles:boolean = false;
  @ViewChild('fileInput') fileInput;
  files: File[] = [];

  @Input() uploadPath;
  @Output() imageUploaded: EventEmitter<any>= new EventEmitter();

  toggleHover(event: boolean) {
    this.isHovering = event;
  }

  onDrop(files: FileList) {
    for (let i = 0; i < files.length; i++) {
      this.files.push(files.item(i));
    }
  }

  imageUploadComplete(downloadUrl, uploadPath){
    this.imageUploaded.emit({downloadUrl: downloadUrl, uploadPath: uploadPath});
  }

  onClickFileInputButton(): void {
    this.fileInput.nativeElement.click();
  }

  onChangeFileInput(): void {
    const files: File[] = this.fileInput.nativeElement.files;
    for (let i = 0; i < files.length; i++) {
      this.files.push(files[i]);
    }
  }
}
