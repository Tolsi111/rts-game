import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HelloWorldResponse } from '@rts-game/shared-types';

@Injectable({
  providedIn: 'root',
})
export class Hello {
  private http = inject(HttpClient);

  getHello(): Observable<HelloWorldResponse> {
    return this.http.get<HelloWorldResponse>('http://localhost:3000/api');
  }
}
