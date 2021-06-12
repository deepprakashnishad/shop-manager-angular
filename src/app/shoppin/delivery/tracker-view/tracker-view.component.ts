import { SimpleChanges } from '@angular/core';
import { AfterViewInit, ChangeDetectorRef, Component, Input, OnInit, ViewChild } from '@angular/core';
import { MatStepper } from '@angular/material/stepper';
import { Fulfillment } from '../../order/order';

@Component({
  selector: 'app-tracker-view',
  templateUrl: './tracker-view.component.html',
  styleUrls: ['./tracker-view.component.scss']
})
export class TrackerViewComponent implements OnInit{

  @Input("orderStatus") orderStatus: string="New";
  @Input("fulfillment") fulfillment: Fulfillment;
  @ViewChild('stepper') public trackerStepper: MatStepper;

  steps: Array<string> = ["New", "In Progress", "Packed and forward to delivery team", "In transit", "Delivered"];

  constructor(
    private cd: ChangeDetectorRef
  ) { }

  ngOnInit() {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes.orderStatus && changes.orderStatus.currentValue){
      this.steps.every(element => {
        if(element!==this.orderStatus){
          this.trackerStepper.next();
          this.cd.detectChanges();
          return true;
        }else{
          return false;
        }
      });
    }    
  }
}
