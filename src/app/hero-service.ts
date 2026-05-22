import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Hero } from './hero';
import { MessageService } from './message-service';

@Injectable({
  providedIn: 'root',
})
export class HeroService {
  private heroesUrl = 'http://127.0.0.1:5000/api/heroes';
  private heroDetailUrl = 'http://127.0.0.1:5000/api/detail';
  private updateUrl = 'http://127.0.0.1:5000/update';

  constructor(
    private httpClient: HttpClient,
    private messageService: MessageService
  ) {}

  getHeroes(): Observable<Hero[]> {
    this.messageService.add('HeroService: fetched heroes');
    return this.httpClient.get<Hero[]>(this.heroesUrl);
  }

  getHero(id: number): Observable<Hero> {
    this.messageService.add(`HeroService: fetched hero id=${id}`);
    return this.httpClient.get<Hero>(`${this.heroDetailUrl}/${id}`);
  }

  updateHero(hero: Hero): Observable<Hero> {
    this.messageService.add(`HeroService: updated hero id=${hero.id}`);
    return this.httpClient.post<Hero>(this.updateUrl, hero);
  }
}