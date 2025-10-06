import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Estudiante {
  id: number;
  nombre: string;
  notas: (number | null)[];
}

@Injectable({
  providedIn: 'root'
})
export class EstudianteService {
// Profe aqui se agregan los estudiantes manualmente.
  private estudiantes: Estudiante[] = [
    { id: 1, nombre: 'Juan Pérez', notas: [50, 25, 40, 30, 25, 38, 42, 50] },
    { id: 2, nombre: 'María Gómez', notas: [45, 48, 32, 25, 45, 30, 28, 52] },
    { id: 3, nombre: 'Carlos Ruiz', notas: [50, 30, null, null, 45, 50, null, 30] }
  ];

  constructor() {}

  getEstudiantes(): Observable<Estudiante[]> {
    return of(this.estudiantes);
  }
}
