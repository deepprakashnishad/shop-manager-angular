import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { Order } from './order';


@Injectable({
  providedIn: 'root'
})
export class OrderService {
  orderUrl: string;
  pincodeTranslationUrl: string;

  constructor(
  	private http: HttpClient,
  ) {
     this.orderUrl = environment.baseurl+'/order';
  }

  get(forType): Observable<Array<Order>> {
  	return this.http.get<Order>(`${this.orderUrl}`)
  		.pipe(
  			catchError(this.handleError('Get Token', null)));
  }

  add(order): Observable<Order> {
    return this.http.post<Order>(this.orderUrl, order)
    .pipe(
       catchError(this.handleError('Add Order', null)));
  }

  update(order): Observable<Order> {
    return this.http.put<Order>(this.orderUrl, order)
      .pipe(
        catchError(this.handleError('Update Order', null))
      )
  }

  delete(orderId): Observable<Order> {
     return this.http.delete<Order>(this.orderUrl +'/'+ orderId)
    .pipe(
       catchError(this.handleError('Delete Order', null)));
  }

  private handleError<T> (operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {
      // Let the app keep running by returning an empty result.
    	if (error instanceof ErrorEvent) {
    		return throwError('Unable to submit request. Please check your internet connection.');
    	} else {
    		return throwError(error);
    	}
    };
  }

}
