import { Injectable, Inject } from '@angular/core';
import { environment } from './../../../environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Facet } from './facet';
import { Observable, throwError } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class FacetService {

  facetUrl: string;

  constructor(
    private http: HttpClient,
  ) {
     this.facetUrl = environment.baseurl + '/facet';
  }

  getFacets(): Observable<Array<Facet>> {
    return this.http.get<Facet>(this.facetUrl)
      .pipe(
        catchError(this.handleError('Get Token', null)));
  }

  addFacet(facet): Observable<Facet> {
    return this.http.post<Facet>(this.facetUrl, facet)
    .pipe(
       catchError(this.handleError('Add Facet', null)));
  }

  updateFacet(facet): Observable<Facet> {
    return this.http.put<Facet>(this.facetUrl, facet)
      .pipe(
        catchError(this.handleError('Update Facet', null))
      )
  }

  updateFacetPermissions(facet): Observable<Facet> {
    return this.http.put<Facet>(this.facetUrl+"/updatePermissionCollection", facet)
      .pipe(
        catchError(this.handleError('Update facet permission collection', null))
      )
  }

  deleteFacet(facetId): Observable<Facet> {
     return this.http.delete<Facet>(this.facetUrl +'/'+ facetId)
    .pipe(
       catchError(this.handleError('Delete Facet', null)));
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
