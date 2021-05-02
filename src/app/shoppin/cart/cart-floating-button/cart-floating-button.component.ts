import { Component, OnInit, HostBinding } from '@angular/core';
import {
  trigger,
  state,
  style,
  animate,
  transition,
} from '@angular/animations';

@Component({
  selector: 'app-cart-floating-button',
  templateUrl: './cart-floating-button.component.html',
  styleUrls: ['./cart-floating-button.component.scss'],
  animations: [
    trigger('openClose', [
      state('open', style({
        opacity: 1,
        transform: 'translateX(0)'
      })),
      state('closed', style({
        opacity: 1,
        transform: 'translateX(110%)'
      })),
      transition('open => closed', [
        animate('300ms')
      ]),
      transition('closed => open', [
        animate('300ms')
      ]),
    ]),
  ]
})
export class CartFloatingButtonComponent implements OnInit {

  isActive: boolean = false;

  constructor() { }

  ngOnInit() {
  }

  toggleCart(){
    this.isActive = !this.isActive;
  }
}
