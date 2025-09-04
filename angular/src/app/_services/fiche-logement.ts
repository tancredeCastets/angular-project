import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';



@Injectable({
  providedIn: 'root'
})
export class ficheLogement {
  url = 'http://localhost:8080/api/properties';

  constructor(private http: HttpClient){}

    getLogement(id: string): Observable<any>{
    return this.http.get<any>(`${this.url}/${id}`);
    }

    getAllLogements(): Observable<any>{
      return this.http.get<any>(this.url);
    }

}
