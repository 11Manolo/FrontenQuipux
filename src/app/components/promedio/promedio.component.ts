import { Component, OnInit } from '@angular/core';
import { EstudianteService, Estudiante } from '../../services/estudiante.service';

@Component({
  selector: 'app-promedio',
  templateUrl: './promedio.component.html',
  styleUrls: ['./promedio.component.css']
})
export class PromedioComponent implements OnInit {
  estudiantes: Estudiante[] = [];

  constructor(private estudianteService: EstudianteService) {}

  ngOnInit(): void {
    this.estudianteService.getEstudiantes().subscribe({
      next: (data: Estudiante[]) => {
        this.estudiantes = data.map((est: Estudiante) => ({
          ...est,
          notas: est.notas && est.notas.length === 8 ? est.notas : Array(8).fill(null)
        }));
      },
      error: (err: any) => {
        console.error('Error al cargar estudiantes', err);
      }
    });
  }

  calcularPromedio(notas: (number | null)[] | null | undefined): number {
    if (!notas || notas.length === 0) return 0;
  
    const notasValidas = notas.filter(n => n !== null) as number[];
  
    if (notasValidas.length === 0) return 0;
  
    const total = notasValidas.reduce((sum, nota) => sum + nota, 0);
    const promedio = total / notasValidas.length;
  
    return parseFloat(promedio.toFixed(2));
  }
  
}
