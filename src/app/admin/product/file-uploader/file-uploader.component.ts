import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { AuthenticationService } from './../../../authentication/authentication.service';
import { finalize } from 'rxjs/operators';

import { FileUploader, FileSelectDirective, FileDropDirective, FileItem } from 'ng2-file-upload/ng2-file-upload';
import { environment } from './../../../../environments/environment';

@Component({
  selector: 'app-file-uploader',
  templateUrl: './file-uploader.component.html',
  styleUrls: ['./file-uploader.component.scss']
})
export class FileUploaderComponent implements OnInit {

	@Input()
	uploadUrl: string;

	@Input()
	data: {};

	@Output()
	itemUploaded: EventEmitter<any> = new EventEmitter<any>();

	@Output()
	filesUploaded: EventEmitter<any> = new EventEmitter<any>();

	uploadPercent: number;

	queue: any[] = [];

	public uploader: FileUploader;

	public hasBaseDropZoneOver:boolean = false;

  	constructor(
  		private authenticationService: AuthenticationService,
  		// private storage: AngularFireStorage
  	) { 
  	}

	ngOnInit() {
  		this.uploader = new FileUploader({
		    url: `${environment.baseurl}/${this.uploadUrl}`, 
		    itemAlias: 'product_image',
		    authToken: 'Bearer '+this.authenticationService.getTokenOrOtherStoredData(),
		    parametersBeforeFiles: true,
		    removeAfterUpload: true
		});
		this.uploader.onBeforeUploadItem =(item: FileItem)=>{
	      item.withCredentials = false;
	      this.uploader.options.additionalParameter = {data: JSON.stringify(this.data)};
	    }

	    this.uploader.onAfterAddingFile = (file) => { file.withCredentials = false; };
	    
	    this.uploader.onCompleteItem = (item: any, response: any, status: any, headers: any) => {
	      this.itemUploaded.emit({item: item, response: response, status: status});
	    };
	}

	uploadAll(){
		let itemList:any[] = this.uploader.getNotUploadedItems();
		for(var i=0;i<itemList.length;i++){
			itemList[i].upload();
			console.log("Upload "+i);
		}
	}

	public fileOverBase(e:any):void {
	    this.hasBaseDropZoneOver = e;
	}

	/*public upload(item){
		let task = this.storage.upload(`images/products/${this.data.id}/`, item);
		this.uploadPercent = task.percentageChanges();
		task.snapshotChanges().pipe(
	        finalize(() => this.downloadURL = fileRef.getDownloadURL() )
	     )
	    .subscribe();
	}

	addToUploadQueue(event){
		this.queue.push(...event.target.files);
		console.log(this.queue);
	}*/
}
