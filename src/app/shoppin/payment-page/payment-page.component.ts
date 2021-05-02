import { Component, OnInit } from '@angular/core';
import { Address } from 'cluster';

@Component({
  selector: 'app-payment-page',
  templateUrl: './payment-page.component.html',
  styleUrls: ['./payment-page.component.scss']
})
export class PaymentPageComponent implements OnInit {

  fulfillmentMethod: string;
  fulfillmentAddress: Address;

  constructor() { }

  ngOnInit() {
    this.fulfillmentAddress = JSON.parse([sessionStorage.getItem("selectedAddress")][0]);
    this.fulfillmentMethod = sessionStorage.getItem("fulfillmentType");
  }

}
