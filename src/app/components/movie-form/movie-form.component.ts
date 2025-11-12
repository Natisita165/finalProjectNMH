import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MovieService } from '../../services/movie.service';
import { Movie } from '../../models/movie.model';

@Component({
  selector: 'app-movie-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './movie-form.component.html'
})
export class MovieFormComponent implements OnInit {
  form: FormGroup;
  editMode = false;

  constructor(
    private fb: FormBuilder,
    private svc: MovieService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.form = this.fb.group({
      id: [''],
      title: ['', Validators.required],
      director: ['', Validators.required],
      year: [new Date().getFullYear(), Validators.required],
      description: [''],
      status: ['active']
    });
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id && id !== 'new') {
      this.editMode = true;
      this.svc.getById(id).subscribe(movie => {
        if (movie) this.form.patchValue(movie);
      });
    }
  }

  submit() {
    if (this.form.invalid) return;
    const val = this.form.value;
    if (this.editMode) {
      this.svc.update(val.id, val).subscribe(() => this.router.navigateByUrl('/'));
    } else {
      this.svc.create(val).subscribe(() => this.router.navigateByUrl('/'));
    }
  }

  cancel() {
    this.router.navigateByUrl('/');
  }

  changeButtonColor(event: Event, color: string) {
  const target = event.target as HTMLButtonElement;
  target.style.background = color;
  }
}