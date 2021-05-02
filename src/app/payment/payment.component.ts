import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.scss']
})
export class PaymentComponent implements OnInit {

  modeOfPayment: string = "online";

  constructor() { }

  ngOnInit() {
  }

  placeOrder(){
    
  }

}
