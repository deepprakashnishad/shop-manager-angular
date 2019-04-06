import {Role} from './../authentication/role/role';
import {Permission} from './../authentication/permission/permission';

export class Person{
	id: string;
	name: string;
	mobile: string;
	email: string;
	role: Role;
	permissions: Permission[];
	status: string;
}