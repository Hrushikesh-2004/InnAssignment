import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, tap, map, of } from 'rxjs';

interface HelpersResponse {
  users: any[];
  start: number;
  hasMore: boolean;
  total: number;
}


@Injectable({
  providedIn: 'root'
})
export class Api {

  private baseUrl = 'http://localhost:5000/helpers';
  private helpers$ = new BehaviorSubject<any[]>([]);
  private total = 0;
  private hasMore = true;

  constructor(private http: HttpClient) { };


  loadHelpers(skip: number, limit: number): void {
    this.http
      .get<HelpersResponse>(`${this.baseUrl}?skip=${skip}&limit=${limit}`)
      .subscribe({
        next: (data) => {
          this.helpers$.next([...this.helpers$.value, ...data.users]);
        },
        error: (err) => console.log('Error fetching helpers: ', err)
      });
  }

  getAllHelpers(skip: number, limit: number, searchTerm: string, services: string[], organizations: string[], sortBy: string): Observable<HelpersResponse> {

    // const cachedUsers = this.helpers$.value;

    // if(skip + limit <= cachedUsers.length) {
    //   // const pageUsers = cachedUsers.slice(skip, skip + limit);
    //   return of({
    //     users: cachedUsers,
    //     start: skip,
    //     hasMore: this.hasMore,   
    //     total: this.total
    //   })
    // }

    const body = { skip, limit, searchTerm, services, organizations, sortBy };

    return this.http.post<HelpersResponse>(`${this.baseUrl}/filter`, body).pipe(
      tap((response) => {
        this.helpers$.next([...this.helpers$.value, ...response.users]);
        this.total = response.total;
        this.hasMore = response.hasMore;
      }),
      map((response) => {
        return {
          users: this.helpers$.value,
          start: response.start,
          hasMore: response.hasMore,
          total: response.total
        };
      })
    );
  }


  createHelper(data: FormData): Observable<any> {
    return this.http.post<any>(this.baseUrl, data).pipe(
      tap(newHelper => {
        this.helpers$.next([...this.helpers$.value, newHelper]);
      })
    );
  }

  updateHelper(id: string, data: any): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/${id}`, data).pipe(
      tap(updatedHelper => {
        const updatedList = this.helpers$.value.map(helper =>
          helper._id === id ? updatedHelper : helper
        );
        this.helpers$.next(updatedList);
      })
    );
  }

  deleteHelper(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`).pipe(
      tap(() => {
        const filteredList = this.helpers$.value.filter(helper => helper._id !== id);
        this.helpers$.next(filteredList);
      })
    );
  }


  getOneHelper(id: string): Observable<any> {
    const helper = this.helpers$.value.find(helper => helper._id === id);
    return of(helper);
  }

  getProfileIcon(fullName: string): Observable<any> {
    return this.http.get(`https://ui-avatars.com/api/?name=${fullName}&background=random&color=fff&rounded=true&length=2`);
  }

  filterHelpers(skip: number, limit: number, searchTerm: string, services: string[], organizations: string[], sortBy: string): Observable<HelpersResponse> {
    const body = { skip, limit, searchTerm, services, organizations, sortBy };

    return this.http.post<HelpersResponse>(`${this.baseUrl}/filter`, body).pipe(
      tap((response) => {
        this.helpers$.next(response.users);
      }),
      map((response) => {
        return {
          users: this.helpers$.value,
          start: response.start,
          hasMore: response.hasMore,
          total: response.total
        };
      })
    );
  }

  searchHelpers(query: string): Observable<any[]> {
    const params = new HttpParams();
    params.set('search', query);
    return this.http.get<any[]>(`${this.baseUrl}/search/`, { params });
  }
}
