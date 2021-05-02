import { SaleDetail } from "src/app/admin/product/sale-detail";
import { Address } from "src/app/shared/address/address";

export class Order{
    id: string;
    createdOn: Long;
    updatedOn: Long;
    fulfillment: Fulfillment;
    items: Array<OrderItem>;
    netPrice: number;
    netSaving: number;
}

export class Fulfillment{
    address: Address;
    tracking: Tracking;
    fulfillmentType: string;
}

export class Tracking{
    company: string;
    trackingNumber: string;
    status: string;
    estimatedDelivery: Long;
}

export class payment{
    method: string;
    status: string;
    transactionIds: Array<string>;

    constructor(){
        this.status = "Pending";
        this.transactionIds = [];
    }
}

export class OrderItem{
    prodId: string;
    sName: string;
    lName: string;
    qty: number;
    sellPrice: number;
    discount: Array<SaleDetail>;
    tax: number;
}