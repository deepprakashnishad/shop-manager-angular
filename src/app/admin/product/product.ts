import {Brand} from './../brand/brand';
import {Variant} from './variant'

export class Product{
    id: string;
    name:string;
    lname: string;
    taxonomies: Array<string>;
    brand: Brand;
    assets: {imgs:Array<string>};
    shipping: {};
    specs:{};
    attrs: {};
    sattrs: {};
    variants: {cnt:number, attrs:{name: string, value: string}[]};
    desc: {shortDesc: [{lang:string, val:string}], longDesc:[{lang:string, val:string}]};
    variations: Array<Variant>;
    status: string;
    tax: number;

    constructor(){
        this.desc = {shortDesc: [{lang:"en", val:""}], longDesc:[{lang:"en", val:""}]};
        this.assets = {imgs:[]};
    }
}