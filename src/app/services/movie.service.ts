import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Movie } from '../models/movie.model';
import { map, tap } from 'rxjs/operators';
import { v4 as uuidv4 } from 'uuid';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private movies$ = new BehaviorSubject<Movie[]>([]);
  private loaded = false;

  constructor(private http: HttpClient) {}

  loadInitialData(): Observable<Movie[]> {
    if (this.loaded) {
      return this.movies$.asObservable();
    }
    this.loaded = true;
    return this.http.get<Movie[]>('/data.json').pipe(
      tap(list => this.movies$.next(list))
    );
  }

  list(): Observable<Movie[]> {
    return this.movies$.asObservable();
  }

  getById(id: string): Observable<Movie | undefined> {
    return this.movies$.pipe(map(list => list.find(m => m.id === id)));
  }

  create(movie: Partial<Movie>): Observable<Movie> {
    const newMovie: Movie = {
      id: uuidv4(),
      title: movie.title || '',
      director: movie.director || '',
      year: movie.year || new Date().getFullYear(),
      description: movie.description || '',
      status: movie.status === 'inactive' ? 'inactive' : 'active'
    };
    const current = this.movies$.getValue();
    this.movies$.next([newMovie, ...current]);
    return of(newMovie);
  }

  update(id: string, changes: Partial<Movie>): Observable<Movie | undefined> {
    const current = this.movies$.getValue();
    const idx = current.findIndex(m => m.id === id);
    if (idx === -1) return of(undefined);
    const updated: Movie = { ...current[idx], ...changes };
    const copy = [...current];
    copy[idx] = updated;
    this.movies$.next(copy);
    return of(updated);
  }

  delete(id: string): Observable<boolean> {
    const current = this.movies$.getValue();
    const copy = current.filter(m => m.id !== id);
    this.movies$.next(copy);
    return of(true);
  }


  search(term: string): Observable<Movie[]> {
    const lower = term.trim().toLowerCase();
    if (!lower) return this.list();
    return this.movies$.pipe(map(list => list.filter(m =>
      m.title.toLowerCase().includes(lower) ||
      m.director.toLowerCase().includes(lower)
    )));
  }
}