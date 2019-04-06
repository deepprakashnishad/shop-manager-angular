import {Brand} from './../brand/brand';
import {Variant} from './variant'

export class Product{
    id: string;
    name:string;
    lname: string;
    taxonomies: Array<string>;
    brand: Brand;
    assets: {};
    shipping: {};
    specs:{};
    attrs: {};
    sattrs: {};
    variants: {};
    desc: {};
    variations: Array<Variant>;
    status: string;
}