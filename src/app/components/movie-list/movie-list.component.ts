import { Component, OnInit } from '@angular/core';
import { MovieService } from '../../services/movie.service';
import { Movie } from '../../models/movie.model';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms'; 
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './movie-list.component.html'
})
export class MovieListComponent implements OnInit {
  movies$: Observable<Movie[]>;
  searchTerm = '';

  constructor(private svc: MovieService, private router: Router) {
    this.movies$ = this.svc.list();
  }

  ngOnInit() {
    this.svc.loadInitialData().subscribe();
  }

  newMovie() {
    this.router.navigate(['/movie/new']);
  }

  edit(movie: Movie) {
    this.router.navigate(['/movie', movie.id]);
  }

  delete(id: string) {
    if (confirm('¿Eliminar película?')) this.svc.delete(id).subscribe();
  }

  search() {
    this.movies$ = this.svc.search(this.searchTerm);
  }

  changeButtonColor(event: Event, color: string) {
  const target = event.target as HTMLButtonElement;
  target.style.background = color;
  }
}