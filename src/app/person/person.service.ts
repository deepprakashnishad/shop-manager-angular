import { Injectable, Inject } from '@angular/core';
import { environment } from './../../environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Person } from './person';
import { Observable, throwError } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class PersonService {

	PersonUrl: string;

  	constructor(
  	private http: HttpClient,
  ) {
     this.PersonUrl = environment.baseurl+'/Person';
     console.log(this.PersonUrl);
  }

  get(): Observable<Array<Person>> {
  	return this.http.get<Person>(this.PersonUrl)
  		.pipe(
  			catchError(this.handleError('Get Token', null)));
  }

  fetchFilteredPersonList(strQuery: any): Observable<Array<Person>> {
    let mUrl = this.PersonUrl+'/get?strQuery='+strQuery;
    console.log(mUrl);
  	return this.http.get<Person>(mUrl)
  		.pipe(
  			catchError(this.handleError('Get Token', null)));
  }

  add(Person): Observable<Person> {
    return this.http.post<Person>(this.PersonUrl, Person)
    .pipe(
       catchError(this.handleError('Add Person', null)));
  }

  update(Person): Observable<Person> {
    return this.http.put<Person>(this.PersonUrl, Person)
      .pipe(
        catchError(this.handleError('Update Person', null))
      )
  }

  updatePermissions(Person): Observable<Person> {
    return this.http.patch<Person>(this.PersonUrl+"/updatePermissionCollection", Person)
      .pipe(
        catchError(this.handleError('Update Person permission collection', null))
      )
  }

  delete(PersonId): Observable<Person> {
     return this.http.delete<Person>(this.PersonUrl +'/'+ PersonId)
    .pipe(
       catchError(this.handleError('Delete Person', null)));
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
