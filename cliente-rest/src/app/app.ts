import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsuariosService } from './services/usuarios.service';
imports: [CommonModule]


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html'
})
export class AppComponent implements OnInit {

  usuario: any = null;

  constructor(private usuariosService: UsuariosService) {}

  ngOnInit(): void {
    this.usuariosService.obtenerUsuario(1).subscribe({
      next: (data) => {
        console.log('Usuario recibido:', data); 
        this.usuario = data;
      },
      error: (err) => {
        console.error('Error al obtener usuario', err);
      }
    });
  }
}

